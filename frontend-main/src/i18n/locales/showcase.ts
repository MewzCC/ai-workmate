export const showcaseZh = {
  nav: 'OA 实景', back: '返回官网', label: 'AI WorkMate · 工作实景',
  title: '工作的每一面，\n都在同一个空间。', introduction: '拖动探索 OA 的真实运行界面。点击一张画面，看清它如何承接团队的日常工作。',
  count: '{{count}} 组界面实拍', captured: 'OA 界面实拍', infinite: '无限漫游', list: '平铺查看',
  filter: '按 OA 场景筛选', all: '全部场景', loading: '正在展开工作实景…',
  hint: '向任意方向拖动 · 点击画面查看详情', staticHint: '点击画面，查看完整截图与对应的工作入口',
  unavailable: '当前设备无法展示 3D 网格，已切换为可访问的平铺视图。',
  provenance: '截图来自 2026-11-04 隔离演示环境，保留原始界面语言；示例数据不代表真实业务成效。',
  openPreview: '打开 OA 场景详情', close: '关闭场景详情', openOa: '进入对应 OA 页面',
  imageAlt: '{{title}}的原始 OA 运行截图', permissionNote: '进入 OA 后需登录，页面访问及操作由服务端实时权限控制。',
  items: {
    dashboard: { title: '企业驾驶舱', category: '工作总览', description: '把本人待办、申请、消息与业务趋势放在一个工作入口，先看清重点，再进入具体任务。', details: ['查看当前身份可访问的工作摘要', '从待办、申请和消息进入后续处理', '通过业务趋势与模块分布理解工作状态'], source: '截图来源：隔离测试库中的合成待办与通知，通过真实聚合接口读取。' },
    workspace: { title: 'AI 工作空间', category: 'AI 协作', description: '通过独立会话侧栏、消息阅读区与底部输入器，把对话、上下文和受控 OA 操作连接起来。', details: ['组织会话与消息，接续已有讨论', '在对话与 OA 操作入口之间选择工作方式', '操作权限、确认与执行结果由后端控制'], source: '截图来源：隔离测试库中的示例会话；画面中的消息由夹具写入，未调用模型或执行业务。' },
    assets: { title: '资产台账', category: '资产管理', description: '在统一业务列表中搜索资产、筛选状态并查看可用操作，为资产日常管理提供清楚的起点。', details: ['在搜索与筛选中定位需要关注的资产', '通过表格查看资产状态与业务字段', '从权限允许的操作进入后续流程'], source: '截图来源：隔离测试库中的三条合成演示资产，由真实认证接口读取。' },
    observability: { title: '平台观测', category: '运行观测', description: '查看调用流量、成功率、耗时和异常分布，在真实的运行指标中了解平台状态。', details: ['结合指标卡片查看运行概况', '通过 ECharts 图表观察调用与异常趋势', '切换图表类型，调整看板展示方式'], source: '截图来源：隔离环境读取请求产生的运行记录与聚合指标，不是生产性能报告。' },
  },
};

export const showcaseEn = {
  nav: 'OA in action', back: 'Back to home', label: 'AI WorkMate · Work in view',
  title: 'Every side of work.\nOne shared space.', introduction: 'Drag to explore actual OA interfaces. Open a screen to see how it supports everyday work.',
  count: '{{count}} captured interfaces', captured: 'Captured OA interface', infinite: 'Infinite view', list: 'Browse as cards',
  filter: 'Filter OA scenarios', all: 'All scenarios', loading: 'Opening the work gallery…',
  hint: 'Drag in any direction · Select a screen to explore', staticHint: 'Select a screen for the full capture and its OA entry point',
  unavailable: 'The 3D grid is unavailable on this device. An accessible card view is shown instead.',
  provenance: 'Captured in an isolated demo environment on 2026-11-04. Original interface language is retained; sample data is not evidence of business results.',
  openPreview: 'Open OA scenario details', close: 'Close scenario details', openOa: 'Open this OA page',
  imageAlt: 'Original running OA capture of {{title}}', permissionNote: 'OA requires sign-in. The server checks current permissions for every page and action.',
  items: {
    dashboard: { title: 'Enterprise dashboard', category: 'Work overview', description: 'Bring your tasks, requests, messages and business trends into one entry point. See what matters before opening the next task.', details: ['Review work summaries available to the current identity', 'Continue into tasks, requests and messages', 'Understand activity through trends and module distribution'], source: 'Source: synthetic tasks and notifications in an isolated test database, read through real aggregation APIs.' },
    workspace: { title: 'AI workspace', category: 'AI collaboration', description: 'Connect conversations, context and controlled OA actions through a dedicated conversation sidebar, reading area and composer.', details: ['Organize conversations and continue earlier discussions', 'Choose between chat and OA action entry points', 'Keep authorization, confirmation and results under server control'], source: 'Source: a fixture-written conversation in an isolated test database. The example did not call a model or execute a business action.' },
    assets: { title: 'Asset ledger', category: 'Asset management', description: 'Search assets, filter by status and inspect available actions in a consistent business list.', details: ['Find assets through search and filters', 'Review status and business fields in the table', 'Continue into actions allowed by current permissions'], source: 'Source: three synthetic demo assets in an isolated test database, read through real authenticated APIs.' },
    observability: { title: 'Platform observability', category: 'Operations', description: 'Understand platform activity through request volume, success rates, latency and error distributions.', details: ['Review runtime indicators', 'Explore request and error trends with ECharts', 'Change chart types and arrange the dashboard'], source: 'Source: actual read requests and aggregated runtime records in the isolated screenshot environment, not a production performance report.' },
  },
};
