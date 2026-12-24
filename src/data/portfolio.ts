/**
 * 全站个人资料与作品数据（唯一数据源）
 * 换 GitHub 账号 / 部署新站点时，只需要改这里和 astro.config.mjs。
 *
 * 脱敏约定：
 * - 客户名称统一以行业描述代替，不出现具体单位、对接厂商与合同数据；
 * - 不出现收入、利润率、人日、并发压测值等商业与履约明细，仅保留工程规模（资源类型数、发版阶段、报表数量）与定性结果；
 * - 时间精确到年，不出现具体上线日期。
 */

export const site = {
    name: "马钰",
    latin: "Fkem Zire",
    role: "产品研发经理",
    roleEn: "Product & R&D Manager",
    email: "fkemzi@gmail.com",
    location: "合肥 · 支持远程",
    status: "开放新机会",
    // GitHub 主页，页脚据此显示 GitHub 链接
    github: "https://github.com/fkemzi",
    // 用于页脚年份与版权
    edition: "2026",
};

export const hero = {
    kickerLeft: "个人作品集 / PORTFOLIO 2026",
    kickerRight: "合肥 · 支持远程 · 开放新机会",
    headlineTop: "做云与 AI 产品，",
    headlineBottomLead: "也负责",
    headlineAccent: "按期交付",
    headlineTail: "。",
    // 允许内联 <span class="hl-*"> 高亮关键词（首页用 set:html 渲染）
    intro:
        '我是马钰，产品研发经理，十年 IT 行业经验。2024 至 2026 年在上海佑瞻负责 <span class="hl-blue">CMP 多云管理</span>与 <span class="hl-clay">AI 应用</span>两条产品线，<span class="hl-ink">从零组建研发团队</span>，并交付多个政企云项目；此前在医疗信息化行业担任项目经理与技术经理。',
    footnote: "职业路径：品牌营销 → 医疗信息化 → 云计算与 AI。",
    fieldNote: {
        label: "FIELD NOTE / 工作手记",
        index: "01",
        quote: "让技术人活得不拧巴。",
        body: "比起抠函数最优解，我更在意带好团队，做出有用的产品。",
        linkText: "查看工作方法",
        linkHref: "#method",
    },
    stats: [
        { value: "10", unit: "年", label: "IT 行业经验" },
        { value: "20+", unit: "个", label: "交付项目验收" },
        { value: "2", unit: "条", label: "产品线从 0 到 1" },
        { value: "6", unit: "个", label: "科创预研立项" },
    ],
    focus: {
        label: "当前关注 / NOW",
        title: "开放新机会",
        body: "正在看云平台、智算与 AI 应用方向的产品研发管理岗位，合肥本地或远程均可。",
        tags: ["云平台 / 多云", "智算与 AI", "政企 B 端", "团队 0→1"],
        pipeline: ["需求澄清", "范围与验收", "分阶段发版", "移交培训"],
    },
    expertise: [
        { no: "01", title: "云平台产品", desc: "多云管理 · 智算 · 容器", tone: "blue" },
        { no: "02", title: "AI 应用落地", desc: "RAG · Agent · 一体机", tone: "saffron" },
        { no: "03", title: "研发体系", desc: "团队 0→1 · 流程规范", tone: "clay" },
        { no: "04", title: "项目交付", desc: "大型总集 · 政企客户", tone: "ink" },
    ],
};

export type Project = {
    id: string;
    index: string;
    sector: string;
    title: string;
    titleEn: string;
    summary: string;
    facts: { label: string; value: string }[];
    highlights: string[];
    outcome: string;
    tags: string[];
    figure: "energy" | "auto" | "campus" | "rail";
    tone: "blue" | "saffron" | "clay" | "dark";
    figCaption: [string, string];
};

