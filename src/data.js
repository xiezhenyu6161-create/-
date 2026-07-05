export const navItems = [
  { label: '首页', href: '#hero' },
  { label: '经历', href: '#experience' },
  { label: '项目', href: '#projects' },
  { label: '优势', href: '#strengths' },
  { label: '联系', href: '#contact' }
];

export const heroMetrics = [
  { value: '2年', label: '知识IP内容编导与AI辅助生产经验' },
  { value: '112条', label: '主导完成原创短视频' },
  { value: '+16.2万', label: '运营期间抖音粉丝增长' }
];

export const profileFacts = [
  { label: '现居', value: '上海·浦东新区' },
  { label: '年龄', value: '26岁' },
  { label: '身份', value: '党员' }
];

export const experienceMetrics = [
  { value: '33.4万', label: '运营账号抖音粉丝规模' },
  { value: '112条', label: '原创短视频完整交付' },
  { value: '136条', label: '长视频切片参与及复核' },
  { value: '约3倍', label: '竞品资料整理效率提升' }
];

export const experiences = [
  {
    type: '工作经历',
    period: '2024.07—2026.05',
    title: '上海黄豆网络科技有限公司',
    role: 'AI内容运营编导',
    description:
      '负责知识IP「帆书李蕾讲经典」的短视频编导与AI辅助内容生产，围绕人文社科、经典阅读、亲密关系、女性成长与个人成长完成内容闭环。',
    details: [
      '主导112条原创短视频，参与完成及复核136条讲书、访谈、演讲及直播切片',
      '覆盖选题、资料检索、脚本、拍摄、剪辑、多平台分发和数据复盘',
      '抖音粉丝由17.2万增长至33.4万，月均私域加群线索由50+提升至100+'
    ]
  },
  {
    type: '实习经历',
    period: '2024.03—2024.05',
    title: '分众传媒',
    role: '商业IP视频剪辑实习生',
    description:
      '服务「分众江南春」商业IP账号，围绕品牌营销、创业经营与企业管理内容完成口播短视频剪辑和基础视觉包装。',
    details: [
      '调整口播节奏、删减无效停顿并优化信息密度',
      '完成字幕、包装和基础视觉呈现',
      '参与商业案例、品牌营销和创业经营方向的选题讨论'
    ]
  },
  {
    type: '教学与分享',
    period: '2024—2025',
    title: '上海电机学院',
    role: '外聘教师／AI行业分享',
    description:
      '2025年上半年担任半学期外聘教师，教授Unity基础知识；2024年7月至今在校完成4次AI行业分享。',
    details: [
      '面向学生讲解Unity基础与数字媒体实践',
      '分享AI内容生产、视觉工具与行业应用',
      '具备把复杂工具转化为清晰教学内容的能力'
    ]
  },
  {
    type: '教育背景',
    period: '2020.09—2024.06',
    title: '上海电机学院',
    role: '数字媒体艺术／本科',
    description:
      '具备视频、视觉与数字媒体基础，连续两年获得博学奖学金二等奖，并获得全国大学生广告艺术大赛二等奖。',
    details: [
      '2021—2022年博学奖学金二等奖',
      '2022—2023年博学奖学金二等奖',
      '2023年全国大学生广告艺术大赛二等奖'
    ]
  }
];

