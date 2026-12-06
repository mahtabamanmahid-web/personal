const fs=require('fs');const {chromium}=require('playwright');
const G=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="1" x2="${x2}" y2="${1-y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const L={
// 1: coin seed sprouting into a tree
"1_coin_sprout":`<defs>${G('g','#0f9d58','#7be495')}${G('c','#f5a623','#ffd76a')}</defs>
<ellipse cx="512" cy="860" rx="250" ry="40" fill="#0f9d58" opacity=".15"/>
<circle cx="512" cy="760" r="110" fill="url(#c)"/><circle cx="512" cy="760" r="80" fill="none" stroke="#fff" stroke-width="14" opacity=".7"/>
<text x="512" y="800" font-family="Arial" font-weight="700" font-size="110" fill="#fff" text-anchor="middle">৳</text>
<path d="M512 650 C512 520 512 420 512 300" stroke="#18a85e" stroke-width="34" stroke-linecap="round" fill="none"/>
<path d="M512 540 C400 540 300 470 290 360 C410 350 500 420 512 540Z" fill="url(#g)"/>
<path d="M512 430 C620 430 730 360 740 230 C610 220 520 300 512 430Z" fill="url(#g)"/>
<path d="M512 300 C470 230 480 160 512 110 C544 160 554 230 512 300Z" fill="url(#g)"/>`,
// 2: growing coin stacks with arrow
"2_coin_stacks":`<defs>${G('c','#e8961e','#ffd15c')}${G('a','#0b6e4f','#21c08b',1,1)}</defs>
${[[230,1],[400,2],[570,4],[740,7]].map(([x,n])=>Array.from({length:n},(_,i)=>`<rect x="${x-62}" y="${830-i*62}" width="124" height="50" rx="25" fill="url(#c)" stroke="#c97a10" stroke-width="6"/>`).join('')).join('')}
<path d="M170 700 L400 560 L540 600 L800 260" stroke="url(#a)" stroke-width="46" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M690 230 L850 190 L820 350Z" fill="#21c08b" stroke="#21c08b" stroke-width="20" stroke-linejoin="round"/>`,
// 3: compound circles small->big + arrow
"3_compound_circles":`<defs>${G('g','#1a3a8f','#3fa9f5',1,1)}${G('o','#ff8a00','#ffc93c',1,1)}</defs>
<circle cx="200" cy="790" r="45" fill="url(#o)"/>
<circle cx="350" cy="700" r="80" fill="url(#g)" opacity=".55"/>
<circle cx="540" cy="570" r="135" fill="url(#g)" opacity=".75"/>
<circle cx="760" cy="380" r="200" fill="url(#g)"/>
<path d="M690 420 L800 310 M800 310 L715 310 M800 310 L800 395" stroke="#fff" stroke-width="42" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
// 4: rounded app icon: sprout + rising arrow
"4_sprout_arrow_badge":`<defs>${G('bg','#0a2e5c','#0f7a6b',1,1)}${G('l','#7ef0a8','#d4ffb0')}${G('a','#ffb000','#ffe17a',1,1)}</defs>
<rect x="72" y="72" width="880" height="880" rx="210" fill="url(#bg)"/>
<path d="M210 760 L420 560 L540 650 L800 360" stroke="url(#a)" stroke-width="58" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M700 330 L840 300 L815 445Z" fill="#ffd040" stroke="#ffd040" stroke-width="24" stroke-linejoin="round"/>
<path d="M300 760 L300 640" stroke="#7ef0a8" stroke-width="22" stroke-linecap="round"/>
<path d="M300 660 C230 660 190 610 190 550 C260 550 300 600 300 660Z" fill="url(#l)"/>
<path d="M300 630 C370 630 410 580 410 510 C340 510 300 560 300 630Z" fill="url(#l)"/>
<circle cx="300" cy="800" r="44" fill="#ffd040"/>`,
// 5: rising steps from tiny to tall with star
"5_rising_steps":`<defs>${G('s','#5b2be0','#a679ff')}${G('o','#ff9d00','#ffd84d',1,1)}</defs>
<rect x="150" y="740" width="130" height="130" rx="28" fill="url(#s)" opacity=".5"/>
<rect x="310" y="620" width="130" height="250" rx="28" fill="url(#s)" opacity=".65"/>
<rect x="470" y="470" width="130" height="400" rx="28" fill="url(#s)" opacity=".82"/>
<rect x="630" y="290" width="130" height="580" rx="28" fill="url(#s)"/>
<circle cx="215" cy="680" r="34" fill="url(#o)"/>
<path d="M800 120 L828 196 L908 198 L845 247 L868 324 L800 280 L732 324 L755 247 L692 198 L772 196Z" fill="url(#o)"/>`,
// 6: coin acorn becoming mountain peak with flag
"6_peak_flag":`<defs>${G('m','#0d4d3a','#1fb57a')}${G('c','#f0a020','#ffdc6e',1,1)}</defs>
<path d="M120 860 L470 330 L600 520 L690 400 L910 860Z" fill="url(#m)"/>
<path d="M470 330 L530 420 L490 400 L455 440 L420 405Z" fill="#fff" opacity=".9"/>
<path d="M470 330 L470 150" stroke="#123" stroke-width="16" stroke-linecap="round"/>
<path d="M470 155 L600 195 L470 240Z" fill="#ff5a3c"/>
<path d="M230 860 C300 760 380 700 470 560" stroke="url(#c)" stroke-width="20" stroke-dasharray="1 40" stroke-linecap="round" fill="none"/>
<circle cx="200" cy="850" r="60" fill="url(#c)" stroke="#fff" stroke-width="12"/>`
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1024,height:1024}});
let cells='';
for(const[k,v] of Object.entries(L)){const vv=v.replace(/id="(\w+)"/g,'id="'+k[0]+'$1"').replace(/url\(#(\w+)\)/g,'url(#'+k[0]+'$1)');const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${vv}</svg>`;
fs.writeFileSync(k+'.svg',svg);
await p.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
await p.screenshot({path:k+'.png',omitBackground:true});
cells+=`<div style="text-align:center;font:600 34px Arial;color:#333"><div style="background:#fff;border-radius:24px;padding:20px;box-shadow:0 4px 20px #0002">${svg.replace('width="1024" height="1024"','width="420" height="420"')}</div><p>অপশন ${k[0]}</p></div>`;}
await p.setViewportSize({width:1500,height:1220});
await p.setContent(`<body style="margin:0;padding:40px;background:#eef1f5;display:grid;grid-template-columns:repeat(3,1fr);gap:30px">${cells}</body>`);
await p.screenshot({path:'preview_all.png'});await b.close();})();
