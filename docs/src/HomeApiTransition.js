import {ref,computed,nextTick,watch,onMounted,onBeforeUnmount} from '/billus-ai-website-preview/vendor/vue.esm-browser.prod.js';
import {locale,t} from './i18n.js';

const copy='从空间设计到开发与设计，探索AI的更多可能';

export default{
 setup(){
  const root=ref(null),phase=ref('waiting'),visible=ref(0);
  const sentence=computed(()=>t(copy));
  const letters=computed(()=>{
   const text=sentence.value,split=text.search(/[，—]/);
   const mainStart=split<0?0:Array.from(text.slice(0,split+1)).length;
   return Array.from(text).map((glyph,index)=>({glyph,main:index>=mainStart}));
  });
  let disposed=false,inView=false,generation=0,frame=0,waitTimer=0;
  let observer=null,motion=null,typingDone=null,waitDone=null,animations=[];
  let geometry={openHeight:0,closedHeight:0,textScale:1};
  let section=null;
  const active=()=>phase.value!=='waiting'&&phase.value!=='complete';
  function cancel(){
   cancelAnimationFrame(frame);frame=0;clearTimeout(waitTimer);waitTimer=0;
   if(typingDone){const resolve=typingDone;typingDone=null;resolve(false);}
   if(waitDone){const resolve=waitDone;waitDone=null;resolve(false);}
   animations.forEach(animation=>animation.cancel());animations=[];
  }
  function measure(){
   const element=root.value,inner=element?.querySelector('.home-api-transition-inner');
   const text=element?.querySelector('.home-api-transition-sentence');
   if(!element||!inner||!text)return;
   text.style.removeProperty('font-size');
   const style=getComputedStyle(element),requestedSize=parseFloat(getComputedStyle(text).fontSize);
   const visual=element.querySelector('.home-api-transition-visual');
   const fit=Math.min(1,inner.clientWidth/Math.max(visual.offsetWidth,1));
   const fontSize=requestedSize*fit;
   text.style.fontSize=fontSize+'px';
   const target=parseFloat(style.getPropertyValue('--api-transition-target-size'))||22;
   const openPadding=parseFloat(style.getPropertyValue('--api-transition-open-padding'))||32;
   const closedPadding=parseFloat(style.getPropertyValue('--api-transition-closed-padding'))||20;
   const textScale=Math.min(1,Math.max(12,Math.min(target,fontSize*.8))/fontSize);
   geometry={
    openHeight:Math.ceil(text.offsetHeight+openPadding*2),
    closedHeight:Math.ceil(text.offsetHeight*textScale+closedPadding*2),textScale
   };
   element.dataset.ready='true';
  }
  function applyGeometry(complete){
   const element=root.value;if(!element)return;
   element.style.height=(complete?geometry.closedHeight:geometry.openHeight)+'px';
   element.querySelector('.home-api-transition-sentence').style.transform='scale('+(complete?geometry.textScale:1)+')';
  }
  function finish(){
   if(disposed||!root.value)return;
   ++generation;cancel();visible.value=letters.value.length;phase.value='complete';
   measure();applyGeometry(true);
  }
  function valid(run){return !disposed&&run===generation&&root.value;}
  function type(run){
   const pace=locale.value==='en'?14:42;
   return new Promise(resolve=>{
    let began=null;typingDone=resolve;
    function advance(time){
     if(!valid(run)){typingDone=null;resolve(false);return;}
     if(began===null)began=time;
     visible.value=Math.min(letters.value.length,Math.max(0,Math.floor((time-began-120)/pace)+1));
     if(visible.value<letters.value.length)frame=requestAnimationFrame(advance);
     else{frame=0;typingDone=null;resolve(true);}
    }
    frame=requestAnimationFrame(advance);
   });
  }
  function hold(duration){
   return new Promise(resolve=>{
    waitDone=resolve;waitTimer=setTimeout(()=>{waitDone=null;waitTimer=0;resolve(true);},duration);
   });
  }
  async function animate(element,keyframes){
   const animation=element.animate(keyframes,{duration:1200,easing:'ease-out',fill:'both'});
   animations.push(animation);
   try{await animation.finished;return true;}catch{return false;}
  }
  async function start(){
   if(disposed||phase.value!=='waiting'||document.hidden)return;
   if(motion.matches||!root.value?.animate){finish();return;}
   const run=++generation;phase.value='preparing';
   try{
    await document.fonts.ready;await nextTick();
    if(!valid(run))return;
    measure();applyGeometry(false);phase.value='typing';
    if(!await type(run)||!valid(run))return;
    phase.value='holding';
    if(!await hold(3000)||!valid(run))return;
    phase.value='shrinking';
    const element=root.value;
    // Keep the full horizontal length; only the strip's height and text size settle.
    const result=await Promise.all([
     animate(element,[{height:geometry.openHeight+'px'},{height:geometry.closedHeight+'px'}]),
     animate(element.querySelector('.home-api-transition-sentence'),[{transform:'scale(1)'},{transform:'scale('+geometry.textScale+')'}])
    ]);
    if(valid(run)&&result.every(Boolean))finish();
   }catch{if(valid(run))finish();}
  }
  function resize(){if(active())finish();else{measure();applyGeometry(phase.value==='complete');}}
  function visibility(){if(document.hidden&&active())finish();else if(!document.hidden&&inView)start();}
  function motionChange(){if(motion.matches)finish();}
  watch(locale,async()=>{
   await nextTick();if(disposed)return;
   if(phase.value==='waiting'){visible.value=0;measure();applyGeometry(false);if(inView)start();}
   else finish();
  });
  onMounted(()=>{
   motion=matchMedia('(prefers-reduced-motion: reduce)');measure();applyGeometry(false);
   section=root.value.closest('section');section?.addEventListener('focusin',finish);
   motion.addEventListener('change',motionChange);
   window.addEventListener('resize',resize);document.addEventListener('visibilitychange',visibility);
   if(motion.matches||!('IntersectionObserver' in window)){finish();return;}
   observer=new IntersectionObserver(entries=>{
    const entry=entries[0];inView=entry.isIntersecting&&entry.intersectionRatio>=.7;
    if(inView)start();else if(entry.intersectionRatio<.01&&active())finish();
   },{threshold:[0,.01,.7],rootMargin:'-82px 0px -24px 0px'});
   observer.observe(root.value);
   document.fonts.ready.then(()=>{if(!disposed&&!active())resize();});
  });
  onBeforeUnmount(()=>{
   disposed=true;++generation;cancel();observer?.disconnect();
   section?.removeEventListener('focusin',finish);motion?.removeEventListener('change',motionChange);
   window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);
  });
  return{root,phase,visible,sentence,letters,finish};
 },
 template:`<div ref="root" class="home-api-transition" :data-phase="phase" @pointerdown="finish">
  <div class="home-api-transition-surface" aria-hidden="true"></div>
  <div class="home-api-transition-inner wrap">
   <p class="home-api-transition-sentence"><span class="home-api-transition-accessible">{{sentence}}</span><span class="home-api-transition-visual" aria-hidden="true"><span v-for="(letter,index) in letters" :key="index" class="home-api-transition-char" :class="{'is-shown':index<visible,'is-main':letter.main}">{{letter.glyph}}</span></span></p>
  </div>
 </div>`
};
