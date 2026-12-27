const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const root=document.documentElement, hero=$('.hero'), drawer=$('#drawer'), menu=$('#menu');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).get('motion')==='reduce';
const zh=()=>root.lang==='zh-CN';
const two=n=>String(n).padStart(2,'0');

function transition(){
 if(reduced || location.hash) return;
 let first=false, next=false;
 try {
  first=hero&&!sessionStorage.getItem('visited')&&performance.getEntriesByType('navigation')[0]?.type!=='reload';
  next=sessionStorage.getItem('next')===location.pathname;
  sessionStorage.removeItem('next');
  sessionStorage.setItem('visited','1');
 } catch {return}
 if(!first&&!next) return;
 const el=document.createElement('div'), label=document.createElement('span');
 el.className='curtain'; el.setAttribute('aria-hidden','true');
 el.style.animationDelay=first?'1.85s':'.45s';
 label.textContent=first?'Hello':$('header [aria-current]')?.innerText||(zh()?'首页':'Home');
 el.append(label); document.body.append(el);
 if(first) ['你好','Bonjour','こんにちは','Ciao','Hola','Guten Tag','Hello'].forEach((s,i)=>setTimeout(()=>label.textContent=s,670+i*150));
 el.addEventListener('animationend',()=>el.remove(),{once:true});
 setTimeout(()=>el.remove(),3000);
}
transition();
menu.onclick=()=>{drawer.showModal();menu.setAttribute('aria-expanded','true')};
drawer.onclose=()=>menu.setAttribute('aria-expanded','false');
for(const d of all('dialog')){
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{
  const r=d.getBoundingClientRect();
  if(e.target.closest('a')||e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
 };
}
for(const a of all('a')) if(a.origin===location.origin && a.pathname!==location.pathname){
 a.addEventListener('click',e=>{if(!e.ctrlKey&&!e.metaKey)try{sessionStorage.setItem('next',a.pathname)}catch{}});
}
function clock(){
 const now=new Date(Date.now()+8*3600000).toISOString().slice(11,19);
 all('time').forEach(el=>el.textContent=el.classList.contains('seconds')?now:now.slice(0,5));
}
clock();setInterval(clock,1000);
let filter=0;
function topics(){
 const sel=$('select'); if(!sel)return;
 const keep=sel.value;
 const map=new Map([['',zh()?'全部主题':'All topics']]);
 for(const a of all('.posts a'))if(!filter||+a.dataset.kind===filter)
  map.set(a.dataset.topic,a.querySelector(zh()?'.zh':'.en').textContent);
 sel.replaceChildren(...[...map].map(([k,v])=>new Option(v,k)));
 if(map.has(keep)) sel.value=keep;
 let count=0;
 for(const a of all('.posts a')){
  a.hidden=!!((filter&&+a.dataset.kind!==filter)||(sel.value&&a.dataset.topic!==sel.value));
  if(!a.hidden)count++;
 }
 $('#count').textContent=count+(zh()?' 篇':count===1?' entry':' entries');
}
if($('select')){
 $('select').onchange=topics;topics();
 all('.filters button').forEach((b,i)=>b.onclick=()=>{
  filter=i;
  all('.filters button').forEach(el=>el.setAttribute('aria-pressed',el===b));
  $('select').value='';topics();
 });
}
for(const b of all('.language'))b.onclick=()=>{
 root.lang=zh()?'en':'zh-CN';
 try{localStorage.setItem('atlas-lang',root.lang)}catch{}
 topics();
};

const footer=$('footer'), atlas=$('.atlas');
const clamp=x=>Math.max(0,Math.min(1,x));
function scrollState(){
 document.body.classList.toggle('compact',scrollY>Math.min(250,innerHeight*.28));
 const y=footer.getBoundingClientRect().top;
 document.body.classList.toggle('dark',y<40);
 footer.style.setProperty('--curve',(reduced?0:clamp(y/innerHeight)*180)+'px');
 if(!hero)return;
 const progress=reduced?1:clamp((scrollY/hero.offsetHeight-.56)/.98);
 atlas.style.setProperty('--scale',1+.9*(1-progress));
 atlas.style.setProperty('--dy',(1-progress)*13+'vh');
 atlas.style.setProperty('--opacity',clamp((progress-.65)*3.5));
 if(!reduced) $('.field').style.transform='translateY('+Math.min(scrollY,innerHeight)*.48+'px)';
}
scrollState();addEventListener('scroll',scrollState,{passive:true});addEventListener('resize',scrollState);
if(hero){
 import('./globe.js');
 for(const a of all('.directory>a'))a.onpointermove=e=>{
  if(reduced)return;
  const r=a.getBoundingClientRect();
  a.style.setProperty('--mx',(e.clientX-r.left-r.width*.65)*.28+'px');
  a.style.setProperty('--my',(e.clientY-r.top-r.height*.5)*.49+'px');
 };
 let city=0;
 const dialog=$('#city');
 function show(i){
  city=(i+3)%3;
  all('#city article').forEach((el,k)=>el.hidden=k!==city);
  if(!dialog.open) dialog.showModal();
 }
 for(const b of all('[data-city]')) b.onclick=()=>show(+b.dataset.city);
 all('#city div:last-child button').forEach((b,i)=>b.onclick=()=>show(city+(i?1:-1)));
 dialog.onkeydown=e=>{if(e.key==='ArrowRight')show(city+1);if(e.key==='ArrowLeft')show(city-1)};
 document.fonts.ready.then(field);
}

// Build a moving letter mask, then print rows of type through it.
function field(){
 const canvas=$('.field canvas'), ctx=canvas.getContext('2d');
 const mask=document.createElement('canvas'), ink=mask.getContext('2d',{willReadFrequently:true});
 const text='proof motion signal build system ';
 const pointer={x:-500,y:0};
 let w,h,step,line,cols,rows,visible=true,last=-100,frame=0;
 function resize(){
  w=hero.clientWidth;h=hero.clientHeight;
  const ratio=Math.min(2,devicePixelRatio);
  canvas.width=w*ratio;canvas.height=h*ratio;ctx.scale(ratio,ratio);
  const size=w<760?10.5:13;
  ctx.font=size+'px Chivo,monospace';step=ctx.measureText('m').width;line=size*1.47;
  mask.width=cols=Math.ceil(w/step);mask.height=rows=Math.ceil(h/line);
  draw(0);
 }
 function draw(t){
  const time=reduced?0:t/1000;
  ink.clearRect(0,0,cols,rows);
  ink.font='900 52px Arial';ink.textBaseline='top';
  const width=w<760?31:49;
  for(let i=-1;i<=cols/width+1;i++){
   const pos=i+Math.floor(time/8);
   const char='GUNPOWDER'[(pos+9)%9];
   ink.save();ink.translate(i*width-(time%8)*width/8,rows*(w<760?-.02:.062)+Math.sin(pos*2+time)*1.2);
   ink.scale(width/ink.measureText(char).width,rows*.023);
   ink.fillText(char,0,0);ink.restore();
  }
  const alpha=ink.getImageData(0,0,cols,rows).data;
  ctx.clearRect(0,0,w,h);
  for(let j=Math.floor(rows*(w<760?.08:.145));j<rows;j++){
   let row='',prev=-1;
   const y=(j+.6)*line;
   for(let i=0;i<=cols;i++){
    const x=i*step,dist=Math.hypot(pointer.x-x,pointer.y-y);
    const offset=Math.round(2*Math.sin(j*.37+time)+Math.max(0,6-dist/30)*Math.sin(time*4+j));
    const active=alpha[4*(j*cols+i+offset)+3]>80 && Math.sin(j*11+i*.22+time*.8)<.94;
    const level=(active||dist<95)?(Math.abs(j/rows-(w<760?.49:.48))<(w<760?.09:.19)?1:2):0;
    if(level!==prev||i===cols){
     if(row){ctx.fillStyle=prev===1?(w<760?'#777':'#555'):'#ccc';ctx.fillText(row,(i-row.length)*step,y)}
     row='';prev=level;
    }
    if(level){
     const code=i+j*7+Math.floor(time*2+j*.3);
     const scramble=Math.sin(j*7+i*.22+time*1.3)>.23||dist<75;
     row+=text[(code+(scramble?Math.floor(Math.random()*text.length):0))%text.length];
    }
   }
  }
 }
 function loop(t){
  if(!visible||reduced)return;
  if(t-last>85){draw(t);last=t}
  frame=requestAnimationFrame(loop);
 }
 resize();addEventListener('resize',resize);
 hero.onpointermove=e=>{pointer.x=e.clientX;pointer.y=e.clientY};
 hero.onpointerleave=()=>pointer.x=-500;
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;cancelAnimationFrame(frame);if(visible)loop(performance.now())}).observe(hero);
}
