// PhotoSurvey – fotocamera dentro l'app (getUserMedia).
// Serve perché alcuni telefoni (es. TCL) scattano con l'app fotocamera esterna ma non restituiscono la foto al browser.
(function(){
const ccss=`#mCam{position:fixed;inset:0;z-index:3100;background:#000;display:none;flex-direction:column}
#mCam.open{display:flex}
#mCam .ch{color:#fff;padding:10px 14px;font:600 15px system-ui,sans-serif;display:flex;justify-content:space-between;align-items:center}
#mCam .cv{flex:1;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}
#mCam video{max-width:100%;max-height:100%}
#mCam video+.msg{position:absolute;left:0;right:0;bottom:8px;padding:8px 14px;background:rgba(0,0,0,.55)}
#mCam .msg{color:#fff;font:15px system-ui,sans-serif;text-align:center;padding:20px;line-height:1.45}
#mCam .cb{display:flex;align-items:center;justify-content:space-around;padding:14px 10px calc(16px + env(safe-area-inset-bottom))}
#mCam .cb button{border:0;border-radius:12px;padding:12px 10px;font:600 14px system-ui,sans-serif;background:#eef0f3;color:#0d2a4a;min-width:84px}
#mCam .cb .shot{width:72px;height:72px;min-width:72px;border-radius:50%;background:#fff;border:5px solid #f2a900;padding:0}
#mCam .cb .shot:disabled{opacity:.4}`;
function camUi(){
  if(document.getElementById('mCam')) return;
  const s=document.createElement('style'); s.textContent=ccss; document.head.appendChild(s);
  const d=document.createElement('div'); d.id='mCam';
  d.innerHTML=`<div class="ch"><span id="cmT">Foto</span><button id="cmL" style="background:none;border:0;color:#fff;font-size:22px" hidden aria-label="Torcia">🔦</button></div>
  <div class="cv"><video id="cmV" playsinline muted autoplay></video><div class="msg" id="cmM" hidden></div></div>
  <div class="cb"><button id="cmX">✕ Annulla</button><button class="shot" id="cmS" aria-label="Scatta"></button><button id="cmG">🖼️ Galleria</button></div>`;
  document.body.appendChild(d);
}
function pickFile(capture){ // da chiamare dentro un tocco dell'utente
  return new Promise(res=>{ const i=document.createElement('input'); i.type='file'; i.accept='image/*'; if(capture) i.setAttribute('capture','environment');
    i.style.display='none'; document.body.appendChild(i); i.onchange=()=>{ const f=i.files&&i.files[0]; i.remove(); res(f||null); }; i.click(); });
}
// Apre la fotocamera nella pagina e resta aperta per più scatti: ogni foto va a onShot(blob); ✓ Fine chiude e restituisce il numero di foto
async function shoot(title,onShot){
  camUi(); const M=document.getElementById('mCam'), V=document.getElementById('cmV'), S=document.getElementById('cmS'), G=document.getElementById('cmG'),
    X=document.getElementById('cmX'), L=document.getElementById('cmL'), MSG=document.getElementById('cmM');
  document.getElementById('cmT').textContent=title||'Foto'; M.classList.add('open'); V.hidden=false; MSG.hidden=true; S.disabled=true; L.hidden=true;
  let stream=null, torch=false;
  const stop=()=>{ if(stream) stream.getTracks().forEach(t=>t.stop()); stream=null; V.srcObject=null; };
  const fail=t=>{ stop(); V.hidden=true; MSG.hidden=false; MSG.innerHTML=t+'<br><br><button id="cmA" style="border:0;border-radius:12px;padding:12px 16px;font:600 15px system-ui,sans-serif;background:#f2a900;color:#0d2a4a">📷 Usa la fotocamera del telefono</button>'; S.disabled=true; };
  return new Promise(async res=>{
    let n=0; X.textContent='✓ Fine';
    const done=v=>{ stop(); M.classList.remove('open'); res(v); };
    const got=async b=>{ n++; try{ await onShot(b); }catch(_){}
      MSG.hidden=false; MSG.textContent=`✓ ${n} foto aggiunte – scatta ancora o tocca ✓ Fine`; S.disabled=false; X.textContent=`✓ Fine (${n})`;
      V.style.opacity=.3; setTimeout(()=>V.style.opacity=1,120); };
    X.onclick=()=>done(n);
    G.onclick=async()=>{ const f=await pickFile(false); if(f) got(f); };
    M.onclick=async e=>{ if(e.target&&e.target.id==='cmA'){ const f=await pickFile(true); if(f) got(f); } };
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){ fail('Questo browser non permette di usare la fotocamera dentro l\'app.<br>Usa la fotocamera del telefono oppure 🖼️ Galleria.'); return; }
    try{ stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:4096},height:{ideal:3072}}}); }
    catch(e){ fail(/NotAllowed|Permission/i.test(e.name+e.message)?'Accesso alla fotocamera negato.<br>Consenti la fotocamera per questo sito nelle impostazioni del browser, oppure:':'Fotocamera non disponibile ('+e.name+').'); return; }
    if(!M.classList.contains('open')){ stop(); return; }
    V.srcObject=stream; try{ await V.play(); }catch(_){}
    const track=stream.getVideoTracks()[0];
    try{ const cp=track.getCapabilities&&track.getCapabilities(); if(cp&&cp.torch){ L.hidden=false; L.onclick=async()=>{ torch=!torch; try{ await track.applyConstraints({advanced:[{torch}]}); }catch(_){} L.style.opacity=torch?1:.6; }; L.style.opacity=.6; } }catch(_){}
    S.disabled=false;
    const frame=()=>new Promise(r=>{ const w=V.videoWidth,h=V.videoHeight; if(!w||!h) return r(null);
      const c=document.createElement('canvas'); c.width=w; c.height=h; c.getContext('2d').drawImage(V,0,0,w,h); c.toBlob(b=>r(b&&b.size>1000?b:null),'image/jpeg',.92); });
    const dims=async b=>{ try{ const bm=await createImageBitmap(b); const d=[bm.width,bm.height]; if(bm.close) bm.close(); return d; }catch(_){ return null; } };
    S.onclick=async()=>{ S.disabled=true; MSG.hidden=false; MSG.textContent='Scatto…';
      try{
        if(!V.videoWidth) await new Promise(r=>{ V.onloadedmetadata=r; setTimeout(r,2000); });
        let blob=await frame(); const fd=blob&&await dims(blob);           // 1) fotogramma dell'anteprima (sempre affidabile)
        if(window.ImageCapture&&(!fd||Math.max(fd[0],fd[1])<2400)){        // 2) foto ad alta risoluzione, solo se valida e con lo stesso orientamento
          try{ const p=await Promise.race([new ImageCapture(track).takePhoto(),new Promise((_,ko)=>setTimeout(()=>ko(new Error('timeout')),4000))]);
            const pd=p&&p.size>1000&&await dims(p);
            if(pd&&(!fd||((pd[1]>pd[0])===(fd[1]>fd[0])&&pd[0]*pd[1]>fd[0]*fd[1]))) blob=p; }catch(_){}
        }
        if(!blob) blob=await frame();
        if(!blob) throw new Error('la fotocamera non ha restituito l\'immagine');
        await got(blob);
      }catch(e){ MSG.textContent='⚠️ Scatto non riuscito: '+e.message+'. Riprova oppure usa 🖼️ Galleria.'; S.disabled=false; }
    };
  });
}
window.Cam={shoot};
})();
