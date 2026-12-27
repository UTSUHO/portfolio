import type { Copy } from '@/lib/locale'
import type { Callouts } from './plates'
import { professional } from './works'
import type { RelatedRef } from './related'
export { PROJECT_TAG_MAP } from './types'

export type Dossier = {
  role: Copy
  system: string
  hints: Callouts
  sections: [Copy, Copy][]
  result: Copy
}

const drawings: Record<string, Dossier> = {
  '10': {
    role: ['前端开发负责人', 'Frontend lead'],
    system: 'Vue.js · Node.js · Vite · Icon font',
    hints: [
      [
        '示意从数据集和训练配置创建一项任务。',
        'A training job starts with a dataset and a configuration.'
      ],
      [
        '曲线展示训练过程中的指标变化。演示使用示意数据。',
        'The chart illustrates how a metric changes during training. Demo figures are illustrative.'
      ],
      [
        '模型可用于推理。独立演示展示了这一流程的界面设计。',
        'The trained model can serve inference requests. The standalone demo illustrates this interface.'
      ]
    ],
    sections: [
      [
        ['每次启动都要等三分钟', 'A three-minute wait'],
        [
          '交付的起点是一套开源平台。原有工程启动很慢，图标难以扩展，还要把数据集标注和训推能力接入客户已有的系统。',
          'We started with an open-source platform. Starting it locally took minutes, extending its icons was difficult, and its annotation and model tools needed to fit an existing system.'
        ]
      ],
      [
        ['重整开发环境', 'Changing the build'],
        [
          '我把开发构建迁到 Vite，启动时间从约三分钟缩短到约二十秒。图标改用自建字体，新增图标可以沿用同一套流程。',
          'I migrated the development build to Vite, reducing startup from about three minutes to twenty seconds. A custom icon font gave the team a repeatable way to add symbols.'
        ]
      ],
      [
        ['把功能带进已有系统', 'Integration'],
        [
          '我抽出数据集标注模块，按交付范围裁剪前端，完成统一认证对接。使用者可以从原来的系统进入平台。',
          'I separated the dataset annotation module, tailored the frontend to the delivery scope and integrated single sign-on. Users could reach the tools from their existing workspace.'
        ]
      ]
    ],
    result: [
      '按期完成集成，开发服务器约 20 秒启动。',
      'Integrated on schedule, with a roughly 20-second dev server startup.'
    ]
  },
  '11': {
    role: ['前端开发', 'Frontend development'],
    system: 'Vue 3 · TresJS · Three.js · Pinia',
    hints: [
      [
        '橙色标记落在上端面的环形区域。',
        'Orange marks a ring on the top face.'
      ],
      [
        '筒身的选区顺着曲面向下延伸。',
        'The selection follows the curve of the barrel.'
      ],
      [
        '切到底座，橙色标记移到外沿。',
        'On the base, the highlight moves to the outer rim.'
      ]
    ],
    sections: [
      [
        ['标注需求', 'What to label'],
        [
          '为了验证识别算法找到的几何特征，工程师需要在模型上圈出相应的面，给每组面片命名。',
          'To check which features the algorithm recognized, engineers needed a way to select faces on a model and name each group.'
        ]
      ],
      [
        ['在浏览器里选面', 'Picking in the browser'],
        [
          '后端把 STEP 模型转为 GLB。我用 Three.js 加载模型，让用户旋转视角，点选或拖选面片，实时查看高亮。',
          'The server converts STEP files to GLB. I used Three.js to let engineers rotate the model, click or drag to select faces and see them light up.'
        ]
      ],
      [
        ['让选区可以复核', 'Reviewing a selection'],
        [
          '我把选区和特征组分开管理。标错的面可以撤销，确认过的分组则保留名称和颜色，便于逐组校对。',
          'I kept selections separate from saved groups. A mistaken pick is easy to undo, and confirmed groups keep their names and colors for review.'
        ]
      ]
    ],
    result: [
      '完成在线标注原型，可导出 JSON 供算法验证。',
      'A working prototype that exports JSON for validation.'
    ]
  },
  '12': {
    role: ['项目技术负责人', 'Technical lead'],
    system: 'STEP · OCCT · Three.js',
    hints: [
      [
        '从 STEP 文件读取零件，保留曲面与边界信息。',
        'Read a part from STEP with its surfaces and boundaries intact.'
      ],
      [
        '边线连接相邻的面。看起来相似的模型，面与面之间的关系可能不同。',
        'Edges join neighboring faces. Similar-looking parts can have different face adjacencies.'
      ],
      [
        '把算法识别出的特征与工程师手工标出的面片组放在一起校对。',
        'Compare the detected features with face groups labeled by an engineer.'
      ]
    ],
    sections: [
      [
        ['模型里藏着什么', 'Reading a part'],
        [
          '工程师可以一眼认出一个孔。要让算法也找到它，得先从模型里读出相邻的面、边界和曲面类型。',
          'A person can spot a bore at a glance. An algorithm first needs access to the neighboring faces, their boundaries and the types of surface that form the bore.'
        ]
      ],
      [
        ['把路线拆成实验', 'Testing each step'],
        [
          '我确定分阶段的技术路线，调研 STEP 解析和 OCCT 几何内核，指导研究生设计实验、复现论文方法。',
          'I set a phased research plan, investigated STEP parsing and the OCCT geometry kernel, and guided graduate students as they designed experiments and reproduced published methods.'
        ]
      ],
      [
        ['让结果可复核', 'Checking predictions'],
        [
          '我同时开发了浏览器标注工具。工程师可以给一组面片命名并导出数据，便于对照算法找到的特征。',
          'I also built a browser annotation tool. Engineers could name groups of faces and export them as reference data to check the features detected by the algorithm.'
        ]
      ]
    ],
    result: [
      '完成技术调研和实验方案，交付可采集面片标注的原型。',
      'Produced an experimental plan and a prototype for collecting labeled faces.'
    ]
  },
  '13': {
    role: ['前端技术负责人', 'Frontend lead'],
    system: 'Vue 3 · Vite',
    hints: [
      [
        '资源概览是运维人员了解集群情况的起点。',
        'A resource overview gives operators a starting point for inspecting a cluster.'
      ],
      [
        '把节点看成可重复使用的展示单元，方便分工与联调。',
        'The repeated node view illustrates how an interface can be split into reusable units.'
      ],
      [
        '同一页面里的查看和操作可以拆成独立任务，再按流程联调。',
        'Display and control tasks can be developed separately and integrated around an operator workflow.'
      ]
    ],
    sections: [
      [
        ['五个人如何同时开工', 'Five people, one starting point'],
        [
          '运维平台的交付周期很短。五名研究生都有各自要做的页面，但工程经验不同，最初很难估算一个模块要花多久。',
          'The operations console had a short deadline. Five graduate students owned different screens, with different levels of experience estimating frontend work.'
        ]
      ],
      [
        ['先搭一条可复用的路径', 'A common starting point'],
        [
          '我搭建 Vue 3 和 Vite 工程，把需求拆成可并行开发和独立检查的任务，逐项明确每个人负责的界面和联调范围。',
          'I set up Vue 3 and Vite and divided the requirements into tasks that could be built and checked independently. Each person knew which screens and integrations they owned.'
        ]
      ],
      [
        ['一起读一次改动', 'Reviewing the changes'],
        [
          '在代码审查里，我和同学一起定位问题，解释为什么要这样划分组件。后续项目沿用了这套任务拆分和带教方式。',
          'I used code reviews to trace issues with the students and explain component boundaries. We used the same approach to planning and mentoring on later projects.'
        ]
      ]
    ],
    result: [
      '按期完成运维平台前端交付，团队在后续项目继续沿用这套协作方式。',
      'The console shipped on schedule. The team reused the same review process on later projects.'
    ]
  },
  '14': {
    role: ['前端架构与集成', 'Frontend architecture and integration'],
    system: 'Vue 3 · Pinia · WebSocket · noVNC',
    hints: [
      [
        '开发者在浏览器里选择实例、发送指令并查看执行结果。',
        'Developers select an instance, send instructions and inspect results in the browser.'
      ],
      [
        '工作台跟踪实例状态，等实例就绪后再建立会话连接。',
        'The workbench tracks the instance status and connects when the instance is ready.'
      ],
      [
        '智能体在 K8s 调度的容器里运行，容器内的网关负责转发会话请求。',
        'The agent runs in a container scheduled by Kubernetes. A gateway inside forwards chat requests.'
      ]
    ],
    sections: [
      [
        ['从浏览器访问智能体', 'Browser access to agents'],
        [
          '后端的 K8s 平台创建和调度容器，为智能体分配 CPU 和 GPU。开发者通过工作台连接自己的实例，使用容器里的智能体服务。',
          'The Kubernetes backend creates and schedules containers and allocates CPU and GPU resources to agents. Developers use the workbench to access their instance from a browser.'
        ]
      ],
      [
        ['从启动实例到发出指令', 'From startup to the first prompt'],
        [
          '我负责工作台的前端架构与集成。实例就绪后，工作台建立 WebSocket 连接，通过容器内的 Agent 聚合网关向智能体发送指令、接收回复。',
          'I designed and integrated the frontend. Once the instance is ready, the workbench opens a WebSocket connection and exchanges messages with the agent through the gateway inside the container.'
        ]
      ],
      [
        ['检查执行结果', 'Checking results'],
        [
          '开发者可以一边对话，一边在远程桌面上查看智能体的操作。开发技能时，还能直接打开智能体生成的文件，检查并修改代码。',
          'Developers can watch the agent work on a remote desktop alongside the chat. In the skill editor, they can open generated files and revise the code.'
        ]
      ]
    ],
    result: [
      '开发者可以在同一工作台启动实例、调试智能体和开发技能。',
      'Developers can start instances, test agents and build skills in one workspace.'
    ]
  },
  '15': {
    role: ['架构设计', 'Architecture design'],
    system: 'Node.js · Fastify · WebSocket · SSE',
    hints: [
      [
        '外层网关维持工作台的连接，容器内的聚合网关接收会话请求。',
        'The outer gateway keeps the workbench connected. The gateway inside the container receives chat requests.'
      ],
      [
        '网关按智能体服务的接口转发请求，必要时转换消息格式。',
        'The gateway forwards each request to the agent service, translating the message format when needed.'
      ],
      [
        '回复和工具调用随执行进度返回工作台，显示在发起请求的会话中。',
        'Replies and tool calls stream back to the session that sent the request.'
      ]
    ],
    sections: [
      [
        ['为什么需要网关', 'Why a gateway?'],
        [
          '工作台通过 WebSocket 与智能体对话，容器内的服务可能使用不同的通信协议。一次请求发出后，工作台还需要持续接收执行进展。',
          'The workbench uses WebSocket for chat. An agent service may use a different protocol, and a single request can produce a stream of updates.'
        ]
      ],
      [
        ['在容器内转发请求', 'Forwarding inside the container'],
        [
          '我负责聚合网关的架构设计。外层网关维持工作台的连接，容器内的聚合网关把请求转发给智能体服务，并按需转换消息格式。',
          'I designed the architecture of the in-container gateway. The outer gateway maintains the workbench connection. The inner gateway forwards requests to the agent and translates messages as needed.'
        ]
      ],
      [
        ['跟进一轮对话', 'Managing a conversation'],
        [
          '网关把回复和工具调用实时送回原会话。开发者可以停止本轮生成。断线重连后，工作台可以请求续接未完成的回复。',
          'The gateway streams replies and tool calls back to the same session. Developers can stop a response in progress. After reconnecting, the workbench can ask the agent to resume an unfinished reply.'
        ]
      ]
    ],
    result: [
      '工作台沿用一套会话接口，就能发送指令、查看实时输出并控制当前任务。',
      'One chat interface lets the workbench send instructions, show live output and control the current task.'
    ]
  },
  pix: {
    role: ['独立开发 · 进行中', 'Solo project · In progress'],
    system: 'Node.js · WSL2 · Docker · Mutagen',
    hints: [
      [
        'Mutagen 在 Windows 源目录与 WSL 工作副本之间双向同步。',
        'Mutagen keeps the Windows source and WSL copy in sync.'
      ],
      [
        '直接模式下，Pi 在 WSL2 里读取项目副本。',
        'In direct mode, Pi reads the project copy in WSL2.'
      ],
      [
        '沙箱模式下，Pi 在临时容器中使用同一个项目副本。',
        'In sandbox mode, Pi uses that same copy in a temporary container.'
      ]
    ],
    sections: [
      [
        ['从项目目录出发', 'Start in the project folder'],
        [
          '在 Windows 项目目录里输入 pix，工具就会准备 WSL2 里的工作副本，启动 Pi Coding Agent。',
          'Type pix in a Windows project folder. It prepares a working copy in WSL2 and starts Pi Coding Agent there.'
        ]
      ],
      [
        ['编辑和运行分开', 'Edit here, run there'],
        [
          '我在 Windows 上编辑代码，让 Pi 读写 WSL2 里的 ext4 副本。这样可以减少跨文件系统的小文件读写。',
          'I edit on Windows while Pi works on an ext4 copy in WSL2. That cuts down on small reads and writes across file systems.'
        ]
      ],
      [
        ['切换环境，保留会话', 'Keep the session'],
        [
          '每个项目都能选择直接运行或用 Docker 启动临时容器。两种方式共用一份配置和会话，容器退出后还能接着工作。',
          'Each project runs directly or in a temporary Docker container. Both use the same settings and sessions, so work can continue after the container exits.'
        ]
      ]
    ],
    result: [
      '用同一条命令启动 Pi，按项目选择运行环境。',
      'One command starts Pi in the runtime chosen for each project.'
    ]
  },
  '09': {
    role: ['系统维护与稳定性改进', 'Stabilization and maintenance'],
    system: 'Vue.js · SVG · Flask',
    hints: [
      [
        '先沿报送流程确认异常出现的步骤。',
        'Locate the failing step in the reporting workflow.'
      ],
      [
        '再核对接口返回值和页面上的数据。',
        'Compare the response with the values displayed on screen.'
      ],
      [
        '沿 SVG 渲染链路检查数据如何变成图形。',
        'Trace the path from the data to the rendered SVG.'
      ]
    ],
    sections: [
      [
        ['紧急支援', 'Incident support'],
        [
          '系统交接期很短，几处历史缺陷集中出现。我先支援关键模块，确认哪些问题会直接影响信息报送。',
          'Several longstanding defects surfaced during a short handover. I joined the response on critical modules and identified which issues interfered with reporting.'
        ]
      ],
      [
        ['跟着一条数据排查', 'Tracing a record'],
        [
          '我把排查范围分成接口返回、前端展示和 SVG 渲染。逐层比较同一条记录的表现，定位数据和图形不一致的环节。',
          'I followed the same record from the service response through the Vue view to SVG rendering. Comparing it at each step isolated where the graphic diverged from the data.'
        ]
      ],
      [
        ['接手维护', 'Ongoing maintenance'],
        [
          '我接手维护后重整了部分展示与渲染逻辑，带研究生复现问题、调试并核对修复结果。',
          'After taking over maintenance, I reworked parts of the display and rendering logic and coached graduate students through reproducing, debugging and checking fixes.'
        ]
      ]
    ],
    result: [
      '修复关键展示缺陷，团队恢复正常迭代。',
      'Critical display defects were resolved and regular development resumed.'
    ]
  },
  '08': {
    role: ['客户端开发', 'Desktop client development'],
    system: 'GTK3 · CSS · Cross-compilation',
    hints: [
      [
        'GTK3 组件显示客户端当前状态。',
        'GTK3 widgets display the current client state.'
      ],
      [
        '从 macOS 或 Linux 工作机生成 Windows 目标程序。',
        'Cross-compile for Windows from a macOS or Linux host.'
      ],
      [
        '逐一检查不同系统和 Linux 发行版上的差异。',
        'Check the result across operating systems and Linux distributions.'
      ]
    ],
    sections: [
      [
        ['从桌面控件开始', 'Native controls'],
        [
          '云桌面客户端需要在多个系统上运行。不同 Linux 发行版上的界面和依赖差异，让同一套代码的表现不尽相同。',
          'The desktop client had to run across several operating systems. Different dependencies and themes on Linux meant identical code could behave differently.'
        ]
      ],
      [
        ['界面与状态', 'Interface state'],
        [
          '我用 GTK3 编写核心控件和状态展示逻辑，配合 CSS 调整视觉，在不同发行版上排查兼容问题。',
          'I wrote the core widgets and state displays with GTK3, styled them with CSS and investigated compatibility issues across Linux distributions.'
        ]
      ],
      [
        ['跨系统构建', 'Building for Windows'],
        [
          '为了能在常用开发机上直接验证 Windows 版本，我在 macOS 和 Linux 上搭建了面向 Windows 的交叉编译流程。',
          'I set up cross-compilation on macOS and Linux so a Windows build could be produced from our everyday development machines.'
        ]
      ]
    ],
    result: [
      '完成核心客户端界面和 Windows 交叉编译流程。',
      'Delivered the core client interface and a cross-build process targeting Windows.'
    ]
  },
  '06': {
    role: [
      '前端架构、开发与交互设计',
      'Frontend architecture, development and UX'
    ],
    system: 'Vue · Ant Design Vue · Vuetify · Swagger',
    hints: [
      [
        '从界面配置数据源和路由表。',
        'Configure data sources and routes in the interface.'
      ],
      [
        '把配置交给已有代码生成器。',
        'Pass the configuration to the existing code generator.'
      ],
      [
        '在同一个平台查阅 Swagger 文档。',
        'Read the Swagger reference in the same workspace.'
      ]
    ],
    sections: [
      [
        ['来回找配置', 'Scattered configuration'],
        [
          '一个小改动可能要查几份配置、找同事调路由、再打开另一个站点核对文档。我和一位后端同事用工余时间做了这个内部工具。',
          'A small change could mean hunting through configs, asking a colleague to update a route and looking up API docs on another site. A backend colleague and I built Isbahn in our spare time.'
        ]
      ],
      [
        ['把路由交给使用者', 'Editable routes'],
        [
          '我负责前端架构、开发和交互设计。使用者可以在界面中选择数据源、配置路由，减少每次调整都要等后端修改的情况。',
          'I designed the frontend architecture and user experience and built the interface. Developers could select data sources and configure routes without waiting for each edit from the backend team.'
        ]
      ],
      [
        ['从配置到文档', 'From setup to reference'],
        [
          '我把已有的代码生成器和 Swagger 文档接入同一平台。开发者做完配置，可以直接生成代码，再查接口定义。',
          'I integrated the code generator and Swagger reference. Developers could configure a project, generate code and check the API definition in the same workspace.'
        ]
      ]
    ],
    result: [
      '平台在研究院内部投入使用，集中管理多项目配置。',
      'The institute adopted Isbahn internally to manage configuration across projects.'
    ]
  }
}