export const projects = [
  {
    number: '01',
    tag: '内容增长',
    title: '知识IP内容生产与账号增长',
    summary:
      '主导完成112条原创短视频，从选题、脚本、拍摄、剪辑到发布复盘形成完整闭环；同时参与完成及复核136条讲书、访谈、演讲与直播切片。',
    metrics: [
      { value: '17.2万→33.4万', label: '抖音粉丝规模' },
      { value: '+16.2万', label: '运营期间增长' },
      { value: '50+→100+', label: '月均私域加群线索' }
    ],
    highlights: [
      '围绕人文社科、亲密关系、女性成长和个人成长策划内容',
      '根据抖音、小红书和视频号的用户语境调整标题、封面与开头节奏',
      '爆款原创内容点赞18741、收藏9824、分享3700'
    ],
    image: '/images/projects/01-content-growth.webp',
    imageAlt: '谢振宇参与知识IP视频拍摄与现场执行的工作照片',
    evidence: '拍摄现场与内容生产实证'
  },
  {
    number: '02',
    tag: 'AI竞品研究',
    title: 'AI竞品研究工作流',
    summary:
      '搭建同赛道高数据内容样本库，用Codex自制插件配合扣子工作流完成逐字稿提取、结构拆解和关键词聚类，再由人工判断可迁移的选题逻辑与脚本结构。',
    metrics: [
      { value: '1—2天→约半天', label: '单次资料整理时间' },
      { value: '约3倍', label: '处理效率提升' },
      { value: '持续沉淀', label: '选题库与结构参考' }
    ],
    highlights: [
      '自动提取同赛道作品逐字稿、互动数据和高赞评论',
      '聚类情绪入口、开头冲突、关键词与脚本结构',
      '由人工完成迁移判断，避免把高数据内容机械照搬'
    ],
    image: '/images/projects/02-ai-research-workflow.webp',
    imageAlt: 'Codex插件、扣子工作流与竞品内容样本库的组合截图',
    evidence: '插件、自动化流程与样本库实证'
  },
  {
    number: '03',
    tag: 'IP表达',
    title: 'AI辅助IP口吻校准',
    summary:
      '基于IP历史视频、讲书内容和过往脚本，整理观点库、常用表达、语气风格和价值判断标准，用于脚本初稿的口吻审核与改写。',
    metrics: [
      { value: '2—3次→1次', label: '常规对稿轮次' },
      { value: '50%—67%', label: '沟通成本降低' },
      { value: '方法库', label: '表达标准持续复用' }
    ],
    highlights: [
      '把IP的观点、表达习惯与价值判断沉淀为可调用规则',
      '用于AI初稿审核和人工改写，而不是直接替代IP本人',
      '提升脚本一次通过率并减少重复沟通'
    ],
    image: '/images/projects/03-ip-tone-calibration.webp',
    imageAlt: 'IP助理方法库与多IP内容Skill的组合截图',
    evidence: '方法库与内容Skill实证'
  },
  {
    number: '04',
    tag: 'AI内容交付',
    title: 'AI数字人内容交付',
    summary:
      '针对临时补拍、镜头缺失和交付周期紧张，搭建“IP本人录音＋AI画面生成＋后期剪辑”的补拍流程，降低重复拍摄对服装、妆发与场景的依赖。',
    metrics: [
      { value: '约1—2小时', label: '单次准备成本节省' },
      { value: '30—40条', label: '结尾引导话术素材' },
      { value: '可复用', label: '数字人补拍流程' }
    ],
    highlights: [
      '使用TTS2、ComfyUI等工具完成AI画面与语音素材生产',
      '为讲书视频批量制作不同话术的结尾关注引导素材',
      '在不具备重拍条件时保障内容按期交付'
    ],
    image: '/images/projects/04-ai-digital-human.webp',
    imageAlt: 'AI数字人工作流界面与最终短视频画面的组合截图',
    evidence: '数字人工作流与交付结果实证'
  }
];

export const strengths = [
  {
    number: '01',
    title: '内容闭环',
    text: '能独立推进选题、脚本、拍摄、剪辑、发布与复盘，让内容从想法真正走到上线。',
    meta: '选题／脚本／拍摄／剪辑／复盘'
  },
  {
    number: '02',
    title: '选题判断',
    text: '综合议题争议度、用户情绪、IP观点适配度和平台传播性判断什么值得做。',
    meta: '争议度／情绪浓度／平台传播'
  },
  {
    number: '03',
    title: 'IP口吻校准',
    text: '从历史内容提炼观点、语气和表达尺度，让AI初稿更接近IP本人。',
    meta: '观点库／常用表达／价值判断'
  },
  {
    number: '04',
    title: 'AI工作流',
    text: '会把Codex、扣子、ComfyUI等工具接进真实业务，并用人工判断把控结果。',
    meta: '竞品研究／自动提取／数字人'
  },
  {
    number: '05',
    title: '二次编导',
    text: '从讲书、访谈、演讲和直播中筛选高密度观点、故事、冲突与金句片段。',
    meta: '逐字稿／观点密度／故事完整度'
  },
  {
    number: '06',
    title: '拍摄交付',
    text: '具备现场拍摄、剪辑包装和直播协同经验，也能处理补拍与紧急交付。',
    meta: '现场执行／后期包装／应急交付'
  }
];

export const toolGroups = [
  {
    label: 'AI内容生产',
    value: 'Codex、Claude Code、ChatGPT、DeepSeek、扣子工作流'
  },
  {
    label: 'AI视觉与后期',
    value: 'ComfyUI、Stable Diffusion、可灵、即梦Seedance 2.0、TTS2、Fish Audio、飞影'
  },
  {
    label: '视频与视觉',
    value: 'PR、剪映、PS、AE、RunningHub无线画布、百度一镜'
  },
  {
    label: '自研工具',
    value: '抖音排序插件、IP助理拍摄助手APP'
  }
];

export const contacts = [
  {
    label: '电话',
    value: '13062619706',
    href: 'tel:13062619706',
    external: false
  },
  {
    label: '邮箱',
    value: '2151785434@qq.com',
    href: 'mailto:2151785434@qq.com',
    external: false
  }
];
