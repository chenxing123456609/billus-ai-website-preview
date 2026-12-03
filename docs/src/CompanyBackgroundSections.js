import {locale} from './i18n.js';
import {companyBackgroundContent} from './company-background-content.js';

export default{
 props:{continuous:Boolean,active:{type:String,default:''}},
 setup(){
  const copy=value=>value&&typeof value==='object'&&'zh' in value?(locale.value==='en'?value.en:value.zh):value;
  const join=values=>values.map(copy).join(locale.value==='en'?', ':'、');
  return{data:companyBackgroundContent,copy,join};
 },
 template:`<div class="about-company-background">
  <section v-show="continuous||active==='company-expertise'" :aria-hidden="!continuous&&active!=='company-expertise'" id="company-expertise" class="about-company-section" aria-labelledby="company-expertise-title">
   <div class="about-company-inner">
    <h2 id="company-expertise-title">{{copy(data.team.label)}}</h2>
    <div class="about-company-prose">
     <p>{{copy(data.team.intro)}}</p>
     <p v-for="area in data.team.areas" :key="area.number"><strong>{{copy(area.title)}} · </strong>{{copy(area.body)}}</p>
    </div>
   </div>
  </section>
  <section v-show="continuous||active==='company-ecosystem'" :aria-hidden="!continuous&&active!=='company-ecosystem'" id="company-ecosystem" class="about-company-section" aria-labelledby="company-ecosystem-title">
   <div class="about-company-inner">
    <h2 id="company-ecosystem-title">{{copy(data.ecosystem.label)}}</h2>
    <div class="about-company-prose">
     <p>{{copy(data.ecosystem.intro)}}</p>
     <p><strong>{{copy(data.ecosystem.senseName)}} · </strong>{{join(data.ecosystem.senseItems)}}</p>
     <p><strong>Billus AI · </strong>{{join(data.ecosystem.billusItems)}}</p>
     <p v-for="item in data.ecosystem.pillars" :key="item.title.zh"><strong>{{copy(item.title)}} · </strong>{{copy(item.body)}}</p>
    </div>
   </div>
  </section>
  <section v-show="continuous||active==='company-services'" :aria-hidden="!continuous&&active!=='company-services'" id="company-services" class="about-company-section" aria-labelledby="company-services-title">
   <div class="about-company-inner">
    <h2 id="company-services-title">{{copy(data.services.label)}}</h2>
    <div class="about-company-prose">
     <p>{{copy(data.services.intro)}}</p>
     <p>{{join(data.services.industries)}}</p>
     <p v-for="item in data.services.items" :key="item.number"><strong>{{copy(item.title)}} · </strong>{{copy(item.body)}}</p>
    </div>
   </div>
  </section>
  <section v-show="continuous||active==='company-vision'" :aria-hidden="!continuous&&active!=='company-vision'" id="company-vision" class="about-company-section" aria-labelledby="company-vision-title">
   <div class="about-company-inner">
    <h2 id="company-vision-title">{{copy(data.vision.label)}}</h2>
    <div class="about-company-prose">
     <p>{{copy(data.vision.quote)}}</p><p>{{copy(data.vision.body)}}</p>
     <p v-for="step in data.vision.steps" :key="step.title.zh"><strong>{{copy(step.title)}} · </strong>{{copy(step.body)}}</p>
    </div>
   </div>
  </section>
 </div>`,
};
