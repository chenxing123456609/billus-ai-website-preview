import {companyStoryContent} from './company-page-content.js';
import {localizeTemplate,locale} from './i18n.js';
import {aboutTranslations} from './about-translations.js';
import RabbitParticleHead from './RabbitParticleHead.js';
import {ref,computed,nextTick,onMounted,onBeforeUnmount} from '/billus-ai-website-preview/vendor/vue.esm-browser.prod.js';

export default {
  components: {RabbitParticleHead},
  emits: ['navigate'],
  setup() {
    const scene=ref(null),profileHeading=ref(null);
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const phase=ref(motion.matches?'profile':'rabbit');
    const revealed=computed(()=>phase.value!=='rabbit');
    let timer=0,revealTimer=0,disposed=false,wheelTotal=0,lastWheel=0,touchY=null;
    function reveal(event){
      if(phase.value!=='rabbit')return;
      clearTimeout(timer);clearTimeout(revealTimer);revealTimer=0;phase.value=motion.matches?'profile':'opening';
      const finish=()=>{if(disposed)return;phase.value='profile';if(event)nextTick(()=>profileHeading.value?.focus({preventScroll:true}));};
      if(motion.matches)finish();else timer=setTimeout(finish,2550);
    }
    function queueReveal(event){
      if(phase.value!=='rabbit'||revealTimer)return;
      if(motion.matches){reveal(event);return;}
      // Leave the rabbit fully interactive for two seconds before the copy fade.
      revealTimer=setTimeout(()=>{revealTimer=0;if(!disposed)reveal(event);},2000);
    }
    function replay(){
      clearTimeout(timer);clearTimeout(revealTimer);revealTimer=0;wheelTotal=0;lastWheel=0;touchY=null;phase.value='closing';
      timer=setTimeout(()=>{if(disposed)return;phase.value='rabbit';nextTick(()=>{scene.value?.focus({preventScroll:true});const header=document.querySelector('.site-header')?.getBoundingClientRect().height||0;scrollTo({top:Math.max(0,scene.value.getBoundingClientRect().top+scrollY-header),behavior:motion.matches?'auto':'smooth'});});},motion.matches?0:300);
    }
    function onWheel(event){
      const bounds=scene.value?.getBoundingClientRect();
      const headerBottom=document.querySelector('.site-header')?.getBoundingClientRect().bottom||0;
      if(!bounds||bounds.top>=innerHeight||bounds.bottom<=headerBottom)return;
      if(event.defaultPrevented||event.ctrlKey||event.shiftKey||event.altKey||event.metaKey||Math.abs(event.deltaX)>Math.abs(event.deltaY))return;
      if(event.target instanceof Element&&event.target.closest('dialog,[role="dialog"],.nav-dropdown[open],input,textarea,select,[contenteditable="true"]'))return;
      if(phase.value==='opening'){if(event.cancelable)event.preventDefault();return;}
      if(phase.value!=='rabbit')return;
      const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
      if(delta<=0){wheelTotal=0;return;}
      if(event.cancelable)event.preventDefault();
      const now=performance.now();if(now-lastWheel>220)wheelTotal=0;
      wheelTotal+=delta;lastWheel=now;
      // Scrolling is explicit intent; skip the delay used for rabbit hover.
      if(wheelTotal>=32){wheelTotal=0;reveal();}
    }
    function onTouchStart(event){touchY=event.touches[0]?.clientY??null;}
    function onTouchMove(event){
      if(touchY===null||!event.touches.length)return;
      if(phase.value==='opening'){if(event.cancelable)event.preventDefault();return;}
      if(phase.value!=='rabbit')return;
      const distance=touchY-event.touches[0].clientY;
      if(distance<=0)return;
      if(event.cancelable)event.preventDefault();
      if(distance>=36)queueReveal();
    }
    function onTouchEnd(){touchY=null;}
    function onKeyDown(event){
      if(event.defaultPrevented||event.ctrlKey||event.altKey||event.metaKey||event.shiftKey||!['ArrowDown','PageDown',' ','Spacebar'].includes(event.key))return;
      if(event.target instanceof Element&&event.target.closest('a,button,input,textarea,select,[contenteditable="true"]'))return;
      if(phase.value==='opening'){event.preventDefault();return;}
      if(phase.value!=='rabbit')return;
      event.preventDefault();queueReveal(event);
    }
    function onMotionChange(){if(motion.matches){clearTimeout(timer);clearTimeout(revealTimer);revealTimer=0;phase.value='profile';}}
    onMounted(()=>{
      motion.addEventListener('change',onMotionChange);
      window.addEventListener('wheel',onWheel,{passive:false});
      scene.value.addEventListener('touchstart',onTouchStart,{passive:true});
      scene.value.addEventListener('touchmove',onTouchMove,{passive:false});
      scene.value.addEventListener('touchend',onTouchEnd);
      scene.value.addEventListener('touchcancel',onTouchEnd);
      window.addEventListener('keydown',onKeyDown);
      if(location.hash==='#company-approach')phase.value='profile';
    });
    onBeforeUnmount(()=>{
      disposed=true;clearTimeout(timer);clearTimeout(revealTimer);motion.removeEventListener('change',onMotionChange);
      window.removeEventListener('wheel',onWheel);
      scene.value?.removeEventListener('touchstart',onTouchStart);
      scene.value?.removeEventListener('touchmove',onTouchMove);
      scene.value?.removeEventListener('touchend',onTouchEnd);
      scene.value?.removeEventListener('touchcancel',onTouchEnd);
      window.removeEventListener('keydown',onKeyDown);
    });
    const profileText=value=>locale.value==='en'?(aboutTranslations[value]||value):value;
    return {data: companyStoryContent,profileText,scene,profileHeading,phase,revealed,replay,queueReveal};
  },
  template: localizeTemplate(`
    <main id="main" class="about-story-page">
      <section ref="scene" class="about-story-hero about-story-scene" :data-phase="phase" :tabindex="revealed?-1:0" aria-labelledby="company-story-title" :aria-describedby="revealed?undefined:'company-scroll-hint'">
        <rabbit-particle-head :disperse="revealed" @scatter-start="queueReveal()"></rabbit-particle-head>
        <p class="sr-only" id="company-scroll-hint">向下滚动查看公司介绍</p>
        <div class="about-story-hero-copy">
          <h1 id="company-story-title">{{data.title}}</h1>
          <p>{{data.tagline}}</p>
        </div>
        <article class="about-story-reading" id="company-approach" :aria-hidden="!revealed" :inert="!revealed" aria-labelledby="company-story-heading">
          <header class="about-profile-heading"><h2 ref="profileHeading" id="company-story-heading" tabindex="-1">{{data.storyTitle}}</h2><button type="button" class="about-profile-replay" aria-label="重新查看代码兔" title="重新查看代码兔" @click="replay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg></button></header>
          <div class="about-company-copy">
            <p v-for="(paragraph,index) in data.paragraphs" :key="paragraph" :style="{'--paragraph-index':index}" v-text="profileText(paragraph)"></p>
          </div>
        </article>
      </section>
    </main>
  `),
};
