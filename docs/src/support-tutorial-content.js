// Website tutorials distilled from the user's November 2026 documents and videos.
// Credentials and private configuration values are intentionally absent.
export const supportTutorialEnglish={};
const c=(zh,en)=>(supportTutorialEnglish[zh]=en,zh);
c('视频章节','Video chapters');
const assets='/billus-ai-website-preview/assets/';
const tutorial=assets+'tutorials/';
const link=(title,en,detail,enDetail,href)=>({title:c(title,en),detail:c(detail,enDetail),href});
const section=(id,title,en,body,enBody,extra={})=>({id,title:c(title,en),body:c(body,enBody),...extra});
const step=(title,en,body,enBody,extra={})=>({title:c(title,en),body:c(body,enBody),...extra});

export function applySupportTutorials(content){
 content.overview.title=c('BILLUS AI WORKSPACE 介绍','About BILLUS AI WORKSPACE');
 content.overview.lead=c('从项目演示开始，依次了解安装、模型配置、素材管理和成果整理','Start with the project tour, then explore installation, model setup, reference assets and deliverables');
 content.overview.sections=[
  section('introduction','简介','Introduction','BILLUS AI WORKSPACE 是下载安装到电脑使用的企业级智能体，可在同一个项目中整理需求、参考资料与对话，持续生成和修改空间方案，并汇总报价草稿与交付文件','BILLUS AI WORKSPACE is a desktop agent for organizing requirements, references and conversations within one project, refining spatial proposals and preparing quotation drafts and deliverables',{
   bullets:[c('工作起点：项目需求、平面图、现场照片和企业已有资料','Start with project requirements, floor plans, site photos and company references'),c('工作过程：选择模型、调用资产、生成方案，并围绕同一项目连续修改','Choose models, use assets, generate proposals and refine them within the same project'),c('工作成果：空间效果、设计说明、汇报文件与报价草稿，交付前逐项复核','Review spatial visuals, design briefs, presentations and quotation drafts before delivery')]
  }),
  section('project-video','项目演示视频','Project walkthrough','先看一个空间项目如何从资料整理推进到平面分析、空间表达和方案修改，再进入对应教程实践','Watch references become a floor-plan study, spatial proposal and successive revisions, then follow the tutorials',{
   video:{src:tutorial+'workspace-project-tour-202611.mp4',poster:tutorial+'workspace-project-tour-202611.webp',title:c('空间项目工作流程演示','Spatial project workflow demonstration'),caption:c('项目演示节选 · 1分16秒 · 画面字幕说明操作，无旁白','Project walkthrough excerpt · 1 min 16 sec · on-screen captions, no narration')},
   chapters:[{time:0,label:c('空间需求与项目背景','Project background')},{time:18,label:c('资料与项目工作区','References and project workspace')},{time:34,label:c('平面与空间表达','Floor plan and spatial proposal')},{time:54,label:c('方案修改与分析','Revisions and analysis')}]
  }),
  section('learning-path','按顺序开始','Start here','第一次使用时，先完成客户端安装和首次测试，再用基础教程中的小任务熟悉项目工作流','Install the client and complete a first test, then practise the project workflow with the basic tutorials',{
   links:[link('安装与首次测试','Installation and first test','账号准备 → 客户端安装 → 服务配置 → 测试项目','Account → client installation → service setup → test project','/support/manual/agent/install'),link('基础使用与任务示例','Basic usage and examples','创建项目 → 素材引用 → 图像修改 → 成果复核','Project → references → image editing → output review','/support/manual/agent/basics')]
  }),
  section('workflow','使用流程','Workflow','将一个项目作为连续工作的上下文，先把资料和目标说明白，再逐轮生成、检查和补充','Keep one project as the context for ongoing work: explain the inputs and goals, then generate, review and refine',{
   steps:[step('整理需求','Define the task','准备平面图、现场图、风格参考与交付目标，标明需要保留的结构和限制','Prepare plans, site photos, references and deliverables; state the structures and constraints to preserve'),step('建立项目','Create a project','创建项目并导入本次资料，按任务选择文字与图像模型','Create a project, import the references and select text and image models for the task'),step('连续修改','Refine the proposal','围绕同一方案逐轮提出局部调整，检查空间结构、比例与商品表现','Request focused changes to the same proposal and review structure, scale and product representation'),step('整理成果','Prepare deliverables','汇总设计说明、PPT、HTML 或报价草稿，核对文件内容和业务数据后再交付','Prepare a brief, PPT, HTML report or quotation draft; check the files and business data before delivery')]
  }),
  section('scenarios','适用场景','Use cases','装修设计团队可用来整理空间方案和沟通修改；家具建材企业可结合已有商品资料进行入景与选配；连锁团队可复用门店标准与历史方案','Design teams can organize spatial proposals and revisions; furniture and materials teams can use product references in visual proposals and selections; chains can reuse store standards and past projects'),
  section('capabilities','教程覆盖的任务','Tasks covered by the tutorials','本批基础教程涵盖模型选择、设计资产库、图像编辑、业务目录和多种成果整理；功能和模型以当前客户端版本及接入配置为准','The supplied basic tutorial covers model selection, design assets, image editing, business catalogs and deliverables; availability depends on the current client and service configuration',{
   bullets:[c('图像任务：空间生成、局部修改、多图融合和线稿渲染','Image tasks: spatial concepts, local edits, image blending and drawing-based rendering'),c('成果任务：PPT 方案汇报、HTML 展示、Word 设计说明','Deliverables: PPT presentations, HTML showcases and Word design briefs'),c('报价任务：结合企业三库表、商品 SKU 与报价规则整理草稿','Quotation tasks: prepare drafts using company catalogs, product SKUs and pricing rules')]
  })
 ];
 content['model-square']={
  path:'/support/manual/model-square',
  title:c('毕鲁斯API开放平台介绍','About Billus API Open Platform'),
  group:'快速上手',
  lead:c('了解毕鲁斯API开放平台的线上访问方式、代码模型服务和接入前需要确认的事项','Learn how to access Billus API Open Platform online, what coding-model services it covers, and what to confirm before connecting'),
  sections:[
   section('model-square-intro','毕鲁斯API开放平台是什么','What is Billus API Open Platform?','毕鲁斯API开放平台通过浏览器访问，面向使用 Claude Code、Codex 等开发工具的个人开发者和企业团队，提供相关代码模型 API 服务；BILLUS AI WORKSPACE 则是单独的电脑客户端，需要下载安装后使用','Billus API Open Platform is accessed in a browser and offers coding-model API services for developers and teams using tools such as Claude Code and Codex; BILLUS AI WORKSPACE is a separate desktop app that must be installed'),
   section('model-square-start','如何开始','Getting started','先说明所用开发工具、任务场景和预估用量，再按当前服务说明核对可用模型、接入方式和使用权限；配置后用不含敏感资料的小任务验证连接与结果','Describe your development tool, task and expected usage; then confirm available models, connection methods and access permissions against the current service guide; after setup, test the connection with a small task that contains no sensitive information',{
    steps:[step('明确需求','Describe your needs','确认使用 Claude Code、Codex 或其他工具，以及主要任务和预估用量','Identify whether you use Claude Code, Codex or another tool, along with your main tasks and expected usage'),step('核对服务','Confirm the service','按当前说明确认模型标识、服务地址、认证方式与使用支持范围','Confirm model identifiers, the service URL, authentication and support scope against current instructions'),step('完成验证','Run a small test','使用获授权的配置完成一次小任务，检查连接、结果和计费信息','Run a small task with authorized settings and check the connection, output and billing information')]
   }),
   section('model-square-terms','计费与服务说明','Billing and service terms','具体模型、价格基准、币种、计费单位及开票条件，以开通前双方确认的服务说明为准；毕鲁斯API开放平台与电脑客户端的账号、额度和功能范围分别核对。','Confirm models, pricing references, currency, billing units and invoicing terms in the agreed service details before activation. Check accounts, quotas and features separately for Billus API Open Platform and the desktop app.'),
   section('model-square-next','继续了解','Continue exploring','进入毕鲁斯API开放平台产品页查看当前介绍，也可以先阅读使用政策和对应开发工具的配置教程。','Read the current Billus API Open Platform product overview, usage policy and the setup guide for your development tool.',{
    links:[link('查看毕鲁斯API开放平台','View Billus API Open Platform','产品介绍与当前服务说明','Product overview and current service information','/products/api-model-square'),link('阅读 Billus API使用政策','Read the Billus API usage policy','了解API适用范围与使用规范','Review the API scope and acceptable use','/support/usage-policy')]
   })
  ]
 };
 const install=content['agent-install'];
 install.sections.find(s=>s.id==='installation').steps=[
  step('获取并安装客户端','Get and install the client','在已开通的服务入口获取对应安装包，核对版本后按安装器提示完成安装','Get the installer from the provisioned service, check the version and follow the installer'),
  step('确认程序与项目保存位置','Check program and project locations','本批教程的安装器使用固定程序目录；项目资料与生成结果的保存位置需要另外确认','The supplied tutorial uses a fixed program directory; check the storage location for projects and generated files separately'),
  step('打开并核对版本','Open the client and check its version','首次启动后确认可以进入工作区，再进行模型服务设置','Confirm the workspace opens before configuring the model service')
 ];
 const serviceSetup=install.sections.find(s=>s.id==='service-setup');
 serviceSetup.body=c('按照“获取密钥 → 创建密钥 → 进入 WORKSPACE 配置”的顺序完成模型服务接入，保存后进行一次连接测试','Set up model access in three steps: open key management, create a key, then configure WORKSPACE and test the connection');
 serviceSetup.steps=[
  step('获取密钥','Get an API key','前往密钥管理页面，登录你的账号，准备创建用于 WORKSPACE 的服务密钥','Open the key management page and sign in to prepare a service key for WORKSPACE',{
   href:'https://sub.aigcacs.com/keys',linkLabel:c('前往密钥管理','Open key management')
  }),
  step('创建密钥','Create a key','在密钥管理页面创建新密钥，填写名称并选择适用分组；创建完成后复制密钥，供 WORKSPACE 配置使用','Create a key on the key management page, enter a name and select the appropriate group, then copy the key for use in WORKSPACE'),
  step('进入 WORKSPACE 进行配置','Configure WORKSPACE','打开 WORKSPACE，进入“高级后台 → 模型与执行能力 → API 配置”，填写服务地址与密钥后保存，再选择可用模型完成一次连接测试；具体入口以当前版本为准','Open WORKSPACE and go to Advanced settings → Models and execution → API configuration. Enter the service URL and key, save, then select an available model and test the connection. The entry may vary by version')
 ];
 install.sections.find(s=>s.id==='related-tutorials').links.splice(1,0,link('查看 Claude Desktop 配置教程','Read the Claude Desktop setup guide','对应本批桌面工具视频，不与 Claude Code 混用','Matches the supplied desktop video; separate from Claude Code','/support/manual/claude-desktop'));
 install.sections.push(section('troubleshooting','遇到问题怎么排查','Troubleshooting','先记录所用版本、发生步骤与错误信息，再对照下面的检查顺序定位问题','Record the version, step and error message, then check the following',{
  faq:[step('配置后仍无法连接','The connection still fails','先核对服务地址、访问权限和模型选择；保存后重启客户端，再用一个简单文字任务测试','Check the service URL, permissions and selected model; save, restart and test with a simple text task'),step('文字正常但图片任务失败','Text works but image tasks fail','单独核对图像模型是否可用、参考图是否已导入，以及本轮任务所需权限和额度','Check image model availability, imported references, permissions and quota for the task'),step('安装或更新遇到系统提示','The system displays an installation warning','先确认安装包来源、发布者和适配版本；无法确认时联系支持，不按演示画面直接修改系统保护设置','Verify the installer source, publisher and version; contact support if uncertain instead of copying changes to system protection settings')]
 }));
 content['agent-basics'].sectionGroups=[
  {id:'feature-introduction',title:c('功能介绍','Feature overview'),sectionIds:['use-assets','image-editor-browser','catalog-setup']},
  {id:'work-usage',title:c('work使用','Work usage'),sectionIds:['first-project','generate','revise','image-blending','product-proportions','render-drawing','documents','html-presentation','review-delivery','word-design-brief']}
 ];
 content['agent-basics'].sections=[
  section('use-assets','企业资产库','Company asset library','先在企业资产库整理家具、材质和商品参考，再在项目中说明要引用哪些资料','Organize furniture, materials and product references in the company asset library, then identify the assets to use in a project',{
   sourceSlide:8,
   steps:[
    step('批量上传并分类','Upload and categorize assets','按素材内容批量上传图片，核对名称和分类，确认具有使用权限','Batch upload images by content, check their names and categories, and confirm usage permissions'),
    step('编辑资产信息','Edit asset details','补充或修正商品、材质与品牌资料，价格等业务信息保留可核对的来源','Complete or correct product, material and brand details, retaining verifiable sources for prices and other business information'),
    step('在项目中引用','Reference assets in a project','选取本轮需要的素材，在对话中说明每份资料的用途和希望保留的特征','Select the assets needed for the task and explain the purpose and features to preserve for each reference')
   ],
   image:{src:tutorial+'workspace-basics-20261203/08.webp',alt:c('企业资产库中的素材管理与编辑界面示意','Company asset library showing asset management and editing'),caption:c('资产库操作示意，上传后核对分类与资料信息','Asset library example; check categories and details after uploading')}
  }),
  section('image-editor-browser','图像编辑与浏览器','Image editing and browser','打开项目中的图像，说明本轮编辑目标；需要补充参考时，再用浏览器查找资料','Open an image in the project and state the editing goal; use a browser to find additional references when needed',{
   sourceSlide:9,
   steps:[
    step('打开项目图像','Open a project image','找到需要修改的项目图像，先确认使用的是哪一版方案','Locate the project image to edit and confirm which proposal version it belongs to'),
    step('说明编辑目标','State the editing goal','写清要调整的区域、对象和方向，同时说明哪些结构与内容保持不变','Identify the area, object and change required, and specify which structures and content to preserve'),
    step('用浏览器查找参考','Find references in a browser','围绕材质、商品或风格查找参考，核对来源与使用权限后再用于项目','Search for material, product or style references, then check their sources and usage permissions before using them in the project')
   ],
   image:{src:tutorial+'workspace-basics-20261203/09.webp',alt:c('项目图像编辑与浏览器参考界面示意','Project image editing and browser reference interfaces'),caption:c('先明确图像修改目标，再补充与任务相关的参考','Define the image editing goal before adding relevant references')}
  }),
  section('catalog-setup','维护三库表与报价资料','Maintain business catalogs and quotation references','报价前先整理企业条目、商品与价格依据，不直接沿用未核对的默认资料','Organize company work items, products and pricing references before preparing a quotation; verify default entries before using them',{
   sourceSlide:10,
   steps:[
    step('获取三库维护表','Obtain the catalog maintenance templates','获取当前使用的三库维护表，先查看字段与填写说明','Obtain the catalog maintenance templates in use and review their fields and instructions'),
    step('补充企业业务资料','Add company business information','按自身施工、软装和采购业务补充条目，不把演示数据直接当作企业标准','Add items for the company construction, furnishing and purchasing work; do not treat demonstration data as company standards'),
    step('核对单位与价格来源','Check units and pricing sources','逐项核对条目名称、计量单位、单价及来源，缺失或未确认的内容注明待确认','Check item names, units, unit prices and sources; mark missing or unverified information as pending confirmation')
   ],
   image:{src:tutorial+'workspace-basics-20261203/10.webp',alt:c('三库维护与商品报价资料界面示意','Business catalog maintenance and product quotation references'),caption:c('报价资料示意，条目、单位和价格以企业复核结果为准','Quotation reference example; company review determines the items, units and prices')}
  }),
  section('first-project','新建项目与保存资料','Create a project and save references','用项目区分不同空间或客户任务，并确认项目文件夹与资料保存位置','Use projects to separate spaces or client tasks and confirm where the project folder and references are stored',{
   sourceSlide:11,
   steps:[
    step('创建并区分项目','Create and identify the project','按客户、空间或任务为项目命名，让后续对话与生成结果围绕同一项目推进','Name the project for its client, space or task so later conversations and outputs stay associated with it'),
    step('确认保存位置','Confirm the storage location','核对项目文件夹和生成资料的保存位置，便于查找与后续整理','Check where the project folder and generated files are stored so they can be located and organized later'),
    step('导入并说明资料用途','Import and explain the references','导入底图、家具与材质参考，逐张说明用途；按任务确认当前菜单中可用的文字与图像模型','Import the base image, furniture and material references and explain each one; check the text and image models available in the current menu for the task')
   ],
   image:{src:tutorial+'workspace-basics-20261203/11.webp',alt:c('新建项目及项目资料保存位置界面示意','Project creation and project reference storage locations'),caption:c('先区分项目与任务，再确认资料保存位置','Identify the project and task, then confirm where references are stored')}
  }),
  section('generate','用多张参考图生成空间方案','Generate a spatial proposal from references','按底图、沙发、椅子和瓷砖的顺序说明素材关系，尝试生成现代意大利简约空间方案','Identify the base room image, sofa, chair and tiles in order, then try a modern Italian minimalist spatial proposal',{
   sourceSlide:12,
   steps:[
    step('说明每张参考图','Identify each reference image','图1为毛坯房，图2为沙发，图3为椅子，图4为瓷砖，逐项说明如何用于空间','Use image 1 as the unfinished room, image 2 as the sofa, image 3 as the chair and image 4 as the tiles, explaining how each should be used'),
    step('明确风格与保留内容','Specify the style and what to preserve','说明现代意大利简约方向、16:9画幅，以及需要保留的门窗和墙体结构','Specify a modern Italian minimalist direction, a 16:9 frame, and the door, window and wall structure to preserve'),
    step('核对界面限制与结果','Check interface limits and results','按当前界面提示添加参考图，不将源稿“最多9张图”视为所有版本的固定上限；生成后复核结构、比例与商品表现','Follow the current interface limits when adding references; the source claim of up to nine images is not a universal limit. Review the structure, proportions and product appearance after generation')
   ],
   example:{title:c('空间方案提示词示例','Example spatial proposal prompt'),text:c('根据图1的毛坯房，使用图2的沙发、图3的椅子和图4的瓷砖，生成现代意大利简约风格空间；保留原有门窗与墙体结构，画面比例16:9','Use the unfinished room in image 1, the sofa in image 2, the chair in image 3 and the tiles in image 4 to create a modern Italian minimalist interior; preserve the original doors, windows and wall structure and use a 16:9 frame')},
   image:{src:tutorial+'workspace-basics-20261203/12.webp',alt:c('毛坯房、沙发、椅子与瓷砖参考及空间方案效果示意','Unfinished room, sofa, chair and tile references with an example spatial proposal'),caption:c('多参考图生成示意，结构与商品表现仍需对照原图复核','Multiple-reference example; compare the structure and product appearance with the source images')}
  }),
  section('revise','局部修改与保留结构','Make local edits while preserving structure','围绕已有方案说明局部修改，明确沙发移动位置与背景墙新增内容','Describe local changes to the existing proposal, specifying the sofa position and the addition to the background wall',{
   sourceSlide:13,
   steps:[
    step('定位需要修改的对象','Locate the object to change','指出右侧红圈标出的沙发，说明要将它移至左侧','Identify the sofa marked by the red circle on the right and ask to move it to the left'),
    step('补充背景墙要求','Specify the background wall addition','要求在沙发背景墙增加一幅竖向抽象油画，其余结构与家具尽量保持不变','Ask for a vertical abstract oil painting on the wall behind the sofa, preserving the remaining structure and furniture'),
    step('对照上一版复核','Compare with the previous version','检查沙发位置、尺度与画作方向，同时核对未要求修改的结构是否变化','Check the sofa position, scale and painting orientation, and look for changes to structures that were meant to remain unchanged')
   ],
   example:{title:c('局部修改提示词示例','Example local editing prompt'),text:c('将右侧红圈标出的沙发移至左侧，并在沙发背景墙增加一幅竖向抽象油画；保留其余空间结构和家具，保持尺度与整体配色协调','Move the sofa marked by the red circle on the right to the left and add a vertical abstract oil painting to the wall behind it; preserve the remaining spatial structure and furniture, with consistent scale and color')},
   image:{src:tutorial+'workspace-basics-20261203/13.webp',alt:c('沙发位置调整与背景墙新增竖向画作的局部修改示意','Local edit showing a repositioned sofa and a vertical painting on the background wall'),caption:c('局部修改示意，逐项对照需要保留与调整的内容','Local editing example; compare the requested changes and the content to preserve')}
  }),
  section('image-blending','多图融合与电商场景','Blend references into an e-commerce scene','区分人物、商品与场景底图，让图1–4中的参考元素融入图5场景','Distinguish people, products and the base scene, then combine the reference elements from images 1–4 with the scene in image 5',{
   sourceSlide:14,
   steps:[
    step('分配参考图用途','Assign the references','说明图1–4中的人物、香水、包包等分别用于什么内容，图5作为场景底图','Explain the roles of the people, perfume, bag and other references in images 1–4, using image 5 as the base scene'),
    step('说明姿态与画幅','Specify pose and aspect ratio','要求人物坐在沙发上，围绕商品组织电商展示场景，画面比例6:9','Ask for the person to sit on the sofa and arrange an e-commerce scene around the products in a 6:9 frame'),
    step('检查融合关系','Review the composition','核对人物姿态、商品外观、相对尺度和摆放关系，再提出具体修正','Check the pose, product appearance, relative scale and placement before requesting specific corrections')
   ],
   example:{title:c('多图融合提示词示例','Example image blending prompt'),text:c('将图1–4中的人物、香水、包包等元素融入图5场景，让人物坐在沙发上，形成电商展示场景，画面比例6:9；保留参考商品的外观特征','Combine the person, perfume, bag and other elements from images 1–4 with the scene in image 5, seat the person on the sofa and create an e-commerce scene in a 6:9 frame; preserve the reference product features')},
   image:{src:tutorial+'workspace-basics-20261203/14.webp',alt:c('人物、香水、包包参考融入沙发场景的电商视觉示意','E-commerce composition combining person, perfume and bag references in a sofa scene'),caption:c('人物与商品融合示意，检查姿态、尺度与商品还原','Person and product blending example; review pose, scale and product fidelity')}
  }),
  section('product-proportions','连续修正商品比例','Refine product proportions in the conversation','发现香水瓶过大时，继续围绕同一方案说明比例问题，保留其他已确认的关系','If the perfume bottle is too large, continue the conversation around the same proposal and preserve the other agreed relationships',{
   sourceSlide:15,
   steps:[
    step('指出比例问题','Identify the scale issue','明确指出香水瓶相对人物、包包或家具过大，避免只说效果不对','State that the perfume bottle is too large relative to the person, bag or furniture rather than giving vague feedback'),
    step('限定本轮调整范围','Limit the scope of the revision','要求缩小香水瓶，同时保留人物姿态、背景与其他商品的位置关系','Ask to reduce the perfume bottle size while preserving the pose, background and the placement of the other products'),
    step('连续对照与修正','Compare and refine','对照参考图检查相对尺寸和透视关系；仍不合适时继续说明具体差异','Compare the relative dimensions and perspective with the references, then describe any remaining differences')
   ],
   example:{title:c('商品比例修正提示词示例','Example product scale correction prompt'),text:c('当前方案中的香水瓶过大，请缩小香水瓶，使其与人物、包包和场景尺度协调；保持人物姿态、其他商品位置、背景及画幅比例不变','The perfume bottle in this proposal is too large. Reduce its size to fit the person, bag and scene; preserve the pose, other product positions, background and aspect ratio')},
   image:{src:tutorial+'workspace-basics-20261203/15.webp',alt:c('连续对话中修正香水瓶与人物和包包比例的示意','Conversation-based correction of perfume bottle proportions relative to the person and bag'),caption:c('商品比例修正示意，尺寸与透视仍需人工检查','Product scale correction example; dimensions and perspective require human review')}
  }),
  section('render-drawing','从线稿生成海边建筑','Create a coastal building visual from a drawing','导入建筑线稿，说明现代海边建筑方向、色彩和周边环境，并保留原有轮廓与结构关系','Import the building drawing and specify a modern coastal direction, colors and setting while preserving the original outlines and structural relationships',{
   sourceSlide:16,
   steps:[
    step('导入并说明线稿','Import and describe the drawing','指出建筑主体与需要保留的轮廓，不将生成效果直接作为施工依据','Identify the building and outlines to preserve; do not use the generated visual directly as a construction document'),
    step('描述色彩与环境','Describe colors and surroundings','说明白色混合彩虹色调、绿色建筑、蓝天，以及画面右侧的海面与沙滩','Specify white blended with rainbow tones, green architecture, blue sky, and the sea and beach on the right'),
    step('复核建筑与场地关系','Review the building and site relationships','对照线稿检查结构、轮廓与场地关系，尺寸和专业结论仍需核验','Compare the structure, outlines and site relationships with the drawing; dimensions and professional conclusions still require verification')
   ],
   example:{title:c('线稿渲染提示词示例','Example drawing rendering prompt'),text:c('根据这张建筑线稿生成现代海边建筑效果图：白色混合彩虹色调，绿色建筑，蓝天，画面右侧为海与沙滩；保留原线稿的建筑轮廓与结构关系','Create a modern coastal building visual from this drawing: white blended with rainbow tones, green architecture, blue sky, and the sea and beach on the right; preserve the building outlines and structural relationships in the original drawing')},
   image:{src:tutorial+'workspace-basics-20261203/16.webp',alt:c('建筑线稿及蓝天、海面与沙滩环境中的现代建筑效果示意','Building drawing and a modern building visual with blue sky, sea and beach'),caption:c('建筑线稿表达示意，效果图不替代结构与尺寸核验','Building drawing visualization example; the visual does not replace structural and dimensional checks')}
  }),
  section('documents','制作 PPT 方案汇报','Prepare a PPT proposal presentation','将已有设计图组织为10页汇报，第2–5页解析设计图，其余页面说明设计故事与方案内容','Organize the existing design images into a 10-slide presentation, analyzing the images on slides 2–5 and using the remaining slides for the design story and proposal explanation',{
   sourceSlide:17,
   steps:[
    step('明确总页数与分工','Specify the slide count and purpose','要求共10页，并明确第2–5页用于解析现有设计图','Request 10 slides in total and assign slides 2–5 to analyzing the existing design images'),
    step('补充故事与说明','Add the story and explanation','其余页面围绕已有方案整理设计故事与说明，不补造项目事实','Use the remaining slides for the design story and explanation based on the existing proposal; do not invent project facts'),
    step('逐页检查汇报内容','Review every slide','核对图文对应、文字可读性和内容顺序，再根据实际汇报需要修改','Check image and text alignment, legibility and content order, then revise for the intended presentation')
   ],
   example:{title:c('PPT 汇报提示词示例','Example PPT presentation prompt'),text:c('请根据现有设计图整理一份10页PPT方案汇报，第2–5页解析设计图，其余页面介绍设计故事与方案说明；使用已有资料，生成后逐页核对图文对应','Prepare a 10-slide PPT proposal presentation from the existing design images. Use slides 2–5 to analyze the images and the remaining slides for the design story and proposal explanation; use existing references and review the image and text alignment slide by slide')},
   image:{src:tutorial+'workspace-basics-20261203/17.webp',alt:c('设计图解析与方案故事的 PPT 汇报页面示意','PPT presentation examples with design image analysis and a proposal story'),caption:c('方案汇报示意，生成后逐页复核内容与图文关系','Proposal presentation example; review the content and image-text relationship on every slide')}
  }),
  section('html-presentation','制作 HTML 轮播展示','Prepare an HTML slideshow','将已有装修方案整理为轮播式 HTML 展示，用古典风格点缀页面','Organize the existing renovation proposal into an HTML slideshow with classical decorative accents',{
   sourceSlide:18,
   steps:[
    step('整理展示内容','Organize the content','确定方案图片、说明文字与展示顺序，避免混用不同版本资料','Choose the proposal images, notes and display order without mixing different versions'),
    step('说明页面与风格要求','Specify the layout and style','明确使用轮播形式，加入古典风格点缀，并保留清楚的文字层级与切换入口','Specify a slideshow, classical decorative accents, clear text hierarchy and visible navigation controls'),
    step('检查布局、链接与切换','Check layout, links and navigation','在浏览器中检查图文是否遮挡，逐项测试链接与轮播切换','Open the result in a browser, check for overlapping images and text, and test the links and slideshow navigation')
   ],
   example:{title:c('HTML 展示提示词示例','Example HTML slideshow prompt'),text:c('将这份装修方案整理为轮播式HTML展示，加入古典风格点缀；按已有方案安排图片与说明，保持清楚的文字层级和切换入口','Turn this renovation proposal into an HTML slideshow with classical decorative accents; arrange the existing images and notes with clear text hierarchy and visible navigation controls')},
   image:{src:tutorial+'workspace-basics-20261203/18.webp',alt:c('带古典装饰点缀的装修方案 HTML 轮播页面示意','HTML slideshow of a renovation proposal with classical decorative accents'),caption:c('HTML 展示示意，使用前检查布局、链接与轮播切换','HTML slideshow example; check the layout, links and navigation before use')}
  }),
  section('review-delivery','整理与复核业务报价','Prepare and review business quotations','先形成报价草稿，再校正识别结果与三库一表映射，人工复核后才对外使用','Prepare a quotation draft, correct identified items and their mapping to the business catalogs and quotation table, and complete human review before sharing',{
   sourceSlide:19,
   steps:[
    step('先生成报价草稿','Prepare a quotation draft','结合项目方案与已维护的业务资料整理草稿，缺失依据或无法核定的条目标记待确认','Use the proposal and maintained business references to prepare a draft, marking items with missing evidence or unverified values as pending confirmation'),
    step('校正识别与条目映射','Correct identification and catalog mapping','核对识别结果、三库一表映射与计量口径，尽量在同一模型中连续处理','Check the identified items, their catalog and quotation table mapping, and measurement rules; continue with the same model where possible'),
    step('人工复核后交付','Review before delivery','复核工程量、单位、单价、税费与来源，并确认库存和采购条件，再对外使用报价','Review quantities, units, unit prices, taxes and sources, and confirm stock and purchasing terms before sharing the quotation')
   ],
   example:{title:c('报价草稿提示词示例','Example quotation draft prompt'),text:c('请依据本项目方案和已维护的三库一表生成报价草稿，列出识别条目、工程量、单位、单价及依据；无法核定的内容标记为待确认，供人工复核后使用','Prepare a quotation draft using this proposal and the maintained business catalogs and quotation table. List identified items, quantities, units, unit prices and their sources; mark unverified information as pending confirmation for human review')},
   image:{src:tutorial+'workspace-basics-20261203/19.webp',alt:c('项目报价草稿及业务条目识别与映射界面示意','Project quotation draft with business item identification and catalog mapping'),caption:c('业务报价示意，识别、工程量、价格与税费均需人工复核','Business quotation example; identification, quantities, prices and taxes require human review')}
  }),
  section('word-design-brief','编写 Word 设计说明','Write a Word design brief','将已有设计理念、空间说明与参考图整理为 Word 报告，嵌入概算表并标明待确认项','Organize the existing design concept, spatial notes and reference images into a Word report with an estimate table and clearly marked pending items',{
   sourceSlide:20,
   steps:[
    step('整理设计说明资料','Organize the design references','汇总现有方案的设计理念、空间说明和参考图，检查内容与项目一致','Collect the existing concept, spatial notes and reference images and check that they match the project'),
    step('说明文档风格与表格','Specify the document style and table','要求采用古典底色并嵌入概算表，表格与设计说明使用相同的项目资料','Request a classical background treatment and an embedded estimate table based on the same project references as the design brief'),
    step('标记并复核未核定项','Mark and review unverified items','未核定的数量与单价标记待确认，复核图文、表格与计算口径后再交付','Mark unverified quantities and unit prices as pending confirmation, then review images, text, tables and calculation rules before delivery')
   ],
   example:{title:c('Word 设计说明提示词示例','Example Word design brief prompt'),text:c('生成一份Word设计说明报告，整理现有设计理念、空间说明和参考图，采用古典底色，并嵌入概算表；未核定的数量和单价请标注待确认','Prepare a Word design brief using the existing design concept, spatial notes and reference images, with a classical background treatment and an embedded estimate table; mark unverified quantities and unit prices as pending confirmation')},
   image:{src:tutorial+'workspace-basics-20261203/20.webp',alt:c('采用古典底色并包含设计说明与概算表的 Word 报告示意','Word report with a classical background, design brief and estimate table'),caption:c('Word 报告示意，概算表中的未核定数据需注明待确认','Word report example; mark unverified estimate table values as pending confirmation')}
  })
 ];
 content['claude-desktop']={path:'/support/manual/claude-desktop',title:c('Claude Desktop 安装配置教程','Claude Desktop installation and setup'),group:'工具安装配置',lead:c('对应本批桌面工具视频，按下载、配置与验证的顺序操作','Follow the supplied desktop tutorial through download, setup and verification'),sections:[
  section('desktop-prepare','先确认使用的工具','Identify the tool','本批视频演示 Claude Desktop 桌面应用及独立配置工具；本页与左侧的 Claude Code 终端工具教程分别维护','The supplied video demonstrates the Claude Desktop app and a separate configuration utility; this guide is separate from the Claude Code terminal guide',{
   links:[link('需要 Claude Code？','Looking for Claude Code?','查看终端工具的安装与认证说明','Read the terminal tool installation and authentication guide','/support/manual/claude')]
  }),
  section('desktop-download','下载并安装桌面应用','Download and install the desktop app','按电脑系统从 Claude 官方下载入口取得安装包，安装后先确认应用能够正常启动','Get the installer for your operating system from the official Claude download page and confirm the app starts',{
   video:{src:tutorial+'claude-desktop-download-202611.mp4',poster:tutorial+'claude-desktop-download-202611.webp',title:c('Claude Desktop 下载与安装演示节选','Claude Desktop download and installation excerpt'),caption:c('下载与打开安装包示意 · 13秒 · 无旁白','Download and opening the installer · 13 sec · no narration')}
  }),
  section('desktop-service','核对服务与配置目标','Check the service and configuration target','原资料使用独立工具管理服务配置，先确认选中的是 Claude Desktop 对应目标及其支持的接入方式，再填写本人获授权的配置','The source uses a separate utility to manage service settings; select the Claude Desktop target and a supported connection method before entering authorized settings',{
   bullets:[c('服务名称用于区分配置；服务地址、凭证和模型标识按当前接入说明填写','Use a service name to distinguish configurations; enter the URL, credential and model identifier from the current connection guide'),c('不要将 Desktop 的配置文件或字段直接套用到 Claude Code 或其他客户端','Do not copy Desktop configuration files or fields directly into Claude Code or other clients')]
  }),
  section('desktop-test','保存、重启并验证','Save, restart and verify','保存配置后完全退出桌面应用，再重新打开，用一句简单问候验证连接；随后用一个小任务检查实际模型、权限与结果','Save the settings, fully quit the desktop app and reopen it; test with a short greeting, then check the model, permissions and output with a small task',{
   faq:[step('重启后没有使用新配置','The new settings do not take effect','检查应用是否已完全退出，配置工具是否选中正确目标，以及当前工具是否支持所用服务方式','Check that the app fully quit, the configuration utility targets the correct app and the selected service method is supported')]
  })],link:{label:c('查看 Claude 官方下载入口','Open the official Claude download page'),href:'https://claude.com/download'}};
 content.codex.sections=[
  section('codex-choose','确认使用方式','Choose the interface','本批视频通过独立配置工具选择 Codex 目标并发起对话测试；安装前先确认使用的是桌面端、命令行还是编辑器扩展，按对应官方说明操作','The supplied video selects a Codex target in a separate configuration utility and tests a conversation; first identify whether you use the desktop app, CLI or editor extension and follow the matching official instructions'),
  section('codex-auth','安装与认证','Install and authenticate','完成所选 Codex 工具的安装后，再按其支持的方式登录或配置认证；工具账户与模型服务凭证分别管理','Install your chosen Codex interface and use its supported sign-in or authentication method; manage tool accounts separately from model service credentials'),
  section('codex-service','配置模型服务','Configure the model service','如需使用企业提供的模型服务，先取得匹配当前 Codex 工具的接入说明，再在支持的配置入口中填写服务参数','For a company model service, obtain instructions for your Codex interface and enter the service settings in a supported configuration location',{
   steps:[step('选择 Codex 配置目标','Select the Codex target','独立配置工具中可能包含多个产品目标，保存前确认当前目标为 Codex','A configuration utility may support multiple tools; confirm Codex is the selected target'),step('填写本人服务参数','Enter your service settings','按当前说明填写服务名称、地址、访问凭证和模型标识，检查保存是否成功','Enter the service name, URL, credential and model identifier from the current guide and confirm they were saved'),step('重新打开并确认','Reopen and check','重启所用工具，确认当前服务和模型；原教程中的旧界面名称仅作定位参考','Restart the tool and check the active service and model; older UI labels in the source are only a reference')]
  }),
  section('codex-test','完成最小测试','Run a small test','先发送一句简单问候确认连接，再在获授权的测试目录中执行一个范围明确的小任务，核对权限、结果和保存位置','Start with a greeting to check the connection, then run a small task in an authorized test directory and review permissions, outputs and storage',{
   example:{title:c('测试任务示例','Example test task'),text:c('请先查看这个测试文件夹的文件名，概括每个文件的用途；本轮先不要修改文件','List the filenames in this test folder and summarize their purpose; do not modify files during this test')},
   bullets:[c('连接失败时记录脱敏后的错误、工具版本和所选模型，再检查地址、权限与配置目标','If the connection fails, record the redacted error, tool version and model, then check the URL, permissions and configuration target')]
  })
 ];
}
