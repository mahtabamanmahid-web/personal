const fs=require('fs');const {chromium}=require('playwright');process.chdir(process.argv[2]);
const NAVY='#0A1F44',EM='#0E9F6E',EML='#34D399',GOLD='#D4A72C';
const lg=(id,stops,x1=0,y1=1,x2=1,y2=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
// Mark 1: Ascent — seed + slanted bars
const k=0.85,yl=x=>770-k*(x-250);
const bar=(a,b,f)=>`<path d="M${a} 830 L${a} ${yl(a)} L${b} ${yl(b)} L${b} 830 Z" fill="${f}"/>`;
const m1=`<defs>${lg('a',[EML,EM,'#0B6B4F'])}</defs><circle cx="262" cy="772" r="58" fill="${GOLD}"/>${bar(370,510,'#7FE0B8')}${bar(550,690,'#1FB37F')}${bar(730,870,'#0B6B4F')}`;
// Mark 2: Seed Leaf with negative-space arrow vein
const m2=`<defs>${lg('l',[EM,EML],0,1,1,0)}<mask id="mk"><rect width="1024" height="1024" fill="#fff"/><path d="M405 655 L660 400 M560 392 L668 392 L668 500" stroke="#000" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/></mask></defs>
<path d="M350 710 A400 400 0 0 1 790 270 A400 400 0 0 1 350 710Z" fill="url(#l)" mask="url(#mk)"/><circle cx="276" cy="784" r="54" fill="${GOLD}"/>`;
// Mark 3: Golden (Fibonacci) growth spiral
const u=88,sx=x=>512+(x+0.5)*u,sy=y=>512-(y+1)*u;
const pie=(c,p1,p2,r,f)=>{const C=[sx(c[0]),sy(c[1])],P=[sx(p1[0]),sy(p1[1])],Q=[sx(p2[0]),sy(p2[1])];const cr=(P[0]-C[0])*(Q[1]-C[1])-(P[1]-C[1])*(Q[0]-C[0]);return `<path d="M${C} L${P} A${r*u} ${r*u} 0 0 ${cr>0?1:0} ${Q} Z" fill="${f}"/>`};
const m3=pie([2,0],[-3,0],[2,-5],5,NAVY)+pie([0,0],[0,3],[-3,0],3,'#12805B')+pie([0,1],[2,1],[0,3],2,'#34C48D')+pie([1,1],[1,0],[2,1],1,'#9BE8C6')+pie([1,1],[0,1],[1,0],1,GOLD);
// Mark 4: Compounding squares (shared origin, golden ratio)
const sq=(s,f)=>`<rect x="232" y="${792-s}" width="${s}" height="${s}" fill="${f}"/>`;
const m4=sq(560,NAVY)+sq(346,'#12805B')+sq(214,'#34C48D')+sq(132,GOLD);
// Mark 5: Coin with negative-space growth line breaking out
const m5=`<defs>${lg('c',[NAVY,'#13426E'],0,1,1,0)}<mask id="m5"><rect width="1024" height="1024" fill="#fff"/><path d="M300 640 L440 520 L540 590 L760 360" stroke="#000" stroke-width="96" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M720 250 L880 250 L880 410 Z" fill="#000" stroke="#000" stroke-width="96" stroke-linejoin="round"/></mask></defs>
<circle cx="500" cy="540" r="330" fill="url(#c)" mask="url(#m5)"/>
<path d="M300 640 L440 520 L540 590 L760 360" stroke="${GOLD}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M730 268 L856 268 L856 394 Z" fill="${GOLD}" stroke="${GOLD}" stroke-width="30" stroke-linejoin="round"/>`;
const m6=`<defs>${lg('s',[EM,EML],0,1,1,0)}</defs><path d="M512 790 L512 470" stroke="${EM}" stroke-width="34" stroke-linecap="round"/><path d="M512 610 A130 130 0 0 1 382 480 A130 130 0 0 1 512 610Z" fill="#7FE0B8"/><path d="M512 500 A230 230 0 0 1 742 270 A230 230 0 0 1 512 500Z" fill="url(#s)"/><circle cx="512" cy="826" r="46" fill="${GOLD}"/>`;
const M={"01_sapling":[m6,'Sapling','ছোট পাতা → বড় পাতা, বীজ থেকে চারা'],"02_seed_leaf":[m2,'Seed Leaf','বীজ → পাতা, ভেতরে বৃদ্ধির তীর'],"03_golden_spiral":[m3,'Golden Spiral','ফিবোনাচি — চক্রবৃদ্ধির প্রকৃতিগত রূপ'],"04_compound":[m4,'Compound','একই বিন্দু থেকে বড় হয়ে ওঠা'],"05_coin_breakout":[m5,'Breakout','কয়েন ভেদ করে বেরিয়ে আসা প্রবৃদ্ধি']};
const svg=(b,w=1024)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="${w}" height="${w}">${b}</svg>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1024,height:1024}});let rows='';
for(const[k,[b,n,d]] of Object.entries(M)){fs.writeFileSync(k+'.svg',svg(b));await p.setContent(`<body style="margin:0;background:transparent">${svg(b)}</body>`);await p.screenshot({path:k+'.png',omitBackground:true});
const uid=s=>s.replace(/id="(\w+)"/g,`id="${k}$1"`).replace(/url\(#(\w+)\)/g,`url(#${k}$1)`);
rows+=`<div class="r"><div class="t" style="background:#fff">${svg(uid(b),300)}</div><div class="t" style="background:#F4F1EA">${svg(uid(b).replace(/[0-9]{2}_/,''),300)}</div><div class="t" style="background:${NAVY}">${svg(uid(b).replace(/#0A1F44/g,'#fff').replace(/stop-color="#13426E"/g,'stop-color="#DDE6F3"'),300)}</div><div class="t sm" style="background:#fff">${svg(uid(b),64)}${svg(uid(b),32)}</div><div class="lb"><b>${k.slice(0,2)} · ${n}</b><span>${d}</span></div></div>`;}
await p.setViewportSize({width:1700,height:1800});
await p.setContent(`<style>body{margin:0;padding:50px;background:#E9EBEF;font-family:Arial}.r{display:flex;gap:22px;margin-bottom:22px;align-items:center}.t{width:300px;height:300px;border-radius:18px;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px #0001}.sm{width:160px;flex-direction:column;gap:20px}.lb{display:flex;flex-direction:column;gap:10px;color:#0A1F44}.lb b{font-size:30px}.lb span{font-size:22px;color:#556}</style>${rows}`);
await p.screenshot({path:'board.png',fullPage:true});await br.close();})();
