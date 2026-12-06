const fs=require('fs');const {chromium}=require('playwright');process.chdir(__dirname);
const W=JSON.parse(fs.readFileSync('wordmark_paths.json'));
const ic=f=>fs.readFileSync(`../final/${f}.svg`,'utf8').replace(/^<svg[^>]*>|<\/svg>$/g,'');
const ICON={color:ic('biniyog_icon_color'),dark:ic('biniyog_icon_for_dark_bg'),mono:ic('biniyog_icon_mono')};
const IB={x:89,y:180,w:846,h:755};// icon visual bbox in 1024 space
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.setContent(`<svg xmlns="http://www.w3.org/2000/svg"><g id="t">${W.paths}</g></svg>`);
const T=await p.evaluate(()=>{const r=document.getElementById('t').getBBox();return{x:r.x,y:r.y,w:r.width,h:r.height}});
const build=(variant,txt,layout)=>{
 const iconH=layout==='h'?T.h*1.45:T.h*2.1, s=iconH/IB.h, iw=IB.w*s;
 let body,VW,VH;const pad=T.h*0.35;
 if(layout==='h'){const gap=iconH*0.2;VW=pad*2+iw+gap+T.w;VH=pad*2+iconH;
  const ty=pad+iconH*0.56-(T.y+T.h/2);
  body=`<g transform="translate(${pad-IB.x*s} ${pad-IB.y*s}) scale(${s})">${ICON[variant]}</g><g fill="${txt}" transform="translate(${pad+iw+gap-T.x} ${ty})">${W.paths}</g>`;}
 else{const gap=T.h*0.35;VW=pad*2+Math.max(iw,T.w);VH=pad*2+iconH+gap+T.h;
  body=`<g transform="translate(${VW/2-iw/2-IB.x*s} ${pad-IB.y*s}) scale(${s})">${ICON[variant]}</g><g fill="${txt}" transform="translate(${VW/2-T.w/2-T.x} ${pad+iconH+gap-T.y})">${W.paths}</g>`;}
 return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VW.toFixed(1)} ${VH.toFixed(1)}">${body}</svg>`,VW,VH};};
const V={
 'biniyog_logo_horizontal':['color','#0A1F44','h'],
 'biniyog_logo_horizontal_dark_bg':['dark','#FFFFFF','h'],
 'biniyog_logo_horizontal_mono':['mono','#0A1F44','h'],
 'biniyog_logo_stacked':['color','#0A1F44','v'],
 'biniyog_logo_stacked_dark_bg':['dark','#FFFFFF','v'],
};
const out={};
for(const[k,a] of Object.entries(V)){const o=build(...a);out[k]=o;fs.writeFileSync(k+'.svg',o.svg);
 const wpx=a[2]==='h'?3000:2000,hpx=Math.round(wpx*o.VH/o.VW);
 await p.setViewportSize({width:wpx,height:hpx});
 await p.setContent(`<body style="margin:0;background:transparent">${o.svg.replace('<svg ',`<svg width="${wpx}" height="${hpx}" `)}</body>`);
 await p.screenshot({path:k+'.png',omitBackground:true});}
// preview board (uniquify ids)
const u=(s,i)=>s.replace(/id="(\w+)"/g,`id="z${i}$1"`).replace(/url\(#(\w+)\)/g,`url(#z${i}$1)`);
const tile=(bg,k,w,i)=>`<div style="background:${bg};border-radius:20px;padding:50px;display:flex;align-items:center;justify-content:center">${u(out[k].svg,i).replace('<svg ',`<svg width="${w}" `)}</div>`;
await p.setViewportSize({width:1600,height:600});
await p.setContent(`<body style="margin:0;padding:40px;background:#E9EBEF;display:grid;grid-template-columns:1fr 1fr;gap:28px">
${tile('#fff','biniyog_logo_horizontal',620,1)}${tile('#0A1F44','biniyog_logo_horizontal_dark_bg',620,2)}
${tile('#F4F1EA','biniyog_logo_horizontal_mono',620,3)}${tile('#fff','biniyog_logo_horizontal',300,4)}
${tile('#fff','biniyog_logo_stacked',340,5)}${tile('#0A1F44','biniyog_logo_stacked_dark_bg',340,6)}</body>`);
await p.screenshot({path:'preview.png',fullPage:true});await b.close();})();
