'use strict';
const {icon,stars,rose,corners,chart}=Trim;
const {render,rep}=Ink;
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const root=$('#game');
const options=new URLSearchParams(location.search);
const shot=options.get('shot');
const examples={play:1957,lens:1143,complete:2466,atlas:1847};
const preview=Object.hasOwn(examples,shot);
const lockedSeed=options.get('seed')?.replace(/[^a-zA-Z0-9_-]/g,'').slice(0,14);
const difficulties=[
  {title:'Gentle',n:5,par:150,perfect:2,limit:5},
  {title:'Classic',n:7,par:120,perfect:1,limit:3},
  {title:'Sharp-eyed',n:9,par:90,perfect:0,limit:2}
];
const labels=['Original','Altered copy'];
const fmt=n=>String(n).padStart(2,'0');
const clock=t=>fmt(Math.floor(t/60))+':'+fmt(Math.floor(t%60));
const keycap=k=>`<kbd>${k}</kbd>`;
const btn=(action,body,cls='',label='')=>`<button class="${cls}" data-act="${action}" ${label?`aria-label="${label}" title="${label}"`:''}>${body}</button>`;
const key='twin-tides.save.1';
const freshSeed=()=>String(1000+Math.floor(Math.random()*99000));
const baseSeed=lockedSeed||(preview?String(examples[shot]):freshSeed());
function load(){
  const blank={medals:[[],[],[]],difficulty:1,quiet:false};
  if(preview)return blank;
  try{
    const save=JSON.parse(localStorage.getItem(key));
    if(difficulties[save?.difficulty]&&save.medals?.length===3&&save.medals.every(Array.isArray))return save;
  }catch{}
  return blank;
}
const book=load();
function storeBook(){
  if(!preview)try{localStorage.setItem(key,JSON.stringify(book));}catch{}
}
const settings=()=>difficulties[book.difficulty];
const medals=()=>book.medals[book.difficulty];
const unlocked=()=>Math.min(5,medals().length);
const earned=()=>medals().reduce((v,m)=>v+m.stars,0);
const total=()=>medals().reduce((v,m)=>v+m.score,0);
const state={screen:'title',selected:unlocked(),seed:baseSeed,mode:'campaign',index:0,bank:0,chain:0,last:-Infinity,overlay:'',found:[],deck:[]};
let staged=false, shifted=false, sound;
const pos={x:300,y:250,panel:0,keys:false,inside:false};
const clamp=(v,hi)=>Math.max(0,Math.min(v,hi));
const modeText=()=>({daily:'Daily',random:'Random',campaign:'Plate'})[state.mode];
const ms=()=>state.bank+(state.screen==='play'&&!state.overlay&&!staged?performance.now()-state.start:0);
const streak=()=>ms()-state.last<=10000?state.chain:0;
const seconds=()=>Math.floor(ms()/1000);
const lensOn=()=>shifted||state.lens;
const seedLabel=seed=>`<span class="seed">Seed <b>${seed}</b></span>`;
function resize(){
  $('#desk').style.setProperty('--scale',Math.min(innerWidth/1280,innerHeight/720));
}
window.addEventListener('resize',resize);
resize();
$('#engraving').innerHTML=Trim.waves();

