import {ref,computed,onMounted,onBeforeUnmount} from '/billus-ai-website-preview/vendor/vue.esm-browser.prod.js';
import {locale,t} from './i18n.js';
import {homePartners} from './home-partners-content.js';

export default{
 setup(){
  const partners=homePartners.filter(partner=>partner.logoStatus==='ready'&&!partner.hidden);
  const rowCount=Math.min(3,partners.length);
  const rows=Array.from({length:rowCount},(_,index)=>{
   const offset=index*3%partners.length;
   const items=partners.slice(offset).concat(partners.slice(0,offset));
   const tiles=Array.from({length:Math.ceil(7/items.length)},()=>items).flat();
   return{items,tiles};
  });
  const root=ref(null),paused=ref(false),hovered=ref(false),focused=ref(false),visible=ref(false),hidden=ref(document.hidden);
  const motion=matchMedia('(prefers-reduced-motion: reduce)'),reduced=ref(motion.matches);
  const playing=computed(()=>visible.value&&!hidden.value&&!paused.value&&!hovered.value&&!focused.value&&!reduced.value);
  let observer;
  function onVisibility(){hidden.value=document.hidden;}
  function onMotion(){reduced.value=motion.matches;}
  function onFocusOut(event){if(!root.value?.contains(event.relatedTarget))focused.value=false;}
  function onPointerEnter(event){if(event.pointerType==='mouse')hovered.value=true;}
  onMounted(()=>{
   if('IntersectionObserver' in window){
    observer=new IntersectionObserver(([entry])=>visible.value=entry.isIntersecting,{threshold:.05});
    observer.observe(root.value);
   }else visible.value=true;
   document.addEventListener('visibilitychange',onVisibility);
   motion.addEventListener('change',onMotion);
  });
  onBeforeUnmount(()=>{observer?.disconnect();document.removeEventListener('visibilitychange',onVisibility);motion.removeEventListener('change',onMotion);});
  return{root,locale,t,rows,partners,paused,hovered,focused,playing,reduced,onFocusOut,onPointerEnter};
 },
 template:`<section ref="root" class="home-partner-section" id="partners" aria-labelledby="home-partner-title" :data-playing="playing" :data-reduced="reduced" @focusin="focused=true" @focusout="onFocusOut">
  <header class="home-partner-heading wrap"><h2 id="home-partner-title"><template v-if="locale==='en'">{{t('携手同行 共创更多可能')}}</template><template v-else><span>携手同行</span> <span>共创更多可能</span></template></h2><p class="home-partner-subtitle">{{t('连接设计、家居与产业伙伴，探索空间智能的应用场景')}}</p></header>
  <ul class="sr-only" :aria-label="t('合作企业')"><li v-for="partner in partners" :key="partner.id">{{locale==='en'?partner.nameEn:partner.name}}</li></ul>
  <div class="home-partner-wall" aria-hidden="true" @pointerenter="onPointerEnter" @pointerleave="hovered=false">
   <div class="home-partner-row" v-for="(row,index) in rows" :key="index" :data-direction="index%2?'right':'left'">
    <div class="home-partner-track" :style="{'--partner-duration':row.tiles.length*8+'s','--partner-delay':[-8,-22,-38][index]+'s'}">
     <div class="home-partner-group" v-for="copy in 2" :key="copy" :data-copy="copy">
      <div class="home-partner-tile" v-for="(partner,position) in row.tiles" :key="partner.id+'-'+position" :data-repeat="index>0||position>=row.items.length" :data-partner="partner.id" :style="partner.cardWidth?{'--partner-width':partner.cardWidth+'px','--partner-logo-width':partner.logoWidth+'px'}:undefined" :title="partner.name">
       <img class="home-partner-logo" :src="partner.src" alt="" :width="partner.width" :height="partner.height" loading="lazy" decoding="async">
      </div>
     </div>
    </div>
   </div>
  </div>
  <button v-if="!reduced" class="home-partner-motion-toggle" type="button" :aria-label="t(paused?'继续滚动':'暂停滚动')" :title="t(paused?'继续滚动':'暂停滚动')" :aria-pressed="paused" @click="paused=!paused"><svg viewBox="0 0 24 24" aria-hidden="true"><path v-if="paused" d="m9 5 10 7-10 7Z"/><path v-else d="M8 5v14M16 5v14"/></svg></button>
 </section>`
};
