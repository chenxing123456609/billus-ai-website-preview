// The archive distinguishes an independently checked public page from names
// mentioned only in historical Billus material. Real source/model links are provided only when documented.
// Overview capabilities describe Billus's model/agent direction, not a promise
// that every archived model supports every operation.
export const modelCapabilities = [
  {icon: 'screen', title: '图文结合的空间表达', body: '结合自然语言、线稿与参考素材，形成可沟通的空间效果。'},
  {icon: 'grid', title: '面向行业的图像生成', body: '围绕建筑、室内与景观场景，探索风格、材质与空间氛围。'},
  {icon: 'file', title: '图像编辑与细节探索', body: '按对应模型与客户端版本，开展材质、软装与局部内容的调整。'},
  {icon: 'chat', title: '企业知识与智能体协同', body: '图像模型与智能体协作，连接企业资料、方案任务与成果文件。'},
];

// User-supplied model evolution screenshots, received 2026-11-30.
// A release milestone is not evidence of public weights or a usage license.
const screenshotModelEvolution = [
  {
    slug: 'billus-055d', version: '0.55D Beta', title: 'Billus 0.55D Beta', date: '2025-03-08', phase: '早期验证', releaseType: 'history',
    summary: '完成早期多端联动验证，为后续模型升级铺设持续接入轨道。',
    summaryEn: 'Early cross-device validation laid the groundwork for subsequent model upgrades.'
  },
  {
    slug: 'billus-055c-preview', version: '0.55C Preview', title: 'Billus 0.55C Preview', date: '2025-05-18', phase: '企业预览', releaseType: 'history',
    summary: '企业预演版开放测试，打通设计提效与方案表达全流程。',
    summaryEn: 'The enterprise preview opened for testing across design and proposal workflows.'
  },
  {
    slug: 'billus-055d-ckpt', version: '0.55D Ckpt', title: 'Billus 0.55D Ckpt', date: '2025-07-30', phase: '闭源发布', releaseType: 'closed',
    summary: '闭源版本上线，面向重点合作场景验证模型稳定交付能力。',
    summaryEn: 'A proprietary release focused on validating reliable delivery in selected partner scenarios.'
  },
  {
    slug: 'billus-057-pro-max', version: '057 Pro Max', title: 'Billus057 Pro Max', date: '2025-09-13', phase: '版本升级', releaseType: 'history',
    summary: 'Pro Max 重装升级，强化多模态创作能力与成片稳定性。',
    summaryEn: 'The Pro Max update strengthened multimodal creation and output consistency.'
  },
  {
    slug: 'billus-057-edit', version: '0.57 EDIT', title: 'Billus 0.57 EDIT', date: '2025-11-15', phase: '展会发布', releaseType: 'history',
    summary: '高交会正式亮相，完成高强度曝光与真实场景演示。',
    summaryEn: 'Introduced at the China Hi-Tech Fair with live demonstrations of real-world scenarios.'
  },
  {
    slug: 'billus-057-edit-open-source', version: '0.57 EDIT · OPEN SOURCE', title: 'Billus 0.57 EDIT (OPEN SOURCE)', date: '2025-12-19', phase: '开源发布', releaseType: 'open',
    summary: '多模态大模型开源，在展会现场完成公开发布与大规模预览验证。',
    summaryEn: 'The multimodal model was open-sourced, with a public launch and large-scale preview at the exhibition.'
  },
  {
    slug: 'billus-058-studio', version: '0.58 Studio', title: 'Billus 0.58 Studio', date: '2026-01-14', phase: '协同工作台', releaseType: 'history',
    summary: '多端协同工作台发布，统一管理创作流、项目资产与团队协作节奏。',
    summaryEn: 'A cross-device workspace brought creative workflows, project assets and team collaboration together.'
  },
  {
    slug: 'billus-060-omni', version: '0.60 Omni', title: 'Billus 0.60 Omni', date: '2026-03-28', phase: '全链路协同', releaseType: 'history',
    summary: '全链路协同版本上线，把设计、生成、报价与交付联动到统一工作台。',
    summaryEn: 'An integrated release connected design, generation, estimates and delivery in a single workspace.'
  }
];

