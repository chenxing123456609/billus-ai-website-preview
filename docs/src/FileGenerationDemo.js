import {ref,computed,watch,nextTick,onMounted} from '/billus-ai-website-preview/vendor/vue.esm-browser.prod.js';
import {t} from './i18n.js';
import {featureInputFiles as files,featureFileGeneration as content} from './workspace-feature-demo-content.js';

export default{
 props:{elapsed:Number,reduced:Boolean},
 setup(props){
  const conversation=ref(null);
  const phase=computed(()=>props.reduced?'complete':props.elapsed<4300?'attachments':props.elapsed<7000?'typing':props.elapsed<7400?'sent':props.elapsed<9800?'generating':'complete');
  const receivedCount=computed(()=>props.reduced?files.length:Math.min(files.length,Math.max(0,Math.floor((props.elapsed-1400)/850)+1)));
  const sent=computed(()=>props.reduced||props.elapsed>=7000);
  const typed=computed(()=>{
   const text=Array.from(t(content.prompt));
   const progress=props.reduced?1:Math.min(1,Math.max(0,(props.elapsed-4700)/2000));
   return text.slice(0,Math.floor(text.length*progress)).join('');
  });
  async function scrollToLatest(){await nextTick();const element=conversation.value;if(element)element.scrollTop=element.scrollHeight;}
  watch(phase,scrollToLatest);onMounted(scrollToLatest);
  return{conversation,phase,receivedCount,sent,typed,files,content,t};
 },
 template:`<div class="sequence-chat sequence-file-chat" :data-file-phase="phase">
  <div class="sequence-chat-heading">{{t('空间设计项目')}}</div>
  <p v-if="phase==='attachments'" class="sequence-greeting">{{t('把资料放进来，一起梳理你的设计想法')}}</p>
  <div ref="conversation" class="sequence-file-conversation">
   <div v-if="phase!=='attachments'" class="sequence-file-user-message">
    <div class="sequence-file-attachments"><div v-for="file in files" :key="file.type" class="sequence-file-attachment"><span class="sequence-file" :class="file.type">{{file.glyph}}</span><span>{{t(file.name)}}<small>✓ {{t(content.uploaded)}}</small></span></div></div>
   </div>
   <p v-if="phase!=='attachments'" class="sequence-file-assistant"><span class="sequence-answer-dot"></span><span>{{t(content.received)}}</span></p>
   <div v-if="sent" class="sequence-file-user-message sequence-file-prompt">{{t(content.prompt)}}</div>
   <p v-if="phase==='generating'||phase==='complete'" class="sequence-file-assistant" :class="{'is-generating':phase==='generating'}"><span class="sequence-answer-dot"></span><span>{{t(phase==='complete'?content.ready:content.loading)}}</span></p>
   <figure v-if="phase==='complete'" class="sequence-file-result"><img :src="content.resultImage" :alt="t(content.resultLabel)"><figcaption>{{t(content.resultLabel)}}<span>✓ {{t('生成完成')}}</span></figcaption></figure>
  </div>
  <div class="sequence-input sequence-file-composer" :class="{'has-attachments':phase==='attachments'}">
   <p v-if="phase==='attachments'&&!receivedCount">{{t(content.placeholder)}}</p>
   <div v-else-if="phase==='attachments'" class="sequence-file-pending"><div v-for="file in files.slice(0,receivedCount)" :key="file.type" class="sequence-file-attachment"><span class="sequence-file" :class="file.type">{{file.glyph}}</span><span>{{t(file.name)}}</span></div></div>
   <p v-else-if="!sent">{{typed}}<i v-if="elapsed>=4700&&elapsed<6700" class="feature-type-caret"></i></p>
   <p v-else>{{t(content.continue)}}</p>
   <div class="sequence-composer-tools"><span class="sequence-attach-tool"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span><span class="sequence-image-tool"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.5"/><path d="m4 17 5-5 4 4 3-3 5 5"/></svg></span><span class="sequence-send-tool"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-5 5 5-5 5 5"/></svg></span></div>
  </div>
 </div>`,
};
