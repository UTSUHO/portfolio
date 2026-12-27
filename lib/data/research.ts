export const papers = [
  {
    id: 'nkw',
    name: 'NKW',
    arxiv: '2606.05724',
    date: '2026-06-04',
    title:
      'Narrative Knowledge Weaver: Narrative-Centric Retrieval-Augmented Reasoning for Long-Form Text Understanding',
    headline: [
      '检索故事线索，推断事件的前因后果',
      'Tracing events across the pages of a story'
    ],
    question: [
      '故事开头的一次选择，为什么改变了结局？',
      'How does a choice at the start of a story change the ending?'
    ],
    abstract: [
      '回答关于长篇故事的问题，线索可能散落在相隔很远的章节。NKW 把人物状态与事件顺序联系起来，检索相关段落，沿着故事发展的脉络组织推理。',
      'Clues to a question about a long story can be chapters apart. NKW connects character states to a sequence of events, retrieving relevant passages and reasoning along the narrative.'
    ]
  },
  {
    id: 'stage',
    name: 'STAGE',
    arxiv: '2601.08510',
    date: '2026-01-13',
    title:
      'STAGE: A Full-Screenplay Benchmark for Reasoning over Evolving Stories',
    headline: [
      '用完整剧本测试模型能否跟上剧情变化',
      'Testing whether models can follow a whole screenplay'
    ],
    question: [
      '这一幕里，角色知道什么，观众又知道什么？',
      'What does the character know in this scene, and what does the audience know?'
    ],
    abstract: [
      '剧本里，人物的关系、目标和掌握的线索都在变化。STAGE 用完整剧本评测模型，考察它能否在特定场景中追踪这些变化，并结合前后的情节做出判断。',
      'Relationships, goals and knowledge shift from scene to scene. STAGE evaluates models on complete screenplays, testing whether they can track these changes and reason across scenes.'
    ]
  }
] as const
export const paperLink = (id: string) => 'https://arxiv.org/abs/' + id