export const projects: Project[] = [
    {
        id: "energy",
        index: "01",
        sector: "能源行业云 · 定开交付",
        title: "能源集团行业云",
        titleEn: "ENERGY GROUP CLOUD",
        summary:
            "为某能源央企的煤炭板块定制 IaaS 云服务与运营能力：完成合营云、自营云两池共 8 类资源的对接，开发计费与运营模块，并完成全量源码移交。",
        facts: [
            { label: "客户", value: "某能源央企 · 煤炭板块" },
            { label: "协同", value: "客户数智公司 · 云厂商 · 集成商" },
            { label: "角色", value: "产品研发经理" },
            { label: "周期", value: "2024 — 2026" },
        ],
        highlights: [
            "完成合营池、自营池共 8 类资源对接，建设监控告警，以及容器、消息队列、容器引擎的纳管能力。",
            "开发价格折扣、账单统计与工单分析模块，核心接口完成压力测试与调优。",
            "完成高中危漏洞修复与复测，交付操作手册、测试报告、验收材料与对外接口文档。",
        ],
        outcome: "2025 年中标驻场，同年分批上线；2026 年完成定开交付与全量源码移交。",
        tags: ["定开交付", "双池资源对接", "可观测性", "全量源码移交"],
        figure: "energy",
        tone: "blue",
        figCaption: ["合营 / 自营双池 · 8 类资源", "2026 完成全量源码移交"],
    },
    {
        id: "auto",
        index: "02",
        sector: "汽车制造 · 私有云云管",
        title: "汽车集团私有云",
        titleEn: "AUTO GROUP PRIVATE CLOUD",
        summary:
            "支撑集团主数据中心与「两地三中心」架构的私有云云管平台建设，提供多层级权限、服务目录、计量计费与异构资源对接能力。",
        facts: [
            { label: "客户", value: "某新能源汽车集团 · IT 与安全部门" },
            { label: "角色", value: "产品研发经理" },
            { label: "周期", value: "2025 — 2026" },
            { label: "关键词", value: "权限 · 服务目录 · 异构对接" },
        ],
        highlights: [
            "改造「组织—业务系统—项目」多层级权限模型，实现集团资源集中管理与类公有云计量计费。",
            "建设服务目录与购物车式申请流程，对接 ITSM 审批、IAM 单点登录与堡垒机。",
            "完成私有云平台与分布式存储的 Vhost 协议对接，支持混合云账单、报表与成本分析。",
        ],
        outcome: "2025 年上线并推广至集团各部门，同年完成一期交付并收到客户致谢信，随后启动二期。",
        tags: ["多层级权限", "服务目录", "计量计费", "异构存储对接"],
        figure: "auto",
        tone: "saffron",
        figCaption: ["服务目录 → 申请 → 审批 → 交付", "已上线 · 一期交付"],
    },
    {
        id: "campus",
        index: "03",
        sector: "高校智算 · 平台运营",
        title: "高校智算服务平台",
        titleEn: "CAMPUS AI COMPUTE",
        summary:
            "面向通算、智算、超算三类资源池建设自助申请与运营平台，分两期完成 6 个阶段发版，覆盖 90 余项需求。",
        facts: [
            { label: "客户", value: "某双一流高校 · 网络信息中心" },
            { label: "总集 / 产品", value: "云厂商 · 多云管理与容器平台" },
            { label: "角色", value: "产品研发经理" },
            { label: "周期", value: "2024 — 2025" },
        ],
        highlights: [
            "负责两期需求边界界定与 6 个阶段发版，落地统一身份认证、组织自动授权等 90 余项需求。",
            "实现购物车式多规格申请、GPU 与弹性裸金属开通、文件存储扩容、弹性 IP 绑定与容器平台对接。",
            "协调云厂商产线、总集与校方三方协作，控制需求范围与成本。",
        ],
        outcome: "2025 年随所在智算中心揭牌上线，同年完成交付验收，被总集方列为高校智算标杆项目。",
        tags: ["三类资源池", "统一认证", "GPU 调度", "标杆案例"],
        figure: "campus",
        tone: "clay",
        figCaption: ["通算 / 智算 / 超算三类资源池", "6 个阶段发版 · 90+ 需求"],
    },
    {
        id: "rail",
        index: "04",
        sector: "轨道交通 · 信创融合云",
        title: "轨道交通信创融合云",
        titleEn: "RAIL TRANSIT CLOUD",
        summary:
            "将私有云、行业云与超融合三套异构环境统一纳管到 CMP 平台，为某重载铁路企业提供统一运营入口、五类运营报表与第三方系统对接。",
        facts: [
            { label: "客户", value: "某重载铁路企业 · 信息中心" },
            { label: "总集", value: "大型电信运营商" },
            { label: "角色", value: "产品研发经理" },
            { label: "周期", value: "2024 — 2025" },
        ],
        highlights: [
            "统筹研发与现场实施，完成三套异构云环境的纳管与统一运营。",
            "开发操作日志、资产台账，以及 TOP / 利用率 / 性能 / 事件 / 资源变更五类报表，并完成国产数据库适配。",
            "负责流程管理、IP 管理、4A 认证三方系统对接，支撑等保三级与第三方监理验收。",
        ],
        outcome: "2025 年整体终验通过并完成运维培训，平台成为客户多云统一管理入口。",
        tags: ["信创适配", "三云纳管", "等保三级", "三方系统对接"],
        figure: "rail",
        tone: "dark",
        figCaption: ["三云纳管 · 五类运营报表", "三方系统对接 · 等保三级"],
    },
];

