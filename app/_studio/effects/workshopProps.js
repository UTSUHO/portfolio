// Static accessories in the workshop's original 540 × 304 pixel grid.
// Each [x, y, rows] places one sprite. Dots expose the underlying artwork.
const designs = {
  summit: {
    palette: {
      k: '#1d213d',
      b: '#33526c',
      m: '#5b8da1',
      a: '#9ed8df',
      w: '#fff2d2',
      r: '#dc6447',
      g: '#ffb557'
    },
    cat: [
      [
        71,
        65,
        [
          '.....bb...',
          '....bwwb..',
          '...bwwaab.',
          '..bwaarab.',
          '.bwaarabb.',
          'bwarabb...',
          'rwrrbb....',
          'rwbb......',
          'rrb.......',
          'rrb.......',
          'wwb.......',
          'rrb.......',
          'rrb.......',
          'wwb.......',
          'aar.......',
          '.a........'
        ]
      ],
      [
        34,
        62,
        [
          '....bb...',
          '...baab..',
          '..baaawb.',
          '.baaaaaa.',
          'bbaaaaaab',
          'bwwwwwwab',
          'baaaaaaab',
          '.bbbbbbb.'
        ]
      ],
      [
        70,
        61,
        [
          '....aa',
          '...wmb',
          '..awmb',
          '..amm.',
          '.aamb.',
          '.wmmb.',
          '.aaab.',
          '.bawb.',
          '.mmma.',
          '.awmb.',
          '..aab.',
          '..bmaa',
          '...bbm'
        ]
      ],
      [
        100,
        66,
        [
          '..kkkkk.',
          '..baawm.',
          '..bmmmb.',
          '..kbbbk.',
          '.kmaaww.',
          '.kmaaww.',
          '.kbmaaw.',
          '.kbmmaa.',
          '.kbmmaa.',
          '.kbbmma.',
          '.kbbmmm.',
          '..kkkkk.'
        ]
      ]
    ],
    engineering: [
      118,
      118,
      [
        '..........a.',
        '.........mb.',
        '....a...mb..',
        '...ba..mb...',
        '..kbwaab....',
        '...bmaaa....',
        '....kbb.....',
        '.....km.....',
        '....kmbb....',
        '..kkbbbbbk..'
      ]
    ],
    games: [
      286,
      193,
      [
        '..................g...',
        '.................rrr..',
        '................b.r...',
        '...k...........b......',
        '...ka.........b.......',
        '...kaw.......b.....b..',
        '...kaaw.....b.....b...',
        '...kmaaw...b.....b....',
        '...kbmaawwbb....b.....',
        '...kkbmaawwwaaab......',
        '....kbbmmaaaaab.......',
        '....kmbbbmmmbk........',
        '.....kmmmbbbk.........',
        '......kkbaak..........',
        '.......kbwaak.........',
        '......kbmamabk........',
        '....kkbmmamambkk......',
        '...kawwwwwwwwwaak.....',
        '..kmaamaaamaaaaamk....',
        '.kbmbbmbbbmbbbbmbbk...'
      ]
    ],
    papers: [
      '...........g.....',
      '..........a......',
      '..w......a....w..',
      '..aw....a....a...',
      '...awa.a....a....',
      '....aawwwwaw.....',
      '.....aaaaaa......',
      '.......wa........',
      '......w.wa.......',
      '.....w...wa......',
      '..wwwwwwwwwww....'
    ]
  },
  harbor: {
    palette: {
      k: '#311d35',
      b: '#313958',
      m: '#477aa4',
      a: '#7bdae3',
      w: '#fff0c7',
      r: '#e2552f',
      g: '#ffb444'
    },
    cat: [
      [
        74,
        59,
        [
          '....wwwwwww......',
          '..wwaaaaaaaww....',
          '.waaaaaaaaaaaw...',
          'waaaaaaaaaaaaaw..',
          'wwwwwwwwwwwwwww..',
          'wrwwwwrwwwwwwww..',
          'bbbbbbbbbbbbbbbbb',
          '...bbbbbbbbb.....'
        ]
      ],
      [
        70,
        61,
        [
          '.....g',
          '....rr',
          '...gr.',
          '...rr.',
          '..gr..',
          '..rr..',
          '..gr..',
          '..rr..',
          '..rr..',
          '...rg.',
          '...krg',
          '....kgw',
          '....kgg'
        ]
      ],
      [
        100,
        66,
        [
          '....k...',
          '....g...',
          '...krk..',
          '...grr..',
          '...www..',
          '..kmaak.',
          '..kgrrk.',
          '..kgrrk.',
          '.kbwawwk',
          '.kbmmaak',
          '.kbmrrrk',
          '..kkkkk.'
        ]
      ]
    ],
    engineering: [
      118,
      118,
      [
        '.....w......',
        '.....r......',
        '.....rgg....',
        '.....rrr....',
        '.....k......',
        '..aawwaaa...',
        '..bbmmmmm...',
        '.krrrrrrrrk.',
        '..kgggrrrk..',
        '...kkkkkk...'
      ]
    ],
    games: [
      287,
      188,
      [
        '..........w.........',
        '..........r.........',
        '.........grr........',
        '.........grr........',
        '........kwwab.......',
        '........kwwab.......',
        '........kwwab.......',
        '........kmmmb.......',
        '....ka..kwmab..g....',
        '....ka..kwwab..gr...',
        '...kwwakkwwabkwwab..',
        '...kwmakkrgrbkwwab..',
        '...kwmakkrrrbkwwab..',
        '...kwmakkwwabkwwab..',
        '...kwmakkwwabkwwab..',
        '...kwmakkwwabkwwab..',
        '...kwmakkwwabkwmab..',
        '..krgmakkaamabwrgb..',
        '..krgmakkaamabwrgrb.',
        '.krgrrbkbbbbbkrrgrb.',
        '.kbbbbkkgggrrkbbbbk.',
        '...gr..kgwgrk..gr...',
        '.kbbmmbbmggbbbmmbbk.',
        'kmmmmaaaamaaammmmmbk',
        'kbbbbmbbmbbbmbbbbbbk'
      ]
    ],
    papers: [
      '.......g........',
      '......grg.......',
      '......www.......',
      '......waw.......',
      '....a.www.a.....',
      '...awaawaawa....',
      '...awaawaawa....',
      '...rrrwwwrrr....',
      '..grrrawarrrg...',
      '......ggg.......',
      '.......g........'
    ]
  },
  city: {
    palette: {
      k: '#16122d',
      b: '#432050',
      m: '#7961a3',
      a: '#50e4e2',
      w: '#ffe7bf',
      r: '#ea519c',
      g: '#ff9f90'
    },
    cat: [
      [
        74,
        60,
        [
          '....mmmmmm....',
          '..mmggrrrrmm..',
          '.mma......ram.',
          'mm..........rm',
          'm..bb.........',
          'mbbbbb........',
          'bkrrrkb.......',
          'bkraakb.......',
          'bkaarkb.......',
          '.krrrb........',
          '..kkk.........'
        ]
      ],
      [
        70,
        61,
        [
          '....rm',
          '...wr.',
          '...rm.',
          '..rm..',
          '..rm..',
          '..rm..',
          '..am..',
          '..am..',
          '..am..',
          '...rm.',
          '...mr.',
          '....aw',
          '....ma'
        ]
      ],
      [
        100,
        66,
        [
          '....a...',
          '....m...',
          '..rrrrr.',
          '.krwwrrk',
          '.krgrrbk',
          '..brrrb.',
          '...kak..',
          '...bmk..',
          '...bak..',
          '...bmk..',
          '..bmmmb.',
          '.kkkkkkk'
        ]
      ]
    ],
    engineering: [
      118,
      118,
      [
        '...r....r...',
        '...rr..rr...',
        '...krrrrk...',
        '..krmrrmrk..',
        '..kbabbabk..',
        '...brrrrb...',
        '....kaak....',
        '....bmmbr...',
        '...kbmmbrk..',
        '...kkkkkk...'
      ]
    ],
    games: [
      287,
      188,
      [
        '..........r.........',
        '..........a.........',
        '..........b.........',
        '.........brb........',
        '.........bab........',
        '........baamk.......',
        '........brgrk.......',
        '........bammk.......',
        '...r....bammk.......',
        '...b...bammmbk...a..',
        '..brb..brgrrrk..kb..',
        '..bab..baammbk..krb.',
        '.bammk.baammbk..krb.',
        '.brgrkkbaammbkkbammk',
        '.bammkkbrgrrrkkbammk',
        '.bammkkbaammbkkbrgrk',
        '.brgrkkbaammbkkbammk',
        '.bammkkbaammbkkbammk',
        '.bammkkbrgrrrkkbrgrk',
        '.brgrkkbaammbkkbammk',
        '.bammkkbaammbkkbammk',
        '.bammkkbaammbkkbrgrk',
        'kbmmmbkbaaambkbmmmmb',
        'krrrrrrrrrrrrrrrrrrk',
        'kbbbbbbbbbbbbbbbbbbk'
      ]
    ],
    papers: [
      '.........r......',
      '.........a......',
      '.....r..awa.....',
      '.....a..ara.....',
      '....awa.awa..r..',
      '....ara.awa.awa.',
      '.aa.awa.ara.awa.',
      '.ra.ara.awa.ara.',
      '.aa.awa.awa.awa.',
      '.aa.awa.ara.awa.',
      'wwwwwwwwwwwwwwww'
    ]
  }
}

