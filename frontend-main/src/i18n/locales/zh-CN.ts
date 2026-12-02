import { marketingZh } from './marketing';
import { architectureZh } from './architecture';
import { nightZh } from './night';
import { showcaseZh } from './showcase';
import { storiesZh } from './stories';
export default {
  stories: storiesZh,
  showcase: showcaseZh,
  night: nightZh,
  architecture: architectureZh,
  marketing: marketingZh,
  common: {
    login: '登录',
    tryNow: '立即尝试',
    running: '运行中',
    ready: '就绪',
    done: '完成',
    pending: '待确认',
    send: '发送',
    copyCode: '复制代码',
  },
  brand: {
    name: 'AI WorkMate',
    tagline: '企业 AI 工作入口',
    title: 'AI WorkMate - 企业 AI 工作入口',
    description: '面向企业团队的 AI Agent 官网与产品体验入口',
  },
  nav: {
    product: '产品',
    scenes: '场景',
    security: '安全',
    docs: '文档',
  },
  home: {
    hero: {
      eyebrow: 'ENTERPRISE AGENT OS',
      titleLine1: '让公司的每项工作，',
      titleLine2: '都能被智能体接手。',
      sub: 'AI WorkMate 为每个团队提供可治理的工作空间，让智能体读取知识、调用工具、遵循权限，并把过程和结果完整留痕。',
      productTour: '查看 Product Tour',
    },
    proof: {
      ssoLabel: 'SSO Ready',
      ssoValue: '权限同步',
      auditLabel: 'Audit Trail',
      auditValue: '全链路留痕',
      toolLabel: 'Tool Calling',
      toolValue: '工具白名单',
    },
    trust: {
      aria: '示例客户',
      items: ['星河银行', '海河运营', '量点科技', '明日智能', '北辰数据', 'Atlas Ops'],
    },
    metrics: {
      aria: '产品指标',
      items: [
        { value: '4.8x', label: '简报周期提速' },
        { value: '1.2万', label: '知识条目已索引' },
        { value: '38%', label: '人工交接减少' },
        { value: '99.9%', label: '审计链路覆盖' },
      ],
    },
    product: {
      eyebrow: 'Product Tour',
      title: '不止停留在聊天框里，而是接管真实流程。',
      desc: '从官网首屏建立价值认知，再用真实产品入口承接试用。销售、运营、客服、法务都能拥有自己的 Agent Workspace。',
      features: [
        { num: '01', title: '带权限的知识', desc: '连接制度、合同、工单和业务数据，同时保留原有访问控制。' },
        { num: '02', title: '工作流，不是提示词', desc: '把重复任务沉淀为带审批、工具和负责人的可复用流程。' },
        { num: '03', title: '可观测的执行', desc: '每一次智能体行动都有来源、状态、负责人和审计记录。' },
        { num: '04', title: '企业级推广', desc: '从一个部门试点，再把同一套运营方式扩展到全公司。' },
      ],
    },
    scenes: {
      eyebrow: '营销玩法',
      title: '把“预约 Demo”变成“立即尝试”。',
      desc: '让潜在客户不用等待销售联系，直接进入当前产品路径。官网通过稀缺席位、同步状态、演示窗口和真实入口完成转化闭环。',
      stackTitle: ['销售赋能', '法务审查', '客服运营', '管理层汇报'],
      stackDesc: '一键启动场景 Agent，生成材料、路由审批并留痕。',
      statusRunning: '运行中',
      statusReady: '就绪',
    },
    security: {
      eyebrow: 'Enterprise Control',
      title: '默认可治理，上线第一天就能用。',
      items: [
        { title: '按角色读取上下文', desc: '智能体只访问当前用户、团队或业务单元授权的数据。' },
        { title: '人工审批闸口', desc: '发送、写入系统、修改权限等高影响动作先进入确认。' },
        { title: '审计级记忆', desc: '输入、来源、工具调用、负责人和输出结果全链路留痕。' },
      ],
    },
    final: {
      eyebrow: 'AI WorkMate',
      title: '从一个想法，走到可运行流程。',
      desc: '现在就进入当前项目体验登录、鉴权和 SSE 流式聊天链路。后续可以继续承接知识库、Agent 模板市场和私有化部署介绍。',
    },
    workflows: {
      launch: {
        title: '智能体正在准备企业级发布方案',
        desc: '已读取客户关系记录、产品文档、价格规则和安全策略，下一步生成营销页面并把审批流转给法务与销售运营。',
        steps: ['读取知识库', '生成产品叙事', '检查权限策略', '准备交接材料'],
      },
      contract: {
        title: '智能体正在审查重点客户合同',
        desc: '自动对照标准政策、价格例外和数据处理要求，标记高风险条款并发起人工复核。',
        steps: ['解析合同条款', '比对政策规则', '生成风险摘要', '发起法务复核'],
      },
      support: {
        title: '智能体正在分诊高风险客服工单',
        desc: '聚类近期工单，识别重复问题、高价值客户风险，并推荐回复话术与升级路径。',
        steps: ['聚类近期工单', '识别高风险客户', '推荐处理话术', '同步客户成功'],
      },
      weekly: {
        title: '智能体正在生成本周经营简报',
        desc: '汇总销售、交付、客服和产品指标，整理成管理层可直接阅读的周报，并附带来源和负责人。',
        steps: ['汇总业务指标', '提炼异常信号', '生成管理摘要', '发送负责人确认'],
      },
    },
    window: {
      title: 'enterprise-agent-session',
      workflowsTitle: 'Agent Workflows',
      syncRunning: 'Running',
      syncSynced: 'Synced',
      workflowLabels: {
        launch: '销售赋能',
        contract: '合同审查',
        support: '客服运营',
        weekly: '周报生成',
      },
      promptRunning: '智能体正在调用工具、生成材料并等待审计记录...',
      promptIdle: '让 AI WorkMate 搭建 Launch Workspace...',
      run: 'Run',
    },
    agents: {
      cards: [
        { title: '研究智能体', desc: '查找客户背景、竞品信息和来源文档。', stat: '12 份文档' },
        { title: '销售智能体', desc: '起草触达内容、方案和交接记录。', stat: '3 个草稿' },
        { title: '运营智能体', desc: '把审批和交付任务变成可复用流程。', stat: '4 条流程' },
      ],
      tasks: ['收集来源', '起草输出', '请求复核'],
      taskReady: '已就绪',
      taskApproval: '人工审批',
    },
  },
  chat: {
    title: 'AI 对话',
    model: 'DeepSeek',
    statusOnline: '在线',
    statusReplying: '回复中...',
    emptyTitle: '开始和 AI 对话吧',
    emptyDesc: '我是你的企业 AI 助手，可以回答问题、编写代码、分析文档。选择一个示例，或直接输入消息开始。',
    suggestions: [
      '帮我写一个 Spring Boot 接口',
      '解释一下 RAG 是什么',
      '如何优化 SQL 查询性能？',
      '用 Python 写一个快速排序',
    ],
    placeholder: '输入消息，Shift+Enter 换行，Enter 发送',
    foot: 'AI WorkMate 可能产生不准确信息，请核实重要内容',
    avatarUser: '我',
    avatarAssistant: 'AI',
    sendFailed: '发送失败',
    requestFailed: '请求失败',
    streamUnavailable: 'AI 对话服务暂时不可用',
    cannotReadStream: '无法读取响应流',
    traceIdLabel: '追踪号',
  },
  sidebar: {
    newChat: '新对话',
    workspace: '工作区',
    items: {
      chat: 'AI 对话',
      knowledge: '知识库',
      agent: 'Agent',
      usage: '用量统计',
    },
    badgeSoon: '即将',
    logout: '退出登录',
  },
  theme: {
    toDay: '切换到日间模式',
    toNight: '切换到夜间模式',
  },
  language: {
    label: '语言',
    zhCN: '简体中文',
    enUS: 'English',
  },
};
