import {companyStoryContent} from './company-page-content.js';
import {companyBackgroundContent} from './company-background-content.js';
import {localizeTemplate,locale} from './i18n.js';
import {aboutTranslations} from './about-translations.js';
import RabbitParticleHead from './RabbitParticleHead.js';
import CompanyBackgroundSections from './CompanyBackgroundSections.js';
import {createAboutTextCode} from './about-text-code.js';
import {ref,computed,nextTick,onMounted,onBeforeUnmount} from '/billus-ai-website-preview/vendor/vue.esm-browser.prod.js';

const chapterIds=['company-approach','company-expertise','company-ecosystem','company-services','company-vision'];
const atmosphereColumns=Array.from({length:52},(_,index)=>({
 id:index,
 code:Array.from({length:54},(_,row)=>'0101{}<>/01'[(index*7+row*3+Math.floor(row/5))%11]).join(''),
 style:{'--code-x':((index+.4)/52*100).toFixed(3)+'%','--code-top':(-((index*43)%260))+'px','--code-alpha':(.14+(index*7%11)/70).toFixed(3),'--code-size':(10+index%3)+'px','--code-duration':(18+index%7*2)+'s','--code-delay':(-index%13)+'s'}
}));
export default{
 components:{RabbitParticleHead,CompanyBackgroundSections},
 emits:['navigate'],
 setup(){
  const storyPage=ref(null),scene=ref(null),profileHeading=ref(null),codeCanvas=ref(null);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const mobileQuery=matchMedia('(max-width: 800px)'),mobile=ref(mobileQuery.matches);
  const initial=chapterIds.indexOf(location.hash.slice(1));
  const activeIndex=ref(Math.max(0,initial)),phase=ref(motion.matches||initial>=0?'profile':'rabbit'),transitioning=ref(false);
  const revealed=computed(()=>phase.value!=='rabbit');
  const ui=(zh,en)=>locale.value==='en'?en:zh;
  const labels=[{zh:companyStoryContent.storyTitle,en:'About us'},companyBackgroundContent.team.label,companyBackgroundContent.ecosystem.label,companyBackgroundContent.services.label,companyBackgroundContent.vision.label];
  const activeTitle=computed(()=>labels[activeIndex.value][locale.value==='en'?'en':'zh']);
  const html=document.documentElement,oldOffset=html.style.getPropertyValue('--about-stage-offset'),hadLock=html.classList.contains('about-single-screen');
  let timer=0,revealTimer=0,disposed=false,total=0,lastWheel=0,direction=0,consumed=false,touch=null,dissolve=null,headerObserver=null,pending=null;
  function reveal(event){
   if(phase.value!=='rabbit')return;
   clearTimeout(timer);clearTimeout(revealTimer);revealTimer=0;activeIndex.value=0;phase.value=motion.matches?'profile':'opening';
   const finish=()=>{if(disposed)return;phase.value='profile';if(event)nextTick(()=>profileHeading.value?.focus({preventScroll:true}));};
   if(motion.matches)finish();else timer=setTimeout(finish,2550);
  }
  function queueReveal(event){
   if(mobile.value||phase.value!=='rabbit'||revealTimer)return;
   if(motion.matches){reveal(event);return;}
   revealTimer=setTimeout(()=>{revealTimer=0;if(!disposed)reveal(event);},2000);
  }
  function replay(){
   dissolve?.cancel();transitioning.value=false;pending=null;
   clearTimeout(timer);clearTimeout(revealTimer);revealTimer=0;total=0;lastWheel=0;touch=null;activeIndex.value=0;phase.value='closing';
   timer=setTimeout(()=>{if(disposed)return;phase.value='rabbit';nextTick(()=>scene.value?.focus({preventScroll:true}));},motion.matches?0:300);
  }
  const currentPanel=()=>scene.value?.querySelector('#'+chapterIds[activeIndex.value]);
  async function requestChapter(sign,focus=false){
   if(disposed)return;
   if(phase.value==='rabbit'){if(sign>0)reveal(focus?{}:undefined);return;}
   if(phase.value!=='profile')return;
   if(transitioning.value){pending={sign,focus};return;}
   if(activeIndex.value===0&&sign<0){replay();return;}
   const next=activeIndex.value+sign;
   if(next<0||next>=chapterIds.length)return;
   transitioning.value=true;
   try{
    const done=await dissolve.swap(currentPanel(),async()=>{
     if(disposed)return null;
     activeIndex.value=next;await nextTick();
     const panel=currentPanel();if(panel)panel.scrollTop=0;return panel;
    },sign);
    if(done&&focus){const heading=currentPanel()?.querySelector('h2');heading?.setAttribute('tabindex','-1');heading?.focus({preventScroll:true});}
   }finally{
    if(!disposed){transitioning.value=false;const queued=pending;pending=null;if(queued)queueMicrotask(()=>requestChapter(queued.sign,queued.focus));}
   }
  }
  function blocked(target){return !!document.querySelector('dialog[open],.primary-nav.open')||target instanceof Element&&!!target.closest('.site-header,dialog,[role="dialog"],input,textarea,select,[contenteditable="true"]');}
  function readableWithin(target,delta){
   const panel=target instanceof Element?target.closest('.about-story-reading,.about-company-section'):null;
   if(!panel||panel.scrollHeight<=panel.clientHeight+2)return false;
   return delta>0?panel.scrollTop+panel.clientHeight<panel.scrollHeight-2:panel.scrollTop>2;
  }
  function onWheel(event){
   if(mobile.value||disposed||event.defaultPrevented||event.ctrlKey||event.shiftKey||event.altKey||event.metaKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)||!event.deltaY||blocked(event.target))return;
   const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
   const now=performance.now(),sign=Math.sign(delta),quiet=now-lastWheel>220;
   if(phase.value==='profile'&&!transitioning.value&&readableWithin(event.target,delta)){lastWheel=now;consumed=true;return;}
   if(event.cancelable)event.preventDefault();
   if(phase.value==='opening'||phase.value==='closing')return;
   // A code transition owns the current wheel gesture, including delayed inertia.
   if(transitioning.value){lastWheel=now;direction=sign;total=0;consumed=true;return;}
   if(quiet||sign!==direction){total=0;consumed=false;}
   lastWheel=now;direction=sign;if(consumed)return;
   total+=Math.abs(delta);if(total<32)return;
   consumed=true;requestChapter(sign);
  }
  function onTouchStart(event){if(mobile.value)return;const p=event.touches.length===1?event.touches[0]:null;touch=p?{x:p.clientX,y:p.clientY,distance:0,captured:false,reading:false,target:event.target}:null;}
  function onTouchMove(event){
   if(mobile.value||!touch||event.touches.length!==1||blocked(touch.target))return;
   const p=event.touches[0],distance=touch.y-p.clientY;if(Math.abs(p.clientX-touch.x)>Math.abs(distance))return;
   if(phase.value==='profile'&&!transitioning.value&&readableWithin(touch.target,distance)){touch.reading=true;return;}
   if(event.cancelable)event.preventDefault();touch.distance=distance;touch.captured=true;
  }
  function onTouchEnd(){if(mobile.value){touch=null;return;}const gesture=touch;touch=null;if(gesture?.captured&&!gesture.reading&&Math.abs(gesture.distance)>=42)requestChapter(Math.sign(gesture.distance));}
  function onKeyDown(event){
   if(mobile.value||event.defaultPrevented||event.ctrlKey||event.altKey||event.metaKey||blocked(event.target)||event.target instanceof Element&&event.target.closest('a,button,summary,[role="button"]'))return;
   let sign=0;
   if(['ArrowDown','PageDown'].includes(event.key)||[' ','Spacebar'].includes(event.key)&&!event.shiftKey)sign=1;
   if(['ArrowUp','PageUp'].includes(event.key)||[' ','Spacebar'].includes(event.key)&&event.shiftKey)sign=-1;
   if(!sign)return;event.preventDefault();if(!event.repeat)requestChapter(sign,true);
  }
  function updateOffset(){const height=document.querySelector('.site-header')?.getBoundingClientRect().height||82;html.style.setProperty('--about-stage-offset',height+'px');}
  function updateMobile(){mobile.value=mobileQuery.matches;touch=null;dissolve?.cancel();transitioning.value=false;pending=null;clearTimeout(timer);clearTimeout(revealTimer);revealTimer=0;if(phase.value==='opening')phase.value='profile';else if(phase.value==='closing')phase.value='rabbit';html.classList.toggle('about-single-screen',!mobile.value);}
  function onResize(){dissolve?.cancel();transitioning.value=false;pending=null;updateOffset();}
  function onVisibility(){if(document.hidden){dissolve?.cancel();transitioning.value=false;pending=null;}}
  function onMotionChange(){if(motion.matches){dissolve?.cancel();transitioning.value=false;pending=null;clearTimeout(timer);clearTimeout(revealTimer);revealTimer=0;phase.value='profile';}}
  onMounted(()=>{
   updateMobile();mobileQuery.addEventListener('change',updateMobile);updateOffset();scrollTo({top:0,behavior:'instant'});
   dissolve=createAboutTextCode({canvas:codeCanvas.value,motion});
   motion.addEventListener('change',onMotionChange);window.addEventListener('wheel',onWheel,{passive:false});window.addEventListener('keydown',onKeyDown);window.addEventListener('resize',onResize,{passive:true});document.addEventListener('visibilitychange',onVisibility);
   scene.value.addEventListener('touchstart',onTouchStart,{passive:true});scene.value.addEventListener('touchmove',onTouchMove,{passive:false});scene.value.addEventListener('touchend',onTouchEnd);scene.value.addEventListener('touchcancel',onTouchEnd);
   const header=document.querySelector('.site-header');if(header&&'ResizeObserver'in window){headerObserver=new ResizeObserver(updateOffset);headerObserver.observe(header);}
  });
  onBeforeUnmount(()=>{
   disposed=true;mobileQuery.removeEventListener('change',updateMobile);dissolve?.dispose();headerObserver?.disconnect();clearTimeout(timer);clearTimeout(revealTimer);motion.removeEventListener('change',onMotionChange);
   window.removeEventListener('wheel',onWheel);window.removeEventListener('keydown',onKeyDown);window.removeEventListener('resize',onResize);document.removeEventListener('visibilitychange',onVisibility);
   scene.value?.removeEventListener('touchstart',onTouchStart);scene.value?.removeEventListener('touchmove',onTouchMove);scene.value?.removeEventListener('touchend',onTouchEnd);scene.value?.removeEventListener('touchcancel',onTouchEnd);
   if(!hadLock)html.classList.remove('about-single-screen');if(oldOffset)html.style.setProperty('--about-stage-offset',oldOffset);else html.style.removeProperty('--about-stage-offset');
  });
  const profileText=value=>locale.value==='en'?(aboutTranslations[value]||value):value;
  return{mobile,atmosphereColumns,data:companyStoryContent,profileText,storyPage,scene,profileHeading,codeCanvas,phase,revealed,replay,queueReveal,activeIndex,chapterIds,transitioning,requestChapter,activeTitle,ui};
 },
 template:localizeTemplate(`<main ref="storyPage" id="main" class="about-story-page">
  <section ref="scene" class="about-story-hero about-story-scene" :data-phase="phase" :data-panel="phase==='rabbit'?'rabbit':chapterIds[activeIndex]" :data-switching="transitioning" :aria-busy="transitioning" :tabindex="revealed?-1:0" aria-labelledby="company-story-title" :aria-describedby="revealed?undefined:'company-scroll-hint'">
   <teleport to=".site"><div class="about-atmosphere" aria-hidden="true"><div class="about-atmosphere-code"><span v-for="column in atmosphereColumns" :key="column.id" class="about-code-column" :style="column.style">{{column.code}}</span></div></div></teleport>
   <rabbit-particle-head :disperse="!mobile&&revealed" :hover-interactive="!mobile" @scatter-start="queueReveal()"></rabbit-particle-head>
   <p class="sr-only" id="company-scroll-hint">向下滚动查看公司介绍</p>
   <div class="about-story-hero-copy"><h1 id="company-story-title">{{data.title}}</h1><p>{{data.tagline}}</p></div>
   <article v-show="mobile||activeIndex===0" class="about-story-reading" id="company-approach" :aria-hidden="!mobile&&(!revealed||activeIndex!==0)" :inert="!mobile&&(!revealed||activeIndex!==0)" aria-labelledby="company-story-heading">
    <header class="about-profile-heading"><h2 ref="profileHeading" id="company-story-heading" tabindex="-1">{{data.storyTitle}}</h2><button v-if="!mobile" type="button" class="about-profile-replay" aria-label="重新查看代码兔" title="重新查看代码兔" @click="replay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg></button></header>
    <div class="about-company-copy"><p v-for="(paragraph,index) in data.paragraphs" :key="paragraph" :style="{'--paragraph-index':index}" v-text="profileText(paragraph)"></p></div>
   </article>
   <company-background-sections :continuous="mobile" :active="phase==='profile'&&activeIndex>0?chapterIds[activeIndex]:''"></company-background-sections>
   <canvas ref="codeCanvas" class="about-code-canvas" aria-hidden="true"></canvas>
   <nav v-if="!mobile&&phase==='profile'" class="about-chapter-controls" :aria-label="ui('切换关于我们内容','Browse about-us sections')">
    <button type="button" :aria-label="ui('上一部分','Previous section')" @click="requestChapter(-1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button>
    <span class="about-chapter-counter" aria-hidden="true">{{String(activeIndex+1).padStart(2,'0')}} / {{String(chapterIds.length).padStart(2,'0')}}</span>
    <button type="button" :aria-label="ui('下一部分','Next section')" :disabled="activeIndex===chapterIds.length-1" @click="requestChapter(1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button>
   </nav>
   <p v-if="phase==='profile'" class="sr-only" role="status" aria-live="polite">{{activeTitle}}</p>
  </section>
 </main>`),
};