function initSound(){
  try{
    sound ||= new AudioContext();
    if(sound.state==='suspended')sound.resume().catch(()=>{});
  }catch{}
}
function playSound(kind){
  if(!sound||book.quiet||staged)return;
  const t=sound.currentTime;
  if(kind==='paper'){
    const buf=sound.createBuffer(1,Math.floor(sound.sampleRate*.13),sound.sampleRate);
    const data=buf.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=(Math.random()-.5)*Math.sin(Math.PI*i/data.length);
    const src=sound.createBufferSource(), filter=sound.createBiquadFilter(), gain=sound.createGain();
    src.buffer=buf;
    filter.type='bandpass';filter.frequency.setValueAtTime(1500,t);filter.frequency.exponentialRampToValueAtTime(350,t+.13);
    gain.gain.value=.16;src.connect(filter).connect(gain).connect(sound.destination);src.start();
    return;
  }
  const melody={ding:[660,988,1320],miss:[196,132],hint:[494,659],win:[523,659,784,1046,1318,1568],tick:[733]};
  melody[kind].forEach((hz,i)=>{
    const start=t+i*(kind==='win'?.11:.07);
    const oscillator=sound.createOscillator(),volume=sound.createGain();
    oscillator.frequency.value=hz;
    oscillator.type=kind==='miss'?'triangle':'sine';
    volume.gain.setValueAtTime(.0001,start);
    volume.gain.exponentialRampToValueAtTime(.09,start+.008);
    volume.gain.exponentialRampToValueAtTime(.0001,start+.46);
    oscillator.connect(volume).connect(sound.destination);
    oscillator.start(start);oscillator.stop(start+.5);
  });
}
function unfreeze(){
  if(staged){
    staged=false;state.start=performance.now();
    document.body.classList.remove('staged');
  }
  if(!book.quiet&&(!sound||sound.state!=='running'))initSound();
}
addEventListener('pointerdown',unfreeze,true);
addEventListener('keydown',unfreeze,true);

