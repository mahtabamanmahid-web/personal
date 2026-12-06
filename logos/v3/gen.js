const fs=require('fs');const {chromium}=require('playwright');process.chdir(__dirname);
const lg=(id,a,b,x1=0,y1=1,x2=0,y2=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const BLUE1='#1E3A8A',BLUE2='#38BDF8',G1='#15803D',G2='#84CC16',SEED='#C8A15A';
const handL='M500 880 C330 850 215 660 228 400 C262 470 300 590 380 680 C420 725 460 755 500 772 Z';
const hands=f=>`<path d="${handL}" fill="${f}"/><path d="${handL}" fill="${f}" transform="translate(1024 0) scale(-1 1)"/>`;
const leaf=(x1,y1,x2,y2,r,f)=>`<path d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} A${r} ${r} 0 0 1 ${x1} ${y1}Z" fill="${f}"/>`;
const sprout=(f,fl)=>`<path d="M512 610 C512 520 500 430 530 300" stroke="${f}" stroke-width="26" stroke-linecap="round" fill="none"/>${leaf(508,500,370,430,110,fl)}${leaf(518,400,700,250,200,f)}${leaf(530,305,560,170,95,fl)}`;
const M={
"01_nurture":[`<defs>${lg('h',BLUE1,BLUE2,0,1,0,0)}${lg('g',G1,G2,0,1,1,0)}</defs>${hands('url(#h)')}<ellipse cx="512" cy="660" rx="72" ry="50" fill="${SEED}"/>${sprout('url(#g)','#4ADE80')}`,'Nurture','রেফারেন্সের ধারণা, নতুন জ্যামিতিক রূপে'],
"02_monoline":[`<g fill="none" stroke="#0F3D7A" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"><path d="${handL}"/><path d="${handL}" transform="translate(1024 0) scale(-1 1)"/></g><ellipse cx="512" cy="660" rx="66" ry="44" fill="${SEED}"/><g fill="none" stroke="${G1}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"><path d="M512 610 C512 520 500 430 530 300"/><path d="M508 500 A110 110 0 0 1 370 430 A110 110 0 0 1 508 500Z"/><path d="M518 400 A200 200 0 0 1 700 250 A200 200 0 0 1 518 400Z"/></g>`,'Monoline','এক লাইনের মিনিমাল, প্রিমিয়াম ভাব'],
"03_badge":[`<defs>${lg('b',BLUE1,'#0E7490',0,1,1,0)}${lg('g',G2,'#BEF264',0,1,1,0)}</defs><circle cx="512" cy="512" r="430" fill="url(#b)"/><g transform="translate(512 545) scale(.78) translate(-512 -545)">${hands('#ffffff')}<ellipse cx="512" cy="660" rx="72" ry="50" fill="#F5C76B"/>${sprout('url(#g)','#D9F99D')}</g>`,'Badge','অ্যাপ/প্রোফাইল আইকনের জন্য'],
"04_ring_growth":[`<defs>${lg('h',BLUE1,BLUE2,0,1,0,0)}${lg('g',G1,G2,0,1,1,0)}<mask id="m"><rect width="1024" height="1024" fill="#fff"/><path d="M450 640 L640 450 M545 440 L650 440 L650 545" stroke="#000" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" fill="none"/></mask></defs>
<path d="M500 900 A390 390 0 0 1 220 260" stroke="url(#h)" stroke-width="64" stroke-linecap="round" fill="none"/><path d="M524 900 A390 390 0 0 0 804 260" stroke="url(#h)" stroke-width="64" stroke-linecap="round" fill="none"/>
<path d="M400 700 A300 300 0 0 1 720 380 A300 300 0 0 1 400 700Z" fill="url(#g)" mask="url(#m)"/><circle cx="380" cy="745" r="46" fill="${SEED}"/>`,'Ring Growth','হাতের বৃত্ত + পাতার ভেতরে বৃদ্ধির তীর'],
};
const svg=(b,w=1024)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="${w}" height="${w}">${b}</svg>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1024,height:1024}});let rows='';
for(const[k,[b,n,d]] of Object.entries(M)){fs.writeFileSync(k+'.svg',svg(b));await p.setContent(`<body style="margin:0;background:transparent">${svg(b)}</body>`);await p.screenshot({path:k+'.png',omitBackground:true});
const u=(s,t)=>s.replace(/id="(\w+)"/g,`id="${k}${t}$1"`).replace(/url\(#(\w+)\)/g,`url(#${k}${t}$1)`);
const dark=u(b,'d').replace(/#0F3D7A/g,'#93C5FD').replace(/stop-color="#1E3A8A"/g,'stop-color="#3B82F6"');
rows+=`<div class="r"><div class="t" style="background:#fff">${svg(u(b,'a'),300)}</div><div class="t" style="background:#F4F1EA">${svg(u(b,'b'),300)}</div><div class="t" style="background:#0A1F44">${svg(dark,300)}</div><div class="t sm" style="background:#fff">${svg(u(b,'s'),64)}${svg(u(b,'x'),32)}</div><div class="lb"><b>${k.slice(0,2)} · ${n}</b><span>${d}</span></div></div>`;}
await p.setViewportSize({width:1700,height:1400});
await p.setContent(`<style>body{margin:0;padding:50px;background:#E9EBEF;font-family:Arial}.r{display:flex;gap:22px;margin-bottom:22px;align-items:center}.t{width:300px;height:300px;border-radius:18px;display:flex;align-items:center;justify-content:center}.sm{width:160px;flex-direction:column;gap:20px}.lb{display:flex;flex-direction:column;gap:10px;color:#0A1F44}.lb b{font-size:30px}.lb span{font-size:22px;color:#556}</style>${rows}`);
await p.screenshot({path:'board.png',fullPage:true});await br.close();})();