const references: Record<string, RelatedRef[]> = {
  '10': [
    {
      type: 'project',
      key: '09'
    },
    {
      type: 'project',
      key: '08'
    }
  ],
  '11': [
    {
      type: 'project',
      key: '12'
    },
    {
      type: 'note',
      key: 'building-with-webgl'
    }
  ],
  '12': [
    {
      type: 'project',
      key: '11'
    },
    {
      type: 'project',
      key: '13'
    }
  ],
  '13': [
    {
      type: 'project',
      key: '12'
    },
    {
      type: 'project',
      key: '09'
    }
  ],
  '14': [
    {
      type: 'project',
      key: '15'
    }
  ],
  '15': [
    {
      type: 'project',
      key: '14'
    }
  ],
  '06': [
    {
      type: 'project',
      key: '08'
    }
  ],
  '08': [
    {
      type: 'project',
      key: '10'
    },
    {
      type: 'project',
      key: '06'
    }
  ],
  '09': [
    {
      type: 'project',
      key: '13'
    },
    {
      type: 'project',
      key: '10'
    }
  ]
}

export const projects = professional.map(work => ({
  id: work.id,
  title: work.title[0],
  category: work.field[0],
  year: String(work.year),
  related: references[work.id],
  ...drawings[work.id]
}))

export function dossierFor(id: string) {
  if (!Object.hasOwn(drawings, id)) throw new Error('Missing drawing ' + id)
  return drawings[id]
}

export function getProjectById(id: string) {
  return projects.find(p => p.id === id)
}

export function getAdjacentProjects(id: string) {
  const i = projects.findIndex(p => p.id === id)
  return {
    prev: i > 0 ? projects[i - 1] : null,
    next: i >= 0 ? projects[i + 1] ?? null : null
  }
}
