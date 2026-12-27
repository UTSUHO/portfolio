# 网站内容维护

- 收到整理日记或发布笔记的任务时，先读 [日记整理规则](./docs/agent/diary-to-notes.md)。作者提供普通 Markdown。按要求将指定稿件整理成 `lib/data/notebook/<slug>.ts`，公开清单在 `lib/data/notes.ts`。保留未指定的日记和本地原稿。
- 工作室的项目展示由 [作品数据](./lib/data/works.ts) 与 [展示组件](./app/_works/WorkPage.tsx) 维护。资料库的详细档案由 [档案清单](./lib/data/library.ts) 与 [档案正文](./lib/data/records) 单独维护。新增作品时根据可供查阅的材料决定是否另建档案。
- 本地使用 4070 上的 Next.js 开发服务，优先复用已运行的实例。构建检查无需启动生产预览。参见 [运行与检查](./README.md)。
