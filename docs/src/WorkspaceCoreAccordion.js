import {ref,computed} from '/billus-ai-website-preview/vendor/vue.esm-browser.prod.js';
import {locale,t} from './i18n.js';

const imageBase='/billus-ai-website-preview/assets/workspace-core/';
const capabilities=[
 {id:'research',title:'市场调研',description:'梳理行业信息，明确项目方向',image:'market-research.jpg',position:'48% 48%'},
 {id:'spatial',title:'空间设计',description:'生成空间方案，持续优化设计',image:'space-design.jpg',position:'53% 49%'},
 {id:'brand',title:'品牌视觉',description:'结合品牌资料，制作视觉内容',image:'brand-visual.jpg',position:'58% 50%'},
 {id:'product',title:'产品选配',description:'引用商品资料，辅助选型搭配',image:'product-selection.jpg',position:'51% 42%'},
 {id:'budget',title:'预算报价',description:'结合选品清单，整理预算草稿',image:'budget-quotation.jpg',position:'59% 55%'},
 {id:'team',title:'项目协同',description:'集中项目资料，衔接成果交付',image:'project-collaboration.jpg',position:'52% 48%'}
];

export default{
 setup(){
  const root=ref(null),active=ref(0),pinned=ref(0),dragging=ref(false),announced=ref(null);
  let pointer=null,suppressClick=false;
  const text=(zh,en)=>locale.value==='en'?en:zh;
  const announcement=computed(()=>announced.value===null?'':text('已展开','Expanded: ')+t(capabilities[announced.value].title));
  function choose(index,commit=false){
   active.value=index;
   if(commit){pinned.value=index;announced.value=index;}
  }
  function hover(index,event){
   if(!pointer&&event.pointerType==='mouse'&&matchMedia('(hover:hover)').matches)choose(index);
  }
  function leave(){if(!pointer)choose(pinned.value);}
  function click(index){if(suppressClick){suppressClick=false;return;}choose(index,true);}
  function keydown(index,event){
   let next=index;
   if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%capabilities.length;
   else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index+capabilities.length-1)%capabilities.length;
   else if(event.key==='Home')next=0;
   else if(event.key==='End')next=capabilities.length-1;
   else return;
   event.preventDefault();choose(next,true);root.value.querySelectorAll('button')[next].focus({preventScroll:true});
  }
  function pointerdown(event){
   if(event.button!==0||event.pointerType==='touch')return;
   suppressClick=false;
   pointer={id:event.pointerId,x:event.clientX,bounds:[...root.value.querySelectorAll('li')].map(el=>el.getBoundingClientRect())};
  }
  function pointermove(event){
   if(!pointer||pointer.id!==event.pointerId)return;
   if(!dragging.value&&Math.abs(event.clientX-pointer.x)<10)return;
   dragging.value=true;
   if(!root.value.hasPointerCapture(event.pointerId))root.value.setPointerCapture(event.pointerId);
   const index=pointer.bounds.findIndex(rect=>event.clientX<rect.right);
   choose(index===-1?capabilities.length-1:index);
  }
  function pointerend(event){
   if(!pointer||event.pointerId!==pointer.id)return;
   suppressClick=dragging.value;
   if(dragging.value)choose(active.value,true);
   if(root.value.hasPointerCapture(event.pointerId))root.value.releasePointerCapture(event.pointerId);
   pointer=null;dragging.value=false;
  }
  return{root,active,dragging,announcement,capabilities,imageBase,t,text,choose,hover,leave,click,keydown,pointerdown,pointermove,pointerend};
 },
 template:`
  <div class="workspace-core-gallery">
   <ul ref="root" class="workspace-core-grid workspace-core-accordion" :class="{'is-dragging':dragging}" :aria-label="text('六大核心能力，使用方向键切换卡片','Six core capabilities. Use arrow keys to select a card.')" @pointerleave="leave" @pointerdown="pointerdown" @pointermove="pointermove" @pointerup="pointerend" @pointercancel="pointerend" @lostpointercapture="pointerend">
    <li v-for="(item,index) in capabilities" :key="item.id" :class="{'is-active':active===index}">
     <button type="button" class="workspace-core-card" :aria-expanded="active===index" :aria-controls="'workspace-core-detail-'+item.id" :aria-labelledby="'workspace-core-title-'+item.id" :aria-describedby="active===index?'workspace-core-detail-'+item.id:undefined" :style="{'--core-image-position':item.position}" @pointerenter="hover(index,$event)" @click="click(index)" @focus="choose(index)" @keydown="keydown(index,$event)">
      <img class="workspace-core-photo" :src="imageBase+item.image" alt="" loading="lazy" decoding="async" width="720" height="1280" draggable="false">
      <span class="workspace-core-shade" aria-hidden="true"></span>
      <span class="workspace-core-number" aria-hidden="true">{{String(index+1).padStart(2,'0')}}</span>
      <span class="workspace-core-copy"><span class="workspace-core-title" :id="'workspace-core-title-'+item.id">{{t(item.title)}}</span><span class="workspace-core-detail" :id="'workspace-core-detail-'+item.id" :aria-hidden="active!==index"><span><span class="workspace-core-description">{{t(item.description)}}</span></span></span></span>
      <span class="workspace-core-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span>
     </button>
    </li>
   </ul>
   <span class="workspace-core-announcement" role="status" aria-live="polite">{{announcement}}</span>
  </div>`
};