// Publication records retain article wording and distinguish event dates from publication dates.
// An open-source announcement is not itself a direct weights download or license.
export const modelArchiveSupplements = [
  {
    "archiveOnly": true,
    "checked": false,
    "slug": "billus-057a-edit",
    "version": "057A_Edit",
    "title": "Billus 057A_Edit",
    "date": "2025-12-15",
    "dateLabel": "报道日期",
    "phase": "开源预告",
    "scope": "多模态图像编辑 · 开源预告",
    "scopeEn": "Multimodal image editing · Open-source announcement",
    "status": "开源预告",
    "releaseType": "history",
    "timeline": true,
    "note": "当 AIGC 还在比拼 “像素生成”，毕鲁斯 AI 已经瞄准 “物理世界的全链路赋能”——12 月 18 日，新一代异构 MOE 专家多模态模型「Billus 057A_Edit」即将重磅开源，免费向全球开发者、设计师、企业开放下载！",
    "summary": "当 AIGC 还在比拼 “像素生成”，毕鲁斯 AI 已经瞄准 “物理世界的全链路赋能”——12 月 18 日，新一代异构 MOE 专家多模态模型「Billus 057A_Edit」即将重磅开源，免费向全球开发者、设计师、企业开放下载！",
    "summaryEn": "The December 15 announcement previews Billus 057A_Edit for a planned open-source release on December 18.",
    "noteEn": "The December 15 announcement previews Billus 057A_Edit for a planned open-source release on December 18.",
    "sourceUrl": "https://mp.weixin.qq.com/s/4yA0Hxpu9UrWcrU4AOBalg",
    "sourceTitle": "重磅预告！Billus 057A_Edit 多模态编辑模型 12.18 正式开源，异构 MOE 架构重构 AI 设计新范式！"
  },
  {
    "archiveOnly": true,
    "checked": false,
    "slug": "billus-057a-edit-pro",
    "version": "057A Edit Pro",
    "title": "Billus 057A Edit Pro",
    "date": "2025-12-19",
    "dateLabel": "发布日（据原文）",
    "sourceArticleDate": "2025-12-22",
    "phase": "开源发布",
    "scope": "异构 MOE · 空间智能",
    "scopeEn": "Heterogeneous MoE · Spatial intelligence",
    "status": "开源发布报道",
    "releaseType": "open",
    "timeline": true,
    "note": "12月19日，在中国国际建筑装饰及设计艺术博览会上，生成式 AI 头部创新企业 Billus AI 创始人兼 CTO 吕嘉正式发布国内首个基于 QWEN Image 架构的异构MOE空间智能开源大模型——Billus 057A Edit Pro。",
    "summary": "12月19日，在中国国际建筑装饰及设计艺术博览会上，生成式 AI 头部创新企业 Billus AI 创始人兼 CTO 吕嘉正式发布国内首个基于 QWEN Image 架构的异构MOE空间智能开源大模型——Billus 057A Edit Pro。",
    "summaryEn": "The December 22 article reports that Billus 057A Edit Pro, a heterogeneous MoE spatial intelligence model based on QWEN Image, was introduced at the exhibition on December 19.",
    "noteEn": "The December 22 article reports that Billus 057A Edit Pro, a heterogeneous MoE spatial intelligence model based on QWEN Image, was introduced at the exhibition on December 19.",
    "sourceUrl": "https://mp.weixin.qq.com/s/Svk1eU4x6b9VimjlpQj3Bg",
    "sourceTitle": "Billus AI发布国内异构MOE空间智能开源大模型 ，开启物理世界全产业链智能化重构"
  },
  {
    "archiveOnly": true,
    "checked": true,
    "slug": "billus-057b-edit-bf16",
    "version": "057B_Edit_BF16",
    "title": "Billus 057B_Edit_BF16",
    "date": "2026-01-08",
    "dateLabel": "报道日期",
    "phase": "开源更新",
    "scope": "BF16 · 建筑与室内图像编辑",
    "scopeEn": "BF16 · Architecture and interior image editing",
    "status": "公开页面已核对",
    "releaseType": "open",
    "timeline": true,
    "note": "本开源版 (057B) 仅为毕鲁斯技术栈的基础展示（Lite版）。",
    "summary": "本开源版 (057B) 仅为毕鲁斯技术栈的基础展示（Lite版）。",
    "summaryEn": "The open-source 057B edition is the Lite demonstration of the Billus technology stack.",
    "noteEn": "The open-source 057B edition is the Lite demonstration of the Billus technology stack.",
    "modelUrl": "https://www.liblib.art/modelinfo/f672add9086746da946278a775351cf0?from=personal_page&versionUuid=306345ceba1b48de99746fcae8f57e6e",
    "sourceUrl": "https://mp.weixin.qq.com/s/d1xAO7-qvEj_hPsDecJTRg",
    "sourceTitle": "毕鲁斯057B 跨年开源献礼，实测效果 + 福利双炸场！"
  },
  {
    "archiveOnly": true,
    "checked": false,
    "slug": "billus-057c-edit",
    "version": "057C EDIT",
    "title": "Billus 057C EDIT",
    "scope": "图像编辑 · 历史型号",
    "scopeEn": "Image editing · Historical model",
    "status": "历史型号记录",
    "releaseType": "history",
    "note": "从开源到闭源深耕，我们始终盯着设计师的核心痛点：057C EDIT 已经实现 “风格迁移 + 基础写实”，但 060A EDIT 直接开启 “实景级创作” 模式 —— 不管是商场、建筑、鸟瞰景观还是室内空间，都能做到 “结构不跑偏、氛围超贴合、细节无破绽”，闭源技术栈的优势彻底爆发！",
    "noteEn": "The 060A EDIT announcement describes 057C EDIT as the preceding version, with style transfer and basic realism, and compares it with the proprietary 060A EDIT release.",
    "sourceUrl": "https://mp.weixin.qq.com/s/vAAEe6IuDi-yNpNf_6I3bg",
    "sourceTitle": "毕鲁斯 AI 史诗级升级！060A EDIT 闭源炸场，实景级效果 + 企业私有化部署双重暴击！"
  },
  {
    "archiveOnly": true,
    "checked": false,
    "slug": "billus-060a-edit",
    "version": "060A EDIT",
    "title": "Billus 060A EDIT",
    "date": "2026-01-28",
    "dateLabel": "报道日期",
    "phase": "闭源发布",
    "scope": "闭源版本 · 建筑与室内图像编辑",
    "scopeEn": "Proprietary version · Architecture and interior image editing",
    "status": "闭源版本",
    "releaseType": "closed",
    "timeline": true,
    "note": "从开源到闭源深耕，我们始终盯着设计师的核心痛点：057C EDIT 已经实现 “风格迁移 + 基础写实”，但 060A EDIT 直接开启 “实景级创作” 模式 —— 不管是商场、建筑、鸟瞰景观还是室内空间，都能做到 “结构不跑偏、氛围超贴合、细节无破绽”，闭源技术栈的优势彻底爆发！",
    "summary": "从开源到闭源深耕，我们始终盯着设计师的核心痛点：057C EDIT 已经实现 “风格迁移 + 基础写实”，但 060A EDIT 直接开启 “实景级创作” 模式 —— 不管是商场、建筑、鸟瞰景观还是室内空间，都能做到 “结构不跑偏、氛围超贴合、细节无破绽”，闭源技术栈的优势彻底爆发！",
    "summaryEn": "The announcement compares 060A EDIT with 057C EDIT, describing a proprietary release focused on realistic images, structure, atmosphere and details.",
    "noteEn": "The announcement compares 060A EDIT with 057C EDIT, describing a proprietary release focused on realistic images, structure, atmosphere and details.",
    "sourceUrl": "https://mp.weixin.qq.com/s/vAAEe6IuDi-yNpNf_6I3bg",
    "sourceTitle": "毕鲁斯 AI 史诗级升级！060A EDIT 闭源炸场，实景级效果 + 企业私有化部署双重暴击！"
  },
  {
    "archiveOnly": true,
    "checked": false,
    "slug": "billus-060c-edit-image",
    "version": "060C EDIT image",
    "title": "Billus-060C-EDIT-image",
    "date": "2026-03-23",
    "dateLabel": "发布日（据原文）",
    "phase": "模型发布",
    "scope": "建筑与工业设计 · 图像生成与编辑",
    "scopeEn": "Architecture and industrial design · Image generation and editing",
    "status": "发布报道已收录",
    "releaseType": "history",
    "timeline": true,
    "note": "3月23日，在DIA「湾区智造」论坛上，毕鲁斯人工智能正式发布 Billus-060C-EDIT-image。为了这一刻，我们潜心打磨，终于在建筑与工业设计领域，实现了从 0 到 1 的技术研发突破。",
    "summary": "3月23日，在DIA「湾区智造」论坛上，毕鲁斯人工智能正式发布 Billus-060C-EDIT-image。为了这一刻，我们潜心打磨，终于在建筑与工业设计领域，实现了从 0 到 1 的技术研发突破。",
    "summaryEn": "Billus introduced Billus-060C-EDIT-image at the DIA Bay Area forum on March 23, describing an architectural and industrial design research milestone.",
    "noteEn": "Billus introduced Billus-060C-EDIT-image at the DIA Bay Area forum on March 23, describing an architectural and industrial design research milestone.",
    "sourceUrl": "https://mp.weixin.qq.com/s/MPI4-zR1OWZNuvRS_Yp0qw",
    "sourceTitle": "湾区智造｜毕鲁斯重磅发布 Billus-060C：我们终于做到了从 0 到 1 的突破"
  }
];

