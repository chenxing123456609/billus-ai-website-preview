// One deliberate wheel gesture advances one presentation screen. Native snapping
// also supports touch and keyboard; long product sections are read a screen at a time.
export function createHomeScrollSnap(){
 const root=document.documentElement;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const mobile=window.matchMedia('(max-width: 800px)');
 let enabled=false,home=true,lastWheel=0,lastStep=0,direction=0,total=0,consumed=false;
 function canScrollWithin(target,delta){
  for(let el=target;el&&el!==document.body&&el!==root;el=el.parentElement){
   if(el.scrollHeight<=el.clientHeight+1||!/(auto|scroll)/.test(getComputedStyle(el).overflowY))continue;
   if(delta>0&&el.scrollTop+el.clientHeight<el.scrollHeight-1)return true;
   if(delta<0&&el.scrollTop>1)return true;
  }
  return false;
 }
 function onWheel(event){
  if(!enabled||mobile.matches||reduced.matches||event.defaultPrevented||event.ctrlKey||!event.cancelable)return;
  if(Math.abs(event.deltaX)>Math.abs(event.deltaY)||!event.deltaY)return;
  if(document.querySelector('.primary-nav.open'))return;
  const target=event.target instanceof Element?event.target:null;
  if(target?.closest('input,textarea,select,[contenteditable="true"],.dropdown-panel'))return;
  const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
  if(canScrollWithin(target,delta))return;
  if(document.querySelector('dialog[open]')){
   if(!home)event.preventDefault();
   return;
  }
  const now=performance.now(),sign=Math.sign(delta),quiet=now-lastWheel>200;
  lastWheel=now;
  if(quiet||sign!==direction){total=0;consumed=false;}
  // Absorb the tail of a trackpad gesture rather than skipping several pages.
  if(sign===direction&&(consumed||(lastStep>0&&now-lastStep<500))){
   event.preventDefault();
   return;
  }
  direction=sign;
  const header=document.querySelector('.site-header')?.getBoundingClientRect().height||0;
  const viewport=innerHeight-header;
  const sections=[...document.querySelectorAll(home?'.home-page>section,.site>.home-ending':'.product-detail>section,.api-square-page>section,.site>.site-ending')];
  const points=sections.map(el=>{
   const rect=el.getBoundingClientRect();
   // These two API presentations advance directly, without a stop at their tail.
   const wholeSection=!mobile.matches&&el.matches('.api-square-page>#api-model-catalog,.api-square-page>.shared-balance');
   return{top:Math.max(0,rect.top+scrollY-header),height:rect.height,wholeSection};
  });
  let index=points.findLastIndex(point=>point.top<=scrollY+2);
  if(index<0)index=0;
  const current=points[index];
  if(!current)return;
  // The balance animation now plays automatically; one gesture advances to news.
  const balanceToNews=home&&sign>0&&sections[index].matches('.shared-balance')&&sections[index+1]?.matches('.home-news-section');
  // The workflow demo is one presentation screen even when its art is taller.
  const workspaceToNext=home&&sign>0&&sections[index].id==='workspace';
  // Let the expanded mobile workbench scroll into view before advancing sections.
  // Desktop keeps its direct first-gesture advance from the hero.
  let nextTop;
  if(!current.wholeSection&&(!home||index>0||mobile.matches)&&sign>0&&!balanceToNews&&!workspaceToNext&&scrollY<current.top+current.height-viewport-2){
   if(home)return;
   nextTop=Math.min(scrollY+viewport,current.top+current.height-viewport);
  }
  if(!current.wholeSection&&sign<0&&scrollY>current.top+2){
   if(home)return;
   nextTop=Math.max(current.top,scrollY-viewport);
  }
  if(nextTop===undefined){
   const next=points[index+sign];
   if(!next)return;
   nextTop=!home&&sign<0&&!next.wholeSection?Math.max(next.top,next.top+next.height-viewport):next.top;
  }
  nextTop=Math.min(nextTop,Math.max(0,root.scrollHeight-innerHeight));
  if(Math.abs(nextTop-scrollY)<=2)return;
  event.preventDefault();
  total+=Math.abs(delta);
  if(total<28)return;
  consumed=true;
  lastStep=now;
  window.scrollTo({top:nextTop,behavior:'smooth'});
 }
 function setEnabled(value,page='home'){
  enabled=value;
  home=page==='home';
  root.classList.toggle('home-scroll-snap',value&&home);
  root.classList.toggle('product-scroll-snap',value&&!home);
  lastWheel=lastStep=total=direction=0;
  consumed=false;
 }
 function dispose(){
  setEnabled(false);
  window.removeEventListener('wheel',onWheel);
 }
 window.addEventListener('wheel',onWheel,{passive:false});
 return{setEnabled,dispose};
}
