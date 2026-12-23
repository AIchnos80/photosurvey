// PhotoSurvey – Mappatura impianto (PV Q8): censimento cespiti e PDF su carta intestata Argelato.
// Bozza salvata sul telefono (localStorage, una per PV) finché non si invia.
(function(){
const LOGO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQQAAAEECAMAAAD51ro4AAAAYFBMVEX///////7//v7+/v7+/f39/f3+/Pz8/Pz8+/v5+Pjw6eri19jQwsPCpajEeIBnZ2e3HC20ECJzJzAjIyOzDSCzDR+zDR4NDQ2xBhiuABE4BQkEBAQDAwMCAgIBAQEAAAD4QTztAAAMsklEQVR42u1dgZaqug7toyIUKDgPHeYsoPz/X94kLQgjan3PM3dW056zZkYLtd1kJzspqhCxxRZbbLHFFltssf3ilkQIYsOWq8gFUZTsCRFBiCBEECIIEYQIQgQhghBBiCB4gHCIIEQQIggEQlmxB+GAIBwjCBGEo6giCEehdQQhgoAg1BGECAJFhwgCtBN7EBKRn6oIQvHFHoSjKP9EEISOIECEjCBEEMAvJskpgiBUBAGqCWf2IGBw+Iog1BGERNRf3EFAv/jJ3SeAX/z84A4C+sUIAvhF9iCgXuQOAhQTTux9Amy8/PmIINQRBHIJzEEgl3BmDgK5hAt7EOoIgjievriDgInD5cIcBEocLuwtoWYPgg2QzEE4JsQG3iA4NrAGAStrX2fmIByTigyBNwiODZxBWNjAGYSFDaxBmNnAGARUSpYNjEFweQNvEA4LG/iCcBDFx+eFOQhXt8gXhCTJsabEGwQQCQsGfEFYsYErCHM5hTUIK5HA2BKOV7fIFYSNW+QKwmHtFpmCsFaLbEE4bg2BJQhJotZuEUBgeDPnNj5CO3+V/CzhuDUEaOw+RMLemLE2hM+PghsI3+KjAyHh9g7Ar/Nl6xJOihkIN4YAweGU8AIBDWHrFEEm1Mxcwq0hEAhHZobwebmwB+HGEAAEXp8cQLernZmDsGcIpJoZOcZDUp5vDOH8eWIlGHcN4YOXVjomt6EBXcKJk1TaNQRmEfI2a2AIwkGcdgyBV3Htpo7g2ucHnwiZHPKbghK74HBTWWSYQ1KJ+Xzh7Rf3wyOvzAEE88fnniGAY2TjF+8bAh+/COHxaxcDRn7xXnhk5RLuhUdOW3CHZH2H0vc9ByYbL3e9onUJkrdX5COVkoM63QeBya0JD8jAZhsSq+x3vCIblZAcj6e7hsBFJTyQCGzuUaG79c53DeHrdGTgEh55RS4B8gkZWATIg7irl9kEyOQxGXiw4VlkgB2H5Mg6MjDJIJ+QgYVcfEYGlIuhs+EZGezNGQlvMnCIDU/JwCA2PCUDA6X0n2NSPzWE0NnwnAzh5w3PyYBZdB40G5LnZAifDR5kCP4tPx5kCF4yJ09lEoNb1jzIEPxdCT5kCN4tHuXpqSFcPs9Bl9p9yBC6W4RNt+dkCFwt+sgku+eSMCdD4DuQfmQIO4lOjoeTlyGEHB/9yIBpQ3LgTYawDcGTDGHfzOxHhrCFkicZgr6F1ZcMQRuCJxmCVsy+ZIC3wwYbHr0jQ8iG4E2GgA3BlwwhG8Lju1aZhAZfMoSsEfzJEK4heJMh5KzBZ68l9PQRyHD2IkPAdQR/MgRsCC9EhlORJKGS4eJFhoBLzC+QAUrMh4R3ZAh4L/4VMoSqk5Jj7iuTwtVJr5ChZk8GDI9hesUXyBBueIxkeIUM4XpFlElf3A3hBTIEqxUffiAAk+Lqg88MimTYJUOgGfTuZ1AzS5xQJkUyeJMB3/sYZl3xJTLoSIZIhoBrqwex91nkzMgQZdLLMilGhmDJoCIZXowMh2C/yYq9TIpkiGSYv80rRoZIhkgGkklfMWeIZIgJtCPDOZIhkiEm0He/0Ozf22eQGbVIhmc4YQt40y0VZUPtB78a4teRIRPVhK19AIJUOfzLwiUDgNBjuw8CHNFia0QW6g40WoKZhukRCJps5V0g4JeV/Coy+IFQjT38exMI7yGDTDGipXI/2sn1UfLu+cvptyDIlE6Va5jGqd9aAgyS5/n+LP6+TEqXmSxrTKmtu4TM565r9wzTMpDcA+EqGHL7V6pybUEA7yi/T0Jk6c+TAV4yKypopaIVbLugp8TFwJ+yhIOKb4dgBx6kqYv6tiBgv8IzqwLHcAucLeFqG0JVWtdaV0q8RpI3kAFstGzaDt1U3za6sFevaRv4jwG/NVMtcpiWqumorqlE0fwXu+lQmK9uWnJzXaMVPt6AkFI/jd+1cC5aUgUaAo4YJ3iVpoRDpHslG1nxKPmTZADZ1vT40uNIc2g1zkm0Ns5X8LsfNZox/jkZPKjXysmA1AY7e/pIz1XwzBoEWJ1FyPZPbSmUaKZV0yIDDBqEaRz6YcCr0aT+avL/JwM4owbXOWJcH0acAk5KtAM8bIt26s0AzyhRdXCUARTGHlCw3bBCiHXdNAwGzx8NnG40uoAFhFQCBoMbH36OU1dKUfcdAQ89XU8Q0yQMggA/ewPOIpM/RgYM2PCazhDhYg2mR/ts8cq1DfSNZAkK4MBJozX0U9dNtEZwZpWBDjPYJcH/ESDLVyBkdKK1AnyZfmrld0tQosZJTMsopvdXEG8ggyhaWC0sBKV+a2fZwCpanHc/jXTBavARhAF02/VPFoQsBVsZLI8b6xhG04H/m0HIAWNcFPWDxaMpAci6pYPp6baSsuwGMx9Fo5i+r/xQeENkAEMwPZh2V+Ej1cCMB4MXgUAgTEDcalF06AzGqamKooKjzOTWiODAumqMK0WDfoVc/hWEBngDoggDB3gHM07Irm10SC3EMHpBo6DjGazH+RGZlDvLbITKcyXK0Rj78gSCMX2DYdNdzxFNgkIHGT5ae4HLouepelDD32gKKzpYr1ja8XGxPfIlTx0IaQ6UKnuLsBuFhh9HL1N4R84AlkA5b6kooavG2akTCKPRRBkgMWBDVxZUXy4V9uJDgZIHfAdIHmhK5S091gsIYFzUQAqmQjgQago2i2K05gSjpCSSAJbW9eX/Qs5Q6HlxFoQB55FilFMtLUpb0WhnTWtsjF3V3GiVwKe93EGWdWfMLQhodsNq0Qsoz+PDuxJoiUq2qMAg2naaHZ4FoXerhlAPxIfpl5ammdSzJaDlQjxb2ozdSifACHmp68YJphsQ0DeTcKqkNf9MYp+ZuuKpYnpXAk2Czk5v6ocNCDAvomVKNZLrrACUcSLfIVxs2DTsuIKQgadreze+2QEBRusQ4tFBfIP53ycDXAd0jahljBMKV58AIKRLyrcBobcgSHtYf23DMGAxZQHBCUp40gGxBwKtubuCUHQkXKonILyNDBjoexB8LnOYF3cDgnkEwvfWrkJk1aMedZlDQ+TfB6FfWQKZxvDMEl4jg0zulz8oRKNM0RAMS7MHQkrPr3zC1flbOjT6W7taAilNOLupqzJFdboDAl14s1z4FIPU2jT+h6++fZEM3Yjkb+zqKrNHBzfNVXSol+gAv9B1fG8LSigwjLFaLM/3QqQUuXWnbnSRS02jtuqhY3xbadXOhZYNFZ081ZsQOYMgrdnbiEnVDzSAVYhsUoU1IWg3IMwxFCtG+b5OyOigYRMirXBN30eGB+90Q9VMIZqmr5b4vwVhJs1oBS9ef+dAZ7GkUE9ggclKr2oFAoV8jXE4zVzgXYOQ5Wk+mwvISihXKRSQZHcPxdIrZHj8TreMXp8uQg5lrrIzZg8EYKmxKhpqLlD9mMaZNsrK5kbZ8WwJedqAMNB6FMKgbVbWzCAMNneYR4FSA2m2dhbf8kf2GVzws5yVJBj3QJhTHHLxrY1fqwQK569Lm1lhtgS58oYOo2ltZkRheAUC+OOqLBWl8zRKU5XVNZfNfoIMzjEal0m3c00BFvEdBEh2KSUebKTHoE+JVqrmckG/CE4w67Vj7K85srFnN9KBQA+xqJIvRYfBihWoOqhHVef3kWEdIu30WuADZjIAghkgTC1yBaJbj3oCaz9wabEyYEHA4hnUk0ZbYjDoBjdFFQvSMj6wHVOLHAMOVrEwFGJRpWyptIPWBsUnLNs8VEqJUKfPD7/2fNONxNLYD1bRtYVNHjVawlazzaVEfNboWU+kGD4brIGQUsRlYZHxKiQyLMtRH47flLaSUkgsKlJJsUdLAK2Aow9zc6XKB/fl5PUf3+bxyRBONttasUIKA6nBoFtEZlxdjqXajLXgagGBco920Yod1I4ztyE7Uj3BgWdLuOABYd8J6J7KVM3803RGMScwNErxEAMwhFp7ttrnAwGAeBVmkFhsF2lRUgP7dL/nNCvPFBxZlFWJ+w7auXZSEakbAcco3ZaBsucTkXLdUB9W44vledqs0DUspnCF+YKOc6O8uP3yMMXwuVnierH96rupklb+zv7b/lR3No/S9f7KZntv52Gmcr+ZHL2b561JKSmd3F7Weftts88mKpcTQAUJtKGrgtSLmsmw9gJqKF9WvDpf4i5lajf47NNyXjepTHmtbEj77BvN4H1trkTOSQKJHjNtnddb7r157x08b95qB/sHF29aDeJGN5Tomlb92gn/nXuslnBv3NbR2JNX59SozoG1FxJ0uCs1TY1IheCGAm0ZkbpBedvVIpWCHQrZUo/FQlnJzg6ut2Jo3dTgHKVg5g+uamZ17bNUcG1O3WT8vEFssf2u9g+j3S3QR5aRzgAAAABJRU5ErkJggg==';
const PDFLIB='https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js';
const PROD=['SSP','GAS','HIQ','HIQ P','HIQ D'];
const POZZ=['Antispand.','Muratura','Lamiera'], MAT=['Roplast','Netek','Metalterno','Altro'];
const COD={k:'cod',l:'Cod. Sistema/Etichetta',t:'text',ph:'es. PV18-…'};
const CLS=['B125','C250','D400','Manufatto artigianale'], STATO=['Buono stato generale','Molle danneggiate/chiusure mancanti','In avanzato stato di degrado'];
const NOTE={k:'note',l:'Note',t:'area'};
const yn=(k,l)=>({k,l,t:'yn'}), tx=(k,l,ph)=>({k,l,t:'text',ph}), nu=(k,l)=>({k,l,t:'num'}), ch=(k,l,o,alt)=>({k,l,t:'ch',o,alt}), h=l=>({t:'h',l});

const SEC=[
 {id:'front',ic:'📋',title:'Frontespizio',f:[tx('soc','Società'),tx('pv','Codice P.V.'),tx('ind','Indirizzo'),tx('loc','Località - Provincia'),tx('gest','Gestore'),tx('tel','Telefono'),
   tx('piva','Partita IVA'),tx('oper','Operatore'),tx('data','Data'),NOTE,{k:'firma',l:'Timbro / firma Gestore',t:'sign'}]},
 {id:'dist',ic:'⛽',title:'Distributori',one:'Distributore',f:[tx('num','N° distributore'),tx('ser','Seriale'),nu('anno','Anno'),
   ch('forn','Fornitore principale',['Gilbarco','Wayne','Tatsuno','Nuovo Pignone','Tokheim','Fimac','Maser','Altra marca'],1),
   {k:'pist',l:'Pistole',t:'grid',r:['SSP','HIQ P (ssp pr.)','GASOLIO','HIQ D (gasolio pr.)','ADBLUE'],c:['Numero','Portata std','Alta portata']},
   ch('tipo','Tipo',['MPD a 3 P','MPD a 4 P','MPD a 6 P','MPD a 8 P','Singolo','Doppio','Combo']),
   yn('pozz','Pozzetto antispandimento'),yn('fless','Flessibile rinforzato'),yn('prep','Collegamento Prepay'),yn('mid','MID/Nazionale'),
   ch('mod','Tipo modello',['Advantage','Euroline','Dimension Plus','Sk 700','MC 100','Global Star','Global Century','Elix','DPC 50','MC 200','Quantium 500','Quantium 510','Quantium 520','NPT 2/3','Altro'],1),COD,NOTE]},
 {id:'serb',ic:'🛢️',title:'Serbatoi',one:'Serbatoio',f:[tx('num','N° progressivo serbatoio'),ch('prod','Prodotto',PROD),tx('cap','Capacità m³ (tipo/modello)'),
   ch('stato','Stato',['Attivo','Non attivo']),ch('par','Tipo parete',['Singola','Doppia']),tx('dinst','Data installazione / fabbricazione'),
   yn('comp','Compartimentato'),yn('leva','Leva interlock'),tx('ord','Ordine n.'),yn('carico','Carico centralizzato'),COD,
   h('Vetrificazione e doppia parete'),yn('vetr','Vetrificazione interna'),nu('avetr','Anno vetrificazione'),yn('dopa','Trasformazione a doppia parete'),nu('adopa','Anno trasformazione'),tx('ditta','Ditta vetrif. / DOPA'),
   h('Passi d\'uomo e pozzetto'),nu('passi','N° passi d\'uomo'),ch('pmat','Materiale pozzetto',MAT,1),ch('ptipo','Tipo pozzetto',POZZ),yn('pcop','Coperchio pozzetto'),
   h('Monitoraggio'),ch('mon','Sistema di monitoraggio',['Manometro su serbatoio','Manometro esterno','A livello di liquido','Centralina ril. perdite']),
   tx('codliv','Cod. etichetta centralina di livello'),tx('codril','Cod. etichetta sist. ril. perdite'),NOTE]},
 {id:'can',ic:'🕳️',title:'Canalette e chiusini',one:'Canalette e chiusini',f:[
   ...[['acc','Accesso'],['usc','Uscita'],['pens','Perimetro pensilina'],['alt','Altro']].flatMap(([k,l])=>[h('Canalette – '+l),yn(k,'Presente'),...(k==='alt'?[tx(k+'d','Descrizione / posizione')]:[]),
     ch(k+'l','Larghezza (cm)',['10','15','20','25','30']),nu(k+'s','Sviluppo (m)'),ch(k+'c','Classe',CLS),ch(k+'st','Stato',STATO)]),
   ...[['b125','B125'],['c250','C250'],['d400','D400'],['palt','Altro (chiusini mandorlato acciaio/alluminio)']].flatMap(([k,l],i)=>[...(i?[]:[h('Passi d\'uomo serbatoio / abbinamenti')]),
     nu(k+'n',`${l} – n°`),ch(k+'st',`${l} – stato`,STATO),tx(k+'no',`${l} – note`)]),NOTE]},
 {id:'pomp',ic:'🌀',title:'Pompe sommerse',one:'Pompa sommersa',f:[tx('serb','Serbatoio n.'),ch('prod','Prodotto',PROD),yn('inst','Installato'),yn('dis','Disinstallato'),
   ch('forn','Fornitore',['Barbero','Red Jacket','Altro'],1),tx('mod','Modello pompa (tipo/modello)'),ch('fuga','Rilevatore fuga',['Elettr.','Mecc.']),NOTE]},
 {id:'bar',ic:'🔩',title:'Impianto meccanico – barillotti',one:'Barillotto',f:[tx('num','Barillotto n.'),ch('prod','Prodotto',PROD),ch('mat','Materiale',MAT,1),ch('ptipo','Tipo pozzetto',POZZ),NOTE]},
 {id:'tub',ic:'🧵',title:'Impianto meccanico – tubazioni',one:'Tubazioni',f:[h('Tubazioni benzina / gasolio'),nu('anno','Anno'),ch('par','Tipo parete',['Singola','Doppia']),
   tx('forn','Fornitore','es. Mannesmann, KPS, UPP, Tokheim, Wolftank, Petrotechnik, Franklin Fuel Systems, Fibrelite, SKM, Dal Magro'),NOTE]},
 {id:'prep',ic:'💳',title:'Pre-Pay',one:'Pre-Pay',f:[tx('num','N° Pre-Pay'),ch('forn','Fornitore',['Gilbarco','Nuovo Pignone','Tokheim','Maser','Altro'],1),ch('sub','Sottomodello',['Master','Slave']),
   tx('anno','Anno costruzione (data produzione)'),tx('matr','Matricola'),tx('mod','Tipo/modello'),tx('lett','Tipo lettore banconote'),yn('gabb','Presenza gabbie'),COD,
   h('Abilitazioni e kit'),yn('ids','Abilitazione IDS'),yn('banc','Abilitazione Bancomat'),yn('cart','Abilitazione Cartissima'),yn('sento','Kit Sento h24'),yn('ai','Kit AI System Management'),tx('antin','Altro kit antintrusione'),
   {k:'pist',l:'Pistole collegate',t:'grid',r:['SSP','GASOLIO','HIQ','HIQ P','HIQ D'],c:['N.']},NOTE]},
 {id:'post',ic:'🖥️',title:'Postpay (computer di stazione)',one:'Postpay',f:[tx('num','N° Postpay'),tx('ser','Seriale'),ch('forn','Fornitore',['Gilbarco','Nuovo Pignone','Maser','Tokheim','Dres. Wayne','Altro'],1),
   tx('anno','Anno costruzione (data produzione)'),ch('ups','UPS',['Interno','Esterno']),ch('mod','Tipo/modello',['Puma Host (QNX)','Puma Pro (PPEU)','Standard Case','Fuel pos','Altro'],1),COD,NOTE]},
 {id:'noil',ic:'🏪',title:'Attività Non Oil',one:'Attività Non Oil',f:[yn('lav','Piazzola lavaggio a mano'),nu('lavmq','Piazzola lavaggio – mq'),yn('shop','Shopping'),nu('shopmq','Shopping – mq'),
   yn('bar','Bar'),nu('barmq','Bar – mq'),yn('off','Officina'),nu('offmq','Officina – mq'),yn('alt','Altra attività'),nu('altmq','Altra attività – mq'),tx('altdes','Altra attività – descrizione'),NOTE]},
 {id:'pubb',ic:'🪧',title:'Attrezzature pubblicitarie',one:'Attrezzature pubblicitarie',f:[h('Insegne'),yn('band','Insegna a bandiera'),yn('ped','Insegna a bandiera a palo centrale (Pedestal)'),yn('t8','Totem da 8 m ADS'),yn('t6','Totem da 6 m ADS'),
   ch('mq','Insegne – mq',['4','5']),ch('tipo','Insegne – tipo',['Vecchia linea a trapezio','Vecchia linea rettangolare','Nuova linea 2014']),COD,
   h('Prezzari – prodotti esposti'),{k:'prez',l:'Prodotti per tipologia di prezzario',t:'grid',r:['A terra','Su palo a bandiera','Su totem','Su palo centrale','Su colonna pensilina','Altro'],c:['SSP','HIQ P','HIQ D','GPL','METANO'],chk:1},
   h('Cartellonistica'),nu('ac','Cartelli A/C – nr'),tx('acc','Cartelli A/C – cod. etichetta'),nu('mono','Monoposter – nr'),tx('monoc','Monoposter – cod. etichetta'),
   nu('pl','Pump leader – nr'),tx('plc','Pump leader – cod. etichetta'),nu('tri','Triposter – nr'),tx('tric','Triposter – cod. etichetta'),
   {k:'fabb',l:'Insegna su fabbricato',t:'multi',o:['Caffè','Shop','Ristorante','Altro']},NOTE]},
 {id:'elet',ic:'⚡',title:'Impianto elettrico',one:'Impianto elettrico',f:[yn('ge','Gruppo elettrogeno'),nu('gekw','Gruppo elettrogeno – kW'),nu('gea','Gruppo elettrogeno – anno'),tx('gec','Gruppo elettrogeno – cod. etichetta'),
   yn('gc','Gruppo continuità / stabilizzatore'),nu('gckw','Gruppo continuità – kW'),tx('gcc','Gruppo continuità – cod. etichetta'),
   nu('pali','Pali illuminazione piazzale – nr'),ch('lamp','Tipologia lampada',['Led','Alogena','Altro']),
   yn('rif','Rifasatore'),tx('rifc','Rifasatore – cod. etichetta'),yn('qe','Quadro elettrico'),ch('comp','Competenza quadro',['Solo oil','Solo non oil','Oil + non oil']),tx('qec','Quadro elettrico – cod. etichetta'),NOTE]},
 {id:'strut',ic:'🏗️',title:'Strutture fisse',one:'Strutture fisse',f:[yn('pens','Pensilina'),nu('pensmq','Pensilina – mq'),nu('col','Numero di colonne'),nu('far','Faretti – nr'),ch('fart','Tipologia faretti',['Led','Alogena','Altro']),
   yn('pensv','Pensilina – linea vita'),yn('chio','Chiosco'),nu('chiomq','Chiosco – mq'),yn('fab','Fabbricato'),nu('fabmq','Fabbricato – mq'),yn('fabv','Fabbricato – linea vita'),nu('piazmq','Piazzale – mq'),NOTE]},
 {id:'minori',ic:'🧰',title:'Altre attrezzature',one:'Altre attrezzature',f:[yn('comp','Compressore'),tx('compcap','Compressore – capacità'),ch('compf','Compressore – fornitore',['Ceccato','Abac','Altro'],1),tx('compc','Compressore – cod. etichetta'),
   yn('ponte','Ponte sollevatore'),yn('pontef','Ponte sollevatore funzionante'),
   yn('cond','Condizionatore'),ch('condt','Condizionatore – tipologia',['Monosplit','Multisplit']),ch('condp','Condizionatore – potenza',['< 12 kW','> 12 kW']),
   tx('gas','Gas refrigerante','es. R-22, R-32, R-410A…'),tx('car','Carica circolante (kg esatti)'),
   h('Quantità'),nu('boll','Bollard'),nu('carr','Carrelli porta olio'),nu('cest','Cestini porta guanti'),nu('colaa','Colonnina A/A'),tx('codq1','Cod. etichetta (bollard / carrelli / cestini / colonnina)'),
   nu('pos','Porta POS'),nu('spr','Spreader'),nu('cass','Cassaforte'),nu('tel','Impianto telefonico / citofonico'),tx('codq2','Cod. etichetta (porta POS / spreader / cassaforte / telefonico)'),
   h('Biscotti'),nu('bself','Biscotti SELF – nr'),nu('bserv','Biscotti SERV – nr'),nu('bids','Biscotti IDS – nr'),NOTE]},
];

const css=`#mBody{padding:12px 12px 0}
#mBody>:last-child{margin-bottom:24px}
#mBody>.mp-nav:last-child{margin-bottom:0}
.mp-card{background:#fff;border-radius:14px;padding:14px;margin-bottom:10px;box-shadow:0 1px 3px rgba(0,0,0,.07)}
.mp-sec{display:flex;align-items:center;gap:12px;width:100%;border:0;background:#fff;border-radius:14px;padding:14px;margin-bottom:8px;box-shadow:0 1px 3px rgba(0,0,0,.07);text-align:left;font:inherit;color:#1B2430}
.mp-sec .i{font-size:22px;width:30px;text-align:center}.mp-sec .t{flex:1;font-weight:700;font-size:15px}.mp-sec .s{font-size:12.5px;color:#667085;font-weight:400;display:block;margin-top:2px}
.mp-sec .n{background:#eef1f6;color:#0D2A4A;border-radius:999px;padding:3px 9px;font-size:12.5px;font-weight:700}.mp-sec .n.ok{background:#e3f1e5;color:#2E7D32}
.mp-top{display:flex;align-items:center;gap:8px;margin:0 0 10px}.mp-top button{border:0;background:#eef0f3;color:#0D2A4A;border-radius:10px;padding:9px 12px;font-weight:600;font-size:14px}
.mp-top h3{margin:0;font-size:17px;flex:1;color:#0D2A4A}
.mp-f{margin:0 0 14px}.mp-f>label{display:block;font-size:13px;font-weight:600;color:#475467;margin-bottom:6px}
.mp-f input[type=text],.mp-f input[type=number],.mp-f textarea{width:100%;box-sizing:border-box;border:1px solid #d0d5dd;border-radius:10px;padding:11px 12px;font-size:16px;background:#fff;color:#1B2430}
.mp-f textarea{min-height:64px;resize:vertical}
.mp-h{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#aa2228;margin:18px 0 10px;border-top:1px solid #e4e7ec;padding-top:12px}
.mp-ch{display:flex;flex-wrap:wrap;gap:7px}.mp-ch button{border:1px solid #d0d5dd;background:#fff;border-radius:999px;padding:9px 13px;font-size:14.5px;color:#1B2430}
.mp-ch button.on{background:#0D2A4A;border-color:#0D2A4A;color:#fff;font-weight:600}
.mp-yn button{min-width:72px}.mp-yn button.on.no{background:#667085;border-color:#667085}
.mp-alt{margin-top:8px}
.mp-grid{width:100%;border-collapse:collapse;font-size:14px}.mp-grid th{font-size:11.5px;color:#667085;font-weight:600;padding:4px 3px;text-align:center}.mp-grid td{padding:3px}
.mp-grid td:first-child{font-weight:600;font-size:13px;padding-right:6px}.mp-grid input{width:100%;box-sizing:border-box;border:1px solid #d0d5dd;border-radius:8px;padding:8px 4px;font-size:16px;text-align:center}
.mp-grid button{width:100%;border:1px solid #d0d5dd;background:#fff;border-radius:8px;padding:8px 0;font-size:15px}.mp-grid button.on{background:#0D2A4A;color:#fff;border-color:#0D2A4A}
.mp-inst{display:flex;align-items:center;gap:10px;background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:8px;box-shadow:0 1px 3px rgba(0,0,0,.07)}
.mp-inst .t{flex:1;font-weight:700}.mp-inst .s{display:block;font-weight:400;font-size:12.5px;color:#667085}
.mp-inst button{border:0;background:#eef0f3;border-radius:10px;padding:9px 12px;font-weight:600;color:#0D2A4A}
.mp-add{width:100%;border:2px dashed #b9c0cc;background:transparent;border-radius:12px;padding:14px;font-weight:700;color:#0D2A4A;font-size:15px}
.mp-btn{width:100%;border:0;border-radius:12px;padding:15px;font-weight:700;font-size:15.5px;margin-top:8px}
.mp-btn.p{background:#0D2A4A;color:#fff}.mp-btn.a{background:#F2A900;color:#0D2A4A}.mp-btn.s{background:#eef0f3;color:#0D2A4A}.mp-btn.d{background:transparent;color:#C62828;font-weight:600;font-size:14px}
.mp-sig{border:1px dashed #98a2b3;border-radius:10px;background:#fafbfc;width:100%;height:150px;touch-action:none;display:block}
.mp-row{display:flex;gap:8px}.mp-row .mp-btn{flex:1}
.mp-note{font-size:13px;color:#667085;line-height:1.45}
.mp-nav{position:sticky;bottom:0;display:flex;gap:8px;padding:10px 0 calc(6px + env(safe-area-inset-bottom));background:linear-gradient(rgba(245,246,248,0),#f5f6f8 30%)}
.mp-nav button{flex:1;border:0;border-radius:14px;padding:15px 0;font-size:22px;font-weight:800;background:#0D2A4A;color:#fff}
.mp-nav button.plus{background:#F2A900;color:#0D2A4A;flex:0 0 84px}.mp-nav button:disabled{opacity:.35}
.mp-step{font-size:12.5px;color:#667085;margin:-4px 0 10px}
.mp-ph{display:grid;margin-top:2px;grid-template-columns:repeat(3,1fr);gap:8px}.mp-ph:empty{display:none}
.mp-ph div{position:relative;aspect-ratio:4/3;border-radius:10px;overflow:hidden;background:#eef0f3}.mp-ph img{width:100%;height:100%;object-fit:cover;display:block}
.mp-ph button{position:absolute;top:4px;right:4px;width:28px;height:28px;border-radius:50%;border:0;background:rgba(13,42,74,.85);color:#fff;font-size:17px;line-height:1}
.mp-del{border:0;background:transparent;color:#C62828;font-weight:600;font-size:14px;padding:10px 0;width:100%}`;

let C=null, D=null, KEY='', root=null, view={s:null,i:-1};
// ---------- foto dei cespiti: IndexedDB (le bozze di testo restano in localStorage) ----------
let fdb=null;
function fOpen(){ return fdb?Promise.resolve(fdb):new Promise((ok,ko)=>{ const r=indexedDB.open('ps_mappa_foto',1); r.onupgradeneeded=()=>r.result.createObjectStore('f'); r.onsuccess=()=>ok(fdb=r.result); r.onerror=()=>ko(r.error); }); }
async function fTx(mode,fn){ const db=await fOpen(); return new Promise((ok,ko)=>{ const t=db.transaction('f',mode), st=t.objectStore('f'); const r=fn(st); t.oncomplete=()=>ok(r&&r.result); t.onerror=()=>ko(t.error); }); }
const fPut=(k,b)=>fTx('readwrite',st=>st.put(b,k)), fGet=k=>fTx('readonly',st=>st.get(k)), fDel=k=>fTx('readwrite',st=>st.delete(k)).catch(()=>{});
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
async function shrinkPh(b){ let im; try{ im=await createImageBitmap(b,{imageOrientation:'from-image'}); }catch(_){ im=await createImageBitmap(b); }
  const k=Math.min(1,1280/Math.max(im.width,im.height)), c=document.createElement('canvas'); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height); if(im.close) im.close(); return new Promise(r=>c.toBlob(r,'image/jpeg',.75)); }
function dropPhotos(o){ for(const k of (o&&o._ph)||[]) fDel(k); }
const $e=(t,a={},...k)=>{ const e=document.createElement(t); for(const [x,v] of Object.entries(a)){ if(x==='on') for(const [ev,fn] of Object.entries(v)) e.addEventListener(ev,fn); else if(x==='html') e.innerHTML=v; else if(v!==undefined&&v!==null&&v!==false) e.setAttribute(x,v===true?'':v); } for(const c of k.flat()) if(c!=null) e.append(c.nodeType?c:document.createTextNode(c)); return e; };
const save=()=>{ D.upd=Date.now(); try{ localStorage.setItem(KEY,JSON.stringify(D)); }catch(_){ if(window.toast) toast('⚠️ Memoria piena: bozza non salvata',3000); } };
const secOf=id=>SEC.find(s=>s.id===id);
const filled=o=>o&&Object.entries(o).some(([k,v])=>k!=='firma'&&v!==''&&v!=null&&!(typeof v==='object'&&!Object.values(v).some(x=>x!==''&&x!=null&&!(typeof x==='object'&&!Object.values(x).some(y=>y)))));

function parseAddr(a){ const s=String(a||'').replace(/^\d+\s/,''); const m=s.match(/^(.*?)\s*\((\d{5})?\s*([A-Z]{2})\)\s*(.*)$/); return m?{loc:`${m[2]?m[2]+' ':''}${m[1]} (${m[3]})`,ind:m[4]}:{loc:'',ind:s}; }
function today(){ const d=new Date(); return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`; }
function prefill(){ const a=parseAddr(C.addr), F=D.front;
  const P={soc:C.soc||'Q8',pv:C.pv,ind:a.ind,loc:a.loc,gest:C.gestore||'',tel:C.tel||'',oper:C.user||'',data:today()};
  for(const [k,v] of Object.entries(P)) if(F[k]==null||F[k]==='') F[k]=v; }

// Passi della procedura: frontespizio, poi ogni cespite di ogni scheda (almeno uno per scheda)
function steps(){ const L=[{s:'front',i:0}]; for(const x of SEC.slice(1)){ const A=D.rep[x.id]=D.rep[x.id]||[]; if(!A.length) A.push({}); A.forEach((_,i)=>L.push({s:x.id,i})); } return L; }
function render(){ root.innerHTML=''; if(view.s==null) home(); else form(); const pl=root.closest('.list')||root; pl.scrollTop=0; }
function go(n){ const L=steps(); view=(n<0||n>=L.length)?{s:null,i:-1}:L[n]; render(); }
function cur(){ return steps().findIndex(x=>x.s===view.s&&x.i===view.i); }

function home(){
  const L=steps();
  root.append($e('div',{class:'mp-card'},$e('div',{class:'mp-note',html:`Censimento dei cespiti con impatto economico sul contratto di manutenzione. Si procede una scheda alla volta con <b>←</b> e <b>→</b>; con <b>＋</b> si aggiunge un altro cespite dello stesso tipo (es. un secondo distributore). I dati restano salvati su questo telefono finché non invii. Il PDF (una pagina per cespite) va nella cartella <b>DCIM</b> del PV.`})));
  const started=L.some((x,i)=>i>0&&filled(D.rep[x.s][x.i]));
  root.append($e('button',{class:'mp-btn p',style:'margin:0 0 12px',on:{click:()=>go(0)}},started?'▶ Riprendi il rilievo':'▶ Inizia il rilievo'));
  for(const x of SEC){ const A=x.id==='front'?[D.front]:D.rep[x.id]; const nf=A.filter(o=>filled(o)).length;
    const sub=x.id==='front'?`PV ${C.pv} · ${D.front.gest||'gestore da indicare'}`:(nf?`${nf} ${nf===1?'cespite compilato':'cespiti compilati'}`:'da compilare');
    const first=L.findIndex(st=>st.s===x.id);
    root.append($e('button',{class:'mp-sec',on:{click:()=>go(first)}},$e('span',{class:'i'},x.ic),$e('span',{class:'t'},x.title,$e('span',{class:'s'},sub)),
      x.id!=='front'?$e('span',{class:'n'+(nf?' ok':'')},String(nf)):(filled(D.front)?$e('span',{class:'n ok'},'✓'):null),$e('span',{style:'color:#98a2b3'},'›'))); }
  root.append($e('button',{class:'mp-btn a',on:{click:()=>send()}},'📤 Genera PDF e invia in DCIM'));
  root.append($e('button',{class:'mp-btn s',on:{click:()=>preview()}},'👁 Anteprima PDF'));
  root.append($e('div',{class:'mp-note',style:'margin-top:10px'},`File: ${fname()}` + (D.sent?` · ultimo invio ${new Date(D.sent).toLocaleString('it-IT')}`:'')));
  root.append($e('button',{class:'mp-btn d',on:{click:()=>{ if(confirm('Cancellare tutti i dati e le foto del rilievo di questo PV?')){ Object.values(D.rep).flat().forEach(dropPhotos); localStorage.removeItem(KEY); load(); render(); } }}},'🗑 Svuota rilievo'));
}

function form(){
  const s=secOf(view.s), L=steps(), n=cur(), A=s.id==='front'?null:D.rep[s.id], o=A?A[view.i]:D.front;
  const tot=A?A.length:1, name=A?(tot>1?`${s.one} ${view.i+1} di ${tot}`:s.one):s.title;
  root.append($e('div',{class:'mp-top'},$e('button',{on:{click:()=>{ view={s:null,i:-1}; render(); }}},'☰ Schede'),$e('h3',{},`${s.ic} ${name}`)));
  root.append($e('div',{class:'mp-step'},`${s.title} · scheda ${n+1} di ${L.length}`));
  const card=$e('div',{class:'mp-card'}); root.append(card);
  for(const f of s.f) card.append(field(f,o));
  if(A) root.append(photoBlock(s,o,name));
  if(A&&(tot>1||filled(o))) root.append($e('button',{class:'mp-del',on:{click:()=>{ if(!confirm(`Eliminare ${name.toLowerCase()}?`)) return; dropPhotos(A[view.i]); A.splice(view.i,1); if(!A.length) A.push({}); save(); view={s:s.id,i:Math.min(view.i,A.length-1)}; render(); }}},'🗑 Elimina questo cespite'));
  root.append($e('div',{class:'mp-nav'},
    $e('button',{'aria-label':'Indietro',title:'Indietro',on:{click:()=>go(n-1)}},'←'),
    $e('button',{class:'plus','aria-label':'Nuovo cespite',title:A?`Nuovo cespite: altro ${s.one.toLowerCase()}`:'Il frontespizio è unico',disabled:!A,on:{click:()=>{ A.splice(view.i+1,0,{}); save(); view={s:s.id,i:view.i+1}; render(); if(window.toast) toast(`＋ Nuovo cespite: ${s.one} ${view.i+1}`,1800); }}},'＋'),
    $e('button',{'aria-label':n===L.length-1?'Fine':'Avanti',title:n===L.length-1?'Fine: riepilogo e invio':'Avanti',on:{click:()=>go(n+1)}},n===L.length-1?'✓':'→')));
}

function photoBlock(s,o,name){
  o._ph=o._ph||[]; const box=$e('div',{class:'mp-ph'}); const urls=[];
  const paint=async()=>{ urls.forEach(u=>URL.revokeObjectURL(u)); urls.length=0; box.innerHTML='';
    for(const k of o._ph){ let b=null; try{ b=await fGet(k); }catch(_){} const u=b?URL.createObjectURL(b):''; if(u) urls.push(u);
      box.append($e('div',{},b?$e('img',{src:u,alt:''}):$e('span',{},'?'),$e('button',{type:'button','aria-label':'Elimina foto',on:{click:()=>{ o._ph=o._ph.filter(x=>x!==k); fDel(k); save(); paint(); }}},'×'))); } };
  const add=async b=>{ try{ const r=await shrinkPh(b); const k=`${C.pv}:${s.id}:${uid()}`; await fPut(k,r); o._ph.push(k); save(); paint(); }catch(e){ if(window.toast) toast('⚠️ Foto non salvata: '+e.message,3000); } };
  const card=$e('div',{class:'mp-card'},$e('div',{class:'mp-f'},$e('label',{},`📷 Foto ${name.toLowerCase()} (nel PDF come miniature)`)),box,
    $e('button',{type:'button',class:'mp-btn s',style:'margin-top:10px',on:{click:()=>{ if(C.camera) C.camera(`${s.ic} ${name} · foto`,add); }}},'📷 Scatta foto'));
  paint(); return card; }

function field(f,o){
  if(f.t==='h') return $e('div',{class:'mp-h'},f.l);
  const w=$e('div',{class:'mp-f'},$e('label',{},f.l)); const set=v=>{ o[f.k]=v; save(); };
  if(f.t==='text'||f.t==='num') w.append($e('input',{type:'text',inputmode:f.t==='num'?'decimal':null,value:o[f.k]??'',placeholder:f.ph||'',on:{input:e=>set(e.target.value.trim())}}));
  else if(f.t==='area') w.append($e('textarea',{on:{input:e=>set(e.target.value)}},o[f.k]||''));
  else if(f.t==='yn'||f.t==='ch'){ const opts=f.t==='yn'?['Sì','No']:f.o; const box=$e('div',{class:'mp-ch'+(f.t==='yn'?' mp-yn':'')});
    const alt=f.alt?$e('input',{type:'text',class:'mp-alt',placeholder:'Specificare',value:o[f.k+'_s']||'',on:{input:e=>{ o[f.k+'_s']=e.target.value.trim(); save(); }}}):null;
    const paint=()=>{ [...box.children].forEach(b=>b.classList.toggle('on',b.textContent===o[f.k])); if(alt) alt.style.display=(o[f.k]===opts[opts.length-1])?'':'none'; };
    for(const op of opts) box.append($e('button',{type:'button',class:op==='No'?'no':null,on:{click:()=>{ set(o[f.k]===op?'':op); paint(); }}},op));
    w.append(box); if(alt) w.append(alt); paint(); }
  else if(f.t==='multi'){ const cur=new Set(o[f.k]||[]); const box=$e('div',{class:'mp-ch'});
    for(const op of f.o){ const b=$e('button',{type:'button',class:cur.has(op)?'on':null,on:{click:()=>{ cur.has(op)?cur.delete(op):cur.add(op); b.classList.toggle('on',cur.has(op)); set([...cur]); }}},op); box.append(b); }
    w.append(box); }
  else if(f.t==='grid'){ const g=o[f.k]=o[f.k]||{}; const t=$e('table',{class:'mp-grid'}); t.append($e('tr',{},$e('th'),...f.c.map(c=>$e('th',{},c))));
    for(const r of f.r){ const row=g[r]=g[r]||{}; t.append($e('tr',{},$e('td',{},r),...f.c.map(c=>$e('td',{}, f.chk
      ? (b=>b)($e('button',{type:'button',class:row[c]?'on':null,on:{click:e=>{ row[c]=!row[c]; e.target.classList.toggle('on',row[c]); save(); }}},'✓'))
      : $e('input',{type:'text',inputmode:'numeric',value:row[c]??'',on:{input:e=>{ row[c]=e.target.value.trim(); save(); }}}))))); }
    w.append(t); }
  else if(f.t==='sign') w.append(sigPad(o,f.k));
  return w;
}

function sigPad(o,k){
  const wrap=$e('div'); const cv=$e('canvas',{class:'mp-sig'}); const img=o[k]?$e('img',{src:o[k],style:'max-width:100%;height:120px;object-fit:contain;display:block;border:1px solid #e4e7ec;border-radius:10px;background:#fff'}):null;
  let x=null,drawn=false;
  const setup=()=>{ const r=cv.getBoundingClientRect(), d=window.devicePixelRatio||1; cv.width=r.width*d; cv.height=r.height*d; x=cv.getContext('2d'); x.scale(d,d); x.lineWidth=2.2; x.lineCap='round'; x.lineJoin='round'; x.strokeStyle='#0d1b2a'; };
  let last=null; const P=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
  cv.addEventListener('pointerdown',e=>{ if(!x) setup(); cv.setPointerCapture(e.pointerId); last=P(e); });
  cv.addEventListener('pointermove',e=>{ if(!last) return; const p=P(e); x.beginPath(); x.moveTo(...last); x.lineTo(...p); x.stroke(); last=p; drawn=true; });
  const end=()=>{ if(last&&drawn){ o[k]=cv.toDataURL('image/png'); save(); } last=null; };
  cv.addEventListener('pointerup',end); cv.addEventListener('pointercancel',end);
  const clr=$e('button',{type:'button',class:'mp-btn s',style:'margin-top:6px;padding:10px',on:{click:()=>{ o[k]=''; save(); if(img) img.remove(); cv.style.display=''; if(x){ x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,cv.width,cv.height); x=null; } drawn=false; }}},'Cancella firma');
  if(img){ cv.style.display='none'; wrap.append(img); }
  wrap.append(cv,clr); return wrap;
}

// ---------- PDF ----------
function loadLib(){ if(window.PDFLib) return Promise.resolve(); return new Promise((ok,ko)=>{ const s=document.createElement('script'); s.src=PDFLIB; s.onload=ok; s.onerror=()=>ko(new Error('libreria PDF non disponibile: serve la rete')); document.head.appendChild(s); }); }
const WIN=/[^\x20-\x7E\xA0-\xFF’‘“”–—€•…]/g;
const safe=t=>String(t??'').replace(/[³]/g,'3').replace(/\t/g,' ').replace(WIN,'?');
function val(f,o){ const v=o[f.k];
  if(f.t==='ch'||f.t==='yn') return v?(f.alt&&v===f.o[f.o.length-1]&&o[f.k+'_s']?`${v}: ${o[f.k+'_s']}`:v):'';
  if(f.t==='multi') return (v||[]).join(', ');
  if(f.t==='grid'){ if(!v) return ''; return f.r.map(r=>{ const row=v[r]||{}; if(f.chk){ const p=f.c.filter(c=>row[c]); return p.length?`${r}: ${p.join(', ')}`:''; }
      const p=f.c.map(c=>row[c]?`${f.c.length>1?c+' ':''}${row[c]}`:'').filter(Boolean); return p.length?`${r}: ${p.join(' · ')}`:''; }).filter(Boolean).join('\n'); }
  return v==null?'':String(v); }
function fname(){ const d=new Date(); const y=String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0'); return `${C.pv}.${y}_MAPPAPV_${C.code}.pdf`; }

async function buildPdf(){
  await loadLib(); const L=window.PDFLib, doc=await L.PDFDocument.create();
  const H=await doc.embedFont(L.StandardFonts.Helvetica), HB=await doc.embedFont(L.StandardFonts.HelveticaBold);
  const logo=await doc.embedPng(await fetch(LOGO).then(r=>r.arrayBuffer()));
  const RED=L.rgb(170/255,34/255,40/255), BLK=L.rgb(0,0,0), GRY=L.rgb(.4,.4,.4), LIN=L.rgb(.78,.78,.78), mm=v=>v*72/25.4;
  const W=595.28, Hh=841.89, ML=mm(25), MR=mm(20), CW=W-ML-MR, LBW=CW*0.4;
  doc.setTitle(`Scheda rilevamento attrezzature P.V. ${C.pv}`); doc.setAuthor('argelato srl'); doc.setCreator('PhotoSurvey'); doc.setProducer('PhotoSurvey');
  const pages=[];
  const wrap=(t,font,size,w)=>{ const out=[]; for(const para of safe(t).split('\n')){ let line=''; for(const word of para.split(/\s+/)){ const tryL=line?line+' '+word:word;
      if(font.widthOfTextAtSize(tryL,size)<=w) line=tryL; else { if(line) out.push(line); let wd=word; while(font.widthOfTextAtSize(wd,size)>w){ let i=wd.length; while(i>1&&font.widthOfTextAtSize(wd.slice(0,i),size)>w) i--; out.push(wd.slice(0,i)); wd=wd.slice(i); } line=wd; } } out.push(line); } return out; };
  const newPage=(title,sub)=>{ const p=doc.addPage([W,Hh]); pages.push(p);
    const lh=mm(21); p.drawImage(logo,{x:mm(19),y:Hh-mm(13)-lh,width:lh,height:lh});
    p.drawText('SCHEDA RILEVAMENTO ATTREZZATURE P.V.',{x:ML+mm(22),y:Hh-mm(22),size:8.5,font:HB,color:RED});
    p.drawText(safe(`PV ${C.pv} · ${C.soc||'Q8'} · ${parseAddr(C.addr).loc}`),{x:ML+mm(22),y:Hh-mm(27.5),size:8.5,font:H,color:GRY});
    p.drawLine({start:{x:ML,y:Hh-mm(37)},end:{x:W-MR,y:Hh-mm(37)},thickness:.8,color:RED});
    p.drawText(safe(title),{x:ML,y:Hh-mm(47),size:15,font:HB,color:BLK});
    if(sub) p.drawText(safe(sub),{x:ML,y:Hh-mm(53),size:9,font:H,color:GRY});
    // piè di pagina con dati societari
    const f1='argelato srl · Via Elio Vittorini, 129 · 00144 Roma · Tel. +39 06 5408818 · Fax +39 06 59633280';
    const f2='C.C.I.A.A. 455580 · Trib. Roma 1849/80 · P.IVA 01286241003 · C.F. 04662230582 · info@argelato.com';
    p.drawLine({start:{x:ML,y:mm(22)},end:{x:W-MR,y:mm(22)},thickness:.5,color:LIN});
    p.drawText(f1,{x:ML,y:mm(17),size:6.8,font:H,color:GRY}); p.drawText(f2,{x:ML,y:mm(13.5),size:6.8,font:H,color:GRY});
    return {p,y:Hh-mm(sub?61:57)}; };
  const sheet=(title,sub,s,o)=>{ let {p,y}=newPage(title,sub); const bottom=mm(30);
    for(const f of s.f){
      if(f.t==='h'){ if(y-28<bottom) ({p,y}=newPage(title+' (segue)',sub)); y-=8; p.drawText(safe(f.l.toUpperCase()),{x:ML,y:y-9,size:8,font:HB,color:RED}); y-=16; continue; }
      if(f.t==='sign'){ const need=mm(32); if(y-need<bottom) ({p,y}=newPage(title+' (segue)',sub));
        p.drawText(safe(f.l),{x:ML,y:y-11,size:8.5,font:H,color:GRY}); p.drawRectangle({x:ML+LBW,y:y-need+mm(2),width:CW-LBW,height:need-mm(4),borderColor:LIN,borderWidth:.6});
        if(o[f.k]) { try{ const im=sigOf(f,o); if(im){ const r=Math.min((CW-LBW-8)/im.width,(need-mm(6))/im.height); p.drawImage(im,{x:ML+LBW+4,y:y-need+mm(3),width:im.width*r,height:im.height*r}); } }catch(_){} }
        y-=need; p.drawLine({start:{x:ML,y},end:{x:W-MR,y},thickness:.4,color:LIN}); continue; }
      const lab=wrap(f.l,H,8.5,LBW-8), v=val(f,o), vl=wrap(v||'—',v?HB:H,10,CW-LBW-4);
      const rh=Math.max(lab.length*11,vl.length*12.5)+9; if(y-rh<bottom) ({p,y}=newPage(title+' (segue)',sub));
      lab.forEach((t,i)=>p.drawText(t,{x:ML,y:y-12-i*11,size:8.5,font:H,color:GRY}));
      vl.forEach((t,i)=>p.drawText(t,{x:ML+LBW,y:y-12.5-i*12.5,size:10,font:v?HB:H,color:v?BLK:LIN}));
      y-=rh; p.drawLine({start:{x:ML,y},end:{x:W-MR,y},thickness:.4,color:LIN}); }
    const ph=(o._ph||[]).map(k=>phImgs.get(k)).filter(Boolean);
    if(ph.length){ const gap=mm(3), cw=(CW-2*gap)/3, chh=cw*0.75;
      if(y-24-chh<bottom) ({p,y}=newPage(title+' (segue)',sub)); y-=8; p.drawText('FOTO',{x:ML,y:y-9,size:8,font:HB,color:RED}); y-=16;
      ph.forEach((im,i)=>{ const col=i%3; if(col===0&&i>0) y-=chh+gap; if(col===0&&y-chh<bottom) ({p,y}=newPage(title+' (segue)',sub));
        const r=Math.min(cw/im.width,chh/im.height), w=im.width*r, hh=im.height*r, x0=ML+col*(cw+gap);
        p.drawRectangle({x:x0,y:y-chh,width:cw,height:chh,color:L.rgb(.96,.96,.96)}); p.drawImage(im,{x:x0+(cw-w)/2,y:y-chh+(chh-hh)/2,width:w,height:hh}); });
      y-=chh; }
  };
  const sigImgs=new Map(); const sigOf=(f,o)=>sigImgs.get(o[f.k]); const phImgs=new Map();
  for(const o of Object.values(D.rep).flat()) if(filled(o)) for(const k of o._ph||[]){ try{ const b=await fGet(k); if(b) phImgs.set(k,await doc.embedJpg(new Uint8Array(await b.arrayBuffer()))); }catch(_){} }
  if(D.front.firma) try{ sigImgs.set(D.front.firma,await doc.embedPng(await fetch(D.front.firma).then(r=>r.arrayBuffer()))); }catch(_){}
  sheet('Frontespizio','Scheda rilevamento attrezzature P.V.',secOf('front'),D.front);
  for(const s of SEC.slice(1)){
    const A=(D.rep[s.id]||[]).filter(o=>filled(o)); A.forEach((o,i)=>sheet(A.length>1?`${s.one} ${i+1}`:s.one,s.title,s,o)); }
  pages.forEach((p,i)=>{ const t=`Pagina ${i+1} di ${pages.length}`; p.drawText(t,{x:W-MR-H.widthOfTextAtSize(t,7),y:mm(9),size:7,font:H,color:GRY}); });
  return new Blob([await doc.save()],{type:'application/pdf'});
}
async function preview(){ try{ if(window.toast) toast('📄 Preparo il PDF…',1500); const b=await buildPdf(); const u=URL.createObjectURL(b); const a=document.createElement('a'); a.href=u; a.target='_blank'; a.rel='noopener'; a.download=fname(); document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),60000); }
  catch(e){ if(window.toast) toast('⚠️ PDF non creato: '+e.message,4000); } }
async function send(){ const n=SEC.slice(1).reduce((a,s)=>a+(D.rep[s.id]||[]).filter(o=>filled(o)).length,0);
  if(!n){ if(window.toast) toast('Compila almeno una scheda oltre al frontespizio',3000); return; }
  if(!D.front.firma&&!confirm('Manca la firma del gestore nel frontespizio. Inviare comunque?')) return;
  try{ const b=await buildPdf(); await C.send(b,fname()); D.sent=Date.now(); save(); render(); }
  catch(e){ if(window.toast) toast('⚠️ PDF non creato: '+e.message,4000); } }

function load(){ KEY='ps_mappa_'+C.pv; try{ D=JSON.parse(localStorage.getItem(KEY)||'null'); }catch(_){ D=null; } if(!D||!D.front) D={front:{},rep:{},sing:{}}; D.rep=D.rep||{}; for(const [k,v] of Object.entries(D.sing||{})) if(!D.rep[k]&&v) D.rep[k]=[v]; delete D.sing; prefill(); save(); }
function open(el,ctx){ if(!document.getElementById('mpCss')){ const s=document.createElement('style'); s.id='mpCss'; s.textContent=css; document.head.append(s); }
  C=ctx; root=el; view={s:null,i:-1}; load(); render(); }
function back(){ if(view.s==null) return false; view={s:null,i:-1}; render(); return true; }
window.Mappa={open,back,buildPdf:()=>buildPdf(),fname:()=>fname()};
})();
