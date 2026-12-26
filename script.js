const $=id=>document.getElementById(id),svg=$('stage');
const balls={red:'#e0273f',gold:'#f5bd2e',blue:'#2f7be0',purple:'#9a52d6',silver:'#cfd8e3',green:'#2fae5a',pink:'#ff6fb5',orange:'#ff8c2e',teal:'#18b8b0',white:'#f4f7fb'};
const emo={star:'⭐',angel:'👼',bow:'🎀',bell:'🔔',candy:'🍭',cookie:'🍪',stocking:'🧦',snowflake:'❄️',candle:'🕯️',reindeer:'🦌',present:'🎁',teddy:'🧸',heart:'❤️',snowman:'⛄',santa:'🎅',drum:'🥁',train:'🚂',apple:'🍎',penguin:'🐧',donut:'🍩',crown:'👑',dove:'🕊️'};
const art=t=>balls[t]?`<rect x="-4" y="-17" width="8" height="6" rx="1" fill="#e8d9a0"/><circle r="13" fill="${balls[t]}"/><circle cx="-4" cy="-5" r="3.5" fill="#fff" opacity=".65"/><path d="M-12 4Q0 10 12 4" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>`:`<text text-anchor="middle" dominant-baseline="central" font-size="27">${emo[t]}</text>`;
let items=[],past=[],sel='red',drag=null,selectedItem=null;
const save=()=>past.push(JSON.stringify(items));
const at=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
function draw(){
  $('items').innerHTML=items.map((d,i)=>{const base=d.top?1.8:d.t==='present'?1.7:1;return `<g data-i="${i}" class="${d.top?'glow ':''}${d===selectedItem?'selected':''}" transform="translate(${d.x} ${d.y}) scale(${base*(d.s||1)})">${art(d.t)}</g>`}).join('');
  $('sizeDown').disabled=!selectedItem;$('sizeUp').disabled=!selectedItem;
  const range=$('decorationSize');
  if(range){range.disabled=!selectedItem;range.value=selectedItem?Math.round((selectedItem.s||1)*100):100;$('decorationSizeValue').textContent=range.value+'%'}
}
function pick(t){sel=t;document.querySelectorAll('#tray button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))}
Object.keys({...balls,...emo}).forEach(t=>{
  const b=document.createElement('button');b.dataset.t=t;b.title=balls[t]?t+' ball':t;b.setAttribute('aria-label',b.title);
  b.innerHTML=`<svg viewBox="-18 -19 36 36">${art(t)}</svg>`;
  b.onpointerdown=e=>{pick(t);drag={kind:'tray',t,x:e.clientX,y:e.clientY};};
  b.onclick=()=>pick(t);$('tray').append(b);
});
svg.addEventListener('pointerdown',e=>{
  const g=e.target.closest('[data-i]'),p=at(e);
  if(g){
    selectedItem=items[Number(g.dataset.i)];
    drag={kind:'existing',item:selectedItem,startX:e.clientX,startY:e.clientY,startPos:{x:selectedItem.x,y:selectedItem.y},moved:false};
  }else{
    save();selectedItem={t:sel,x:p.x,y:p.y};items.push(selectedItem);
    drag={kind:'new',item:selectedItem,moved:true};
  }
  svg.setPointerCapture(e.pointerId);draw();
});
addEventListener('pointermove',e=>{
  if(!drag)return;
  if(drag.kind==='tray'){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;
    const p=at(e);save();selectedItem={t:drag.t,x:p.x,y:p.y};items.push(selectedItem);drag={kind:'new',item:selectedItem,moved:true};draw();return;
  }
  if(drag.kind==='existing'){
    if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<7)return;
    if(!drag.moved){save();drag.moved=true;}
  }
  if(drag.kind==='new'||drag.kind==='existing'){
    const p=at(e);drag.item.x=p.x;drag.item.y=p.y;drag.item.top=false;draw();
  }
});
function drop(e){
  if(drag&&(drag.kind==='new'||drag.kind==='existing')){
    const r=svg.getBoundingClientRect(),d=drag.item;
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){items=items.filter(o=>o!==d);selectedItem=null;}
    else if(['star','angel','crown'].includes(d.t)&&Math.hypot(d.x-200,d.y-60)<45){
      items=items.filter(o=>o===d||!o.top);d.x=200;d.y=56;d.top=true;
    }
    selectedItem=items.includes(d)?d:null;draw();
  }
  drag=null;
}
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
const shown=id=>$(id).getAttribute('display')==='inline';
function toggle(id,on){$(id).setAttribute('display',on?'inline':'none');$(id+'Btn').setAttribute('aria-pressed',on)}
['lights','garland'].forEach(id=>$(id+'Btn').onclick=()=>toggle(id,!shown(id)));
function clearTree(){save();items=[];selectedItem=null;draw()}
$('clear').onclick=clearTree;
$('undo').onclick=()=>{if(past.length){items=JSON.parse(past.pop());selectedItem=null;draw()}};
function resizeSelectedTo(percent){
  if(!selectedItem||!items.includes(selectedItem))return;
  selectedItem.s=Math.max(.4,Math.min(2.5,Number(percent)/100));draw();
}
function resizeSelected(delta){if(!selectedItem||!items.includes(selectedItem))return;save();resizeSelectedTo((selectedItem.s||1)*100+delta*100)}
$('sizeDown').onclick=()=>resizeSelected(-.15);$('sizeUp').onclick=()=>resizeSelected(.15);
const decorationRange=$('decorationSize');
if(decorationRange){
  let resizeSaved=false;
  decorationRange.addEventListener('pointerdown',()=>{resizeSaved=false;});
  decorationRange.addEventListener('input',e=>{if(!selectedItem)return;if(!resizeSaved){save();resizeSaved=true;}resizeSelectedTo(e.target.value);});
  decorationRange.addEventListener('change',()=>{resizeSaved=false;});
}
function applyLightSize(value){
  const factor=Number(value)/100;
  $('lightSizeValue').textContent=value+'%';
  document.querySelectorAll('#lights .bulb circle').forEach(c=>{
    if(!c.dataset.baseRadius)c.dataset.baseRadius=c.getAttribute('r');
    c.setAttribute('r',Number(c.dataset.baseRadius)*factor);
  });
}
$('lightSize').addEventListener('input',e=>applyLightSize(e.target.value));
const inTree=d=>[[60,200,70],[130,310,105],[220,440,152]].some(([a,b,w])=>d.y>=a-8&&d.y<=b+8&&Math.abs(d.x-200)<=w*(d.y-a)/(b-a)+12);
$('rate').onclick=()=>{
  const on=items.filter(d=>!d.top&&inTree(d)),n=on.length;
  const share=f=>n?on.filter(f).length/n:0;
  const full=n<18?n/18*10:n<=35?10:Math.max(3,10-(n-35)/3);
  const level=Math.abs(share(d=>d.y<200)-.18)+Math.abs(share(d=>d.y>=200&&d.y<310)-.34)+Math.abs(share(d=>d.y>=310)-.48);
  const balance=Math.min(1,n/8)*Math.max(0,10-Math.abs(share(d=>d.x<200)-.5)*10-level*5);
  const spacing=Math.min(1,n/8)*10*(1-share(d=>on.some(o=>o!==d&&Math.hypot(o.x-d.x,o.y-d.y)<20)));
  const variety=Math.min(10,new Set(on.map(d=>d.t)).size*2);
  const gifts=items.filter(d=>d.t==='present'&&d.y>410).length;
  let magic=0;const missing=[];
  [[items.some(d=>d.top),4,'a star, angel or crown on the very top'],[shown('lights'),2.5,'lights'],[shown('garland'),1.5,'a garland'],[gifts>=2,2,'two presents underneath']]
    .forEach(([ok,v,name])=>ok?magic+=v:missing.push(name));
  const floating=items.filter(d=>!d.top&&!inTree(d)&&d.y<430).length;
  const rows=[
    ['Fullness',full,.25,n<18?'Add more decorations. About 18 to 35 looks full.':'Take a few off so the branches can breathe.'],
    ['Balance',balance,.2,'Spread things evenly: left and right, top and bottom.'],
    ['Spacing',spacing,.15,'Give each decoration some room instead of piling them up.'],
    ['Variety',variety,.15,'Use at least five kinds of decoration.'],
    ['Magic',magic,.25,'Add '+missing.join(', ')+'.']];
  const score=Math.max(0,rows.reduce((s,r)=>s+r[1]*r[2],0)-Math.min(2,floating*.3));
  const title=score>=9?'Santa’s new favorite tree':score>=7.5?'A living room champion':score>=5.5?'Jolly, and getting there':score>=3?'The elves see potential':'A very bare tree';
  const stars=Math.round(score/2),worst=[...rows].sort((a,b)=>a[1]-b[1])[0];
  let tip=worst[1]>=9?'Nothing big to fix. Step back and admire it.':worst[3];
  if(floating)tip+=' Some decorations are floating in the sky, which costs points.';
  $('result').innerHTML=`<h2>${title}</h2><div style="font-size:3rem">${score.toFixed(1)}<small style="font-size:1rem"> / 10</small></div><div style="color:#e5a50a;font-size:1.8rem">${'★'.repeat(stars)+'☆'.repeat(5-stars)}</div>${rows.map(r=>`<div class="bar"><span>${r[0]}</span><span><i style="width:${r[1]*10}%"></i></span><span>${Math.round(r[1])}</span></div>`).join('')}<p>${tip}</p><div class="row"><button id="keep">Keep decorating</button><button id="again">New tree</button><button id="share">Share my tree</button></div>`;
  $('share').onclick=()=>shareTree(score.toFixed(1),title);
  $('keep').onclick=()=>$('result').close();
  $('again').onclick=()=>{clearTree();toggle('lights',false);toggle('garland',false);$('result').close()};
  $('result').showModal();
};
const dl=window.claude?claude.use('downloads'):Promise.resolve(null);
const SITE=window.claude?'https://claude.ai/artifact/NVemXjf5PRc8ptnTjCX6BW':location.href.split('#')[0];
function picture(score,title){
  return new Promise((res,rej)=>{
    const copy=svg.cloneNode(true);
    copy.setAttribute('width',908);copy.setAttribute('height',1180);
    const img=new Image();
    img.onload=()=>{
      const c=document.createElement('canvas');c.width=1080;c.height=1350;
      const x=c.getContext('2d');
      x.fillStyle='#0b1224';x.fillRect(0,0,1080,1350);
      x.drawImage(img,86,16,908,1180);
      x.textAlign='center';x.fillStyle='#fff';x.font='600 60px Fredoka,system-ui,sans-serif';
      x.fillText(`My tree scored ${score} out of 10`,540,1262);
      x.fillStyle='#f5bd2e';x.font='42px Fredoka,system-ui,sans-serif';
      x.fillText(title,540,1322);
      c.toBlob(blob=>blob?res({blob,url:c.toDataURL('image/png')}):rej(),'image/png');
    };
    img.onerror=rej;
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy));
  });
}
async function shareTree(score,title){
  const pic=await picture(score,title).catch(()=>null);
  if(!pic){$('result').querySelector('p').textContent='The picture could not be made. Take a screenshot instead.';return}
  const {blob,url}=pic;
  const text=`My Christmas tree scored ${score}/10. Can you beat it?`,u=encodeURIComponent(SITE),t=encodeURIComponent(text);
  const links={WhatsApp:`https://wa.me/?text=${t}%20${u}`,Facebook:`https://www.facebook.com/sharer/sharer.php?u=${u}`,X:`https://twitter.com/intent/tweet?text=${t}&url=${u}`,Telegram:`https://t.me/share/url?url=${u}&text=${t}`};
  $('result').innerHTML=`<h2>Share your tree</h2><img src="${url}" alt="Your decorated tree with its score"><p id="note">Press and hold (or right-click) the picture to save it, then add it to your post.</p><div class="row"><button id="send" hidden>Share picture</button><button id="saveImg" hidden>Save picture</button></div><div class="row">${Object.entries(links).map(([n,h])=>`<a href="${h}" target="_blank" rel="noopener">${n}</a>`).join('')}</div><div class="row"><button id="back">Keep decorating</button></div>`;
  $('back').onclick=()=>$('result').close();
  const file=new File([blob],'my-christmas-tree.png',{type:'image/png'}),send=$('send'),keep=$('saveImg'),note=$('note');
  const failed=()=>note.textContent='That did not work here. Press and hold (or right-click) the picture to save it.';
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    send.hidden=false;
    send.onclick=()=>navigator.share({files:[file],text:text+' '+SITE}).catch(e=>{if(e.name!=='AbortError')failed()});
  }
  const d=await dl;
  if(d){keep.hidden=false;keep.onclick=()=>d.save({filename:file.name,data:blob}).catch(e=>{if(e.code!=='declined')failed()})}
  else if(!window.claude){keep.hidden=false;keep.onclick=()=>{const a=document.createElement('a');a.href=url;a.download=file.name;a.click()}}
}
let seed=19;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
let tree=`
<defs>
 <linearGradient id="trunkWood" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#9b6841"/><stop offset=".4" stop-color="#57351f"/><stop offset="1" stop-color="#24190f"/></linearGradient>
 <linearGradient id="pineBase" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#286d43"/><stop offset=".42" stop-color="#12452d"/><stop offset="1" stop-color="#052518"/></linearGradient>
 <linearGradient id="pineLight" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#75a96a"/><stop offset=".45" stop-color="#316c42"/><stop offset="1" stop-color="#0a3521"/></linearGradient>
 <linearGradient id="needleLight" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#a6c98b"/><stop offset="1" stop-color="#356a3e"/></linearGradient>
 <radialGradient id="pineGlow" cx=".35" cy=".18" r=".85"><stop stop-color="#c0d89a" stop-opacity=".2"/><stop offset="1" stop-color="#a0e6a8" stop-opacity="0"/></radialGradient>
</defs>
<path d="M184 421H216L224 474Q200 481 176 474Z" fill="url(#trunkWood)"/>
<path d="M190 430q-7 17-4 38m18-39q5 18 2 39m8-32-5 31" fill="none" stroke="#c08b5b" stroke-width="2" opacity=".45"/>
<path d="M180 470q20-7 40 0" fill="none" stroke="#21160f" stroke-width="3" opacity=".6"/>
`;
const tiers=[
 {y:58,w:28,depth:100,count:7},{y:94,w:48,depth:132,count:8},
 {y:137,w:72,depth:158,count:9},{y:185,w:99,depth:183,count:10},
 {y:238,w:123,depth:197,count:11},{y:294,w:146,depth:202,count:12},
 {y:350,w:169,depth:198,count:13},{y:405,w:188,depth:180,count:14}
];
let branchNo=0;
tiers.forEach((t,ti)=>{
 const {y,w,depth,count}=t;
 const layerLen=depth*.78;
 for(let side of [-1,1]){
   const asym=(rnd()-.5)*10;
   const len=layerLen*(.88+rnd()*.2);
   const tipX=200+side*(w+asym);
   const tipY=y+len*.72;
   const midX=200+side*len*.48;
   const midY=y+len*.34;
   const lowX=200+side*len*.72;
   const lowY=y+len*.58;
   const shade=ti%2?'#17482e':'#1d5936';
   tree+=`<path d="M200 ${y} Q${midX*.5+100} ${y+10} ${tipX} ${tipY} Q${lowX} ${lowY+12} 200 ${y+len*.48}Z" fill="${shade}" opacity=".96"/>`;
   // Individual sweeping boughs fan outward from the trunk.
   for(let j=0;j<count;j++){
     const f=(j+1)/(count+1), bx=200+side*(w*f), by=y+len*(.12+f*.55);
     const reach=(200-w*f)*.28, rise=8+rnd()*9, droop=10+rnd()*12;
     const endX=bx+side*reach, endY=by+droop;
     const mid=bx+side*reach*.52;
     const g=(rnd()*.18)+.46;
     tree+=`<path d="M${bx-side*7} ${by-8} Q${mid} ${by-rise} ${endX} ${endY} Q${mid} ${endY+8} ${bx-side*5} ${by+7}Z" fill="${rnd()>.5?'#2d7042':'#245d38'}" opacity="${g}"/>`;
     // Fine needle strokes follow the branch direction, with alternating highlights and shadow.
     for(let k=0;k<9;k++){
       const q=k/9, nx=bx+side*reach*q, ny=by+droop*q;
       const spread=3+q*9+rnd()*3, up=4+rnd()*6;
       tree+=`<path d="M${nx} ${ny}l${side*(2+rnd()*3)} ${-up}m${-side*2} ${up*.45}l${side*(3+rnd()*4)} ${-up*.72}m${-side*3} ${up*.55}l${side*(3+rnd()*3)} ${-up*.2}" fill="none" stroke="${rnd()>.36?'url(#needleLight)':'#092f1e'}" stroke-width="${.8+rnd()*.9}" stroke-linecap="round" opacity="${.48+rnd()*.38}"/>`;
     }
     branchNo++;
   }
 }
 // Dense inner needles create depth between the branch tiers.
 let inner='';
 for(let n=0;n<45;n++){
   const x=200+(rnd()*2-1)*w*.62, yy=y+layerLen*.2+rnd()*layerLen*.38;
   inner+=`M${x} ${yy}l${(rnd()-.5)*7} ${-4-rnd()*7}m-1 3l${(rnd()-.5)*8} ${-5-rnd()*6}`;
 }
 tree+=`<path d="${inner}" fill="none" stroke="#8fb77a" stroke-width="1.1" opacity=".36" stroke-linecap="round"/>`;
});
tree+=`<path d="M200 48Q172 198 42 414Q200 466 358 414Q228 198 200 48Z" fill="url(#pineGlow)"/>`;
$('tree').innerHTML=tree;
// Layered snowfall: tiny distant flakes, crisp mid-ground crystals and soft close flakes.
let snowSeed=83;
const snowRand=()=>{snowSeed=(snowSeed*16807)%2147483647;return snowSeed/2147483647};
$('flakes').innerHTML=Array.from({length:115},(_,i)=>{
 const x=Math.round(snowRand()*400),y=Math.round(snowRand()*540),depth=snowRand();
 const r=depth>.78?2.1+snowRand()*1.8:.55+depth*1.7,drift=Math.round((snowRand()-.5)*70);
 const duration=(depth>.78?5:8)+snowRand()*9,delay=-(snowRand()*duration),opacity=.22+depth*.68;
 const crystal=depth>.72&&i%3===0;
 const shape=crystal?`<path d="M${-r*2} 0H${r*2}M0 ${-r*2}V${r*2}M${-r*1.4} ${-r*1.4}L${r*1.4} ${r*1.4}M${-r*1.4} ${r*1.4}L${r*1.4} ${-r*1.4}" stroke="#fff" stroke-width=".75" stroke-linecap="round"/><circle r=".8" fill="#fff"/>`:`<circle r="${r}" fill="#fff"/>`;
 return `<g class="snowflake ${depth>.78?'near':'far'}" transform="translate(${x} ${y})" style="--drift:${drift}px;--duration:${duration}s;--delay:${delay}s;--snow-opacity:${opacity}">${shape}</g>`;
}).join('')+Array.from({length:13},()=>{const x=12+snowRand()*376,y=30+snowRand()*440,r=5+snowRand()*10;return `<circle class="snow-bokeh" cx="${x}" cy="${y}" r="${r}" style="--duration:${9+snowRand()*9}s;--delay:-${snowRand()*12}s"/>`}).join('');
const COL=['#ff5a6e','#ffe066','#6fd3ff','#7dff8a','#ff9cf0'];
let bulbs=0;
$('lights').innerHTML=[[178,108,200,128,222,104],[160,146,200,172,242,142],[144,204,200,240,258,196],[132,248,200,290,268,242],[116,304,200,354,288,298],[102,348,200,400,300,342],[74,412,200,446,326,406]].map(([a,b,c,d,e,f])=>{
  let h=`<path d="M${a} ${b}Q${c} ${d} ${e} ${f}" stroke="#062417" stroke-width="1.5"/>`;
  const k=Math.round((e-a)/13);
  for(let i=0;i<=k;i++){
    const t=i/k,u=1-t,x=u*u*a+2*u*t*c+t*t*e,y=u*u*b+2*u*t*d+t*t*f+3,n=bulbs++,col=COL[n%5];
    h+=`<g class="bulb" style="animation-duration:${.8+n%7*.25}s;animation-delay:-${n%11*.3}s"><circle cx="${x}" cy="${y}" r="9" fill="${col}" opacity=".3"/><circle cx="${x}" cy="${y}" r="3.6" fill="${col}"/></g>`;
  }
  return h;
}).join('');
pick('red');
