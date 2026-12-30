import 'server-only'

// This module is imported by the direct-access page only.
export const cv = {
  projects: [
    {
      key: 'agent',
      id: '14',
      date: ['2026', '2026'],
      area: ['平台架构', 'Architecture'],
      title: ['智能体开发平台', 'AI Agent Workbench'],
      text: [
        '负责前端架构与集成，支持在浏览器中启动实例、调试 K8s 容器内的智能体。',
        'Designed and integrated the web frontend for starting instances and testing agents in Kubernetes containers.'
      ]
    },
    {
      key: 'gateway',
      id: '15',
      date: ['2026', '2026'],
      area: ['平台架构', 'Architecture'],
      title: ['Agent 聚合网关', 'Agent Gateway'],
      text: [
        '设计容器内网关架构，支持请求转发、流式回传和会话控制。',
        'Designed the in-container gateway architecture for request forwarding, streaming replies and session control.'
      ]
    },
    {
      key: 'hpc',
      id: '13',
      date: ['2025', '2025'],
      area: ['工程交付', 'Delivery'],
      title: ['超算云运维管理平台', 'HPC Cloud Operations'],
      text: [
        '负责前端架构和任务拆分，指导 5 名研究生按期交付。',
        'Led frontend design, divided the work and mentored five graduate students to deliver on schedule.'
      ]
    },
    {
      key: 'cad',
      id: '12',
      date: ['2025', '2025'],
      area: ['三维图形', '3D graphics'],
      title: ['工热所 CAD 特征识别', 'CAD Feature Recognition'],
      text: [
        '制定技术路线，调研 STEP 解析并指导识别实验。',
        'Set the technical direction, evaluated STEP parsing and supervised recognition experiments.'
      ]
    },
    {
      key: 'ai',
      id: '10',
      date: ['2024', '2024'],
      area: ['工程交付', 'Delivery'],
      title: ['AI 训推平台', 'AI Training and Inference'],
      text: [
        '主导从 Webpack 迁移到 Vite，开发服务器启动从约 3 分钟缩短至约 20 秒。',
        'Led the move from Webpack to Vite. Dev server startup fell from about 3 minutes to about 20 seconds.'
      ]
    },
    {
      key: 'emergency',
      id: '09',
      date: ['2024', '2024'],
      area: ['系统维护', 'Maintenance'],
      title: ['国家级应急信息报送系统', 'Emergency Reporting System'],
      text: [
        '接手系统，修复历史缺陷并维护渲染模块。',
        'Took over maintenance, fixed legacy issues and supported rendering.'
      ]
    },
    {
      key: 'desktop',
      id: '08',
      date: ['2023', '2023'],
      area: ['桌面应用', 'Desktop'],
      title: ['小易云桌面', 'Xiaoyi Cloud Desktop'],
      text: [
        '开发 GTK3 界面，搭建 Windows 交叉编译流程。',
        'Built a GTK3 interface and a cross-compilation workflow for Windows.'
      ]
    },
    {
      key: 'isbahn',
      id: '06',
      date: ['2022', '2022'],
      area: ['开发工具', 'Dev tools'],
      title: ['Isbahn 开发者平台', 'Isbahn Developer Platform'],
      text: [
        '与后端同事工余协作，独立负责前端架构与交互设计。',
        'Worked with a backend colleague outside work hours. Owned the frontend and UX.'
      ]
    },
    {
      key: 'warehouse',
      id: null,
      date: ['校内', 'Academic'],
      area: ['数据工程', 'Data'],
      title: ['企业级数据仓库系统', 'Data Warehouse'],
      text: [
        '设计多维数据模型，用 Kettle 清洗和导入数据。',
        'Designed multidimensional models and used Kettle to clean and load data.'
      ]
    },
    {
      key: 'erp',
      id: null,
      date: ['实习', 'Internship'],
      area: ['业务系统', 'Business apps'],
      title: ['法律 ERP 系统', 'Law Firm ERP'],
      text: [
        '梳理律所业务，设计数据模型并交付工作流原型。',
        'Mapped legal workflows, modeled data and delivered a prototype.'
      ]
    }
  ],
  employer: [
    ['中科南京信息高铁研究院', 'Nanjing Institute of Information Superbahn'],
    [
      '2022.09 加入研究院，2024.10 起任前端负责人、项目技术负责人。',
      'Joined in September 2022. Frontend lead and project technical lead since October 2024.'
    ]
  ],
  personal: [
    {
      key: 'srpg',
      id: 'srpg',
      date: ['2026', '2026'],
      area: 1,
      title: ['SRPG', 'SRPG'],
      text: [
        '两人团队独立开发 · Godot 战棋',
        'Two-person indie team · Godot tactics RPG'
      ]
    },
    {
      key: 'mead',
      id: 'mead-of-poetry',
      date: ['2023', '2023'],
      area: 1,
      title: ['诗之蜜酒', 'Mead of Poetry'],
      text: ['桌游规则与原型设计', 'Board game rules and prototyping']
    },
    {
      key: 'm1',
      id: 'touhou-m1-comedy-series',
      date: ['共 9 届', '9 editions'],
      area: 2,
      title: ['Touhou M-1', 'Touhou M-1'],
      text: ['主要负责日中双语字幕时间轴', 'Japanese–Chinese subtitle timing']
    },
    {
      key: 'sakura',
      id: 'madarazakura',
      date: ['2015', '2015'],
      area: 2,
      title: ['东方斑樱', 'Madarazakura'],
      text: [
        '负责游戏程序脱壳，使中文译文能替换原文',
        'Unpacked the game executable to enable text replacement'
      ]
    }
  ],
  areas: [
    {
      title: ['计算机图形学', 'Computer graphics'],
      en: 'GRAPHICS',
      desc: ['三维可视化与交互', 'Interactive 3D'],
      note: [
        '用 Three.js 做浏览器里的三维模型拾取、分组和标注。',
        'Built browser tools to select, group and label faces in Three.js.'
      ]
    },
    {
      title: ['游戏设计', 'Game design'],
      en: 'GAME DESIGN',
      desc: ['战棋与桌游设计', 'Tactics and tabletop games'],
      note: [
        '2022 至 2025 年设计并组织试玩多款原型。我和一位搭档用 Godot 独立开发战棋游戏 SRPG。',
        'Designed prototypes and ran playtests from 2022 to 2025. I’m part of the two-person indie team building SRPG in Godot.'
      ]
    },
    {
      title: ['日中本地化', 'Localization'],
      en: 'LOCALIZATION',
      desc: ['游戏汉化与双语字幕', 'Game localization and subtitles'],
      note: [
        '负责《东方斑樱》的程序脱壳，让汉化组能替换游戏文本。参与多届《东方 M-1》的汉化，主要负责字幕时间轴。',
        'I unpacked Madarazakura so the team could replace the game text. My main role on Touhou M-1 was timing the bilingual subtitles.'
      ]
    }
  ]
} as const
export type CV = typeof cv
