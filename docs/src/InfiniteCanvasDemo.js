import {ref,computed,watch,onMounted,onBeforeUnmount} from '/billus-ai-website-preview/vendor/vue.esm-browser.prod.js';
import {t} from './i18n.js';
import {workspaceCanvasPrompt} from './workspace-demo-content.js';

export default{
 props:{playing:{type:Boolean,default:true}},
 setup(props){
  const root=ref(null),sourceNode=ref(null),resultNode=ref(null),elapsed=ref(0);
  const motion=matchMedia('(prefers-reduced-motion: reduce)'),reduced=ref(motion.matches),visible=ref(true),hidden=ref(document.hidden);
  const geometry=ref({width:600,height:400,left:24,top:56,planWidth:240,planHeight:205,promptTop:269,promptWidth:288,path:'M264 158 C326 158 292 248 342 248'});
  const time=computed(()=>reduced.value?11000:elapsed.value);
  const phase=computed(()=>time.value<1900?'dragging':time.value<2250?'reference':time.value<4500?'typing':time.value<4900?'sent':time.value<7400?'generating':'complete');
  const running=computed(()=>props.playing&&visible.value&&!hidden.value&&!reduced.value&&elapsed.value<9000);
  const typed=computed(()=>{const text=Array.from(t(workspaceCanvasPrompt)),progress=Math.min(1,Math.max(0,(time.value-2450)/1900));return text.slice(0,Math.floor(text.length*progress)).join('');});
  const promptStyle=computed(()=>({left:geometry.value.left+'px',top:geometry.value.promptTop+'px',width:geometry.value.promptWidth+'px'}));
  const dragStyle=computed(()=>{const g=geometry.value,u=Math.min(1,Math.max(0,(time.value-250)/1550)),ease=1-Math.pow(1-u,3),opacity=time.value<250?time.value/250:time.value>1900?Math.max(0,1-(time.value-1900)/300):1;return{left:(g.left+7)+'px',top:(g.top+30)+'px',width:(g.planWidth-14)+'px',opacity,transform:'translate('+(-115*(1-ease))+'%,'+(35*(1-ease))+'%) scale('+(.8+.2*ease)+') rotate('+(-7*(1-ease))+'deg)'};});
  const progress=computed(()=>Math.min(100,Math.max(0,(time.value-4900)/25))+'%');
  let frame=0,previous=0,resize=null,intersection=null;
  function stop(){cancelAnimationFrame(frame);frame=0;previous=0;}
  function tick(stamp){frame=0;if(!running.value){previous=0;return;}if(previous)elapsed.value=Math.min(9000,elapsed.value+Math.min(stamp-previous,80));previous=stamp;if(running.value)frame=requestAnimationFrame(tick);}
  function schedule(){stop();if(running.value)frame=requestAnimationFrame(tick);}
  function measure(){
   const el=root.value,source=sourceNode.value,result=resultNode.value;if(!el||!source||!result)return;
   const stage=el.parentElement;el.style.setProperty('--infinite-fit',String(Math.min(stage.clientWidth/600,stage.clientHeight/400)));
   const start=source.querySelector('.infinite-out'),end=result.querySelector('.infinite-in');
   const sx=source.offsetLeft+start.offsetLeft+start.offsetWidth/2,sy=source.offsetTop+start.offsetTop+start.offsetHeight/2;
   const ex=result.offsetLeft+end.offsetLeft+end.offsetWidth/2,ey=result.offsetTop+end.offsetTop+end.offsetHeight/2,curve=Math.max(30,(ex-sx)*.6);
   geometry.value={width:el.clientWidth,height:el.clientHeight,left:source.offsetLeft,top:source.offsetTop,planWidth:source.offsetWidth,planHeight:source.offsetHeight,promptTop:source.offsetTop+source.offsetHeight+8,promptWidth:Math.min(source.offsetWidth*1.2,el.clientWidth*.48),path:'M'+sx+' '+sy+' C'+(sx+curve)+' '+sy+' '+(ex-curve)+' '+ey+' '+ex+' '+ey};
  }
  function visibility(){hidden.value=document.hidden;}
  function motionChange(){reduced.value=motion.matches;if(reduced.value)elapsed.value=9000;}
  watch(running,schedule,{flush:'post'});
  onMounted(()=>{resize=new ResizeObserver(measure);resize.observe(root.value);resize.observe(root.value.parentElement);resize.observe(sourceNode.value);resize.observe(resultNode.value);intersection=new IntersectionObserver(([entry])=>visible.value=entry.isIntersecting);intersection.observe(root.value);document.addEventListener('visibilitychange',visibility);motion.addEventListener('change',motionChange);measure();schedule();});
  onBeforeUnmount(()=>{stop();resize?.disconnect();intersection?.disconnect();document.removeEventListener('visibilitychange',visibility);motion.removeEventListener('change',motionChange);});
  return{root,sourceNode,resultNode,time,phase,typed,promptStyle,dragStyle,progress,geometry,running,reduced,measure,t};
 },
 template:`<div ref="root" class="infinite-demo is-conversation-demo" :data-phase="phase" :data-playing="running" :data-reference="time>=1900" :data-prompt="time>=2250" :data-sent="time>=4500" :data-result="time>=4900" :data-complete="time>=7400" role="img" :aria-label="t('平面布局连线生成效果图的画布演示')">
  <div class="infinite-toolbar"><span>✥</span><span>＋</span><span>▢</span><i></i><small>{{t('无限画布')}}</small></div>
  <div v-if="!reduced&&time<2200" class="infinite-drag" :style="dragStyle" aria-hidden="true"><img src="/billus-ai-website-preview/assets/workspace-showcase/floor-plan.webp" alt=""><svg viewBox="0 0 48 58"><path d="M6 3 41 33 25 36 19 52Z" fill="#418a2f" transform="translate(2 3)"/><path d="M6 3 41 33 25 36 19 52Z" fill="#a5ea76" stroke="#e7ffd9" stroke-width="1.5"/></svg><span>＋</span></div>
  <div v-if="!reduced" class="infinite-drop-zone" :style="{left:(geometry.left-8)+'px',top:(geometry.top-8)+'px',width:(geometry.planWidth+16)+'px',height:(geometry.planHeight+16)+'px'}" aria-hidden="true"></div>
  <svg class="infinite-wire" :viewBox="'0 0 '+geometry.width+' '+geometry.height" preserveAspectRatio="none" aria-hidden="true"><path class="infinite-wire-base" :d="geometry.path"/><path class="infinite-wire-flow" :d="geometry.path"/></svg>
  <div ref="sourceNode" class="infinite-node infinite-source"><header><i></i>{{t('平面布局')}}</header><img src="/billus-ai-website-preview/assets/workspace-showcase/floor-plan.webp" alt="" @load="measure"><span class="infinite-port infinite-out"></span></div>
  <div class="infinite-prompt" :style="promptStyle"><span class="infinite-prompt-label">{{t('描述你想生成的空间')}}</span><p>{{typed}}<i v-if="time>=2450&&time<4350" class="infinite-type-caret"></i></p><span class="infinite-prompt-send" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 19V5m-5 5 5-5 5 5"/></svg></span></div>
  <div ref="resultNode" class="infinite-node infinite-result"><header><i></i><span>{{t('效果图')}}</span><small class="infinite-done">✓</small></header><div class="infinite-result-media"><div class="infinite-generating"><span class="infinite-spinner"></span><strong>{{t('生成中…')}}</strong><div class="infinite-progress"><i :style="{width:progress}"></i></div></div><img class="infinite-output" src="/billus-ai-website-preview/assets/workspace-showcase/render.webp" alt=""></div><span class="infinite-port infinite-in"></span></div>
  <div class="infinite-bottom"><span>{{t('项目画布')}}</span><span>− &nbsp; 100% &nbsp; ＋</span></div>
 </div>`
};
