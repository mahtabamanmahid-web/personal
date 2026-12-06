const fs=require('fs');const {chromium}=require('playwright');process.chdir(__dirname);
const r=390,a=40*Math.PI/180,tx=(512-r*Math.sin(a)).toFixed(1),ty=(512-r*Math.cos(a)).toFixed(1),tx2=(1024-tx).toFixed(1);
const mark=(ringA,ringB,leafA,leafB,seed,cut,p)=>`<defs>
<linearGradient id="${p}r" gradientUnits="userSpaceOnUse" x1="0" y1="905" x2="0" y2="200"><stop offset="0" stop-color="${ringA}"/><stop offset="1" stop-color="${ringB}"/></linearGradient>
<linearGradient id="${p}l" gradientUnits="userSpaceOnUse" x1="415" y1="620" x2="705" y2="330"><stop offset="0" stop-color="${leafA}"/><stop offset="1" stop-color="${leafB}"/></linearGradient>
<mask id="${p}m"><rect width="1024" height="1024" fill="#fff"/><path d="M482 553 L622 413 M540 405 L630 405 L630 495" stroke="#000" stroke-width="36" stroke-linecap="round" stroke-linejoin="round" fill="none"/></mask></defs>
<path d="M500 901.8 A${r} ${r} 0 0 1 ${tx} ${ty}" stroke="url(#${p}r)" stroke-width="66" stroke-linecap="round" fill="none"/>
<path d="M524 901.8 A${r} ${r} 0 0 0 ${tx2} ${ty}" stroke="url(#${p}r)" stroke-width="66" stroke-linecap="round" fill="none"/>
<path d="M415 620 A290 290 0 0 1 705 330 A290 290 0 0 1 415 620Z" fill="url(#${p}l)" mask="url(#${p}m)"/>
<circle cx="365" cy="672" r="46" fill="${seed}"/>`;
const V={
 color: mark('#1E3A8A','#38BDF8','#15803D','#84CC16','#C8A15A','','c'),
 white: mark('#60A5FA','#BAE6FD','#22C55E','#BEF264','#E9C77E','','w'),
 mono:  mark('#0A1F44','#0A1F44','#0A1F44','#0A1F44','#0A1F44','','n'),
};
const svg=(b,w=1024,bg='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="${w}" height="${w}">${bg}${b}</svg>`;
const appbg=`<rect width="1024" height="1024" rx="224" fill="#0A1F44"/>`;
const app=`<g transform="translate(512 512) scale(.74) translate(-512 -512)">${V.white.replace(/id="w/g,'id="a').replace(/#w/g,'#a')}</g>`;
const files={'biniyog_icon_color':svg(V.color),'biniyog_icon_for_dark_bg':svg(V.white),'biniyog_icon_mono':svg(V.mono),'biniyog_app_icon':svg(app,1024,appbg)};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1024,height:1024}});
for(const[k,s] of Object.entries(files)){fs.writeFileSync(k+'.svg',s);await p.setContent(`<body style="margin:0;background:transparent">${s}</body>`);await p.screenshot({path:k+'.png',omitBackground:true});}
for(const z of [512,256,128,64]){await p.setViewportSize({width:z,height:z});await p.setContent(`<body style="margin:0;background:transparent">${svg(V.color,z)}</body>`);await p.screenshot({path:`biniyog_icon_color_${z}.png`,omitBackground:true});}
const t=(bg,s)=>`<div style="width:340px;height:340px;border-radius:20px;background:${bg};display:flex;align-items:center;justify-content:center">${s}</div>`;
await p.setViewportSize({width:1500,height:640});
await p.setContent(`<body style="margin:0;padding:40px;background:#E9EBEF;font-family:Arial;display:grid;grid-template-columns:repeat(4,340px);grid-auto-rows:min-content;gap:24px">
${t('#fff',svg(V.color,300))}${t('#0A1F44',svg(V.white.replace(/id="w/g,'id="q').replace(/#w/g,'#q'),300))}${t('#F4F1EA',svg(V.mono.replace(/id="n/g,'id="o').replace(/#n/g,'#o'),300))}${t('#E9EBEF',svg(app.replace(/id="a/g,'id="z').replace(/#a/g,'#z'),300,appbg))}
<div style="grid-column:span 4;display:flex;gap:40px;align-items:flex-end;background:#fff;border-radius:20px;padding:30px">${[128,64,48,32,16].map(z=>svg(V.color.replace(/id="c/g,'id="s'+z).replace(/#c/g,'#s'+z),z)).join('')}<span style="font-size:22px;color:#556">128 · 64 · 48 · 32 · 16 px</span></div></body>`);
await p.screenshot({path:'preview.png',fullPage:true});await b.close();})();