export const moreWork = [
    { title: "政务云容器平台", note: "省级一体化政务云与地市政务云，容器化定制交付", year: "2024—2025" },
    { title: "广电视频云", note: "视频云平台与备份计费模块迭代", year: "2025" },
    { title: "DeepSeek 一体机", note: "医疗、高校方向产品设计，公司内推广", year: "2025" },
    { title: "科研机构 AI 应用", note: "开源大模型私有化部署交付，自研 AI 应用首个交付", year: "2025" },
    { title: "世界 500 强年度体检 SaaS", note: "服务科技、医药、消费零售等领域 60+ 头部客户", year: "2016—2022" },
    { title: "公卫平台与 HIS / LIS", note: "区域卫健委、疾控与医院，多个重点项目", year: "2022—2024" },
];

export const capabilities = [
    {
        no: "01",
        en: "PRODUCT",
        cn: "产线规划",
        title: "规划 CMP 与 AI 应用两条产品线",
        body: "根据客户共性需求划分标准能力与定制范围，负责产品线年度规划和资源投入。",
        points: [
            "CMP 多云管理定制平台：公司主力产品线，覆盖资源纳管、运营计费与运维监控。",
            "生成式 AI 应用平台：2025 年启动，推动团队从云管理延伸到 AI 应用交付。",
            "DeepSeek 一体机：负责医疗、高校方向的产品设计，并在公司内推广。",
        ],
        outputLabel: "代表产出",
        output: "2 条产品线 · 1 个商机运营平台",
    },
    {
        no: "02",
        en: "SYSTEM",
        cn: "研发体系",
        title: "从零组建研发团队并建立流程",
        body: "2024 年 9 月组建研发部门，建立覆盖产品、开发、测试、交付的完整流程。",
        points: [
            "制定研发流程规范、岗位职级、季度绩效与试用期培养计划。",
            "用交付周报和上线工单跟踪进度，提前暴露风险。",
            "多组并行推进 6 个以上项目，团队由 3 人扩充到 6 人以上。",
        ],
        outputLabel: "代表产出",
        output: "连续两年完成研发收入目标 · 部门转为利润中心",
    },
    {
        no: "03",
        en: "DELIVERY",
        cn: "项目交付",
        title: "在多项目并行下控制范围与节点",
        body: "负责政企项目的范围、进度与验收管理，协调客户、总集与内部研发多方。",
        points: [
            "累计 20 余个交付类项目通过验收，6 个科创预研项目立项。",
            "承担大型总集项目的多批次发版与三方协同。",
            "参与多个云项目的述标、答疑与方案编写，支撑项目中标。",
        ],
        outputLabel: "代表产出",
        output: "20+ 项目验收 · 6 项科创预研 · 90+ 需求落地",
    },
    {
        no: "04",
        en: "AI & TECH",
        cn: "技术判断",
        title: "AI 应用的选型与工程落地",
        body: "技术判断来自实际部署与交付经验，从虚拟化平台到开源大模型均亲手完成。",
        points: [
            "完成开源大模型 + vLLM + 向量库 + RAG / Agent 的部署与交付。",
            "用 OpenClaw、DeepSeek 做自动化周报与经营分析。",
            "用 AI 编程工具独立交付完整业务系统。",
        ],
        outputLabel: "代表产出",
        output: "自研 AI 应用完成首个交付 · 软著 1 项",
    },
];

