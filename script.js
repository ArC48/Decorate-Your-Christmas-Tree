const $=id=>document.getElementById(id),svg=$('stage');
const translations={
'Highest score: ':'საუკეთესო შედეგი: ','Leaderboard':'რეიტინგი','🏆 Christmas leaderboard':'🏆 საშობაო რეიტინგი','Top 10 tree decorators':'ნაძვის ხის საუკეთესო 10 მრთველი','← Back':'← უკან','You':'შენ','My score':'ჩემი ქულა','Choose language':'აირჩიე ენა','Decoration size controls':'სათამაშოს ზომის მართვა','Make selected decoration smaller':'მონიშნული სათამაშოს დაპატარავება','Make selected decoration larger':'მონიშნული სათამაშოს გადიდება',
'Star':'ვარსკვლავი','Dove':'მტრედი','Bow':'ბაფთა','Bell':'ზარი','Snowflake':'ფიფქი','Gift box':'საჩუქრის ყუთი','Heart':'გული','Snowman':'თოვლის კაცი','Santa':'სანტა','Toy drum':'სათამაშო დოლი','Toy train':'სათამაშო მატარებელი','Teddy bear':'დათუნია','Nutcracker doll':'მაკნატუნა','Rocking horse':'საქანელა ცხენი','Toy car':'სათამაშო მანქანა','Toy airplane':'სათამაშო თვითმფრინავი','Toy robot':'სათამაშო რობოტი','Toy dinosaur':'სათამაშო დინოზავრი','Toy elephant':'სათამაშო სპილო','Toy rabbit':'სათამაშო კურდღელი','Doll':'თოჯინა','Toy rocket':'სათამაშო რაკეტა','Toy sailboat':'სათამაშო იალქნიანი ნავი','Toy trumpet':'სათამაშო საყვირი','Spinning top':'ბზრიალა','Candy':'კანფეტი','Snow globe':'თოვლის ბურთი','Toy house':'სათამაშო სახლი','Christmas mitten':'საშობაო ხელთათმანი','Yo-yo':'იო-იო',
'Selected decoration size':'მონიშნული სათამაშოს ზომა','Light bulb size':'ნათურის ზომა',
'Tap a decoration, then tap the tree, or drag it on. Drag one off the picture to remove it.':'აირჩიე სათამაშო და დააჭირე ნაძვის ხეს, ან გადაათრიე ხეზე. მოსაშორებლად გადაათრიე სურათის გარეთ.',
'− Smaller':'− დაპატარავება','＋ Larger':'＋ გადიდება','Lights':'ნათურები','Garland':'წვიმები','Undo':'გაუქმება','Clear':'გასუფთავება','Rate my tree':'შეაფასე ჩემი ნაძვის ხე',
'Fullness':'სისავსე','Symmetry':'სიმეტრია','Visual balance':'ვიზუალური ბალანსი','Coverage':'განაწილება','Spacing':'დაშორება','Color harmony':'ფერების ჰარმონია','Variety':'მრავალფეროვნება','Festive details':'საშობაო დეტალები',
'Add more ornaments, but avoid crowding.':'დაამატე სათამაშოები, მაგრამ ნუ გადაავსებ ტოტებს.','The tree has a good amount of decoration.':'ნაძვის ხეს სათამაშოების კარგი რაოდენობა აქვს.','Pair ornaments across the center line and keep them at similar heights.':'სათამაშოები ცენტრის ორივე მხარეს სიმეტრიულად განათავსე და სიმაღლეც შეუხამე.','Move visual weight toward the center and balance the left and right sides.':'სათამაშოები ცენტრთან უფრო დაბალანსებულად გადაანაწილე.','Spread decorations across the upper, middle and lower branches.':'სათამაშოები ზედა, შუა და ქვედა ტოტებზე გადაანაწილე.','Avoid overlaps and leave consistent space between ornaments.':'სათამაშოები ერთმანეთს არ გადააფარო და მათ შორის თანაბარი დაშორება დატოვე.','Use a smaller, more deliberate color palette.':'ფერები უფრო გააზრებულად შეარჩიე და ნაკლები ფერი გამოიყენე.','Mix a few different ornament types without making the tree chaotic.':'სხვადასხვა სათამაშო შეუხამე, ოღონდ ნაძვის ხე არ გადატვირთო.','Beautifully done. Only tiny refinements remain.':'შესანიშნავია! მხოლოდ მცირე დეტალების დახვეწაღა დარჩა.',
'Decorations outside the tree cost points.':'ნაძვის ხის გარეთ მოთავსებული სათამაშოები ქულას გაკლებს.',
'a centered topper':'ცენტრში მოთავსებული წვერის დეკორაცია','lights':'ნათურები','garland':'წვიმები','two presents under the tree':'ორი საჩუქარი ნაძვის ხის ქვეშ','more ornaments on the branches':'მეტი სათამაშო ტოტებზე',
'Add ':'დაამატე ',
'A masterpiece worthy of the North Pole':'ჩრდილოეთ პოლუსის ღირსი შედევრი','An exceptional Christmas tree':'გამორჩეულად ლამაზი ნაძვის ხე','A beautifully decorated tree':'შესანიშნავად მორთული ნაძვის ხე','A festive work in progress':'საშობაო სილამაზე ჯერ კიდევ იქმნება','The elves have some notes':'ელფებს რამდენიმე შენიშვნა აქვთ','A tree waiting for its magic':'ნაძვის ხე თავის ჯადოსნობას ელოდება',
'🏆 New highest score!':'🏆 ახალი რეკორდი!','Keep decorating':'გააგრძელე მორთვა','New tree':'ახალი ნაძვის ხე','Share my tree':'გააზიარე ჩემი ნაძვის ხე',
'Share your tree':'გააზიარე შენი ნაძვის ხე','Choose an app below. Instagram and Messenger may require you to save the picture and attach it in the app.':'აირჩიე სასურველი აპლიკაცია. Instagram-სა და Messenger-ში შესაძლოა სურათის შენახვა და ხელით მიმაგრება დაგჭირდეს.','Save picture':'სურათის შენახვა','Sharing is unavailable here. Save the picture and attach it in your chosen app.':'გაზიარება მიუწვდომელია. შეინახე სურათი და სასურველ აპლიკაციაში თავად დაამატე.','Your tree link was copied. Save the picture and share it in any app.':'ნაძვის ხის ბმული დაკოპირდა. შეინახე სურათი და გააზიარე სასურველ აპლიკაციაში.','The picture could not be made. Take a screenshot instead.':'სურათის შექმნა ვერ მოხერხდა. ამის ნაცვლად გადაიღე ეკრანის სურათი.',
'Facebook':'Facebook','Messenger':'Messenger','Instagram':'Instagram','WhatsApp':'WhatsApp','Other sharing options':'გაზიარების სხვა ვარიანტები','Other':'სხვა',
'Your Christmas tree':'შენი საშობაო ნაძვის ხე','My Christmas tree':'ჩემი საშობაო ნაძვის ხე'
};
let lang='en';
try{lang=localStorage.getItem('christmas-tree-language')==='ka'?'ka':'en'}catch(e){}
const T=value=>lang==='ka'?(translations[value]||value):value;
function applyLanguage(){
 document.documentElement.lang=lang;
 $('bestScore').textContent=T('Highest score: ')+bestScore.toFixed(1)+' / 10';
 $('instructions').textContent=T('Tap a decoration, then tap the tree, or drag it on. Drag one off the picture to remove it.');
 $('decorationSizeLabel').textContent=T('Selected decoration size');
 $('lightSizeLabel').textContent=T('Light bulb size');
 $('sizeDown').textContent=T('− Smaller');$('sizeUp').textContent=T('＋ Larger');
 $('lightsBtn').textContent=T('Lights');$('garlandBtn').textContent=T('Garland');$('undo').textContent=T('Undo');$('clear').textContent=T('Clear');$('rate').textContent=T('Rate my tree');$('leaderboardBtn').textContent=T('Leaderboard');$('leaderboardTitle').textContent=T('🏆 Christmas leaderboard');$('leaderboardSubtitle').textContent=T('Top 10 tree decorators');$('leaderboardBack').textContent=T('← Back');
 $('stage').setAttribute('aria-label',T('Your Christmas tree'));
 document.querySelector('.language-switch').setAttribute('aria-label',T('Choose language'));
 document.querySelector('.size-controls').setAttribute('aria-label',T('Decoration size controls'));
 $('sizeDown').setAttribute('aria-label',T('Make selected decoration smaller'));$('sizeUp').setAttribute('aria-label',T('Make selected decoration larger'));
 document.querySelectorAll('#tray button').forEach(b=>{const name=balls[b.dataset.t]?b.dataset.t+' ball':toyLabels[b.dataset.t]||b.dataset.t;const label=balls[b.dataset.t]?(lang==='ka'?'ბურთი':'ball'):T(name);b.title=label;b.setAttribute('aria-label',label)});
 document.querySelectorAll('.language-switch button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
}

const balls={red:'#e0273f',gold:'#f5bd2e',blue:'#2f7be0',purple:'#9a52d6',silver:'#cfd8e3',green:'#2fae5a',pink:'#ff6fb5',orange:'#ff8c2e',teal:'#18b8b0',white:'#f4f7fb'};
const emo={star:'⭐',dove:'🕊️',bow:'🎀',bell:'🔔',snowflake:'❄️',present:'🎁',snowman:'⛄',drum:'🥁',teddy:'🧸',nutcracker:'🪆',rockingHorse:'🐴',airplane:'✈️',robot:'🤖',dinosaur:'🦖',rabbit:'🐰',doll:'🎎',rocket:'🚀',sailboat:'⛵',trumpet:'🎺',candy:'🍬',snowGlobe:'🔮',toyHouse:'🏠'};
const toyLabels={star:'Star',dove:'Dove',bow:'Bow',bell:'Bell',snowflake:'Snowflake',present:'Gift box',snowman:'Snowman',drum:'Toy drum',teddy:'Teddy bear',nutcracker:'Nutcracker doll',rockingHorse:'Rocking horse',airplane:'Toy airplane',robot:'Toy robot',dinosaur:'Toy dinosaur',rabbit:'Toy rabbit',doll:'Doll',rocket:'Toy rocket',sailboat:'Toy sailboat',trumpet:'Toy trumpet',candy:'Candy',snowGlobe:'Snow globe',toyHouse:'Toy house'};
const art=t=>balls[t]?`<rect x="-4" y="-17" width="8" height="6" rx="1" fill="#e8d9a0"/><circle r="13" fill="${balls[t]}"/><circle cx="-4" cy="-5" r="3.5" fill="#fff" opacity=".65"/><path d="M-12 4Q0 10 12 4" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>`:`<text text-anchor="middle" dominant-baseline="central" font-size="27">${emo[t]}</text>`;
let items=[],past=[],sel='red',drag=null,selectedItem=null;
const BEST_SCORE_KEY='christmas-tree-highest-score';
let bestScore=0;
try{bestScore=Math.max(0,Math.min(10,Number(localStorage.getItem(BEST_SCORE_KEY))||0))}catch(e){}
function renderBestScore(){const el=$('bestScore');if(el)el.textContent=T('Highest score: ')+bestScore.toFixed(1)+' / 10'}
renderBestScore();
const save=()=>past.push(JSON.stringify(items));
const touchLift=e=>e.pointerType==='touch'?76:0;
const at=(e,lift=0)=>new DOMPoint(e.clientX,e.clientY-lift).matrixTransform(svg.getScreenCTM().inverse());
function draw(){
  $('items').innerHTML=items.map((d,i)=>{const base=d.top?1.8:d.t==='present'?1.7:1;return `<g data-i="${i}" class="${d.top?'glow ':''}${d===selectedItem?'selected':''}" transform="translate(${d.x} ${d.y}) scale(${base*(d.s||1)})">${art(d.t)}</g>`}).join('');
  $('sizeDown').disabled=!selectedItem;$('sizeUp').disabled=!selectedItem;
  const range=$('decorationSize');
  if(range){range.disabled=!selectedItem;range.value=selectedItem?Math.round((selectedItem.s||1)*100):100;$('decorationSizeValue').textContent=range.value+'%'}
}
function pick(t){sel=t;document.querySelectorAll('#tray button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))}
Object.keys({...balls,...emo}).forEach(t=>{
  const b=document.createElement('button');b.dataset.t=t;b.title=balls[t]?(t+' ball'):toyLabels[t]||t;b.setAttribute('aria-label',b.title);
  b.innerHTML=`<svg viewBox="-18 -19 36 36">${art(t)}</svg>`;
  b.onpointerdown=e=>{pick(t);drag={kind:'tray',t,x:e.clientX,y:e.clientY};};
  b.onclick=()=>pick(t);$('tray').append(b);
});
svg.addEventListener('pointerdown',e=>{
  const g=e.target.closest('[data-i]'),p=at(e,touchLift(e));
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
    const p=at(e,touchLift(e));save();selectedItem={t:drag.t,x:p.x,y:p.y};items.push(selectedItem);drag={kind:'new',item:selectedItem,moved:true};draw();return;
  }
  if(drag.kind==='existing'){
    if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<7)return;
    if(!drag.moved){save();drag.moved=true;}
  }
  if(drag.kind==='new'||drag.kind==='existing'){
    const p=at(e,touchLift(e));drag.item.x=p.x;drag.item.y=p.y;drag.item.top=false;draw();
  }
});
function drop(e){
  if(drag&&(drag.kind==='new'||drag.kind==='existing')){
    const r=svg.getBoundingClientRect(),d=drag.item;
    if(e.clientX<r.left||e.clientX>r.right||e.clientY-touchLift(e)<r.top||e.clientY-touchLift(e)>r.bottom){items=items.filter(o=>o!==d);selectedItem=null;}
    else if(['star','dove','crown'].includes(d.t)&&Math.hypot(d.x-200,d.y-60)<45){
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
function clearTree(){save();items=[];selectedItem=null;toggle('lights',false);toggle('garland',false);draw()}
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
const clamp=(v,a=0,b=10)=>Math.max(a,Math.min(b,v));
const avg=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:0;
function judgeTree(){
  const on=items.filter(d=>!d.top&&inTree(d)),n=on.length;
  const share=f=>n?on.filter(f).length/n:0;
  const fullness=n===0?0:n<10?n*.48:n<22?4.8+(n-10)*.43:n<=30?9.96-(n-22)*.005:Math.max(3.5,9.92-(n-30)*.42);

  // Each ornament seeks a partner at its mirrored position across the tree's center.
  const symmetry=n<2?0:avg(on.map(d=>{
    let nearest=Infinity;
    on.forEach(o=>{if(o===d)return;const dx=(d.x+o.x)-400,dy=d.y-o.y;nearest=Math.min(nearest,Math.hypot(dx,dy))});
    return Math.exp(-nearest/48)*10;
  }));

  // A centered visual mass matters more than merely having equal counts on both sides.
  const weighted=on.map(d=>({x:d.x,y:d.y,w:(d.s||1)*(d.t==='present'?1.5:1)}));
  const totalWeight=weighted.reduce((a,d)=>a+d.w,0)||1;
  const cx=weighted.reduce((a,d)=>a+d.x*d.w,0)/totalWeight;
  const cy=weighted.reduce((a,d)=>a+d.y*d.w,0)/totalWeight;
  const balance=clamp(10-Math.abs(cx-200)*.105-Math.abs(cy-275)*.018);

  // Measure coverage across three height bands and five horizontal columns.
  const cells=new Set(on.map(d=>{
    const band=d.y<190?0:d.y<310?1:2;
    const col=Math.max(0,Math.min(4,Math.floor(d.x/80)));
    return band+':'+col;
  }));
  const distribution=clamp((cells.size/12)*10)*(n<9?n/9:1);

  // Penalize overlaps, while also rewarding a consistent breathing room between ornaments.
  let collisions=0,closePairs=0,pairs=0,spacingValues=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    const d=Math.hypot(on[i].x-on[j].x,on[i].y-on[j].y);
    const minGap=24*((on[i].s||1)+(on[j].s||1))/2;
    pairs++;
    if(d<minGap)collisions+=Math.pow((minGap-d)/minGap,2);
    if(d<34)closePairs++;
    spacingValues.push(d);
  }
  const collisionPenalty=pairs?Math.min(5,collisions/Math.max(1,n)*5):0;
  const spacing=clamp(10-collisionPenalty-(pairs?closePairs/pairs*2:0));

  // A restrained palette looks more intentional than using every available color.
  const colorCounts={};
  on.forEach(d=>{if(balls[d.t])colorCounts[d.t]=(colorCounts[d.t]||0)+1});
  const palette=Object.keys(colorCounts);
  const paletteScore=palette.length===0?6:palette.length<=4?9.5:Math.max(4.5,9.5-(palette.length-4)*1.15);
  const colorBalance=palette.length>1?clamp(10-(Math.max(...Object.values(colorCounts))/n)*5):7;
  const colorHarmony=paletteScore*.7+colorBalance*.3;

  const variety=clamp(new Set(on.map(d=>d.t)).size*1.35);
  const gifts=items.filter(d=>d.t==='present'&&d.y>410).length;
  let magic=0;const missing=[];
  [[items.some(d=>d.top),3,'a centered topper'],[shown('lights'),2,'lights'],[shown('garland'),1.5,'garland'],[gifts>=2,1.5,'two presents under the tree'],[n>=16,2,'more ornaments on the branches']]
    .forEach(([ok,v,name])=>ok?magic+=v:missing.push(name));

  const floating=items.filter(d=>!d.top&&!inTree(d)&&d.y<430).length;
  const rows=[
    ['Fullness',fullness,.15,n<18?'Add more ornaments, but avoid crowding.':'The tree has a good amount of decoration.'],
    ['Symmetry',symmetry,.22,'Pair ornaments across the center line and keep them at similar heights.'],
    ['Visual balance',balance,.16,'Move visual weight toward the center and balance the left and right sides.'],
    ['Coverage',distribution,.14,'Spread decorations across the upper, middle and lower branches.'],
    ['Spacing',spacing,.12,'Avoid overlaps and leave consistent space between ornaments.'],
    ['Color harmony',colorHarmony,.08,'Use a smaller, more deliberate color palette.'],
    ['Variety',variety,.05,'Mix a few different ornament types without making the tree chaotic.'],
    ['Festive details',magic,.08,lang==='ka'?'დაამატე '+missing.map(T).join(', ')+'.':'Add '+missing.join(', ')+'.']];
  if(n===0) rows.forEach(row=>row[1]=0);
  const score=n===0?0:clamp(rows.reduce((sum,r)=>sum+r[1]*r[2],0)-Math.min(1.8,floating*.35));
  const ratedScore=Number(score.toFixed(1));
  const isNewHighestScore=ratedScore>bestScore;
  if(isNewHighestScore){bestScore=ratedScore;try{localStorage.setItem(BEST_SCORE_KEY,bestScore.toFixed(1))}catch(e){}}
  renderBestScore();
  const title=score>=9?'A masterpiece worthy of the North Pole':score>=8?'An exceptional Christmas tree':score>=7?'A beautifully decorated tree':score>=5?'A festive work in progress':score>=3?'The elves have some notes':'A tree waiting for its magic';
  const phrasePools=[["Every beautiful tree begins with a single little spark.","The branches are quiet for now, but their story is only beginning.","Even the smallest start can become something wonderful.","Your tree is waiting for a little love and a little wonder.","No magic yet — but there is plenty of room for it to grow.","The North Pole has an empty place on its decorating list, and it has your name on it.","A bare tree is not a failure. It is a fresh beginning.","One ornament at a time. You have got this.","The lights are not shining yet, but they will.","Every masterpiece starts with a blank canvas."],["The elves are a little worried — but they believe in you.","A few lonely branches are calling for some Christmas cheer.","It is looking a little blue under those branches. Let us bring back the sparkle.","The magic is hiding. Keep decorating and coax it out.","Not every first attempt is magical. The next one can be.","A little more color, a little more care, and this tree can bloom.","The snow is falling, the bells are waiting — your tree can still shine.","Do not give up on this little tree. It has potential.","The ornaments have not found their rhythm yet. Try again, little by little.","Even the elves need a second attempt sometimes."],["There is a spark here. Give it a reason to shine brighter.","A promising start — the best decorations are still to come.","The tree is waking up. Keep that Christmas spirit going.","A little more balance could turn this into something lovely.","You have planted the seeds of a festive masterpiece.","The magic is beginning to peek through the branches.","Keep going. This tree is closer than you think.","The elves see potential — and they are a tough crowd.","A good beginning deserves a beautiful finish.","Add a little harmony and let the Christmas spirit take over."],["Now that is starting to feel like Christmas.","The tree has found its festive heartbeat.","The elves are smiling — and they are hard to impress.","A lovely effort with plenty of personality.","The branches are brighter, and the magic is getting stronger.","You are turning simple decorations into something special.","A cheerful tree with a little more magic still to discover.","The North Pole is taking notice. Keep polishing those details.","Your Christmas spirit is showing in every branch.","A few thoughtful touches could make this one unforgettable."],["Beautifully done — this tree has real Christmas charm.","The ornaments are dancing together in perfect holiday spirit.","You have given these branches a wonderful glow.","The elves approve. And they do not hand out praise lightly.","A balanced, joyful tree that feels like home at Christmas.","This is the kind of tree that makes winter feel warmer.","You are not just decorating a tree; you are making a little Christmas magic.","Every detail feels more intentional. Lovely work.","The North Pole would proudly put this one on display.","A gorgeous effort. The magic is unmistakable."],["A stunning tree — the elves are taking notes.","This is pure Christmas magic, branch by beautiful branch.","You have an eye for festive beauty. What a lovely tree.","The North Pole called. They want their decorating champion back.","So much harmony, so much heart — absolutely beautiful.","This tree could make even the grumpiest Grinch smile.","A true holiday showstopper. You should be proud.","The lights, the balance, the sparkle — you nailed it.","A masterpiece with warmth in every ornament.","You have made something genuinely magical."],["A perfect little wonderland. The elves are speechless.","This tree belongs in the grand hall at the North Pole.","Flawless festive harmony. Santa himself would be impressed.","You did not decorate a tree — you created a Christmas masterpiece.","The magic is overflowing. What an extraordinary tree.","A triumph of balance, beauty, and Christmas spirit.","The elves have officially run out of suggestions. Just applause.","This is the tree people gather around and remember.","Absolutely spectacular. You made the season shine.","A ten out of ten Christmas wonder. Pure magic."]];
  const phrasePoolsKa=[
["ყველა ლამაზი ნაძვის ხე ერთი პატარა ნაპერწკლიდან იწყება.","ტოტები ჯერ ჩუმადაა, მაგრამ მათი ამბავი ახლა იწყება.","ყველაზე პატარა დასაწყისიც შეიძლება საოცრებად იქცეს.","შენს ნაძვის ხეს ცოტაოდენი სიყვარული და ჯადოსნობა ელოდება.","ჯადოსნობა ჯერ არ გამოჩენილა — მაგრამ მისთვის უამრავი ადგილია.","ჩრდილოეთ პოლუსზე შენს ნაძვის ხეს უკვე ელოდებიან.","შიშველი ნაძვის ხე მარცხი არ არის — ეს ახალი დასაწყისია.","თითო სათამაშო თითო ნაბიჯია. შენ ამას შეძლებ.","ნათურები ჯერ არ ანათებს, მაგრამ აუცილებლად აინთება.","ყველა შედევრი ცარიელი ტილოთი იწყება."],
["ელფები ცოტათი ღელავენ, თუმცა შენი სჯერათ.","რამდენიმე მარტოხელა ტოტი საშობაო სიხარულს ითხოვს.","ამ ტოტებთან ცოტა სევდიანი ზამთარია — დავაბრუნოთ ბრწყინვალება.","ჯადოსნობა იმალება. გააგრძელე მორთვა და გამოიხმე.","პირველი ცდა ყოველთვის ჯადოსნური არ არის. შემდეგი შეიძლება იყოს.","ცოტა მეტი ფერი და ყურადღება — და ეს ნაძვის ხე აყვავდება.","თოვლი მოდის, ზარები გელოდება — შენს ნაძვის ხეს ჯერ კიდევ შეუძლია გაბრწყინება.","ამ პატარა ნაძვის ხეზე ხელი არ ჩაიქნიო. მას დიდი პოტენციალი აქვს.","სათამაშოებს ჯერ თავიანთი ადგილი ვერ უპოვიათ. ნელ-ნელა სცადე.","ელფებსაც სჭირდებათ ხანდახან მეორე ცდა."],
["აქ უკვე ნაპერწკალი ჩანს. მიეცი მიზეზი, რომ უფრო მეტად გაბრწყინდეს.","იმედისმომცემი დასაწყისია — საუკეთესო სათამაშოები ჯერ წინ არის.","ნაძვის ხე იღვიძებს. შეინარჩუნე საშობაო განწყობა.","ცოტა მეტი ბალანსი ამ ნაძვის ხეს ნამდვილ სილამაზედ აქცევს.","შენ უკვე თესავ საშობაო შედევრის მარცვლებს.","ჯადოსნობა ტოტებს შორის ნელ-ნელა იპარება.","არ გაჩერდე — სასურველ შედეგთან უფრო ახლოს ხარ, ვიდრე გგონია.","ელფები პოტენციალს ხედავენ — და ისინი იოლად არავის აქებენ.","კარგ დასაწყისს ლამაზი დასასრული ეკუთვნის.","ცოტა მეტი ჰარმონია და შობა ნამდვილ ჯადოსნობად იქცევა."],
["აი, უკვე შობა იგრძნობა!","ნაძვის ხემ თავისი სადღესასწაულო რიტმი იპოვა.","ელფები იღიმიან — მათი გაოცება კი ადვილი არ არის.","ლამაზი ნამუშევარია, თავისი განსაკუთრებული ხასიათით.","ტოტები უფრო ნათელია და ჯადოსნობა ძლიერდება.","უბრალო სათამაშოებს რაღაც განსაკუთრებულად აქცევ.","მხიარული ნაძვის ხეა, რომელსაც კიდევ ცოტა ჯადოსნობა აკლია.","ჩრდილოეთ პოლუსმაც შეგამჩნია. დეტალები დახვეწე.","შენი საშობაო განწყობა ყველა ტოტზე იგრძნობა.","რამდენიმე გააზრებული შტრიხი ამ ნაძვის ხეს დაუვიწყარს გახდის."],
["შესანიშნავია — ამ ნაძვის ხეს ნამდვილი საშობაო ხიბლი აქვს.","სათამაშოები სადღესასწაულო ჰარმონიაში ცეკვავენ.","ამ ტოტებს საოცარი ნათება აჩუქე.","ელფები მოწონებით თავს აქნევენ — ქებას იოლად არ იმეტებენ.","დაბალანსებული და მხიარული ნაძვის ხეა, რომელიც სახლს მოგაგონებს.","ასეთი ნაძვის ხე ზამთარს უფრო თბილს ხდის.","შენ უბრალოდ ნაძვის ხე კი არ მორთე — პატარა საშობაო ჯადოსნობა შექმენი.","ყველა დეტალი გააზრებულად გამოიყურება. ყოჩაღ!","ჩრდილოეთ პოლუსზე ამ ნაძვის ხეს სიამაყით გამოფენდნენ.","ულამაზესი ნამუშევარია. ჯადოსნობა აშკარაა."],
["თვალწარმტაცი ნაძვის ხეა — ელფები ჩანაწერებს აკეთებენ.","ეს ნამდვილი საშობაო ჯადოსნობაა, ტოტიდან ტოტამდე.","სადღესასწაულო სილამაზის შესანიშნავი შეგრძნება გაქვს!","ჩრდილოეთ პოლუსიდან დარეკეს — თავიანთი საუკეთესო მრთველი უკან უნდათ.","რამდენი ჰარმონია და სითბოა — უბრალოდ საოცარია.","ამ ნაძვის ხეს ყველაზე ჯუჯღუნა გრინჩის გაღიმებაც შეუძლია.","ნამდვილი სადღესასწაულო სანახაობაა. იამაყე საკუთარი ნამუშევრით.","ნათება, ბალანსი და ბრწყინვალება — ყველაფერი იდეალურად გამოგივიდა.","შედევრი, სადაც თითოეულ სათამაშოში სითბო იგრძნობა.","შენ მართლაც ჯადოსნური რამ შექმენი."],
["იდეალური პატარა ზღაპარია. ელფებს სიტყვები არ ჰყოფნით.","ეს ნაძვის ხე ჩრდილოეთ პოლუსის დიდ დარბაზს ეკუთვნის.","სადღესასწაულო ჰარმონია უნაკლოა. თვით სანტაც აღფრთოვანებული დარჩებოდა.","შენ ნაძვის ხე კი არ მორთე — საშობაო შედევრი შექმენი.","ჯადოსნობა ირგვლივ იღვრება. რა საოცარი ნაძვის ხეა!","ბალანსის, სილამაზისა და საშობაო სულის ნამდვილი ზეიმია.","ელფებს რჩევები ამოეწურათ. მხოლოდ ტაში დარჩა.","ეს ის ნაძვის ხეა, რომლის გარშემოც ადამიანები იკრიბებიან და მოგონებებს ქმნიან.","უბრალოდ დიდებულია. შენ ეს სეზონი გააბრწყინე.","ათი ქულიდან ათი — ნამდვილი საშობაო საოცრება!"]];
  const phraseTier=n===0?0:score<3?1:score<5?2:score<7?3:score<8?4:score<9?5:6;
  const phrases=phrasePools[phraseTier];
  const phraseIndex=Math.floor(Math.random()*phrases.length);
  const phrase=lang==='ka'?phrasePoolsKa[phraseTier][phraseIndex]:phrases[phraseIndex];
  const stars=Math.round(score/2),worst=[...rows].sort((a,b)=>a[1]-b[1])[0];
  let tip=worst[1]>=9?T('Beautifully done. Only tiny refinements remain.'):T(worst[3]);
  if(floating)tip+=' '+T('Decorations outside the tree cost points.');
  $('result').innerHTML=`${isNewHighestScore?'<div class="new-record">'+T('🏆 New highest score!')+'</div>':''}<h2>${T(title)}</h2><p class="score-phrase">${phrase}</p><div style="font-size:3rem">${ratedScore.toFixed(1)}<small style="font-size:1rem"> / 10</small></div><div style="color:#e5a50a;font-size:1.8rem">${'★'.repeat(stars)+'☆'.repeat(5-stars)}</div>${rows.map(r=>`<div class="bar"><span>${T(r[0])}</span><span><i style="width:${r[1]*10}%"></i></span><span>${Math.round(r[1])}</span></div>`).join('')}<p>${tip}</p><div class="row"><button id="keep">${T('Keep decorating')}</button><button id="again">${T('New tree')}</button><button id="share">${T('Share my tree')}</button></div>`;
  $('share').onclick=()=>shareTree(ratedScore.toFixed(1),title);
  $('keep').onclick=()=>$('result').close();
  $('again').onclick=()=>{clearTree();toggle('lights',false);toggle('garland',false);$('result').close()};
  $('result').showModal();
}

const leaderboardPlayers=[
 {name:'santiko',score:9.5},{name:'111111',score:9.3},
 {name:'xX_treeLord_Xx',score:9.1},{name:'გიოოო',score:8.9},
 {name:'snowman_404',score:8.7},{name:'ლოლიკო',score:8.5},
 {name:'tree_boi',score:8.2},{name:'123456789',score:7.8},
 {name:'ნაძვისფანი',score:7.1},{name:'xxSanta69xx',score:6.0}
];
function renderLeaderboard(){
 const entries=leaderboardPlayers.map(p=>({...p}));
 if(bestScore>=6)entries.push({name:T('My score'),score:bestScore,isUser:true});
 entries.sort((a,b)=>b.score-a.score||Number(!!b.isUser)-Number(!!a.isUser));
 $('leaderboardList').innerHTML=entries.slice(0,10).map((p,i)=>
  `<li class="${p.isUser?'your-rank':''}"><span class="rank-number">${i+1}</span><span class="player-name">${p.name}</span><strong>${p.score.toFixed(1)}</strong></li>`
 ).join('');
}
function openLeaderboard(){
 renderLeaderboard();
 document.body.classList.add('leaderboard-open');
 $('leaderboardPage').hidden=false;
 $('leaderboardBtn').blur();
}
function closeLeaderboard(){
 document.body.classList.remove('leaderboard-open');
 $('leaderboardPage').hidden=true;
}
$('leaderboardBtn').onclick=openLeaderboard;
$('leaderboardBack').onclick=closeLeaderboard;

$('rate').onclick=judgeTree;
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
      x.fillText(lang==='ka'?`ჩემმა ნაძვის ხემ ${score}/10 ქულა მიიღო`:`My tree scored ${score} out of 10`,540,1262);
      x.fillStyle='#f5bd2e';x.font='42px Fredoka,system-ui,sans-serif';
      x.fillText(T(title),540,1322);
      c.toBlob(blob=>blob?res({blob,url:c.toDataURL('image/png')}):rej(),'image/png');
    };
    img.onerror=rej;
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy));
  });
}
async function shareTree(score,title){
  const pic=await picture(score,title).catch(()=>null);
  if(!pic){$('result').querySelector('p').textContent=T('The picture could not be made. Take a screenshot instead.');return}
  const {blob,url}=pic;
  const message=lang==='ka'?`ჩემმა ნაძვის ხემ ${score}/10 ქულა მიიღო. შენ უკეთესს შეძლებ?`:`My Christmas tree scored ${score}/10. Can you beat it?`;
  const site=encodeURIComponent(SITE),text=encodeURIComponent(message);
  const icon={
    facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.8v8z"/></svg>',
    messenger:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C6.4 2 2 6.1 2 11.2c0 2.9 1.4 5.5 3.7 7.2V22l3.4-1.9c.9.2 1.9.4 2.9.4 5.6 0 10-4.1 10-9.2S17.6 2 12 2m1 12.4-2.6-2.8-5 2.8 5.5-5.9 2.7 2.8 4.9-2.8z"/></svg>',
    instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.8" r="1.2" fill="currentColor"/></svg>',
    whatsapp:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a9.7 9.7 0 0 0-8.3 14.8L2.4 22l5.4-1.4A10 10 0 1 0 12 2m0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-3.2.8.9-3.1-.2-.3A8 8 0 1 1 12 19.8m4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7.1 7.1 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.4l.4-.5.2-.4c.1-.1 0-.3 0-.4s-.5-1.3-.7-1.8-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3s-.8.8-.8 1.9.8 2.2.9 2.4a9.2 9.2 0 0 0 3.5 3.1c.5.2.9.4 1.2.5.5.2 1 .2 1.4.1.4-.1 1.4-.6 1.6-1.1s.2-1 .2-1.1-.2-.2-.4-.3"/></svg>',
    other:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4m0 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4m0 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4"/></svg>'
  };
  $('result').innerHTML=`<h2>${T('Share your tree')}</h2><img src="${url}" alt="${T('Your Christmas tree')}"><p id="note">${T('Choose an app below. Instagram and Messenger may require you to save the picture and attach it in the app.')}</p><div class="share-grid">
    <a class="share-option facebook" aria-label="Facebook" title="Facebook" href="https://www.facebook.com/sharer/sharer.php?u=${site}" target="_blank" rel="noopener">${icon.facebook}</a>
    <a class="share-option messenger" aria-label="Messenger" title="Messenger" href="https://www.messenger.com/" target="_blank" rel="noopener">${icon.messenger}</a>
    <a class="share-option instagram" aria-label="Instagram" title="Instagram" href="https://www.instagram.com/" target="_blank" rel="noopener">${icon.instagram}</a>
    <a class="share-option whatsapp" aria-label="WhatsApp" title="WhatsApp" href="https://wa.me/?text=${text}%20${site}" target="_blank" rel="noopener">${icon.whatsapp}</a>
    <button class="share-option other" id="otherShare" type="button" aria-label="${T('Other sharing options')}" title="${T('Other')}">${icon.other}</button>
  </div><div class="row"><button id="saveImg">${T('Save picture')}</button><button id="back">${T('Keep decorating')}</button></div>`;
  $('back').onclick=()=>$('result').close();
  const file=new File([blob],'my-christmas-tree.png',{type:'image/png'}),note=$('note');
  const failed=()=>note.textContent=T('Sharing is unavailable here. Save the picture and attach it in your chosen app.');
  $('otherShare').onclick=async()=>{
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      try{await navigator.share({files:[file],title:T('My Christmas tree'),text:message+' '+SITE})}catch(e){if(e.name!=='AbortError')failed()}
    }else if(navigator.share){
      try{await navigator.share({title:T('My Christmas tree'),text:message,url:SITE})}catch(e){if(e.name!=='AbortError')failed()}
    }else{
      try{await navigator.clipboard.writeText(SITE);note.textContent=T('Your tree link was copied. Save the picture and share it in any app.')}catch(e){failed()}
    }
  };
  const d=await dl;
  $('saveImg').onclick=()=>{
    if(d)d.save({filename:file.name,data:blob}).catch(e=>{if(e.code!=='declined')failed()});
    else{const a=document.createElement('a');a.href=url;a.download=file.name;a.click()}
  };
}
let seed=7;
const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
let tree='<path d="M182 420H218L224 468H176Z" fill="#6b3f22"/><path d="M191 428v36M206 424v40" stroke="#452611" stroke-width="3"/>';
[[220,438,156],[176,376,134],[132,312,112],[92,250,90],[56,188,66]].forEach(([a,b,w],i)=>{
  const n=10-i,tips=[];
  let d=`M200 ${a}Q${200+w*.3} ${a+(b-a)*.7} ${200+w} ${b}`;
  for(let k=1;k<=n;k++){
    const x=200+w-2*w*k/n,y=b+(k<n?Math.sin(Math.PI*k/n)*14:0);
    d+=`Q${x+w/n} ${y-24} ${x} ${y}`;tips.push([x,y]);
  }
  tree+=`<path d="${d}Q${200-w*.3} ${a+(b-a)*.7} 200 ${a}Z" fill="${['#0f4a2d','#155c39','#1c7047','#248353','#2d9660'][i]}" stroke="#0b3a23" stroke-width="2"/>`;
  let needles='';
  for(let k=0;k<60-i*8;k++){
    const t=.3+rnd()*.65,y=a+(b-a)*t,x=200+(rnd()*2-1)*w*t*.75;
    needles+=`M${x-6} ${y+6}L${x} ${y}L${x+6} ${y+6}`;
  }
  tree+=`<path d="${needles}" fill="none" stroke="#7bd89a" stroke-width="1.5" stroke-linecap="round" opacity=".4"/>`;
  tips.forEach(([x,y],k)=>{if(k<n-1&&k%2===i%2)tree+=`<path d="M${x-10} ${y-3}q10-10 20 0q-10 5-20 0z" fill="#f6f3ea" opacity=".9"/>`});
});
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


document.querySelectorAll('.language-switch button').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;try{localStorage.setItem('christmas-tree-language',lang)}catch(e){}applyLanguage()}));
applyLanguage();
