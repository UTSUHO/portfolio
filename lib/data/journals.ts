export const issues = [
  {
    role: ['2019 – 2021　/　汉化协调', '2019–2021 / Localization coordination'],
    lead: [
      '《东方斑樱》是以西行寺幽幽子为主角的东方 Project 同人射击游戏。我参与协调了游戏界面、对白和说明书的汉化。',
      'Madarazakura is a Touhou Project fan shooter starring Yuyuko Saigyouji. I helped coordinate the Chinese localization of its menus, dialogue and manual.'
    ],
    credit: ['西行妖 · 水墨概念封面', 'Saigyou Ayakashi · Ink cover concept'],
    clips: [
      {
        type: ['叙述', 'Narration'],
        a: ['桜の満開を見ること叶わず。', '桜の満開を見ること叶わず。'],
        b: ['无法实现看到樱花盛开的愿望。', '无法实现看到樱花盛开的愿望。'],
        title: ['未能看见的春天', 'A spring out of reach'],
        text: [
          '原句先写樱花盛放，末尾才说愿望落空。团队译文把「无法」放在句首，让读者带着遗憾去想象那场花开。',
          'The Japanese line shows the cherry trees in full bloom before revealing that the speaker missed them. Our Chinese version opens with “couldn’t,” coloring that image with regret.'
        ]
      },
      {
        type: ['界面', 'Interface'],
        a: ['残時間', '残時間'],
        b: ['剩余时间', '剩余时间'],
        title: ['多出来的一个字', 'One extra character'],
        text: [
          '「残時間」是三个字，译成「剩余时间」就成了四个。把译文放回游戏截图，才能看出多出的那个字会不会挤到旁边的数字。',
          '“Time left” takes three characters in Japanese and four in Chinese. Testing the translation on a screenshot showed whether the extra character crowded the timer.'
        ]
      },
      {
        type: ['对白', 'Dialogue'],
        a: ['『だめ？』', '『だめ？』'],
        b: ['『不行吗？』', '『不行吗？』'],
        title: ['一句话里的迟疑', 'A hesitant question'],
        text: [
          '日文省去了主语，只剩下一个短问句。中文也保留了这点空白，让读者从前后对白里听出人物的语气。',
          'The Japanese question leaves out the subject. The Chinese “No?” does too, keeping the character’s hesitation in the surrounding dialogue.'
        ]
      }
    ]
  },
  {
    role: [
      '2021 起　/　字幕翻译与校对',
      '2021– / Subtitle translation and review'
    ],
    lead: [
      '一句台词译对了，包袱也可能提前泄露。做日语喜剧的中文字幕时，我把翻译、时间轴和笑点复审分成三遍来做。',
      'Even a perfect translation can give away a joke. For Chinese subtitles on Japanese comedy, I made three passes for wording, timing and the reveal.'
    ],
    credit: ['喜剧舞台 · 海报设计示意', 'Comedy stage · Poster study'],
    clips: [
      {
        type: ['初译', 'Draft'],
        a: ['第一遍　听语气', '1 · Voice'],
        b: [
          '先分清角色的口吻，再落笔写成对白。',
          'Listen to each voice before drafting a line.'
        ],
        title: ['谁在接谁的话', 'Who answers whom?'],
        text: [
          '先把一段对话连起来听。语尾的停顿是犹豫，还是在等对方接话？分清两个人的口吻，才能给相似的短句找到不同的中文说法。',
          'Listen to the exchange as a whole. Is one speaker hesitating or handing the line to the other? Distinct voices can call for different Chinese readings of similar phrases.'
        ]
      },
      {
        type: ['时间轴', 'Timing'],
        a: ['第二遍　对时间', '2 · Timing'],
        b: [
          '按画面和停顿，逐帧调整字幕进出。',
          'Time each cue to the action and pauses.'
        ],
        title: ['字幕也有出场时机', 'When a subtitle enters'],
        text: [
          '日语和中文的语序不同。把关键词提到字幕开头，观众可能在演员说完前就猜到笑点。逐帧调整字幕进出，给停顿留出位置。',
          'Japanese and Chinese word order differ. Put the key word first and the viewer may guess the joke too early. I adjust each cue frame by frame to leave space for the pause.'
        ]
      },
      {
        type: ['校对', 'Review'],
        a: ['第三遍　听笑点', '3 · Delivery'],
        b: [
          '连着铺垫一起看，把包袱留到最后。',
          'Play the setup again and save the punchline for last.'
        ],
        title: ['连着铺垫再看一遍', 'Replay the setup'],
        text: [
          '最后一遍把前后几句放在一起看。上一条字幕要来得及读完，下一条里的关键词也要等到表演给出信号时再出现。',
          'I watch the surrounding lines together one last time. Viewers need time to finish the previous line before the performance cues the punchline.'
        ]
      }
    ]
  }
] as const