export const method = [
    { no: "01", cn: "听", en: "LISTEN", title: "先做需求澄清", body: "看完现有材料，再确认业务目标、使用场景、现场条件和不能变动的约束。" },
    { no: "02", cn: "定", en: "FRAME", title: "写明范围与验收标准", body: "把做什么、不做什么、每项交付物怎么验收写进文档，由各方确认。" },
    { no: "03", cn: "拆", en: "SLICE", title: "按阶段拆分发版", body: "先交付核心流程，用真实反馈调整后续计划，让风险在早期暴露。" },
    { no: "04", cn: "交", en: "HAND OVER", title: "完成移交与培训", body: "上线后补齐文档、操作手册、测试报告和源码，完成培训与验收，保证客户团队能接手。" },
];

export const experience = [
    {
        period: "2024.05 — 2026.10",
        company: "上海佑瞻智能科技有限公司",
        role: "产品研发经理",
        scope: "依托母公司 ZStack 产品体系，面向电信运营商与政企客户提供云平台定制开发与集成服务。",
        points: [
            "从 0 组建研发部门（产品、开发、测试、交付），连续两年完成研发收入目标，部门由成本中心转为利润中心。",
            "规划并落地 CMP 多云管理定制平台与生成式 AI 应用平台两条产品线，统筹 20 余个交付类项目验收、6 个科创预研项目立项。",
            "2026 年转入产品市场方向，负责重点商机运营平台从设计到上线：完成商机库搭建与重点商机周度复盘机制，当季 OKR 全部达成。",
        ],
        tags: ["团队 0→1", "产品线规划", "政企交付", "AI 应用"],
    },
    {
        period: "2022.05 — 2024.01",
        company: "合肥国卫软件有限公司",
        role: "项目经理",
        scope: "负责区域卫健委、疾控中心与各级医院的 HIS / LIS 及公共卫生管理平台建设与交付。",
        points: [
            "负责公卫平台与多家医院 HIS / LIS 系统的全生命周期管理，累计完成多个重点项目交付验收。",
            "将客户的业务需求整理为标准化开发文档，到社区与乡镇卫生院开展系统培训，提升基层系统使用率。",
            "编制投标技术方案与实施计划，支撑销售团队多次中标。",
        ],
        tags: ["医疗信息化", "全周期项目管理", "需求管理"],
    },
    {
        period: "2016.05 — 2022.05",
        company: "康岁医院投资管理有限公司",
        role: "技术经理",
        scope: "为科技、医药与消费零售领域的世界 500 强企业提供定制化大健康管理及年度体检 SaaS 解决方案。",
        points: [
            "组建并管理测试与运维团队，建立标准化测试流程与自动化运维体系，系统上线故障率明显下降。",
            "统筹交付 60 余家头部企业客户的定制化体检管理系统项目。",
            "牵头完成 ISO 27001 信息安全管理体系认证；主导大型战略体检项目迁云与高并发架构改造，支撑 QPS 400+。",
        ],
        tags: ["60+ 头部客户", "ISO 27001", "云迁移", "SaaS 交付"],
    },
    {
        period: "2013.09 — 2016.05",
        company: "品牌零售代理",
        role: "市场营销经理",
        scope: "负责品牌营销体系重构、VI 体系重塑与全省加盟商培训督导，早期探索有赞私域商城。",
        points: [
            "落地公司 VI 视觉识别系统，搭建线上线下融合的私域商城。",
            "完成安徽省加盟商培训体系搭建与逐一线下督导，推动营销动作在销售终端执行。",
        ],
        tags: ["品牌营销", "私域电商", "组织培训"],
    },
];

export const credentials = {
    education: [
        { school: "南开大学", major: "计算机科学与技术 · 本科（在职）", period: "2019 — 2022" },
        { school: "三联学院", major: "计算机应用技术 · 专科", period: "2009 — 2012" },
    ],
    certs: [
        { name: "CISAW 安全软件（专业级）", meta: "中国信息安全测评中心 · 2022 取证 / 2025 续证" },
        { name: "ZStack 云计算专业认证 ZCCC / ZCCT", meta: "云轴科技 · 2024" },
        { name: "2024 年度技术进步奖", meta: "上海佑瞻智能科技有限公司" },
        { name: "客户致谢信", meta: "高校与汽车集团客户" },
    ],
};
