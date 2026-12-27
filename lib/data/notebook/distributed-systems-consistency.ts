import type { NoteEntry } from '../types/notes'

export default {
  slug: 'distributed-systems-consistency',
  title: [
    '关于分布式系统中一致性的一些思考',
    'On Consistency in Distributed Systems'
  ],
  excerpt: [
    '一个旧读数会造成多大的损失？我从这个问题出发，梳理 CAP、几种一致性模型和它们各自的代价。',
    'How much does a stale read cost? A look at CAP and the consistency guarantees that different operations need.'
  ],
  date: '2025.05.28',
  category: 'Tech',
  tags: ['Distributed Systems', 'Architecture', 'Consistency'],
  minutes: 8,
  plate: 'network',
  related: [],
  sections: [
    {
      id: 'section-1',
      title: ['CAP 权衡', 'The CAP trade-off'],
      zh: [
        '分布式系统提供的一致性保证有很多种。不同的保证对应不同的代价和出错方式。',
        'CAP 定理讨论的是网络出现分区时，分布式数据存储能否同时保证线性一致性与可用性。两部分节点彼此失去联系后，如果都需要继续响应请求，就可能有读操作看不到另一边刚完成的写入。',
        {
          type: 'code',
          text: 'C -- A -- P\n|         |\n+---------+'
        },
        '把这个问题放回产品里，我更愿意逐个操作地判断。一次读取可以容忍多久的延迟？一次更新又需要谁确认？'
      ],
      en: [
        'Consistency guarantees come with different costs and failure modes.',
        'The CAP theorem asks whether a distributed store can guarantee both linearizability and availability during a network partition. If two disconnected groups of nodes both have to keep answering requests, a read on one side may miss a recent write on the other.',
        {
          type: 'code',
          text: 'C -- A -- P\n|         |\n+---------+'
        },
        'But this framing is too coarse. Modern systems rarely choose at the system level. They choose per operation.'
      ]
    },
    {
      id: 'section-2',
      title: ['一致性模型', 'Consistency models'],
      zh: [],
      en: []
    },
    {
      id: 'section-3',
      level: 3,
      title: ['强一致性', 'Strong consistency'],
      zh: [
        '以线性一致性为例，读操作要能看到在它开始前已经完成的写入。对于开发者，这种行为比较容易理解。跨地域协调时，代价也相应增加。'
      ],
      en: [
        'With linearizability, a read reflects writes that completed before it began. This is easy to reason about and can be expensive across regions.'
      ]
    },
    {
      id: 'section-4',
      level: 3,
      title: ['最终一致性', 'Eventual consistency'],
      zh: [
        '读操作可能暂时返回旧数据。新的写入停止后，只要更新能继续传播，副本最终就会收敛。'
      ],
      en: [
        'Reads may return stale data. If writes stop and updates can propagate, the replicas converge.'
      ]
    },
    {
      id: 'section-5',
      level: 3,
      title: ['因果一致性', 'Causal consistency'],
      zh: [
        '有因果关系的操作需要按顺序被观察到。彼此独立的操作可以有不同的顺序。先有提问，再有回答，这和我们对事件先后的直觉很接近。'
      ],
      en: [
        'Operations that are causally related are seen in order. Independent operations may be reordered. This offers a middle ground that matches human intuition about cause and effect.'
      ]
    },
    {
      id: 'section-6',
      title: ['实际影响', 'Practical implications'],
      zh: [
        '设计时我会问自己几个问题。',
        {
          type: 'list',
          items: [
            '读到旧数据会造成多大的损失？',
            '用户能接受多长时间的不一致？',
            '哪一份记录是权威来源？是否有多份视图需要对账？'
          ]
        },
        {
          type: 'quote',
          text: '先找出产品真正需要的保证，再为这些保证付出成本。'
        }
      ],
      en: [
        'I start with three questions.',
        {
          type: 'list',
          items: [
            'What is the cost of stale data?',
            'Can the user tolerate temporary inconsistency?',
            'Is there a single source of truth, or many reconciled views?'
          ]
        },
        {
          type: 'quote',
          text: 'The best consistency model is the weakest one your product can tolerate.'
        }
      ]
    },
    {
      id: 'section-7',
      title: ['延伸阅读', 'Further reading'],
      zh: [
        {
          type: 'list',
          items: [
            'Martin Kleppmann，《Designing Data-Intensive Applications》',
            'Spanner: Google’s Globally-Distributed Database',
            'Dynamo: Amazon’s Highly Available Key-value Store'
          ]
        }
      ],
      en: [
        {
          type: 'list',
          items: [
            'Designing Data-Intensive Applications by Martin Kleppmann',
            "Spanner: Google's Globally-Distributed Database",
            "Dynamo: Amazon's Highly Available Key-value Store"
          ]
        }
      ]
    }
  ]
} satisfies NoteEntry
