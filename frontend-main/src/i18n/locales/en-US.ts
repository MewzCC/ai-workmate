import { marketingEn } from './marketing';
import { architectureEn } from './architecture';
import { nightEn } from './night';
import { showcaseEn } from './showcase';
import { storiesEn } from './stories';
export default {
  stories: storiesEn,
  showcase: showcaseEn,
  night: nightEn,
  architecture: architectureEn,
  marketing: marketingEn,
  common: {
    login: 'Sign in',
    tryNow: 'Try now',
    running: 'Running',
    ready: 'Ready',
    done: 'Done',
    pending: 'Pending review',
    send: 'Send',
    copyCode: 'Copy code',
  },
  brand: {
    name: 'AI WorkMate',
    tagline: 'Enterprise AI workspace',
    title: 'AI WorkMate - Enterprise AI workspace',
    description: 'AI Agent website and product experience portal for enterprise teams',
  },
  nav: {
    product: 'Product',
    scenes: 'Scenes',
    security: 'Security',
    docs: 'Docs',
  },
  home: {
    hero: {
      eyebrow: 'ENTERPRISE AGENT OS',
      titleLine1: 'Let every piece of work',
      titleLine2: 'be taken over by an agent.',
      sub: 'AI WorkMate provides a governable workspace for every team, letting agents read knowledge, call tools, follow permissions, and keep a complete trail of process and results.',
      productTour: 'View Product Tour',
    },
    proof: {
      ssoLabel: 'SSO Ready',
      ssoValue: 'Permission sync',
      auditLabel: 'Audit Trail',
      auditValue: 'Full-chain trail',
      toolLabel: 'Tool Calling',
      toolValue: 'Tool allowlist',
    },
    trust: {
      aria: 'Sample customers',
      items: ['Galaxy Bank', 'Haihe Ops', 'Point Tech', 'Mingri AI', 'Polaris Data', 'Atlas Ops'],
    },
    metrics: {
      aria: 'Product metrics',
      items: [
        { value: '4.8x', label: 'Faster briefing cycle' },
        { value: '12k', label: 'Knowledge entries indexed' },
        { value: '38%', label: 'Fewer manual handoffs' },
        { value: '99.9%', label: 'Audit trail coverage' },
      ],
    },
    product: {
      eyebrow: 'Product Tour',
      title: 'Beyond a chat box — taking over real workflows.',
      desc: 'Build value awareness on the landing page, then onboard trials through a real product entry. Sales, ops, support, and legal can each have their own Agent Workspace.',
      features: [
        { num: '01', title: 'Permissioned knowledge', desc: 'Connect policies, contracts, tickets, and business data while preserving existing access control.' },
        { num: '02', title: 'Workflows, not prompts', desc: 'Turn repetitive tasks into reusable flows with approvals, tools, and owners.' },
        { num: '03', title: 'Observable execution', desc: 'Every agent action has a source, status, owner, and audit record.' },
        { num: '04', title: 'Enterprise rollout', desc: 'Pilot in one team, then extend the same operating model across the company.' },
      ],
    },
    scenes: {
      eyebrow: 'Marketing play',
      title: 'Turn “Book a demo” into “Try now”.',
      desc: 'Let prospects enter the product instantly without waiting for sales. The site completes the conversion loop with limited seats, live status, a demo window, and a real entry point.',
      stackTitle: ['Sales enablement', 'Legal review', 'Support ops', 'Management reporting'],
      stackDesc: 'Launch a scene agent in one click to generate materials, route approvals, and leave a trail.',
      statusRunning: 'Running',
      statusReady: 'Ready',
    },
    security: {
      eyebrow: 'Enterprise Control',
      title: 'Governable by default, ready on day one.',
      items: [
        { title: 'Role-based context', desc: 'Agents only access data authorized for the current user, team, or business unit.' },
        { title: 'Human approval gates', desc: 'High-impact actions like sending, system writes, and permission changes require confirmation first.' },
        { title: 'Audit-grade memory', desc: 'Inputs, sources, tool calls, owners, and outputs are kept as a full-chain trail.' },
      ],
    },
    final: {
      eyebrow: 'AI WorkMate',
      title: 'From an idea to a running workflow.',
      desc: 'Experience login, auth, and SSE streaming chat right now. The same entry can later host knowledge bases, an agent template marketplace, and private deployment guides.',
    },
    workflows: {
      launch: {
        title: 'Agent is preparing an enterprise launch plan',
        desc: 'Read CRM records, product docs, pricing rules, and security policies; next it generates marketing pages and routes approval to legal and sales ops.',
        steps: ['Read knowledge base', 'Generate product narrative', 'Check permission policies', 'Prepare handoff materials'],
      },
      contract: {
        title: 'Agent is reviewing a key customer contract',
        desc: 'Automatically compares against standard policies, pricing exceptions, and data-handling requirements, flagging high-risk clauses and triggering manual review.',
        steps: ['Parse contract clauses', 'Compare policy rules', 'Generate risk summary', 'Trigger legal review'],
      },
      support: {
        title: 'Agent is triaging high-risk support tickets',
        desc: 'Clusters recent tickets, identifies duplicate issues and high-value customer risk, and recommends reply scripts and escalation paths.',
        steps: ['Cluster recent tickets', 'Identify high-risk customers', 'Recommend reply scripts', 'Sync with customer success'],
      },
      weekly: {
        title: 'Agent is generating this week’s business briefing',
        desc: 'Aggregates sales, delivery, support, and product metrics into a management-ready weekly report with sources and owners attached.',
        steps: ['Aggregate business metrics', 'Surface anomaly signals', 'Generate management summary', 'Send to owners for confirmation'],
      },
    },
    window: {
      title: 'enterprise-agent-session',
      workflowsTitle: 'Agent Workflows',
      syncRunning: 'Running',
      syncSynced: 'Synced',
      workflowLabels: {
        launch: 'Sales enablement',
        contract: 'Contract review',
        support: 'Support ops',
        weekly: 'Weekly report',
      },
      promptRunning: 'Agent is calling tools, generating materials, and waiting for audit records...',
      promptIdle: 'Let AI WorkMate build a Launch Workspace...',
      run: 'Run',
    },
    agents: {
      cards: [
        { title: 'Research agent', desc: 'Find customer background, competitor info, and source documents.', stat: '12 docs' },
        { title: 'Sales agent', desc: 'Draft outreach content, proposals, and handoff notes.', stat: '3 drafts' },
        { title: 'Operations agent', desc: 'Turn approval and delivery tasks into reusable flows.', stat: '4 flows' },
      ],
      tasks: ['Collect sources', 'Draft output', 'Request review'],
      taskReady: 'Ready',
      taskApproval: 'Manual approval',
    },
  },
  chat: {
    title: 'AI chat',
    model: 'DeepSeek',
    statusOnline: 'Online',
    statusReplying: 'Replying...',
    emptyTitle: 'Start chatting with AI',
    emptyDesc: 'I’m your enterprise AI assistant — I can answer questions, write code, and analyze documents. Pick a sample or type a message to begin.',
    suggestions: [
      'Write a Spring Boot endpoint for me',
      'Explain what RAG is',
      'How do I optimize SQL query performance?',
      'Write a quicksort in Python',
    ],
    placeholder: 'Type a message, Shift+Enter for newline, Enter to send',
    foot: 'AI WorkMate may produce inaccurate information. Please verify important content.',
    avatarUser: 'Me',
    avatarAssistant: 'AI',
    sendFailed: 'Send failed',
    requestFailed: 'Request failed',
    streamUnavailable: 'AI chat service is temporarily unavailable',
    cannotReadStream: 'Cannot read response stream',
    traceIdLabel: 'trace id',
  },
  sidebar: {
    newChat: 'New chat',
    workspace: 'Workspace',
    items: {
      chat: 'AI chat',
      knowledge: 'Knowledge base',
      agent: 'Agent',
      usage: 'Usage',
    },
    badgeSoon: 'Soon',
    logout: 'Sign out',
  },
  theme: {
    toDay: 'Switch to day mode',
    toNight: 'Switch to night mode',
  },
  language: {
    label: 'Language',
    zhCN: '简体中文',
    enUS: 'English',
  },
};
