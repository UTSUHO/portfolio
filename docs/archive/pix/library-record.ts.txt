import type { ProjectRecord } from './types'

export default {
  title: ['Pix · 运行环境与会话', 'Pix · Runtimes and sessions'],
  summary: [
    '一条命令背后，Windows 负责发布，WSL2 和 Docker 按同一清单执行。这里记录工作副本、会话和配置各自的去向。',
    'Windows publishes a release. WSL2 and Docker run copies built from its manifest. Follow the workspace, session and configuration behind a single command.'
  ],
  edition: ['v0.4.0 · Windows / WSL2', 'v0.4.0 · Windows / WSL2'],
  role: ['独立开发', 'Solo developer'],
  chapters: [
    {
      id: 'release',
      heading: ['一次更新，两个执行环境', 'One release, two backends'],
      paragraphs: [
        [
          '在 Windows 上运行 pix update，Pix 会解析 Pi 和受管插件的版本，在临时目录中完成安装和校验。通过校验后，当前版本指针才会切换。一次更新中断，前一个版本仍然可用。',
          'On Windows, pix update resolves Pi and its managed plugins, stages the install and validates it. The current release pointer moves only after validation, keeping the previous version available if the update stops.'
        ],
        [
          '进入项目后，Pix 把发布清单交给执行端。WSL2 根据锁定的依赖准备 Linux 安装，Docker 按同一份清单准备镜像。再次启动时，已经就绪且内容一致的副本可以直接复用。',
          'At launch, Pix passes the manifest to the selected backend. WSL2 installs the locked dependencies for Linux. Docker prepares an image from the same release. A subsequent launch can reuse a matching, ready copy.'
        ]
      ],
      code: 'pix update --dry-run\npix deploy --target wsl\npix status'
    },
    {
      id: 'workspace',
      heading: ['文件怎么回到编辑器', 'Getting edits back to the editor'],
      paragraphs: [
        [
          'Windows 中的编辑器和 Linux 中的工具各用一份目录。首次投影先把项目复制到 ext4，再由 Mutagen 同步改动。缺少 Mutagen 时可用 rsync 或 cp 完成一次复制，之后要留意两端的文件是否一致。',
          'The Windows editor and the Linux tools work in separate directories. An initial copy seeds the ext4 workspace, then Mutagen synchronizes changes. Without Mutagen, rsync or cp provides a one-time copy. Check for divergence after that point.'
        ]
      ],
      table: {
        columns: [
          ['选择', 'Choice'],
          ['用途', 'When to use it']
        ],
        rows: [
          [
            ['direct', 'direct'],
            [
              '在 WSL2 工作副本中运行 Pi，适合频繁启动。',
              'Run Pi in the WSL2 copy for frequent launches.'
            ]
          ],
          [
            ['sandbox', 'sandbox'],
            [
              '在临时容器内运行，挂载工作副本和本次运行目录。',
              'Mount the workspace and run directory into a temporary container.'
            ]
          ],
          [
            ['realtime', 'realtime'],
            [
              '持续把工作副本的改动同步给编辑器。',
              'Synchronize changes back to the editor as they happen.'
            ]
          ],
          [
            ['review', 'review'],
            [
              '先生成差异报告，留给开发者决定是否回写。',
              'Produce a diff report and leave the writeback decision to the developer.'
            ]
          ]
        ]
      }
    },
    {
      id: 'state',
      heading: ['容器退出，哪些东西留下', 'What survives a container'],
      paragraphs: [
        [
          '发布版本、个人配置、工作副本和会话各自保存。会话按工作区归档，每次执行另有计划和结果记录。更新工具或销毁临时容器后，可以回到同一工作区继续之前的对话。',
          'Releases, profiles, workspaces and conversations have independent lifetimes. Sessions are grouped by workspace. Each run also records its plan and result. After an upgrade or the end of a container, the same workspace can resume an earlier conversation.'
        ],
        [
          '排查时先用 pix status 比对宿主发布版本与后端副本，再用 pix doctor 检查环境。命令行参数优先于项目配置，之后是宿主配置和默认值。项目文件 .pix.json 可以进一步收紧宿主给出的权限。',
          'Compare the host release and backend copies with pix status, then inspect the environment with pix doctor. Command-line flags take precedence over project settings, then host settings and defaults. A project can further narrow host permissions in .pix.json.'
        ]
      ],
      code: 'pix --direct\npix --sandbox --writeback review\npix doctor'
    }
  ],
  resource: {
    label: ['阅读 Pix 源码', 'Browse the Pix source'],
    href: 'https://github.com/UTSUHO/pix'
  }
} satisfies ProjectRecord