export const modelEvolution = [
  ...screenshotModelEvolution,
  ...modelArchiveSupplements.filter(model => model.timeline)
].sort((a,b) => a.date.localeCompare(b.date));

// Curated overview only. Keep all historical milestones in the version archive.
const importantModelSelections = [
  {slug:'billus-060c-edit-image',cardSummary:'面向建筑与工业设计的图像生成与编辑版本，在DIA“湾区智造”论坛发布。',cardSummaryEn:'An image-generation and editing release for architecture and industrial design, introduced at the DIA Bay Area forum.'},
  {slug:'billus-060a-edit',cardSummary:'面向建筑与室内场景的闭源图像编辑版本，聚焦真实感、结构与细节表现。',cardSummaryEn:'A proprietary image-editing release for architectural and interior scenes, focused on realism, structure and detail.'},
  {slug:'billus-057b-edit-bf16',cardSummary:'BF16格式的开源更新，作为毕鲁斯技术栈基础能力的Lite版展示。',cardSummaryEn:'A BF16 open-source update presented as the Lite demonstration of the Billus technology stack.'},
  {slug:'billus-057a-edit-pro',cardSummary:'基于QWEN Image架构的异构MOE空间智能版本，面向空间设计场景。',cardSummaryEn:'A heterogeneous MoE spatial-intelligence release based on the QWEN Image architecture.'},
  {slug:'billus-057-edit-open-source',cardSummary:'多模态模型开源发布，包含展会现场发布与公开预览记录。',cardSummaryEn:'An open-source multimodal release documented through its exhibition launch and public preview.'},
  {slug:'billus-057-edit',cardSummary:'高交会正式亮相的模型版本，包含真实场景演示记录。',cardSummaryEn:'A release introduced at the China Hi-Tech Fair with demonstrations of real-world scenarios.'},
  {slug:'billus-057-pro-max',cardSummary:'Pro Max升级版本，强化多模态创作能力与输出一致性。',cardSummaryEn:'The Pro Max update strengthened multimodal creation and output consistency.'},
  {slug:'billus-055d-ckpt',cardSummary:'面向重点合作场景的闭源模型版本，开展模型稳定交付验证。',cardSummaryEn:'A proprietary release focused on validating reliable delivery in selected partner scenarios.'},
];