function cutTo(screen,html){
  state.screen=screen;
  state.overlay='';
  $('#dialog').innerHTML='';
  root.className=screen;
  root.innerHTML=html;
  if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur();
}
function difficultyPick(full=false){
  return `<div class="options ${full?'wide':''}" aria-label="Difficulty">`+difficulties.map(({title,n},i)=>
    btn('difficulty'+i,`${title}${full?`<small>${n} changes</small>`:''}`,i===book.difficulty?'current':'')).join('')+'</div>';
}
function utilities(){
  return btn('sound',icon(book.quiet?'mute':'audio',21),'round',book.quiet?'Unmute (M)':'Mute (M)')+btn('help',icon('help',23),'round','How to play (?)');
}
function shortCuts(){
  return btn('daily',icon('daily')+'Daily plate','action primary')+btn('random',icon('random')+'Random plate','action ocean');
}
function title(){
  const seed=state.seed;
  cutTo('title',`<div class="ornate">${corners()}</div>
    <section class="front">
      <div class="emblem"><i></i>${rose(87)}<i></i></div>
      <div class="folio">An illustrated spot-the-difference voyage</div>
      <h1>Twin Tides</h1><h2>The Cartographer’s Double</h2>
      <p>Apprentice, a tide-spirit has meddled with our atlas. Compare each chart with its twin and mark the changes to restore all six plates.</p>
      ${difficultyPick(true)}
      ${btn('atlas','Open the atlas '+icon('next',25)+keycap('Enter'),'action primary large')}
      <div class="choices">${shortCuts()}</div>
    </section>
    <aside class="porthole">${render(0,'title',{}, '0 0 500 500')}${rose(95)}</aside>
    <div class="front-foot">${seedLabel(seed)}${utilities()}</div>`);
}
function thumb(i){
  const m=medals()[i],locked=i>unlocked(),selected=state.selected===i;
  const status=m?'Cleared':locked?'Locked':'Open';
  const info=m?stars(m.stars,22)+`<span>${icon('time',16)}${clock(m.time)}</span>`:
    locked?`${icon('lock',15)} Locked`:`${icon('twinkle',18)} Ready to explore`;
  return btn('plate'+i,`<div class="print">${render(i,'map'+i,{},'0 56 600 335')}${corners()}
      <div class="number">${fmt(i+1)}</div>
      ${m?`<b class="seal">${icon('check',15)} Cleared</b>`:''}</div>
      <h3>${plates[i].name}</h3><div class="condition">${info}</div>`,
    `card ${selected?'selected ':''}${locked?'locked':''}`,`${plates[i].name} · ${status}`);
}
function atlas(){
  state.selected=Math.min(state.selected,unlocked());
  cutTo('atlas',`<header class="maptop">
    ${btn('title',icon('back',22)+rose(57)+'<strong>Twin Tides</strong>','wordmark','Back to title')}
    <div class="mapheading"><h1>Campaign Atlas</h1><span>${medals().length} of 6 plates restored &nbsp; ${icon('score',17)} ${earned()} / 18</span></div>
    ${difficultyPick()}</header>
    <section class="paper">${chart()}<div class="route">${[0,1,2,5,4,3].map(thumb).join('')}</div>
    <div class="notice" role="status"></div></section>
    <footer class="mapfoot"><div class="navigate">${keycap('Arrows')} Choose ${keycap('Enter')} Play</div>
      <div class="choices">${shortCuts()}</div>
      <div>${medals().length===6?btn('rank','View rank','action ocean'):seedLabel(state.seed)}${utilities()}</div>
    </footer>`);
}
function selectPlate(i){
  if(i>unlocked()){
    const notice=$('.notice');
    notice.textContent=`Restore ${plates[unlocked()].name} to continue the route.`;
    notice.classList.add('show');
    clearTimeout(state.noticeTimer);
    state.noticeTimer=setTimeout(()=>notice.classList.remove('show'),2400);
    return false;
  }
  state.selected=i;
  $$('.card').forEach(b=>b.classList.toggle('selected',Number(b.dataset.act.slice(5))===i));
  return true;
}
function deal(index,seed){
  const rng=randomStream(seed+'#'+index), pool=plates[index].spots;
  const keys=Object.keys(pool);
  for(let i=keys.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1));
    [keys[i],keys[j]]=[keys[j],keys[i]];
  }
  const deck=[];
  for(const key of keys){
    const [name,x,y,r,kind]=pool[key];
    if(deck.every(t=>Math.hypot(t.x-x,t.y-y)>t.r+r+10)){
      deck.push({key,name,x,y,r,kind,variant:rng()<.5?1:2});
    }
  }
  // Retain the shuffle while giving each quadrant a place in the puzzle.
  const quadrant=t=>(t.x>=300?1:0)+(t.y>=250?2:0);
  const included=deck.slice(0,settings().n);
  for(let q=0;q<4;q++){
    if(included.some(t=>quadrant(t)===q))continue;
    const extra=deck.find(t=>quadrant(t)===q);
    const repeat=included.findLastIndex((t,i)=>included.some((u,j)=>j<i&&quadrant(u)===quadrant(t)));
    if(extra&&repeat>=0)included[repeat]=extra;
  }
  return included;
}
function bar(){
  return `<header class="hud">
    <section class="location">${btn('atlas',rose(67),'home','Atlas (Esc)')}
      <div><div class="folio">${modeText()} ${fmt(state.index+1)} / 06 <i></i> ${settings().title}</div><h1>${plates[state.index].name}</h1></div>
    </section>
    <section class="progress" aria-live="polite"></section>
    <section class="stats">
      <div class="timer"><strong>${icon('time',21)}<b id="time"></b></strong><span>Par ${clock(settings().par)}</span></div>
      <div class="score"><strong>${icon('score',22)}<b id="score"></b></strong><span>Score</span></div>
      <div class="errors"><strong>${icon('wrong',21)}<b id="misses"></b></strong><span>Mistakes</span></div>
      <div><strong>${icon('streak',24)}<b id="chain"></b></strong><span>Streak</span></div>
    </section>
  </header>`;
}
function framed(panel){
  return `<article class="frame">
    <div class="picture" data-panel="${panel}" aria-label="${labels[panel]} plate">
      ${render(state.index,'panel'+panel,panel?state.changes:{})}
      <div class="signals"></div><div class="marks"></div>
    </div>${corners()}<div class="caption">${icon('twinkle',15)}${labels[panel]}${icon('twinkle',15)}</div>
  </article>`;
}
function controls(){
  return `<section class="log"><div class="notes">${icon('quill',25)}<span>Found</span></div>
      <div class="findings"></div>
      <div class="tools">${btn('lens',icon('lens',22)+'Lens '+keycap('Z'),'action ocean','Compare with the other plate (Z or hold Shift)')}
      ${btn('hint','','action primary','Reveal a difference for 50 points (H)')}</div>
    </section>
    <footer class="keybar">
      ${btn('atlas',icon('atlas',20)+' Atlas '+keycap('Esc'))}
      <i></i><div class="where"></div>
      <div>${keycap('Tab')} Switch</div><div>${keycap('Enter')} Mark</div>
      <i></i>${btn('pause',icon('pause',17)+'Pause '+keycap('P'))}
      ${btn('restart',icon('replay',19)+'Restart '+keycap('R'))}
      ${seedLabel(state.seed)}${utilities()}
    </footer>`;
}
function start(index,mode='campaign',seed=state.seed){
  const deck=deal(index,seed);
  Object.assign(state,{index,mode,seed,deck,found:[],bank:0,last:-Infinity,blocked:0,
    score:0,bonus:0,rating:0,hints:3,errors:0,chain:0,lens:false,hintUntil:0,lastHint:null,
    changes:Object.fromEntries(deck.map(t=>[t.key,t.variant]))});
  shifted=false;
  Object.assign(pos,{x:300,y:250,panel:0,keys:false,inside:false});
  cutTo('play',bar()+`<div class="pair">${framed(0)}${framed(1)}</div>`+controls());
  $$('.picture').forEach((el,panel)=>{
    el.onpointermove=ev=>pointer(ev,el,panel);
    el.onpointerleave=()=>{
      if(state.screen==='play'&&!pos.keys){pos.inside=false;updateCursor();}
    };
    el.onclick=ev=>{
      if(!playing())return;
      pointer(ev,el,panel);
      mark();
    };
  });
  state.start=performance.now();
  updateHUD();
  updateCursor();
}
const playing=()=>state.screen==='play'&&!state.overlay;
function pointer(ev,el,panel){
  if(!playing())return;
  const box=el.getBoundingClientRect();
  Object.assign(pos,{panel,inside:true,keys:false,x:clamp((ev.clientX-box.left)*600/box.width,600),y:clamp((ev.clientY-box.top)*500/box.height,500)});
  updateCursor();
}
function updateHUD(){
  const n=state.deck.length,count=state.found.length,left=n-count;
  $('.progress').innerHTML=`<h2><b>${left}</b> ${left===1?'difference remains':'differences remain'}</h2>
    <div class="pips"><i></i>${rep(n,i=>`<span class="${i<count?'lit':''}"></span>`)}<i></i></div>`;
  $('#score').textContent=state.score.toLocaleString('en-US');
  $('#misses').textContent=state.errors;
  tick();
  if(state.screen!=='play')return;
  const hint=$('[data-act="hint"]');
  hint.innerHTML=icon('hint',22)+`Hint <b>${state.hints}</b> `+keycap('H');
  hint.disabled=!state.hints;
  const entries=state.found.map((t,i)=>note(t,i+1));
  $('.findings').innerHTML=entries.length?entries.join(''):'<span class="callout">Spot a change and mark it on either plate.</span>';
  $('.findings').scrollLeft=$('.findings').scrollWidth;
}
function note(t,index){
  return `<span class="chip"><b>${index}</b>${t.name}</span>`;
}
function tick(){
  if(!['play','complete'].includes(state.screen))return;
  const now=clock(seconds());
  if($('#time').textContent!==now)$('#time').textContent=now;
  const n=String(streak());
  if($('#chain').textContent!==n)$('#chain').textContent=n;
  if(state.hintUntil&&ms()>=state.hintUntil)clearHint();
}
setInterval(tick,100);
function locate(el,x,y){
  el.style.left=x+'px';el.style.top=y+'px';
}
function updateCursor(){
  if(state.screen!=='play')return;
  const active=pos.keys||pos.inside;
  const glass=lensOn()&&active;
  const panel=$$('.picture')[pos.panel];
  const tool=$('[data-act="lens"]');
  tool.classList.toggle('active',lensOn());
  tool.setAttribute('aria-pressed',String(lensOn()));
  const where=$('.where');
  if(pos.keys)where.innerHTML=icon('cross',18)+`${labels[pos.panel]} &nbsp; ${Math.round(pos.x)}, ${Math.round(pos.y)}`;
  else if(where.dataset.mode!=='mouse')where.innerHTML=keycap('WASD')+' Move crosshair';
  where.dataset.mode=pos.keys?'keys':'mouse';
  let cross=$('.crosshair');
  if(active){
    if(!cross){
      cross=document.createElement('div');cross.className='crosshair';
      cross.innerHTML='<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="13"/><path d="M24 1V17M24 31V47M1 24H17M31 24H47"/><circle cx="24" cy="24" r="1.4"/></svg>';
    }
    if(cross.parentElement!==panel)panel.append(cross);
    locate(cross,pos.x,pos.y);
  }else cross?.remove();
  let lens=$('.glass');
  if(!glass){lens?.remove();return;}
  if(lens?.parentElement!==panel){
    lens?.remove();
    lens=document.createElement('div');
    lens.className='glass';
    lens.innerHTML=`<div class="zoom">${render(state.index,'zoom',pos.panel?{}:state.changes)}</div><span>2× &nbsp; ${labels[1-pos.panel]}</span>`;
    panel.append(lens);
  }
  locate(lens,pos.x,pos.y);
  lens.querySelector('svg').style.transform=`translate(${93-2*pos.x}px,${93-2*pos.y}px)`;
}
function ring(t,index){
  return `<span class="ring ${t.y-t.r<34?'low':''}" style="--radius:${Math.max(23,t.r+4)}px;left:${t.x}px;top:${t.y}px"><b>${index}</b></span>`;
}
function float(text,cls=''){
  const marker=document.createElement('span');
  marker.className='float '+cls;marker.textContent=text;
  $$('.picture')[pos.panel].append(marker);
  locate(marker,Math.min(550,Math.max(50,pos.x)),Math.max(85,pos.y-24));
  setTimeout(()=>marker.remove(),1150);
}
function clearHint(){
  state.hintUntil=0;
  $$('.signals').forEach(box=>box.innerHTML='');
}
function hint(target){
  if(!playing()||!state.hints)return;
  const candidates=state.deck.filter(t=>!state.found.includes(t));
  const t=target||candidates.find(t=>t!==state.lastHint)||candidates[0];
  if(!t||state.hintUntil&&t===state.lastHint)return;
  state.hints--;state.score-=50;state.chain=0;
  state.hintUntil=ms()+4300;
  state.lastHint=t;
  $$('.signals').forEach(box=>{
    box.innerHTML=`<div class="wash" style="left:${t.x>300?300:0}px;top:${t.y>250?250:0}px"></div>
      <div class="hint" style="--size:${t.r*2+24}px;left:${t.x}px;top:${t.y}px"></div>`;
  });
  playSound('hint');if(!staged)float('−50','cost');
  updateHUD();
}
function mark(){
  if(!playing()||state.blocked>ms())return;
  const distance=t=>Math.hypot(t.x-pos.x,t.y-pos.y);
  const t=state.deck.filter(t=>distance(t)<=t.r+7).sort((a,b)=>distance(a)-distance(b))[0];
  if(!t){
    state.errors++;state.score-=25;state.chain=0;state.blocked=ms()+470;
    const el=$$('.picture')[pos.panel];
    const wrong=document.createElement('div');
    wrong.className='wrong';locate(wrong,pos.x,pos.y);
    el.append(wrong);el.classList.add('shake');
    setTimeout(()=>{wrong.remove();el.classList.remove('shake');},470);
    float('−25','cost');playSound('miss');updateHUD();
    return;
  }
  if(state.found.includes(t))return;
  if(t===state.lastHint)clearHint();
  state.chain=streak()+1;state.last=ms();
  const points=100+Math.min(4,state.chain-1)*25;
  state.score+=points;state.found.push(t);
  $$('.marks').forEach(box=>box.insertAdjacentHTML('beforeend',ring(t,state.found.length)));
  playSound('ding');
  if(!staged)float('+'+points);
  updateHUD();
  if(state.found.length===state.deck.length)finish();
}

