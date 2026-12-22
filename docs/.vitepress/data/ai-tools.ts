export interface AiToolItem {
  id: string
  name: string
  category: '对话与搜索' | 'AI 编程与 Agent' | '图像设计' | '视频与音频'
  logo: string
  officialUrl: string
  summary: string
  networkTip: string
}

export const AI_TOOL_CATEGORIES = [
  '全部',
  '对话与搜索',
  'AI 编程与 Agent',
  '图像设计',
  '视频与音频'
] as const

export const AI_TOOLS: AiToolItem[] = [
  { id: 'chatgpt', name: 'ChatGPT', category: '对话与搜索', logo: '/images/ai/chatgpt.svg', officialUrl: 'https://chatgpt.com/', summary: 'OpenAI 通用对话与推理模型平台，覆盖写作、代码、数据分析与多模态交互。', networkTip: '建议固定使用受支持地区的低风险出口 IP，避免频繁切换导致登录验证。' },
  { id: 'claude', name: 'Claude', category: '对话与搜索', logo: '/images/ai/claude.svg', officialUrl: 'https://claude.ai/', summary: 'Anthropic 出品的长上下文分析与编程助手，对风控与地区一致性的要求较严。', networkTip: '固定单一地区节点并确保浏览器语言/时区稳定。' },
  { id: 'gemini', name: 'Gemini', category: '对话与搜索', logo: '/images/ai/gemini.svg', officialUrl: 'https://gemini.google.com/', summary: 'Google 多模态 AI 助手，深度联动 Google 搜索与办公生态。', networkTip: '保持与 Google 账号常用地区相匹配的出口节点。' },
  { id: 'deepseek', name: 'DeepSeek', category: '对话与搜索', logo: '/images/ai/deepseek.svg', officialUrl: 'https://www.deepseek.com/', summary: '开源与 API 生态活跃的中文/英文推理大模型平台。', networkTip: '国内直连通常可达，跨区域调用海外 API 时注意分流规则。' },
  { id: 'grok', name: 'Grok', category: '对话与搜索', logo: '/images/ai/grok.svg', officialUrl: 'https://grok.com/', summary: 'xAI 实时信息对话模型，结合 X 平台实时动态。', networkTip: '需在支持区域节点下访问。' },
  { id: 'qwen', name: 'Qwen (通义千问)', category: '对话与搜索', logo: '/images/ai/qwen.svg', officialUrl: 'https://chat.qwen.ai/', summary: '阿里开源与多模态大模型家族，中文任务表现均衡。', networkTip: '国内站点建议走直连规则以降低延迟。' },
  { id: 'kimi', name: 'Kimi', category: '对话与搜索', logo: '/images/ai/kimi.svg', officialUrl: 'https://kimi.moonshot.cn/', summary: '长文本阅读与文档总结工具，适合中文资料检索。', networkTip: '建议加入客户端直连白名单。' },
  { id: 'perplexity', name: 'Perplexity', category: '对话与搜索', logo: '/images/ai/perplexity.svg', officialUrl: 'https://www.perplexity.ai/', summary: '带实时引用来源的 AI 搜索引擎，适合快速核查资料。', networkTip: '若遇到 Cloudflare 验证，尝试切换常用地区节点。' },
  { id: 'poe', name: 'Poe', category: '对话与搜索', logo: '/images/ai/poe.svg', officialUrl: 'https://poe.com/', summary: '聚合多种主流大模型的对话入口，方便横向对比回答。', networkTip: '需稳定海外出口访问。' },
  { id: 'manus', name: 'Manus', category: '对话与搜索', logo: '/images/ai/manus.svg', officialUrl: 'https://manus.im/', summary: '面向多步骤任务执行的通用 AI Agent 平台。', networkTip: '长任务执行期间尽量保持线路稳定不频繁切换。' },
  { id: 'genspark', name: 'Genspark', category: '对话与搜索', logo: '/images/ai/genspark.svg', officialUrl: 'https://www.genspark.ai/', summary: '结构化专题页面生成的 AI 搜索与研究工具。', networkTip: '常规海外节点即可访问。' },
  { id: 'notion-ai', name: 'Notion AI', category: '对话与搜索', logo: '/images/ai/notion-ai.svg', officialUrl: 'https://www.notion.so/', summary: '嵌入知识库与协作文档的 AI 写作与摘要能力。', networkTip: '同步图片与实时协作建议使用低丢包线路。' },

  { id: 'claude-code', name: 'Claude Code', category: 'AI 编程与 Agent', logo: '/images/ai/claude-code.svg', officialUrl: 'https://docs.anthropic.com/en/docs/claude-code', summary: '运行在终端中的代理式编程工具，支持代码库理解与命令执行。', networkTip: '终端需配置 HTTP_PROXY / TUN 模式，确保 CLI 流量走代理。' },
  { id: 'openai-codex', name: 'OpenAI Codex CLI', category: 'AI 编程与 Agent', logo: '/images/ai/openai-codex.svg', officialUrl: 'https://github.com/openai/codex', summary: 'OpenAI 终端编程代理，适合本地仓库修改与自动化任务。', networkTip: '建议使用 Clash TUN 模式或为终端设置环境变量。' },
  { id: 'gemini-cli', name: 'Gemini CLI', category: 'AI 编程与 Agent', logo: '/images/ai/gemini-cli.svg', officialUrl: 'https://github.com/google-gemini/gemini-cli', summary: 'Google 开源终端 AI 命令行助手。', networkTip: '注意代理端口与 OAuth 回调地址配置。' },
  { id: 'cursor', name: 'Cursor', category: 'AI 编程与 Agent', logo: '/images/ai/cursor.svg', officialUrl: 'https://www.cursor.com/', summary: '基于 VS Code 打造的 AI 代码编辑器，支持多文件编辑与 Tab 补全。', networkTip: '长流式补全对延迟与丢包较敏感，建议优先低延迟节点。' },
  { id: 'windsurf', name: 'Windsurf', category: 'AI 编程与 Agent', logo: '/images/ai/windsurf.svg', officialUrl: 'https://windsurf.com/', summary: '面向 Agentic 开发流程的 AI IDE。', networkTip: '启用系统代理或 TUN 确保扩展后端直达。' },
  { id: 'github-copilot', name: 'GitHub Copilot', category: 'AI 编程与 Agent', logo: '/images/ai/github-copilot.svg', officialUrl: 'https://github.com/features/copilot', summary: '深度集成 GitHub 与主流 IDE 的代码补全与对话工具。', networkTip: '需要稳定访问 GitHub 与 Copilot API 域名。' },
  { id: 'antigravity', name: 'Antigravity', category: 'AI 编程与 Agent', logo: '/images/ai/antigravity.svg', officialUrl: 'https://antigravity.google/', summary: '面向多步骤工程构建的代理式开发工作环境。', networkTip: '建议保持系统代理或 TUN 模式稳定。' },
  { id: 'cline', name: 'Cline', category: 'AI 编程与 Agent', logo: '/images/ai/cline.svg', officialUrl: 'https://cline.bot/', summary: 'VS Code 开源自主编程插件，支持接入多种模型 API。', networkTip: '按所接模型 API 服务商地区配置分流规则。' },
  { id: 'roo-code', name: 'Roo Code', category: 'AI 编程与 Agent', logo: '/images/ai/roo-code.svg', officialUrl: 'https://roocode.com/', summary: '支持多模式角色协作的开源 VS Code AI 编程扩展。', networkTip: '国内 API 走直连，海外 API 走代理规则。' },
  { id: 'opencode', name: 'OpenCode', category: 'AI 编程与 Agent', logo: '/images/ai/opencode.svg', officialUrl: 'https://opencode.ai/', summary: '开源终端 AI 编程代理工具。', networkTip: '终端环境变量需指向本地客户端代理端口。' },
  { id: 'aider', name: 'Aider', category: 'AI 编程与 Agent', logo: '/images/ai/aider.svg', officialUrl: 'https://aider.chat/', summary: '基于 Git 的命令行结对编程助手。', networkTip: 'Python CLI 需确认 HTTPS_PROXY 环境变量生效。' },

  { id: 'midjourney', name: 'Midjourney', category: '图像设计', logo: '/images/ai/midjourney.svg', officialUrl: 'https://www.midjourney.com/', summary: '高质量图像生成平台，支持网页端与社区工作流。', networkTip: '大图加载较多，关注月度流量消耗与下载稳定性。' },
  { id: 'dalle', name: 'DALL·E', category: '图像设计', logo: '/images/ai/dalle.svg', officialUrl: 'https://openai.com/dall-e-3', summary: 'OpenAI 图像生成模型，已深度集成至 ChatGPT。', networkTip: '同 ChatGPT 网络环境要求。' },
  { id: 'ideogram', name: 'Ideogram', category: '图像设计', logo: '/images/ai/ideogram.svg', officialUrl: 'https://ideogram.ai/', summary: '以文字渲染准确性见长的 AI 海报与设计生成工具。', networkTip: '海外稳定出口即可正常使用。' },
  { id: 'krea', name: 'Krea', category: '图像设计', logo: '/images/ai/krea.svg', officialUrl: 'https://www.krea.ai/', summary: '实时图像生成与画质增强设计工作台。', networkTip: '实时预览交互对节点延迟较敏感。' },
  { id: 'magnific-ai', name: 'Magnific AI', category: '图像设计', logo: '/images/ai/magnific-ai.svg', officialUrl: 'https://magnific.ai/', summary: 'AI 高清放大与细节增强工具。', networkTip: '上传与下载高分辨率图片建议预留充足流量。' },
  { id: 'photoroom', name: 'Photoroom', category: '图像设计', logo: '/images/ai/photoroom.svg', officialUrl: 'https://www.photoroom.com/', summary: '电商主图与抠图合成 AI 设计工具。', networkTip: '常规海外出口可流畅使用。' },
  { id: 'novelai', name: 'NovelAI', category: '图像设计', logo: '/images/ai/novelai.svg', officialUrl: 'https://novelai.net/', summary: '二次元插画生成与故事辅助创作平台。', networkTip: '部分地区对日本/美国节点响应更稳定。' },

  { id: 'sora', name: 'Sora', category: '视频与音频', logo: '/images/ai/sora.svg', officialUrl: 'https://sora.com/', summary: 'OpenAI 视频生成平台，适合概念视频与分镜创作。', networkTip: '视频预览流量较大，注意月度套餐 GB 余量。' },
  { id: 'runway', name: 'Runway', category: '视频与音频', logo: '/images/ai/runway.svg', officialUrl: 'https://runwayml.com/', summary: '专业 AI 视频生成与后期编辑套件。', networkTip: '上传素材与导出成片需要较高带宽稳定性。' },
  { id: 'kling', name: 'Kling (可灵)', category: '视频与音频', logo: '/images/ai/kling.svg', officialUrl: 'https://klingai.com/', summary: '支持高质量动态视频生成的创作平台。', networkTip: '国际版走代理，国内版走直连。' },
  { id: 'pika', name: 'Pika', category: '视频与音频', logo: '/images/ai/pika.svg', officialUrl: 'https://pika.art/', summary: '面向短视频创意的 AI 生成工具。', networkTip: '建议保持稳定出口节点减少任务超时。' },
  { id: 'suno', name: 'Suno', category: '视频与音频', logo: '/images/ai/suno.svg', officialUrl: 'https://suno.com/', summary: '文本生成完整编曲与人声的 AI 音乐创作平台。', networkTip: '试听与下载音频需要稳定的海外节点连接。' },
  { id: 'elevenlabs', name: 'ElevenLabs', category: '视频与音频', logo: '/images/ai/elevenlabs.svg', officialUrl: 'https://elevenlabs.io/', summary: '多语言语音合成与克隆平台，广泛用于播客与配音。', networkTip: '高频调用 API 时注意分流与连接稳定性。' }
]