// Project the printed diagram onto the right-hand page with a two-pixel frame.
function page(rect, drawing) {
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 25; x++) {
      const edge = Math.min(x, 24 - x, y, 15 - y)
      const ink = drawing[y - 2]?.[x - 4]
      let color = x % 5 === 2 && y % 4 === 2 ? 'm' : 'b'
      if (ink && ink !== '.') color = ink
      if (edge < 2) color = edge === 0 ? 'm' : 'a'
      rect(
        436 + x + Math.round(y * 0.76),
        210 + y - Math.floor(x / 11),
        1,
        1,
        color
      )
    }
  }
}

// The CRT glass and animated scan lines stay clear of the casing details.
function casing(rect) {
  rect(76, 130, 11, 1, 'm')
  rect(76, 131, 5, 1, 'a')
  rect(76, 132, 1, 6, 'm')
  rect(135, 129, 9, 1, 'a')
  rect(139, 130, 5, 1, 'm')
  rect(144, 131, 1, 6, 'm')
  rect(131, 188, 10, 3, 'b')
  rect(132, 189, 2, 1, 'g')
  rect(135, 189, 2, 1, 'r')
  rect(138, 189, 2, 1, 'a')
  rect(96, 204, 13, 6, 'k')
  rect(97, 205, 11, 4, 'm')
  rect(98, 206, 3, 2, 'a')
  rect(102, 206, 5, 2, 'b')
  rect(106, 206, 1, 2, 'w')
}

export function drawWorkshopProps(ctx, theme, enabled) {
  const design = designs[theme]
  if (!design) return
  function rect(x, y, w, h, color) {
    ctx.fillStyle = design.palette[color]
    ctx.fillRect(x, y, w, h)
  }
  function sprite([x, y, rows]) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        if (row[i] !== '.') rect(x + i, y + j, 1, 1, row[i])
      }
    })
  }
  ctx.save()
  if (enabled('cat')) design.cat.forEach(sprite)
  if (enabled('engineering')) {
    casing(rect)
    sprite(design.engineering)
  }
  if (enabled('games')) {
    rect(287, 211, 20, 2, 'k')
    rect(290, 213, 14, 1, 'b')
    sprite(design.games)
  }
  if (enabled('papers')) page(rect, design.papers)
  ctx.restore()
}
