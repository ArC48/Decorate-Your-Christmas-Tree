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
// Rich, layered fir tree: individual boughs create a fuller natural silhouette.
const branchRows = [
  [94, 104, 25], [132, 153, 39], [174, 203, 54],
  [220, 253, 70], [270, 306, 88], [324, 362, 108],
  [380, 420, 130]
];
const boughs = branchRows.map(([y, tip, half], row) => {
  const left = 200-half, right = 200+half;
  const spread = half*.22;
  return `
    <path d="M200 ${y-20} Q${left+spread} ${y-9} ${left} ${tip}
      Q${left+half*.48} ${tip-8} 200 ${tip+5}
      Q${right-half*.48} ${tip-8} ${right} ${tip}
      Q${right-spread} ${y-9} 200 ${y-20}Z"
      fill="url(#firDeep)" stroke="#092f20" stroke-width="1.2"/>
    <path d="M200 ${y-15} Q${left+spread} ${y-5} ${left+5} ${tip-5}
      Q${left+half*.55} ${tip-12} 200 ${tip-3}
      Q${right-half*.55} ${tip-12} ${right-5} ${tip-5}
      Q${right-spread} ${y-5} 200 ${y-15}Z"
      fill="url(#firLight)" opacity=".95"/>
    <path d="M200 ${y-14} Q${left+spread} ${y-2} ${left+5} ${tip-7}
      M200 ${y-14} Q${right-spread} ${y-2} ${right-5} ${tip-7}"
      fill="none" stroke="#82ad72" stroke-width="2.1" stroke-linecap="round" opacity=".75"/>
    <path d="M200 ${y-10}Q${left+half*.25} ${y+5} ${left+half*.36} ${tip-11}
      M200 ${y-10}Q${right-half*.25} ${y+5} ${right-half*.36} ${tip-11}"
      fill="none" stroke="#315f3c" stroke-width="3" opacity=".8"/>
  `;
}).join("");
const needleSprays = Array.from({length:58}, (_,i) => {
  const row = i%7, side = i%2 ? -1 : 1;
  const y = 105 + row*48 + ((i*17)%25);
  const x = 200 + side*(18 + row*14 + ((i*23)%35));
  const len = 9 + (i%5)*2;
  return `<path d="M${x} ${y}l${side*len} ${-len*.65}l${-side*len*.45} ${len*.8}l${side*len*.85} ${-len*.12}"
    fill="none" stroke="${i%3===0?'#8bb47a':'#477b4d'}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`;
}).join("");
let tree=`
<defs>
  <linearGradient id="pineBody" x1="0" y1="0" x2="1" y2="0">
    <stop stop-color="#123e2a"/><stop offset=".42" stop-color="#28643c"/>
    <stop offset=".72" stop-color="#39794a"/><stop offset="1" stop-color="#103a27"/>
  </linearGradient>
  <linearGradient id="pineBough" x1="0" y1="0" x2=".2" y2="1">
    <stop stop-color="#57905a"/><stop offset=".42" stop-color="#316f43"/>
    <stop offset="1" stop-color="#16452e"/>
  </linearGradient>
  <linearGradient id="pineShade" x1="0" y1="0" x2="1" y2="1">
    <stop stop-color="#0b3021"/><stop offset="1" stop-color="#1b5032"/>
  </linearGradient>
  <linearGradient id="pineTrunk" x1="0" y1="0" x2="1" y2="0">
    <stop stop-color="#442919"/><stop offset=".5" stop-color="#8a5b35"/><stop offset="1" stop-color="#3d2518"/>
  </linearGradient>
</defs>
<!-- trunk -->
<path d="M185 397h30l7 78h-44z" fill="url(#pineTrunk)"/>
<!-- soft, full evergreen silhouette -->
<path d="M200 25
 C188 48 177 68 171 89
 C155 103 146 120 141 140
 C121 155 110 178 105 198
 C83 218 74 244 70 266
 C50 291 49 320 57 340
 C38 363 47 391 69 405
 C87 424 126 430 200 430
 C274 430 313 424 331 405
 C353 391 362 363 343 340
 C351 320 350 291 330 266
 C326 244 317 218 295 198
 C290 178 279 155 259 140
 C254 120 245 103 229 89
 C223 68 212 48 200 25Z" fill="url(#pineBody)" stroke="#0d3524" stroke-width="2"/>
<!-- broad overlapping branch tiers -->
<g fill="url(#pineBough)" stroke="#17452d" stroke-width="1.3" stroke-linejoin="round">
 <path d="M200 53C188 73 177 87 158 101C169 104 178 101 185 96C174 112 159 123 139 132C155 137 171 130 183 120C171 141 151 155 125 166C145 174 167 161 184 148C168 176 144 193 112 207C139 218 166 198 187 180C165 215 133 236 96 251C130 268 164 239 190 218C165 256 126 280 83 294C120 314 163 285 193 259C164 304 119 331 68 344C113 368 164 336 197 306C172 354 132 380 91 394C126 415 169 406 200 388C231 406 274 415 309 394C268 380 228 354 203 306C236 336 287 368 332 344C281 331 236 304 207 259C237 285 280 314 317 294C274 280 235 256 210 218C236 239 270 268 304 251C267 236 235 215 213 180C234 198 261 218 288 207C256 193 232 176 216 148C233 161 255 174 275 166C249 155 229 141 217 120C229 130 245 137 261 132C241 123 226 112 215 96C222 101 231 104 242 101C223 87 212 73 200 53Z"/>
</g>
<!-- inner branch shadows give depth without making it busy -->
<g fill="none" stroke="url(#pineShade)" stroke-width="5" stroke-linecap="round" opacity=".72">
 <path d="M200 88Q179 117 151 128M200 88Q221 117 249 128"/>
 <path d="M200 145Q168 181 127 196M200 145Q232 181 273 196"/>
 <path d="M200 211Q158 255 102 273M200 211Q242 255 298 273"/>
 <path d="M200 278Q151 328 83 348M200 278Q249 328 317 348"/>
 <path d="M200 345Q159 388 111 399M200 345Q241 388 289 399"/>
</g>
<!-- restrained needle texture, following the branch tiers -->
<g fill="none" stroke-linecap="round" opacity=".72">
 <g stroke="#83ad70" stroke-width="1.6">
  <path d="M184 93l-13 8m22-1-13 12m-28 18-15 6m35-3-15 13m-30 28-17 8m39-1-18 15m-35 34-18 9m42-1-20 17m-48 42-20 8m48 0-23 17m-54 42-20 6m51 0-25 16m-26 31-19 4m52 2-22 11"/>
  <path d="M216 93l13 8m-22-1 13 12m28 18 15 6m-35-3 15 13m30 28 17 8m-39-1 18 15m35 34 18 9m-42-1 20 17m48 42 20 8m-48 0 23 17m54 42 20 6m-51 0 25 16m26 31 19 4m-52 2 22 11"/>
 </g>
 <g stroke="#0d3926" stroke-width="2">
  <path d="M190 119l-15 12m15 52-24 18m24 53-31 22m31 55-35 25m35 33-27 20"/>
  <path d="M210 119l15 12m-15 52 24 18m-24 53 31 22m-31 55 35 25m-35 33 27 20"/>
 </g>
</g>
<!-- top sprig -->
<path d="M200 26l-4 23 4-8 4 8z" fill="#83ad70"/>
`;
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
 return `<g transform="translate(${x} ${y})"><g class="snowflake ${depth>.78?'near':'far'}" style="--drift:${drift}px;--duration:${duration}s;--delay:${delay}s;--snow-opacity:${opacity}">${shape}</g></g>`;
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