export const importantModels=importantModelSelections.map(selection=>{
  const original=modelEvolution.find(model=>model.slug===selection.slug);
  if(!original)throw new Error('Missing selected model: '+selection.slug);
  return {...original,...selection};
});

export const modelArchive = [
  {
    slug: 'billus-04c',
    version: '0.4C',
    title: '毕鲁斯建筑室内景观大模型 0.4C',
    scope: '建筑 · 室内 · 景观',
    status: '公开页面已核对',
    note: '可在 LiblibAI 查看该版本的发布资料；下载方式和使用许可请以对应模型页为准。',
    checked: true,
    modelUrl: 'https://www.liblib.art/modelinfo/8794f74db6544c6284583e9863d63366?from=personal_page'
  },
  ...modelEvolution.map(model => ({
    ...model,
    scope: model.scope || model.phase,
    status: model.status || (model.releaseType === 'closed' ? '闭源版本' : '公开链接待核对'),
    note: model.note || model.summary,
    checked: Boolean(model.checked)
  })),
  ...modelArchiveSupplements.filter(model => !model.timeline)
];

export const openModelsEnglish = {
  '重要模型': 'Key models',
  '聚焦毕鲁斯的8个代表型号，查看各版本特点与发布资料。': 'Explore eight representative Billus releases and their version records.',
  '模型演进': 'Model evolution',
  "报道日期": "Article date",
  "发布日（据原文）": "Launch date (per article)",
  "开源预告": "Open-source announcement",
  "开源更新": "Open-source update",
  "开源发布报道": "Open-source release report",
  "模型发布": "Model introduction",
  "发布报道已收录": "Release report available",
  "历史型号记录": "Historical model record",
  "查看模型页": "View model page",
  "查看发布原文": "Read original announcement",
  "报道日期与模型发布日分别标注；开源许可与下载方式以对应版本资料为准。": "Article and model launch dates are labelled separately. Refer to the documentation for each version for its license and download method.",
  '从早期验证到多模态编辑与协同工作台，记录毕鲁斯模型的迭代历程。': 'From early validation to multimodal editing and collaborative workspaces: the evolution of Billus models.',
  '版本状态按发布阶段标注，下载与使用许可以对应版本资料为准。': 'Release stages are shown for each version. Refer to its release documentation for downloads and license terms.',
  '早期验证': 'Early validation',
  '企业预览': 'Enterprise preview',
  '闭源发布': 'Proprietary release',
  '版本升级': 'Version update',
  '展会发布': 'Exhibition launch',
  '开源发布': 'Open-source release',
  '协同工作台': 'Collaborative workspace',
  '全链路协同': 'Integrated workflow',
  '闭源版本': 'Proprietary version',
  '该阶段为闭源发布': 'Released as a proprietary version',
  '查看版本档案': 'View version record',
  '往期模型列表': 'Model archive list',
  '发布日期待核对': 'Release date pending verification',
  '开源资料记录': 'Open-source documentation record',
  '开源状态待核对': 'Open-source status pending verification',
  '下载入口待核对': 'Download link pending verification',
  '按版本查看模型档案与发布阶段，公开下载与使用许可以对应发布资料为准。': 'Browse model records and release stages. Check each release for public downloads and license terms.',
  ...Object.fromEntries(modelEvolution.map(model => [model.summary, model.summaryEn])),
  ...Object.fromEntries(importantModels.map(model => [model.cardSummary, model.cardSummaryEn])),
  ...Object.fromEntries(modelArchiveSupplements.flatMap(model => [[model.scope, model.scopeEn], [model.note, model.noteEn]]))
};