function finish(){
  state.bank=ms();
  state.screen='complete';
  state.lens=shifted=false;
  clearHint();
  $$('.glass,.crosshair,.float').forEach(el=>el.remove());
  const {par,perfect,limit}=settings();
  const time=seconds(),used=3-state.hints;
  state.bonus=Math.max(0,par-time)*2;
  state.rating=time<=par&&state.errors<=perfect&&used===0?3:
    time<=2*par&&state.errors<=limit&&used<=2?2:1;
  state.score+=state.bonus;
  const campaign=state.mode==='campaign';
  if(campaign){
    const record=medals()[state.index]||{time:Infinity,stars:0,score:-Infinity};
    medals()[state.index]={stars:Math.max(record.stars,state.rating),time:Math.min(record.time,time),score:Math.max(record.score,state.score)};
    state.selected=Math.min(5,state.index+1);
    storeBook();
  }
  const next=campaign?(state.index===5?'View rank':'Next plate'):state.mode==='random'?'Random plate':'Atlas';
  root.className='complete';
  $('.log').remove();$('.keybar').remove();
  const raw=state.score-state.bonus+used*50+state.errors*25;
  root.insertAdjacentHTML('beforeend',`
    <section class="report">
      <div class="ribbon">${stars(state.rating,37)}<h2>Plate restored!</h2>
        <b>${clock(time)} &nbsp; · &nbsp; ${state.errors} mistakes &nbsp; · &nbsp; ${used} hints</b>
      </div>
      <div class="record"><div class="folio">${icon('quill',19)} Field notes</div>
        <div class="catalog">${state.found.map((t,i)=>note(t,i+1)).join('')}</div></div>
      <div class="advance">
        <div class="breakdown"><span>Finds +${raw}</span><span>Time +${state.bonus}</span>${used||state.errors?`<span>Costs −${used*50+state.errors*25}</span>`:''}</div>
        ${btn('next',`${next} `+icon('next',24),'action primary')}
        <div>${btn('atlas',icon('atlas',18)+' Atlas')}${btn('restart',icon('replay',17)+' Replay')}</div>
      </div>
    </section>`);
  updateHUD();
  playSound('win');
}
function rank(){
  const title=earned()===18?'Sovereign of the Tides':earned()>=15?'Master Cartographer':earned()>=11?'Keeper of Charts':'Coastal Surveyor';
  cutTo('rank',`<div class="ornate">${corners()}</div><div class="award">
    ${rose(105)}<div class="folio">Campaign complete &nbsp; · &nbsp; ${settings().title}</div>
    <h1>${title}</h1>
    <p>The tide-spirit returns your compass. All six plates are restored.</p>
    <div class="badges">${medals().map((m,i)=>`<div>${render(i,'rank'+i)}${stars(m.stars,24)}<b>${m.score.toLocaleString('en-US')}</b></div>`).join('')}</div>
    <h2>${icon('score',29)} ${earned()} / 18 <i></i> ${total().toLocaleString('en-US')} total points</h2>
    <div class="choices">${btn('atlas','Back to atlas '+icon('next',24),'action primary')}${btn('random',icon('random',22)+'Random plate','action ocean')}</div>
  </div>`);
  playSound('win');
}
function ratingHelp(){
  const {perfect,limit,par}=settings();
  return `<p><b>${settings().title}</b> &nbsp; Earn three stars in ${clock(par)} with no hints and ${perfect?'at most '+perfect:'no'} mistake${perfect===1?'':'s'}. Earn two in ${clock(par*2)} with up to 2 hints and ${limit} mistakes. Finish to earn one.</p>`;
}
function overlay(view){
  if(!state.overlay&&state.screen==='play')state.bank=ms();
  state.overlay=view;
  root.classList.toggle('obscured',!!view);
  root.inert=!!view;
  if(!view){$('#dialog').innerHTML='';state.start=performance.now();return;}
  const help=`<h2>Field guide</h2>
    <p>Compare the two plates. Click a change on either side, or guide the crosshair and mark it. Gold numbers match the notes under the plates.</p>
    <div class="kinds">Missing &nbsp; · &nbsp; Added &nbsp; · &nbsp; Colour &nbsp; · &nbsp; Flipped &nbsp; · &nbsp; Count &nbsp; · &nbsp; Pattern &nbsp; · &nbsp; Size</div>
    <div class="guide">${[['Arrows / WASD','Move crosshair'],['Tab','Switch plate'],['Space / Enter','Mark change'],['H','Hint  ·  −50'],['Z / hold Shift','Magnify other plate'],['P','Pause'],['R','Restart this plate'],['M','Toggle audio'],['Esc','Atlas / back'],['?','Field guide']].map(([k,v])=>`<div>${keycap(k)} ${v}</div>`).join('')}</div>
    <p>Earn 100 per find. Find another within 10 seconds for 25 more, up to 200 per find. Mistakes cost 25. A mistake or hint ends your streak. Beat par for 2 points per second.</p>${ratingHelp()}`;
  const pause=`${rose(80)}<h2>Paused — no peeking</h2><p>${plates[state.index].name} &nbsp; · &nbsp; ${clock(seconds())}</p>`;
  $('#dialog').innerHTML=`<section role="dialog" aria-modal="true" class="modal ${view}">${corners()}${view==='help'?help:pause}
    <div class="choices">${btn('close',view==='help'?'Got it':'Resume '+keycap('P'),'action primary')}${view==='pause'?btn('atlas','Atlas '+keycap('Esc'),'action ocean'):''}</div></section>`;
  $('#dialog button').focus();
}
function back(){
  overlay('');
  if(state.screen==='atlas')title();
  else if(state.screen!=='title'){
    state.seed=lockedSeed||freshSeed();
    atlas();
  }
}
function action(act){
  if(act==='sound'){
    book.quiet=!book.quiet;storeBook();
    if(!book.quiet)initSound();
    const b=$('[data-act="sound"]');
    if(b){b.innerHTML=icon(book.quiet?'mute':'audio',21);b.title=book.quiet?'Unmute (M)':'Mute (M)';b.setAttribute('aria-label',b.title);}
    playSound('tick');return;
  }
  if(act==='close'||(act==='help'&&state.overlay==='help')||(act==='pause'&&state.overlay==='pause')){
    overlay('');playSound('paper');return;
  }
  if(act==='atlas'&&state.overlay){overlay('');back();return;}
  if(state.overlay)return;
  if(act==='hint'){hint();return;}
  if(act==='lens'){state.lens=!state.lens;pos.keys=!pos.inside;updateCursor();playSound('tick');return;}
  playSound('paper');
  if(act.startsWith('difficulty')){
    book.difficulty=Number(act.slice(-1));storeBook();state.selected=unlocked();
    if(state.screen==='atlas')atlas();else title();
  }else if(act.startsWith('plate')){
    const index=Number(act.slice(-1));
    if(selectPlate(index))start(index);
  }else switch(act){
    case 'help':case 'pause': overlay(act);break;
    case 'atlas':if(state.screen==='title')atlas();else back();break;
    case 'title':title();break;
    case 'rank':rank();break;
    case 'next':
      if(state.mode==='random')action('random');
      else if(state.mode==='daily')back();
      else if(state.index===5)rank();
      else start(state.index+1,'campaign',lockedSeed||freshSeed());
      break;
    case 'restart':start(state.index,state.mode,state.seed);break;
    case 'random':{
      const seed=freshSeed();
      start(Math.floor(randomStream(seed+'tide')()*6),'random',seed);break;
    }
    case 'daily':{
      const seed=new Date().toISOString().slice(0,10);
      start(Math.floor(randomStream(seed+'tide')()*6),'daily',seed);break;
    }
  }
}
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(button&&!button.disabled){
    button.blur();action(button.dataset.act);
  }else if(state.screen==='title'&&!state.overlay)action('atlas');
});
const movement={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};
document.addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.repeat&&!Object.hasOwn(movement,k))return;
  const confirm=k==='enter'||k===' ';
  if(k==='m'){action('sound');return;}
  if(k==='?'||k==='/'){e.preventDefault();action('help');return;}
  if(state.overlay){
    if(k==='escape')action(state.overlay==='pause'?'atlas':'close');
    if(k==='p'&&state.overlay==='pause')action('close');
    return;
  }
  if(k==='escape'){back();return;}
  if(confirm&&document.activeElement.closest('button'))return;
  const motion=Object.hasOwn(movement,k)&&movement[k];
  if(motion||confirm)e.preventDefault();
  const [dx,dy]=motion||[0,0];
  if(state.screen==='title'){
    if(confirm)action('atlas');
    if(motion)action('difficulty'+(book.difficulty+dx+dy+3)%3);
  }else if(state.screen==='atlas'){
    if(confirm)action('plate'+state.selected);
    if(motion){
      document.activeElement.blur();
      const n=state.selected;
      const next=dy?5-n:n+(n>2?-dx:dx);
      if(next<0||next>5||!selectPlate(next))return;
      playSound('tick');
    }
  }else if(k==='r'&&['play','complete'].includes(state.screen))action('restart');
  else if(state.screen==='complete'&&confirm)action('next');
  else if(state.screen==='rank'&&confirm)back();
  else if(playing()){
    if(motion||k==='tab'||confirm){
      e.preventDefault();
      if(k==='tab')pos.panel=1-pos.panel;
      const step=e.repeat?9:6;
      pos.x=clamp(pos.x+dx*step,600);pos.y=clamp(pos.y+dy*step,500);
      pos.keys=true;pos.inside=false;
      updateCursor();
      if(confirm)mark();
    }else if(k==='shift'){
      shifted=true;if(!pos.inside)pos.keys=true;updateCursor();
    }else if(k==='z')action('lens');
    else if(k==='h')action('hint');
    else if(k==='p')action('pause');
  }
});
document.addEventListener('keyup',e=>{if(e.key==='Shift'){shifted=false;updateCursor();}});
window.addEventListener('blur',()=>{
  shifted=false;
  if(playing()&&!staged)overlay('pause');
});

