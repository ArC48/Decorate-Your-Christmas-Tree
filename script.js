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
let seed=7;
const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
let tree=`
<defs>
 <linearGradient id="trunkWood" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#9a6034"/><stop offset=".48" stop-color="#70401f"/><stop offset="1" stop-color="#422515"/></linearGradient>
 <linearGradient id="pineBase" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#2d9660"/><stop offset=".42" stop-color="#17613d"/><stop offset="1" stop-color="#07351f"/></linearGradient>
 <linearGradient id="pineLight" x1="0" x2="0.9" y1="0" y2="1"><stop stop-color="#59bd78"/><stop offset=".5" stop-color="#237b4b"/><stop offset="1" stop-color="#0b4329"/></linearGradient>
 <radialGradient id="pineGlow" cx=".35" cy=".2" r=".9"><stop stop-color="#a0e6a8" stop-opacity=".38"/><stop offset="1" stop-color="#a0e6a8" stop-opacity="0"/></radialGradient>
</defs>
<path d="M182 420H218L225 469Q200 478 175 469Z" fill="url(#trunkWood)"/>
<path d="M190 427q-5 16-2 36M204 425q5 18 2 39M214 430l-4 31" fill="none" stroke="#c18a55" stroke-width="2" opacity=".5"/>
<path d="M177 467q23-8 46 0" fill="none" stroke="#3b2117" stroke-width="3" opacity=".55"/>`;
const tiers=[
 {top:190,bottom:440,width:154,shade:'#0b4228',light:'#2c8d55',seed:31},
 {top:151,bottom:376,width:137,shade:'#0b482c',light:'#2c965a',seed:27},
 {top:113,bottom:310,width:116,shade:'#0e5031',light:'#38a365',seed:23},
 {top:79,bottom:246,width:94,shade:'#115a37',light:'#43ae6b',seed:19},
 {top:53,bottom:187,width:70,shade:'#17633c',light:'#55bd78',seed:15}
];
tiers.forEach((tier,index)=>{
 const {top,bottom,width:w,shade,light}=tier;
 const left=200-w,right=200+w;
 let silhouette=`M200 ${top} C${200-w*.12} ${top+22} ${200-w*.3} ${top+42} ${left+10} ${bottom-4}`;
 const branchCount=8+index;
 for(let j=0;j<branchCount;j++){
   const t=(j+1)/(branchCount+1), y=top+18+(bottom-top-22)*t;
   const half=w*(.14+.82*t);
   const tipY=y+14+Math.sin(j*1.7)*5;
   silhouette+=` Q${200-half*.62} ${y-8} ${200-half} ${tipY} Q${200-half*.55} ${tipY-3} 200 ${y+8}`;
 }
 silhouette+=` Q${200+w*.55} ${top+80} ${right-10} ${bottom-4} Q200 ${bottom+20} 200 ${top}Z`;
 tree+=`<path d="${silhouette}" fill="${shade}" stroke="#082f1e" stroke-width="2" stroke-linejoin="round"/>`;
 // Layered boughs create a sculpted, overlapping evergreen silhouette.
 for(let j=0;j<9+index;j++){
   const t=(j+1)/(10+index), y=top+16+(bottom-top-30)*t;
   const half=w*(.18+.78*t), drop=12+index*1.5;
   tree+=`<path d="M200 ${y-13} Q${200-half*.42} ${y-5} ${200-half} ${y+drop} Q${200-half*.52} ${y+drop-5} 200 ${y+4} Q${200+half*.52} ${y+drop-5} ${200+half} ${y+drop} Q${200+half*.42} ${y-5} 200 ${y-13}Z" fill="${light}" opacity="${.54+j%3*.12}"/>`;
   tree+=`<path d="M200 ${y-8} Q${200-half*.45} ${y+1} ${200-half*.88} ${y+drop-1} M200 ${y-8} Q${200+half*.45} ${y+1} ${200+half*.88} ${y+drop-1}" fill="none" stroke="#8bd69a" stroke-width="1.7" opacity=".5"/>`;
 }
 // Fine needles, clustered along the boughs, with darker inner foliage.
 let needles='',shadow='';
 for(let k=0;k<180-index*18;k++){
   const t=.16+rnd()*.78, y=top+(bottom-top)*t;
   const spread=w*(.12+.82*t), x=200+(rnd()*2-1)*spread;
   const len=3+rnd()*7, lean=(rnd()-.5)*7;
   needles+=`M${x} ${y}l${lean-2} ${-len*.55}m2 ${len*.55}l${lean+3} ${-len*.8}m-3 ${len*.8}l${lean+5} ${-len*.35}`;
   if(k%3===0)shadow+=`M${x} ${y+2}l${lean+2} 5`;
 }
 tree+=`<path d="${shadow}" fill="none" stroke="#052b1b" stroke-width="2" opacity=".52"/><path d="${needles}" fill="none" stroke="#8bd69a" stroke-width="1.25" stroke-linecap="round" opacity=".58"/>`;
 // Small fresh tips and restrained snow caught on the outer branches.
 for(let j=0;j<13;j++){
   const t=.2+rnd()*.72,y=top+(bottom-top)*t,side=rnd()<.5?-1:1;
   const x=200+side*w*(.12+.8*t);
   tree+=`<path d="M${x} ${y+3}q${-side*5} -8 ${-side*11} -8q${side*5} 8 ${side*11} 8Z" fill="#b0e8ad" opacity=".48"/>`;
 }
 if(index<3){
   for(let j=0;j<5;j++){
     const t=.3+j*.12,y=top+(bottom-top)*t,half=w*(.2+.75*t);
     tree+=`<path d="M${200-half} ${y+11}q${half*.12} -5 ${half*.2} -1M${200+half} ${y+11}q${-half*.12} -5 ${-half*.2} -1" stroke="#f5f5e9" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`;
   }
 }
});
tree+=`<path d="M200 58Q164 185 80 414Q200 455 320 414Q236 185 200 58Z" fill="url(#pineGlow)" opacity=".7"/>`;
$('tree').innerHTML=tree;
$('flakes').innerHTML=Array.from({length:60},(_,i)=>`<circle cx="${i*97%390+5}" cy="${i*53%430+8}" r="${1+i%3*.6}" style="animation-duration:${3+i%4}s;animation-delay:-${i*7%50/10}s"/>`).join('');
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
