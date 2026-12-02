import {ref,computed,watch,onMounted,onBeforeUnmount,nextTick} from '/billus-ai-website-preview/vendor/vue.esm-browser.prod.js';
import {locale} from './i18n.js';

const base='/billus-ai-website-preview/assets/workspace-capabilities/';
const items=[
 {id:'ecommerce',en:'E-COMMERCE VISUALS',title:['电商视觉','E-commerce visuals'],headline:['让商品 在场景中被看见','Let products stand out in context'],body:['围绕商品参考与品牌风格 探索主图、场景搭配与宣传视觉 为不同上新主题整理创意方向','Explore product imagery, styled scenes and campaign directions around product references and brand style'],tags:[['商品场景','Product scenes'],['主图方向','Listing visuals'],['营销视觉','Campaign imagery']],image:'ecommerce-20261125.jpg',alt:['自然光影中的琥珀色玻璃瓶商品视觉参考','Product visual reference with an amber glass bottle in natural light'],position:'50% 64%'},
 {id:'jewelry',en:'JEWELRY DESIGN',title:['珠宝设计','Jewelry design'],headline:['从造型灵感 到材质表达','From a shape idea to a material direction'],body:['探索珠宝的造型、金属与宝石搭配 结合参考整理系列灵感与展示方向 让创意更便于讨论','Explore jewelry shapes, metals and gemstones, then organize references into collection and presentation directions'],tags:[['造型探索','Shape exploration'],['材质搭配','Material direction'],['系列提案','Collection concepts']],image:'jewelry-20261125.jpg',alt:['浅色织物上的金色手镯珠宝展示参考','Jewelry presentation reference with a gold bracelet on light fabric'],position:'50% 50%'},
 {id:'graphic',en:'GRAPHIC DESIGN',title:['平面设计','Graphic design'],headline:['把一个主题 延展成一组视觉','Turn one theme into a visual series'],body:['从主题、参考和品牌要求出发 探索海报构图、色彩与版式 将零散灵感整理成一致的视觉方向','Explore poster composition, color and typography from a theme, references and brand requirements to build a coherent visual direction'],tags:[['主题海报','Themed posters'],['色彩探索','Color exploration'],['品牌视觉','Brand visuals']],image:'graphic-20261125.svg',alt:['绿色几何构图与字排组成的平面海报示意','Graphic poster illustration with green geometry and typography'],position:'50% 50%'},
 {id:'industrial',en:'INDUSTRIAL DESIGN',title:['工业设计','Industrial design'],headline:['让产品构想 有直观的表达','Give a product idea a visible form'],body:['围绕产品参考探索外观、配色与材质 整理概念表现与展示提案 辅助沟通下一步设计方向','Explore appearance, colors and materials around product references, then prepare concept visuals and presentation directions'],tags:[['外观概念','Appearance concepts'],['配色材质','Color and materials'],['产品展示','Product presentation']],image:'industrial-20261125.jpg',alt:['黄色背景上的黑色耳机产品外观展示参考','Industrial product appearance reference featuring black headphones on yellow'],position:'50% 50%'}
];
export default{
 setup(){
  const root=ref(null),index=ref(0),paused=ref(false),hovered=ref(false),focused=ref(false),visible=ref(false),hidden=ref(false),reduced=ref(false);
  const current=computed(()=>items[index.value]);let timer,observer,query,startTouch=null;
  const copy=pair=>pair[locale.value==='en'?1:0];const text=(zh,en)=>locale.value==='en'?en:zh;
  function clear(){clearTimeout(timer);timer=null}
  function advance(){index.value=(index.value+1)%items.length}
  function sync(){clear();if(visible.value&&!hidden.value&&!reduced.value&&!paused.value&&!hovered.value&&!focused.value)timer=setTimeout(advance,5000)}
  function select(i){index.value=(i+items.length)%items.length}
  function toggle(){paused.value=!paused.value}
  function keyboard(event){if(event.ctrlKey||event.altKey||event.metaKey)return;const keys={ArrowLeft:index.value-1,ArrowRight:index.value+1,Home:0,End:items.length-1};if(!Object.hasOwn(keys,event.key))return;event.preventDefault();select(keys[event.key]);nextTick(()=>document.getElementById('more-capability-tab-'+index.value)?.focus())}
  function focusOut(event){if(!event.currentTarget.contains(event.relatedTarget))focused.value=false}
  function touchStart(event){if(event.touches.length===1)startTouch={x:event.touches[0].clientX,y:event.touches[0].clientY}}
  function touchEnd(event){if(startTouch&&event.changedTouches.length){const dx=event.changedTouches[0].clientX-startTouch.x,dy=event.changedTouches[0].clientY-startTouch.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))select(index.value+(dx<0?1:-1))}startTouch=null}
  function motion(){reduced.value=query.matches}function visibility(){hidden.value=document.hidden}
  watch([index,paused,hovered,focused,visible,hidden,reduced],sync,{flush:'post'});
  onMounted(()=>{query=matchMedia('(prefers-reduced-motion: reduce)');motion();visibility();query.addEventListener('change',motion);document.addEventListener('visibilitychange',visibility);if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{visible.value=entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.2)},{threshold:[0,.2]});observer.observe(root.value)}else visible.value=true;sync()});
  onBeforeUnmount(()=>{clear();observer?.disconnect();query?.removeEventListener('change',motion);document.removeEventListener('visibilitychange',visibility)});
  return{root,index,paused,hovered,focused,current,items,base,copy,text,select,toggle,keyboard,focusOut,touchStart,touchEnd};
 },
 template:`<section ref="root" class="workspace-more-section" id="workspace-more" aria-labelledby="workspace-more-title" @mouseenter="hovered=true" @mouseleave="hovered=false" @focusin="focused=true" @focusout="focusOut($event)">
  <div class="wrap"><header class="product-showcase-heading"><p>BILLUS AI WORKSPACE · MORE POSSIBILITIES</p><h2 id="workspace-more-title">{{text('让创意 延伸到更多领域','Take your creativity into more fields')}}</h2><div>{{text('从商品视觉到产品构想 探索同一份灵感的更多表达','From product visuals to design concepts, explore more ways to express an idea')}}</div></header>
   <div class="more-capability-tabs" role="tablist" :aria-label="text('选择更多能力方向','Choose an application area')" @keydown="keyboard"><button v-for="(item,i) in items" :key="item.id" :id="'more-capability-tab-'+i" role="tab" :aria-selected="index===i" :tabindex="index===i?0:-1" aria-controls="more-capability-panel" @click="select(i)"><span>0{{i+1}}</span>{{copy(item.title)}}</button></div>
   <div id="more-capability-panel" class="more-capability-panel" role="tabpanel" :aria-labelledby="'more-capability-tab-'+index" :data-capability="current.id" @touchstart.passive="touchStart($event)" @touchend.passive="touchEnd($event)">
    <div class="more-capability-copy" :aria-live="paused||focused?'polite':'off'" aria-atomic="true"><p class="more-capability-kicker">{{current.en}}</p><h3 :key="current.id+'-title'">{{copy(current.headline)}}</h3><p :key="current.id+'-body'">{{copy(current.body)}}</p><ul class="more-capability-tags"><li v-for="tag in current.tags" :key="tag[0]">{{copy(tag)}}</li></ul><div class="product-carousel-controls"><button type="button" @click="select(index-1)" :aria-label="text('上一个能力方向','Previous application area')"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m5-5-5 5 5 5"/></svg></button><span>0{{index+1}} / 04</span><button type="button" class="product-carousel-pause" @click="toggle" :aria-label="paused?text('继续能力轮播','Resume application carousel'):text('暂停能力轮播','Pause application carousel')">{{paused?text('继续','Play'):text('暂停','Pause')}}</button><button type="button" @click="select(index+1)" :aria-label="text('下一个能力方向','Next application area')"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg></button></div></div>
    <figure class="more-capability-visual"><div class="more-capability-image"><img v-for="(item,i) in items" :key="item.id" :class="{'is-active':index===i}" :src="base+item.image" :alt="index===i?copy(item.alt):''" :aria-hidden="index!==i" :style="{'object-position':item.position}" width="1200" height="900" loading="lazy" decoding="async"><span class="more-capability-image-label">{{text('应用方向示意','Application illustration')}}</span></div><figcaption><strong>{{copy(current.title)}}</strong><span>{{text('视觉参考与创意探索','Visual references and creative exploration')}}</span></figcaption></figure>
   </div>
  </div>
 </section>`
};
