import type { NoteEntry } from '../types/notes'

export default {
  slug: 'building-with-webgl',
  title: ['WebGL 实践笔记', 'Notes on Building with WebGL'],
  excerpt: [
    '从 Three.js 到手写着色器，我逐步弄清了一帧画面的成本，以及如何对照测量改动的效果。',
    'From Three.js to handwritten shaders, I learned to account for the cost of a frame and measure the effects of a change.'
  ],
  date: '2025.04.12',
  category: 'WebGL',
  tags: ['WebGL', 'Three.js', 'Shaders', 'Performance'],
  minutes: 7,
  plate: 'landscape',
  related: [
    {
      type: 'project',
      key: '11'
    }
  ],
  sections: [
    {
      id: 'section-1',
      title: ['01 / 从 Three.js 开始', '01 / Starting with Three.js'],
      zh: [
        '我最初接触 WebGL 时，Three.js 的场景图、材质和加载器让我很快就能画出东西。这些抽象也让我一度忽略了每次绘制调用背后的成本。',
        '场景图里的对象需要更新矩阵、做视锥检查，还可能触发 uniform 上传。场景变大以后，仍然要考虑可见性剔除和合批。'
      ],
      en: [
        'Most WebGL work begins safely inside a framework. Three.js provides scene graphs, materials, and loaders that let you ship visuals without touching raw buffer calls. That safety is a good starting point, but it can also hide the cost of each draw call.',
        'I learned to account for the cost of the scene graph. Every object carries matrix updates, frustum checks, and uniform uploads. Large scenes need visibility culling and batching regardless of the framework.'
      ]
    },
    {
      id: 'section-2',
      title: ['02 / 着色器初探', '02 / A first shader'],
      zh: [
        '写下第一个片元着色器后，图形管线里的输入、输出和精度有了看得见的后果。下面是我在实验里养成的习惯。',
        {
          type: 'list',
          items: [
            '先用一个铺满屏幕的四边形测试，再换成复杂网格。',
            [
              '谨慎使用 ',
              {
                code: 'discard'
              },
              '，它可能影响提前深度测试。'
            ],
            [
              '先尝试 ',
              {
                code: 'mediump'
              },
              '，出现精度问题时再提高。'
            ]
          ]
        }
      ],
      en: [
        'Once you write your first fragment shader, the pipeline stops feeling like magic and starts feeling like a contract. Inputs, outputs, and precision all have visible consequences.',
        {
          type: 'list',
          items: [
            'Start with a single full-screen quad before moving to meshes.',
            [
              'Use ',
              {
                code: 'discard'
              },
              ' sparingly. It can interfere with early depth testing.'
            ],
            [
              'Prefer ',
              {
                code: 'mediump'
              },
              ' unless the visual artifact proves otherwise.'
            ]
          ]
        }
      ]
    },
    {
      id: 'section-3',
      title: ['03 / 性能调试', '03 / Measuring performance'],
      zh: [
        'GPU 异步执行命令，浏览器提供的帧时间工具也各不相同。最能说服我的还是一次控制变量的前后对照。',
        {
          type: 'steps',
          items: [
            '记录基准帧时间。',
            '一次只改一个变量。',
            '换几种设备和驱动再测。',
            '把结果记在对应的改动旁边。'
          ]
        }
      ],
      en: [
        'Profiling WebGL is different from profiling JavaScript. The GPU is asynchronous, and frame timing tools vary across browsers. The most reliable signal is still a controlled before-and-after measurement.',
        {
          type: 'steps',
          items: [
            'Establish a baseline frame time.',
            'Change one variable at a time.',
            'Record on multiple devices and drivers.',
            'Document the result next to the change.'
          ]
        }
      ]
    },
    {
      id: 'section-4',
      title: ['04 / 下一步', '04 / Next steps'],
      zh: [
        '我想尝试把更多计算放进渲染流程，继续研究变换反馈和实例化。遇到 Three.js 表达起来代价太高的实验，再直接使用 WebGL 2。'
      ],
      en: [
        'I want to explore transform feedback, instancing and raw WebGL 2 for experiments that are expensive to express with Three.js.'
      ]
    }
  ]
} satisfies NoteEntry
