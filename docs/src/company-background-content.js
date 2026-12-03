// Historical company material supplied on 2026-12-03; retain its 2026-03-30 scope.
const c=(zh,en)=>({zh,en});
export const companyBackgroundContent={
 team:{
  label:c('跨领域团队','Cross-disciplinary expertise'),
  title:c('让不同的专业','Different disciplines'),accent:c('在同一项目相遇','Working toward one project'),
  intro:c('融合算法研发、建筑创意与产业协作，以技术理解设计，以行业经验连接实际应用。','Bring together algorithm development, architectural creativity and industry collaboration, connecting technical work with practical design needs.'),
  areas:[
   {number:'01',title:c('算法研发','AI research & engineering'),body:c('围绕多模态模型、训练与工程实现，构建设计场景所需的技术底座。','Develop multimodal models, training methods and engineering foundations for design workflows.'),tags:c('模型架构 · 训练优化 · 工程实现','Model architecture · Training · Engineering')},
   {number:'02',title:c('建筑创意','Architecture & creativity'),body:c('从空间、材质与设计表达出发，让技术研发回应行业中的具体问题。','Start with spaces, materials and visual expression so technical research addresses concrete design problems.'),tags:c('空间理解 · 设计表达 · 行业经验','Spatial understanding · Design · Industry experience')},
   {number:'03',title:c('产业协作','Industry & business'),body:c('连接企业需求、业务资源与项目协同，探索技术进入产业的可行路径。','Connect company needs, business resources and project collaboration to explore practical routes into industry.'),tags:c('企业需求 · 资源协同 · 应用推进','Company needs · Collaboration · Adoption')},
  ],
  note:c('按原资料的专业分工整理；不将历史团队称谓作为当前人员数量。','Organized around the disciplines in the original material; historical team descriptions do not state current headcount.'),
 },
 ecosystem:{
  label:c('携手商汤 共筑技术高地','Partnering with SenseTime to advance innovation'),
  title:c('携手商汤','Partnering with SenseTime'),accent:c('共筑技术高地','Advancing innovation together'),
  intro:c('商汤科技 × Billus AI，连接智算资源、模型生态与行业 Know-how，推动建筑设计行业的大模型创新与应用。','SenseTime × Billus AI connects intelligent computing, model ecosystems and industry know-how to advance AI model innovation and applications in architectural design.'),
  senseName:c('商汤科技','SenseTime'),senseItems:[c('AIDC 智算中心','AIDC intelligent computing'),c('SenseNova 日日新大模型体系','SenseNova large-model ecosystem')],
  billusItems:[c('垂直领域大模型架构','Industry-specific large-model architecture'),c('行业 Know-how 与训练能力','Industry know-how and training capabilities')],
  pillars:[{title:c('算力壁垒','Compute strength'),body:c('依托智算资源支持，缓解模型训练与应用中的算力瓶颈。','Use intelligent computing resources to help address bottlenecks in model training and deployment.')},{title:c('模型基座','Model foundation'),body:c('结合基础大模型与垂直领域需求，支持行业定制与微调。','Bring general-model capabilities together with industry requirements for customization and fine-tuning.')},{title:c('行业深耕','Industry focus'),body:c('聚焦建筑设计场景，持续完善垂直领域大模型。','Focus on architectural design and keep improving domain-specific models.')}],
  note:c('以上为 2026 年 3 月公司资料中的协同描述；具体合作主体、形式及范围以实际项目为准。','This collaboration description comes from the March 2026 company material. Parties, arrangements and scope depend on the actual project.'),
 },
 services:{
  label:c('落地场景与服务','Industries & services'),
  title:c('把技术能力','Bringing technology'),accent:c('带到产业一线','Into industry practice'),
  intro:c('围绕企业的设计标准、知识资产与协作方式，探索适配实际业务的 AI 应用。','Explore AI applications around company design standards, knowledge assets and collaboration practices.'),
  industries:[c('国央企设计研究院','State-owned design institutes'),c('大型整装公司','Whole-home furnishing companies'),c('设计工程企业','Design & engineering firms'),c('家居工厂','Furnishing manufacturers')],
  items:[
   {number:'01',title:c('私有化部署','Private deployment'),body:c('围绕企业使用环境与数据要求配置部署方案，匹配项目的保密与运维需求。','Configure deployment around the company environment and data requirements, with confidentiality and operations agreed per project.')},
   {number:'02',title:c('定制化微调','Tailored fine-tuning'),body:c('结合企业授权的设计语汇与材质资料，探索适配专属任务的模型能力。','Explore task-specific model capabilities using company-authorized design language and material references.')},
   {number:'03',title:c('Agent 协同调度','Agent orchestration'),body:c('衔接方案推演、业务资料与成果整理，让连续任务融入企业工作流程。','Connect design exploration, business information and deliverable preparation within company workflows.')},
   {number:'04',title:c('数字化赋能','Digital enablement'),body:c('通过知识库建设与业务 AI，帮助企业整理经验、积累数字资产并推进跨环节协作。','Organize experience, build digital assets and support collaboration through company knowledge bases and business AI.')},
  ],
  note:c('以上为资料所列的目标行业与服务方向，具体能力、数据范围及交付内容按项目确认。','These are target industries and service directions in the material. Capabilities, data scope and deliverables are confirmed per project.'),
 },
 vision:{
  label:c('未来愿景','Our vision'),
  title:c('以东方智性','Eastern intelligence'),accent:c('探索未来的交付标准','Exploring the future of delivery'),
  quote:c('通过 AI 技术，持续探索装饰与设计行业的生产力升级。','Use AI to explore new ways of working across interior design and decoration.'),
  body:c('围绕“设计—算量—报价—供应链”的连接方向，让知识、方案与业务资料逐步贯通，探索面向企业的数字化交付方式。','Connect design, quantity assessment, estimates and supply chains so knowledge, proposals and business information can support enterprise digital delivery.'),
  steps:[{title:c('设计','Design'),body:c('方案推演','Proposal exploration')},{title:c('算量','Quantities'),body:c('资料与规则','Information and rules')},{title:c('报价','Estimates'),body:c('预算衔接','Budget coordination')},{title:c('供应链','Supply chain'),body:c('业务协同','Business collaboration')}],
  note:c('本板块为发展愿景，不将自动算量、采购成交或完整交易闭环表述为已实现能力。','This is a development vision, rather than a claim that automatic quantity assessment, purchases or a complete transaction workflow have already been delivered.'),
 },
 credentials:{
  label:c('资质与体验入口','Records & access'),
  title:c('资质记录','Company records'),accent:c('与更多体验入口','And ways to explore'),
  filingLabel:c('算法备案','Algorithm filing'),filingName:c('Billus 图像生成算法','Billus image-generation algorithm'),filingNumber:c('网信算备 440304741930101250015 号','Filing no. 440304741930101250015'),
  miniLabel:c('微信小程序','WeChat mini program'),miniBody:c('在微信搜索“毕鲁斯 AI”','Search for “毕鲁斯 AI” in WeChat'),
  account:c('公众号 · billus毕鲁斯AI','WeChat public account · billus毕鲁斯AI'),
 },
};
