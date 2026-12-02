import {computed,ref} from '/billus-ai-website-preview/vendor/vue.esm-browser.prod.js';
import {companyContent} from './company-content.js';
import {localizeTemplate,t,locale} from './i18n.js';
export default{
 props:{slug:{type:String,default:''}},emits:['navigate'],
 setup(props){
  const data=companyContent.news,category=ref('全部'),query=ref('');
  const article=computed(()=>data.items.find(item=>item.slug===props.slug));
  const filtered=computed(()=>{const q=query.value.trim().toLocaleLowerCase();return data.items.filter(item=>(category.value==='全部'||item.category===category.value)&&(!q||[item.title,item.summary,item.titleEn||'',item.summaryEn||''].some(text=>text.toLocaleLowerCase().includes(q))))});
  function newsTitle(item){return locale.value==='en'?(item.titleEn||item.title):item.title;}
  function newsSummary(item){return locale.value==='en'?(item.summaryEn||item.summary):item.summary;}
  function newsSource(item){return locale.value==='en'?(item.sourceUrl?'Billus AI':'Billus archive'):item.sourceName;}
  function reset(){query.value='';category.value='全部'}
  return{data,category,query,article,filtered,reset,locale,newsTitle,newsSummary,newsSource};
 },
 template:localizeTemplate(`<main id="main" class="news-page">
 <template v-if="!slug"><header class="wrap company-reading-hero"><h1>{{data.title}}</h1></header><section class="wrap news-browser" aria-label="新闻筛选"><div class="news-categories" role="group" aria-label="新闻分类"><button v-for="item in data.categories" :key="item" :aria-pressed="category===item" @click="category=item">{{item}}</button></div><div class="news-search"><label for="news-search" class="sr-only">搜索新闻</label><input id="news-search" type="search" v-model="query" placeholder="搜索新闻标题、摘要…"><button v-if="query" @click="query=''">清除</button></div><p v-if="query || category!=='全部'" class="news-count" role="status" aria-live="polite">共 {{filtered.length}} 篇内容</p></section><section class="wrap news-list" aria-label="新闻列表"><article v-for="item in filtered" :key="item.slug" class="news-card"><a class="news-card-image" :class="{'image-contain':item.imageMode==='contain'}" :href="'/about/news/'+item.slug" @click="$emit('navigate','/about/news/'+item.slug,$event)" :aria-label="newsTitle(item)"><img :src="item.image" alt="" loading="lazy" decoding="async"></a><div class="news-card-copy"><h2><a :href="'/about/news/'+item.slug" @click="$emit('navigate','/about/news/'+item.slug,$event)" v-text="newsTitle(item)"></a></h2><p v-text="newsSummary(item)"></p><div class="news-card-meta"><span class="news-category">{{item.category}}</span><span>{{item.dateType}} {{item.date}}</span><span v-text="newsSource(item)"></span></div></div><a class="news-read-link" :href="'/about/news/'+item.slug" @click="$emit('navigate','/about/news/'+item.slug,$event)">阅读全文 <span aria-hidden="true">→</span></a></article><div v-if="!filtered.length" class="news-empty"><h2>暂未找到相关内容</h2><button class="button button-outline" @click="reset">查看全部内容</button></div></section></template>
 <article v-else-if="article" class="wrap news-detail">
  <header><span class="news-category">{{article.category}}</span><h1 v-text="newsTitle(article)"></h1><p class="news-detail-summary" v-text="newsSummary(article)"></p><p class="news-detail-meta">{{article.dateType}} <time :datetime="article.date.replaceAll('.','-')">{{article.date}}</time> · <span v-text="newsSource(article)"></span></p></header>
  <img v-if="article.imageType==='article'" class="news-detail-image news-original-cover" :src="article.image" v-bind:alt="newsTitle(article)" :width="article.imageWidth" :height="article.imageHeight" decoding="async">
  <p v-if="locale==='en'" class="news-original-note">正文保留中文原文</p>
  <section class="news-original-body" :lang="article.bodyLanguage">
   <template v-for="(block,index) in article.blocks" :key="article.slug+'-'+index">
    <h2 v-if="block.type==='heading'" v-text="block.text"></h2>
    <figure v-else-if="block.type==='image'" class="news-article-figure"><img :src="block.src" v-bind:alt="block.alt" :width="block.width" :height="block.height" loading="lazy" decoding="async"></figure>
    <figure v-else-if="block.type==='media'" class="news-article-media"><a :href="block.sourceUrl||article.sourceUrl" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span><span>{{locale==='en'?'Watch the original video on WeChat':'前往公众号观看原视频'}}</span><span aria-hidden="true">↗</span></a><figcaption v-if="block.text" v-text="block.text"></figcaption></figure>
    <p v-else v-text="block.text"></p>
   </template>
  </section>
  <p class="news-source"><span>来源：</span><span v-text="newsSource(article)"></span><a v-if="article.sourceUrl" :href="article.sourceUrl" target="_blank" rel="noopener noreferrer">查看原文 <span aria-hidden="true">↗</span></a><span v-else>旧站文稿归档</span></p>
  <a class="news-back-link" href="/about/news" @click="$emit('navigate','/about/news',$event)">← 返回新闻动态</a>
 </article>
 <section v-else class="wrap news-empty"><h1>未找到这篇内容</h1><a class="button button-outline" href="/about/news" @click="$emit('navigate','/about/news',$event)">返回新闻动态</a></section>
</main>`)
};
