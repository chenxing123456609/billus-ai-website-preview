import {applySupportTutorials} from './support-tutorial-content.js';
import {usagePolicy} from './usage-policy-content.js';
export const supportContent = {
  "overview": {
    "path": "/support/manual",
    "title": "毕鲁斯智能体介绍",
    "group": "快速上手",
    "lead": "了解毕鲁斯智能体的电脑使用方式、项目工作流程，以及设计资产、图像编辑和成果整理能力。",
    "sections": [
      {
        "id": "introduction",
        "title": "简介",
        "body": "Billus AI WORKSPACE 毕鲁斯智能体是下载安装到电脑使用的企业级智能体。团队可通过项目工作区组织需求、参考资料与对话，调用企业设计资产，生成和修改图像，并整理报价及交付文件。",
        "bullets": [
          "电脑客户端：下载安装后，在电脑上的项目工作区使用。",
          "企业资料参与：按实际业务维护知识资料、产品 SKU 与报价规则。",
          "连续项目工作：让需求、对话、方案修改与成果文件保持关联。"
        ]
      },
      {
        "id": "workflow",
        "title": "使用流程",
        "body": "整理需求和参考资料 → 创建项目工作区 → 调用企业设计资产 → 生成与连续修改 → 整理清单、报价草稿和汇报文件。涉及报价时先检查业务条目与模型识别口径。"
      },
      {
        "id": "scenarios",
        "title": "适用场景",
        "body": "连锁商业复用门店标准和历史方案；装修设计团队持续沟通和修改空间方案；家具建材及供应链企业开展商品入景、选配与报价资料整理。具体功能以当前版本和项目范围为准。"
      },
      {
        "id": "capabilities",
        "title": "核心能力",
        "body": "基础教程涵盖项目创建、企业设计资产管理、图像生成与编辑、视频任务，以及 PPT、HTML、Word 和业务报价内容生成。具体可用模型、功能范围与输出格式按当前版本确认。"
      }
    ],
    "figure": {
      "src": "/billus-ai-website-preview/assets/workspace-client-20261112.webp",
      "srcEn": "/billus-ai-website-preview/assets/workspace-client-20261112.webp",
      "alt": "毕鲁斯智能体客户端中的项目与图像生成界面",
      "caption": "Billus AI WORKSPACE 客户端界面"
    }
  },
  "agent-install": {
    "path": "/support/manual/agent/install",
    "title": "WORKSPACE 的安装配置教程",
    "group": "智能体",
    "lead": "依据现有使用说明与基础教程，按账号准备、客户端下载、服务配置和首次测试的顺序操作。",
    "sections": [
      {
        "id": "installation",
        "title": "安装与配置",
        "body": "登录正式提供的入口下载 Billus AI WORKSPACE 客户端，按安装器提示完成安装，再打开软件核对版本。"
      },
      {
        "id": "service-setup",
        "title": "服务配置",
        "body": "如需接入模型服务，按获授权的说明配置服务地址、模型和访问凭证，保存后再使用。",
        "bullets": [
          "访问凭证只在受控环境中保存，不写入公开截图、项目文件或网页表单。",
          "选择当前客户端菜单中的可用模型进行小范围验证，账号和模型服务配置分别管理。"
        ]
      },
      {
        "id": "first-test",
        "title": "首次项目测试",
        "body": "创建一个不含敏感资料的测试项目，确认对话、素材导入、结果生成及文件保存位置。",
        "bullets": [
          "若连接失败，先检查客户端版本、模型选择和访问权限，再记录脱敏后的错误信息。"
        ],
        "video": {
          "src": "/billus-ai-website-preview/assets/tutorials/workspace-first-test-202611.mp4",
          "poster": "/billus-ai-website-preview/assets/tutorials/workspace-first-test-202611.webp",
          "title": "智能体首次测试视频节选",
          "caption": "首次对话与排查操作示意，服务凭证请按当前正式说明配置。"
        }
      },
      {
        "id": "patch",
        "title": "补丁与更新",
        "body": "更新前保存项目与生成结果，核对补丁适配的客户端版本，再按该版本说明操作。"
      },
      {
        "id": "related-tutorials",
        "title": "相关教程与资料",
        "body": "除客户端安装外，还可继续查看基础使用、独立工具配置与产品功能演示。",
        "bullets": [
          "智能体基础教程覆盖模型选择、企业资产、项目创建、图像编辑与成果整理。",
          "Claude Desktop 与 Codex 的配置需按各自工具版本和已获授权的服务说明核对，不能套用智能体客户端的设置。",
          "产品介绍视频用于了解工作流程，不能代替当前版本的安装与配置说明。"
        ],
        "links": [
          {"title":"查看智能体基础使用教程","detail":"按项目组织资料、修改图像并复核成果","href":"/support/manual/agent/basics"},
          {"title":"查看 Codex 安装配置教程","detail":"独立工具的安装、认证与最小测试","href":"/support/manual/codex"},
          {"title":"查看产品功能视频","detail":"约两分钟的智能体功能演示","href":"/home#workspace-introduction"}
        ]
      }
    ]
  },
  "agent-basics": {
    "path": "/support/manual/agent/basics",
    "title": "WORKSPACE 的基础使用教程",
    "group": "智能体",
    "lead": "围绕同一项目连续推进工作，让需求、企业资料与生成结果保持在一起。",
    "sections": [
      {
        "id": "first-project",
        "title": "创建第一个项目",
        "body": "整理项目需求、空间参考资料和品牌规范，创建项目工作区。",
        "bullets": [
          "将任务对话、参考素材和生成结果保存在同一项目中，便于后续连续修改。",
          "按任务确认当前可用的文字与图像模型，具体名称和使用条件以客户端版本为准。"
        ]
      },
      {
        "id": "use-assets",
        "title": "调用企业设计资产",
        "body": "调用家具、材质、参考图等企业设计资产，说明本轮任务。",
        "bullets": [
          "在设计资产库中分类维护已获授权的图片、品牌和商品资料。",
          "批量上传后检查素材名称、分类、价格与使用权限，再用于项目任务。"
        ]
      },
      {
        "id": "revise",
        "title": "生成与连续修改",
        "body": "说明需要保留和修改的区域，结合参考图进行线稿渲染、材质软装调整、多图融合或局部编辑。每轮检查结构、比例与商品还原，再继续修改。",
        "bullets": [
          "先用明确的项目需求与参考图生成方案，再围绕同一空间逐轮提出修改。",
          "图像融合和局部编辑完成后，对照原始资料检查结构、尺度与商品表现。"
        ]
      },
      {
        "id": "review-delivery",
        "title": "整理与复核成果",
        "body": "使用企业维护的施工 Catalog、商品库、供应平台资料及报价规则整理选配和报价草稿。先校正模型识别与业务条目，同一报价任务尽量保持模型口径一致；交付前由业务人员复核。",
        "bullets": [
          "基础教程展示了 PPT、HTML 和 Word 等汇报内容的整理方式，文件内容与格式需逐项检查。",
          "涉及报价时先维护业务目录与计价规则，核对工程量、价格和采购条件后再对外使用。"
        ]
      }
    ]
  },
  "claude": {
    "path": "/support/manual/claude",
    "title": "Claude Code 安装配置教程",
    "group": "工具安装配置",
    "lead": "本页说明 Claude Code 安装配置的准备与验证顺序。具体安装方式、认证和服务参数，以所用工具的当前官方文档及实际接入资料为准。",
    "sections": [
      {
        "id": "claude-prepare",
        "title": "环境准备",
        "body": "根据电脑操作系统选择官方支持的安装方式，完成终端环境准备。"
      },
      {
        "id": "claude-auth",
        "title": "安装与认证",
        "body": "按官方文档安装并启动 Claude Code，完成所选方式要求的登录或认证。"
      },
      {
        "id": "claude-service",
        "title": "核对服务配置",
        "body": "先确认所用工具是否支持拟接入的服务方式，再取得对应地址、模型标识与认证说明。工具登录信息和模型服务凭证分别管理，不套用其他产品的配置。"
      },
      {
        "id": "claude-test",
        "title": "完成最小测试",
        "body": "在有权访问的项目目录中，用不含敏感信息的小任务检查连接、权限、输出与计费。验证通过后再安排正式使用。"
      }
    ],
    "link": {
      "label": "查看 Claude Code 官方安装说明",
      "href": "https://code.claude.com/docs/en/setup"
    }
  },
  "codex": {
    "path": "/support/manual/codex",
    "title": "Codex 安装配置教程",
    "group": "工具安装配置",
    "lead": "本页说明 Codex 安装配置的准备与验证顺序。具体安装方式、认证和服务参数，以所用工具的当前官方文档及实际接入资料为准。",
    "sections": [
      {
        "id": "codex-choose",
        "title": "选择使用方式",
        "body": "查阅 Codex 官方文档，选择当前系统对应的安装或使用方式。"
      },
      {
        "id": "codex-auth",
        "title": "安装与认证",
        "body": "按所选方式完成安装和账户认证，区分工具账户与模型服务凭证。"
      },
      {
        "id": "codex-service",
        "title": "核对服务配置",
        "body": "先确认所用工具是否支持拟接入的服务方式，再取得对应地址、模型标识与认证说明。工具登录信息和模型服务凭证分别管理，不套用其他产品的配置。"
      },
      {
        "id": "codex-test",
        "title": "完成最小测试",
        "body": "在有权访问的项目目录中，用不含敏感信息的小任务检查连接、权限、输出与计费。验证通过后再安排正式使用。"
      }
    ],
    "link": {
      "label": "查看 Codex 官方安装说明",
      "href": "https://developers.openai.com/codex/cli/"
    }
  },
  "usage": {
    "path": "/support/usage-notes",
    "title": "注意事项",
    "group": "使用规则",
    "lead": "使用前请分别确认产品入口、当前版本、资料权限和计费方式；设计、报价与采购相关结果保留专业复核。",
    "sections": [
      {
        "id": "products",
        "title": "先区分两种使用方式",
        "body": "毕鲁斯智能体需下载安装到电脑；API 模型广场通过浏览器访问。两者是不同的使用方式与服务范围，请进入对应产品页面核对具体功能和规则。"
      },
      {
        "id": "access",
        "title": "核对版本与服务范围",
        "body": "智能体的安装包、系统要求和可用功能按当前版本说明核对；API 服务按实际模型和接入方式确认。CAD、施工图、可编辑 3D/BIM 与自动采购不作为本轮已确认的标准能力。"
      },
      {
        "id": "data",
        "title": "保护数据与访问凭证",
        "body": "只提交有权使用的文件和必要信息，尽量先脱敏。妥善保存账户与密钥，不在公开材料或共享代码中暴露访问凭证。"
      },
      {
        "id": "cost",
        "title": "确认实际费用",
        "body": "分别确认模型或服务、计费单位、报价基准、有效期和结算方式。不同产品的账号、余额、额度及权益是否互通，需按对应服务说明确认。"
      },
      {
        "id": "review",
        "title": "保留专业审核",
        "body": "设计与业务人员复核结构、尺寸、商品、工程量、税费、价格和采购条件。生成图像与视觉分析不直接等同于施工图、计算结论或采购成交。"
      },
      {
        "id": "scale",
        "title": "先验证再扩大使用",
        "body": "先用范围清晰的任务测试结果、流程与支持方式，确认合适后再安排企业项目或长期服务。"
      }
    ]
  },
  "policy": usagePolicy
};
applySupportTutorials(supportContent);
