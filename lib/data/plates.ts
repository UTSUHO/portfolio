import type { Copy } from '../locale'

// A plate has three callouts. Overview and detail views use the same order.
export type Callouts = readonly [Copy, Copy, Copy]
export const callouts: Record<string, Callouts> = {
  '11': [
    ['上端面', 'Top face'],
    ['筒身', 'Barrel'],
    ['底座', 'Flange']
  ],
  '14': [
    ['工作台', 'Workbench'],
    ['实例连接', 'Connection'],
    ['智能体容器', 'Agent container']
  ],
  pix: [
    ['同步文件', 'File sync'],
    ['直接运行', 'WSL shell'],
    ['容器沙箱', 'Sandbox']
  ],
  '15': [
    ['容器入口', 'Gateway'],
    ['请求转发', 'Requests'],
    ['流式回传', 'Reply stream']
  ],
  '12': [
    ['STEP 模型', 'STEP model'],
    ['几何拓扑', 'Topology'],
    ['特征验证', 'Verification']
  ],
  '13': [
    ['资源概览', 'Overview'],
    ['计算节点', 'Compute nodes'],
    ['操作面板', 'Controls']
  ],
  '10': [
    ['训练作业', 'Training job'],
    ['运行指标', 'Metrics'],
    ['推理服务', 'Inference']
  ],
  '09': [
    ['信息报送', 'Reports'],
    ['数据展示', 'Data views'],
    ['图形渲染', 'Graphics']
  ],
  '08': [
    ['桌面程序', 'GTK client'],
    ['交叉编译', 'Cross-build'],
    ['目标系统', 'Targets']
  ],
  '06': [
    ['路由配置', 'Routes'],
    ['代码生成', 'Scaffolding'],
    ['接口文档', 'API reference']
  ]
}