function example(){
  staged=true;document.body.classList.add('staged');
  const sample=[
    {stars:3,time:53,score:1040},{stars:3,time:71,score:973},{stars:2,time:92,score:881}
  ];
  if(shot==='atlas'){
    book.medals[1]=sample;state.selected=3;atlas();return;
  }
  const lens=shot==='lens',complete=shot==='complete';
  book.medals[1]=sample.slice(0,lens?3:complete?1:0);
  start(lens?3:complete?1:0);
  const order=complete?['moon','flakes','cable','boots','clock','hat','gift']:lens?['shell','jewel']:['beacon','crest','dome'];
  const times=complete?[8,22,28,43,51,61,68]:lens?[13,22]:[24,31,37];
  const target=key=>state.deck.find(t=>t.key===key&&!state.found.includes(t))||state.deck.find(t=>!state.found.includes(t));
  order.forEach((k,i)=>{
    const t=target(k);state.bank=1000*times[i];pos.x=t.x;pos.y=t.y;mark();
  });
  if(lens){
    state.bank=34000;
    hint(target('bell'));
    Object.assign(pos,{x:171,y:316,panel:0,keys:true});
    state.lens=true;updateCursor();
  }else if(!complete)state.bank=41000;
  tick();
}
// A read-only snapshot for checking plate coordinates and input in a browser.
window.__twinTides={
  get state(){
    const {screen,mode,overlay,seed,index,score,hints,errors,rating,bonus}=state;
    return {screen,mode,overlay,seed,index,score,hints,errors,rating,bonus,elapsed:seconds(),streak:streak(),
      difficulty:settings().title,found:state.found.map(t=>t.key),remaining:state.deck.length-state.found.length,
      cursor:{...pos},lens:lensOn(),unlocked:unlocked()+1,total:total()};
  },
  get differences(){return state.deck.map(t=>({...t,found:state.found.includes(t)}));}
};
if(preview)example();else title();

