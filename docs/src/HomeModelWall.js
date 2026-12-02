import {homeApiModels} from './home-api-content.js';
import {localizeTemplate} from './i18n.js';

const displayNames = [
  'Claude Sonnet 5',
  'gemini-3-pro-image-preview',
  'gpt-6.2-astra',
  'Claude Opus 5.5',
  'gpt-6.1-sol',
  'gemini-nano-banana-2.1',
  'Claude Haiku 5.5',
  'gpt-6-astra',
];

const wallModels = displayNames
  .map(name => homeApiModels.find(model => model.name === name))
  .filter(Boolean);

export default {
  setup() {
    return {wallModels};
  },
  template: localizeTemplate(`
    <section class="home-model-wall" aria-label="模型卡片展示">
      <ul class="home-model-orbit">
        <li v-for="(model,index) in wallModels" :key="model.name" class="home-model-orbit-card" :class="'orbit-card-'+index">
          <span class="home-model-orbit-provider"><img :src="model.icon" alt="" width="28" height="28"><span>{{model.brand}}</span></span>
          <strong>{{model.name}}</strong>
          <small>{{model.billing}}</small>
        </li>
      </ul>
    </section>
  `),
};
