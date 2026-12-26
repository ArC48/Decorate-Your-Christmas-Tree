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
 <linearGradient id="firMain" x1="0" y1="0" x2="1" y2="0">
  <stop stop-color="#0b3825"/><stop offset=".32" stop-color="#1e5834"/><stop offset=".58" stop-color="#397b46"/><stop offset="1" stop-color="#0c3a26"/>
 </linearGradient>
 <linearGradient id="firTier" x1="0" y1="0" x2=".15" y2="1">
  <stop stop-color="#5a9258"/><stop offset=".28" stop-color="#397747"/><stop offset="1" stop-color="#123e29"/>
 </linearGradient>
 <linearGradient id="firTrunk2" x1="0" y1="0" x2="1" y2="0">
  <stop stop-color="#422717"/><stop offset=".5" stop-color="#8c603a"/><stop offset="1" stop-color="#3c2417"/>
 </linearGradient>
</defs>
<path d="M186 396h28l7 78h-42z" fill="url(#firTrunk2)"/>
<!-- classic conical fir silhouette -->
<path d="M200 25
 C187 51 180 75 166 91
 C174 91 181 88 187 82
 C166 105 145 119 126 126
 C141 131 154 127 168 119
 C145 146 120 163 96 171
 C116 180 136 175 154 164
 C128 193 101 213 77 223
 C101 234 125 226 147 212
 C116 246 83 268 55 278
 C82 291 111 282 139 263
 C106 300 71 321 42 333
 C75 349 108 337 140 317
 C105 356 76 375 58 391
 C91 413 143 415 200 415
 C257 415 309 413 342 391
 C324 375 295 356 260 317
 C292 337 325 349 358 333
 C329 321 294 300 261 263
 C289 282 318 291 345 278
 C317 268 284 246 253 212
 C275 226 299 234 323 223
 C299 213 272 193 246 164
 C264 175 284 180 304 171
 C280 163 255 146 232 119
 C246 127 259 131 274 126
 C255 119 234 105 213 82
 C219 88 226 91 234 91
 C220 75 213 51 200 25Z"
 fill="url(#firMain)" stroke="#0a3222" stroke-width="2"/>
<!-- distinct horizontal bough fans -->
<g stroke-linejoin="round">
 <path d="M200 72Q181 92 154 108Q174 112 192 100Q176 123 143 137Q168 143 195 124Q171 154 122 176Q157 184 197 151Q169 190 105 218Q151 229 198 184Q163 230 82 271Q137 284 198 224Q158 278 62 323Q125 339 198 269Q158 328 76 379Q133 397 200 333Z" fill="url(#firTier)" stroke="#17472e" stroke-width="1.5"/>
 <path d="M200 72Q219 92 246 108Q226 112 208 100Q224 123 257 137Q232 143 205 124Q229 154 278 176Q243 184 203 151Q231 190 295 218Q249 229 202 184Q237 230 318 271Q263 284 202 224Q242 278 338 323Q275 339 202 269Q242 328 324 379Q267 397 200 333Z" fill="url(#firTier)" stroke="#17472e" stroke-width="1.5"/>
</g>
<!-- branch fans and soft highlights -->
<g fill="none" stroke-linecap="round">
 <g stroke="#8bb477" stroke-width="2" opacity=".72">
  <path d="M199 87Q181 104 158 110M201 87Q219 104 242 110"/>
  <path d="M197 126Q166 151 130 169M203 126Q234 151 270 169"/>
  <path d="M197 177Q157 210 105 218M203 177Q243 210 295 218"/>
  <path d="M197 232Q145 270 82 271M203 232Q255 270 318 271"/>
  <path d="M197 291Q137 333 62 323M203 291Q263 333 338 323"/>
  <path d="M197 350Q137 391 76 379M203 350Q263 391 324 379"/>
 </g>
 <g stroke="#0b3524" stroke-width="3" opacity=".8">
  <path d="M195 111L176 130M195 158L165 184M195 208L156 240M195 267L146 306M195 329L148 364"/>
  <path d="M205 111L224 130M205 158L235 184M205 208L244 240M205 267L254 306M205 329L252 364"/>
 </g>
 <g stroke="#b0c98d" stroke-width="1.25" opacity=".7">
  <path d="M185 100l-12 8m22 7-13 10m-24 31-17 10m41 0-17 14m-38 33-19 12m45-4-18 17m-47 38-20 10m52 0-22 17m-64 34-20 7m58 3-25 16m-56 27-20 4m62 5-24 13"/>
  <path d="M215 100l12 8m-22 7 13 10m24 31 17 10m-41 0 17 14m38 33 19 12m-45-4 18 17m47 38 20 10m-52 0 22 17m64 34 20 7m-58 3 25 16m56 27 20 4m-62 5 24 13"/>
 </g>
</g>
<path d="M200 26l-4 17 4-5 4 5z" fill="#9fbd7c"/>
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
