import React, { useState, useEffect, useRef } from "react";
import { 
  Globe, 
  Linkedin, 
  Mail, 
  FileText, 
  Download, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  ArrowUpRight, 
  Clock, 
  Check,
  BookOpen,
  Briefcase,
  Layers,
  Phone,
  MapPin,
  ExternalLink,
  MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Bilingual dictionary containing all structured content for Jade Zan's portfolio
const TRANSLATIONS = {
  zh: {
    nav: {
      about: "ABOUT 关于我",
      profile: "PROFILE 我的简介",
      projects: "PROJECTS 核心项目",
      portfolio: "PORTFOLIO 作品展示",
      share: "SHARE 生活 & 洞察"
    },
    header: {
      title: "学术研究与职业履历",
      subtitle: "咨询 / 市场研究 / 行为观察 / 产品经理",
      brand: "Jade ZAN",
      name: "昝亲贝"
    },
    about: {
      motto: "关于我",
      desc: "宾夕法尼亚大学行为与决策学硕士。深耕行为科学、定量统计、消费者洞察与数字化产品设计，具备奥美广告与益普索消费者洞察部的知名实战背景。擅长结合最先进的 AI 智能体设计、严谨的行为学模型（FGD、联合分析、PSM）与 Figma / R 语言等技术栈，探寻复杂市场逻辑，敏捷构建高价值数字产品蓝图。",
      mindsetLabel: "思维方式 / MINDSET",
      mindsetVal: "深思、结构化、追求深度；兼具直觉与理性分析能力",
      characterLabel: "性格特质 / CHARACTER",
      characterVal: "自我驱动、坚韧、高标准、体贴且有边界感",
      setsApartLabel: "独特优势 / WHAT SETS ME APART",
      setsApartList: [
        { title: "双语与跨文化背景", desc: "曾生活于中美两地，足迹遍及纽约、上海与费城" },
        { title: "善于讲故事的研究员", desc: "大多数研究者只产出数据，而我能够挖掘数据背后的故事与深度" },
        { title: "跨媒介的创造力", desc: "习惯以画面、文字和影像进行思考，并将这种想象力融入研究的设计与呈现之中" }
      ],
      suitedForLabel: "适用方向 / WHAT I'M SUITED FOR",
      suitedForList: [
        "消费者洞察 (Consumer Insights)",
        "用户 / UX 研究 (User / UX Research)",
        "定性研究 (焦点小组、定性访谈)",
        "应用行为科学 (基于实际问题应用 COM-B 与 EAST 等行为决策模型)"
      ],
      languages: "中英双语。目前正在学习日语、西班牙语、粤语及上海话。",
      resumeButton: "获取个人履历 (PDF)",
      copiedEmail: "已成功复制邮箱地址到剪贴板！",
      tooltipEmail: "点击复制个人邮箱",
      metaLoc: "Philadelphia, PA, USA",
      contactPhone: "+1 9173022861",
      contactEmail: "zan1@sas.upenn.edu"
    },
    profile: {
      title: "PROFILE / 专业画像",
      subtitle: "Skin in the game. 我工作与生活的核心准则。",
      eduTitle: "教育背景 / EDUCATION",
      eduList: [
        {
          school: "宾夕法尼亚大学 (University of Pennsylvania)",
          degree: "行为与决策学硕士 (M.S. in Behavioral and Decision Sciences)",
          period: "2025.09 - 2026.07 (预计)",
          GPA: "Expected July 2026",
          courses: "核心课程: 行为学研究方法、行为科学统计推理、AI行为科学理论、产品需求与设计"
        },
        {
          school: "纽约大学 (New York University)",
          degree: "心理学学士 (B.A. in Psychology), 辅修公共卫生 (Minor in Public Health)",
          period: "2021.09 - 2025.05",
          GPA: "Graduated May 2025",
          courses: "核心课程: 统计与数据分析、工业与组织心理学、市场心理学、社会心理学、认知心理学"
        }
      ],
      skillsTitle: "CAPABILITIES",
      skillsDesc: "方法实战展示 →",
      skillsCategories: [
        {
          id: "consulting",
          category: "定性与消费者洞察 / Qualitative & Consumer Insight",
          tools: ["问卷及筛选设计", "焦点小组 (FGD)", "深度访谈 (IDI)", "用户旅程地图"],
          evidence: "在罗兰贝格与益普索，设计并执行了 10+ 份大规模问卷与提纲，累计深度触达 1,200+ 消费者；搭建含 11 种头部快消与奢侈品牌的竞品数据库（Valentino、Lululemon等），提供极其深刻的消费者行为画像。"
        },
        {
          id: "analytics",
          category: "定量与建模分析 / Quantitative & Modeling",
          tools: ["R 语言", "Excel (数据透视、VLOOKUP)"],
          evidence: "参与 P&G 委托的百万大数据打标项目，创建具有 160+ 预测维度的「AI+人工」双重分析模型，帮助其准确预测指标，识别完播率、购买倾向与品牌回忆的关键行为驱动力。通过联合分析协助证明 20% 重启品牌的高端溢价战略。"
        },
        {
          id: "product",
          category: "AI 赋能研究与体验设计 / AI-Augmented Research & UX",
          tools: ["Figma 交互设计", "NotebookLM / Claude 提示词", "A/B 测试", "可用性测试 (Usability)"],
          evidence: "主导美国招聘市场 Polaris AI 从项目立项到全流程的原型设计与 A/B 测试；通过精简‘职位发布、候选人门户’等流程进行 5 轮高频迭代，可用性摩擦问题减少达 25%。"
        },
        {
          id: "content",
          category: "内容、故事与品牌战役 / Content, Story & Campaigns",
          tools: ["自由写作 / 散文随笔", "视频剪辑", "内容策略", "社群及社交媒体增长", "活动与战役企划"],
          evidence: "作为纽约沐禾心理（Muhe Health）的内容与品牌战役实习生，主导 Instagram 和微信公众号的心理学专业内容输出。负责选题策划、统筹文案与视频制作，帮助社群受众增长约 33%；策划并执行了 5+ 场线上线下活动（招募、讲座、咨询），实现 120+ 参与者的端到端转化。此外，坚持独立撰写散文与制作剪辑个人内容，作为长期的创意实践。"
        }
      ],
      expTitle: "相关实习履历 / RELEVANT EXPERIENCES",
      experiences: [
        {
          company: "奥美广告公司 (Ogilvy)",
          role: "Marketing Strategist Intern",
          period: "2025.02 - 2025.04",
          bullets: [
            "负责小红书、微博、天猫等多平台 100+ 社交内容行为洞察，围绕 Kiehl's（科颜氏）及 Viagra（男性健康领域）深入挖掘消费者态度与习惯，撰写高品质节日营销策略，有效助力品牌社交互动表现预计提升 30%。",
            "独立搭建跨品类竞品营销案例库，系统性整合快消、时尚、医疗领域共 11 个经典企业案例（包括 Lululemon、Valentino 等顶级品牌），深度重塑 Q2 季度品牌主张与女生节营销手册的科学表达规范。"
          ]
        },
        {
          company: "益普索咨询公司 (Ipsos) | 消费者洞察部 定量研究实习生",
          role: "Quantitative Research Intern, Consumer Insights",
          period: "2024.05 - 2024.09",
          bullets: [
            "独立设计、推演并完美执行了 10+ 份大型问卷调查及 FGD（小组访谈）讨论提纲，跨越快消、个护等多品类领域。通过线上与线下平台，高效连接触达 1,200+ 受访客户群，实现高多维商业逻辑提取。",
            "精细运用树状图、对比柱状图等商业可视化报告，将研究成果可读水平提高约 25%；跨边界整合分销、包装、产品功能等策略，成果使合作客户整体好感度评分拉升约 12%。"
          ]
        }
      ]
    },
    brands: {
      title: "BRANDS / 合作品牌",
      subtitle: "曾深度参与研究与策略工作的品牌矩阵",
      list: [
        { name: "Free People", project: "线上退货行为试点研究" },
        { name: "Olay / P&G", project: "AI 创意元学习项目" },
        { name: "Kiehl's", project: "UV防晒 Gen Z 创意策略简报" },
        { name: "Pfizer (Viagra)", project: "节日营销消费者洞察" },
        { name: "Dove", project: "2024中国核心产品重新上市策略" },
        { name: "Colgate", project: "中国口腔健康消费者洞察提案" },
        { name: "Abu Dhabi Tourism", project: "中国市场家庭旅游洞察策略" },
        { name: "Bimbo Bakeries", project: "SensoryBloom 产品概念开发" },
        { name: "Jelly Belly", project: "品牌重新上市策略项目" }
      ]
    },
    projects: {
      title: "PROJECTS / 核心项目",
      subtitle: "真实科学的实战，用数字交付商业增长的解药",
      prev: "上一个项目",
      next: "下一个项目",
      viewMetrics: "查看分析结果",
      items: [
        {
          id: "proj-1",
          name: "Free people新客留存增长策略研究",
          timeline: "2025.10 - 至今",
          methodology: "用户旅程映射 (Journey Mapping)、AI集成解析 (NotebookLM/Claude)、行为科学决策框架",
          role: "新客增长策略骨干学研究员 (UPenn)",
          deliverables: "完成了系统的全旅程摩擦阻力图；提出具有落地价值的用户全生命中期干预和长期促活方案。",
          background: "依托宾夕法尼亚大学强大的行为决策学工具，针对北美知名高端服装品牌 Free People 面临的新客初次消费后流失的高难命题。主导全链路探索，梳理其主要核心体验摩擦点，结合 NotebookLM 和 Claude 沉淀大批行业精髓，最终转化为电商与营销业务板块可规模化落地的运营新指南。",
          metrics: "行为学干预机制预计提升新客二次转化率超 18%，为品牌增长年度计划提供坚实的科学验证。"
        },
        {
          id: "proj-2",
          name: "Jelly Belly 中国高端糖果品牌重新定位与本土化增长研究 (Ipsos)",
          timeline: "2024.10",
          methodology: "消费者价值驱动图、情感语义建模、跨界 prosumer 脑暴研讨会",
          role: "消费者洞察及战略研究员",
          deliverables: "输出涵盖产品线细分、高溢价价格带及多元节点促销策略的「产品组合+礼赠场景+时间节奏」重启方案。",
          background: "为了解决百年糖果品牌 Jelly Belly 在中国市场声量趋缓的现状，对阿尔卑斯、彩虹糖等巨头开展了无死角的竞品对标。洞悉高端定位驱动基因以及消费者细分诉求，主持跨界 prosumer 工作坊，实现从零到一的溢价价值重造。",
          metrics: "最终输出的中国本土化定位与高价值体验组合成功证实并支撑了 20% 的品牌价格溢价空间。"
        },
        {
          id: "proj-3",
          name: "Olay 与 P&G AI 创意元学习提案大数据研究模型",
          timeline: "2024.05",
          methodology: "AI+人工双重标注体系 (160+维度)、创意驱动要素回归分析、清洗与回归建模",
          role: "Quantitative Researcher",
          deliverables: "协助建立精准的完播率 (WTR)、主动回忆度和购买冲动预测漏斗，提交多维度营销创意分析。",
          background: "依托宝洁 P&G 的 “CreativeNow” 智库超级库项目，对多渠道 2,800+ 投放在线广告及竞品素材清洗、统一格式并深度打标。从近 160 个微观维度深度提取最具穿透力的内容因素，破译促动消费者购买决心的潜在密码。",
          metrics: "科学提取并剔除干扰变量，最终得出的决策优化模型使购买意向预测准确率绝对提升高达 15%。"
        }
      ]
    },
    portfolio: {
      title: "PORTFOLIO / 作品展示",
      subtitle: "精选交付物、策划文案、数据研究及原型规范演示",
      view: "查看详情报告 / VIEW",
      items: [
        {
          id: "port-1",
          title: "Ogilvy Case Studies Framework Slides",
          category: "BRAND STRATEGY / OGILVY",
          thumbnail: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/1.001.jpeg",
          desc: "主导奥美专属‘3.8妇女节营销策略图鉴’，横跨多行业、多品类视角，为内部创意提供全景式的女性营销实战指南。",
          slides: [
            { title: "封面", desc: "Ogilvy Case Studies Framework Slides", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/1.001.jpeg" },
            { title: "模块 01: 核心品类市场空间与竞争格局洞察", desc: "分析多平台竞品表现，深度拆解核心竞争格局、价格段分布与市场空白机会点。", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og1.png" },
            { title: "模块 02: 社交聆听与消费者决策障碍漏斗分析", desc: "提取多平台海量高权重讨论，挖掘目标用户的不满意与未满足诉求，重设沟通支点。", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og2.png" },
            { title: "模块 03: 竞品品牌定位矩阵与核心卖点对标", desc: "科学对标头部快消与奢侈品牌的交互矩阵声量，发掘差异化高端溢价定位空间。", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og3.png" },
            { title: "模块 04: 用户画像特征细分与行为动机解码", desc: "聚焦典型高潜力消费群，全面测算其触媒介质、兴趣敏感带与潜在决策阻力。", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og4.png" },
            { title: "模块 05: 品牌心智重塑方案与内容策略组合", desc: "规划跨周期、分层级的全渠道内容矩阵，提供兼具视觉冲击力与心智穿透的内容指南。", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og5.png" },
            { title: "模块 06: 节日营销场景与情感触发链路设计", desc: "围绕仪式感体验设计，精配女性节、情人节等高频购买节点的创意破局策略。", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og6.png" },
            { title: "模块 07: 媒介投资杠杆与全链路转化效果预估", desc: "打通公私域转化链路，科学预估流量采买、留存裂变与长期复购的投资性价比指标。", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og7.png" }
          ],
          detailText: "主导奥美专属‘3.8妇女节营销策略图鉴’，横跨多行业、多品类视角，为内部创意提供全景式的女性营销实战指南。"
        },
        {
          id: "port-2",
          title: "Polaris AI Intelligent Applicant Portal Prototype (parts)",
          category: "AI Product / Figma Layout",
          thumbnail: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/polaris1.png",
          desc: "包含完整多维看板设计与交互规范。采用纯粹硬朗的单色灰box排布，去除主观色彩干扰，致力于信息本身 and 功能交互状态的清晰无误。",
          slides: [
            { title: "步骤 1: 职位发布及自定义 AI 过滤器节点流图", desc: "描配了应聘申请在 AI 初筛层面的多轮转换与跳转矩阵，并标明了各逻辑下系统的拦截或通过规则。", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/polaris2.png" },
            { title: "步骤 2: 响应式灰度 Figma 原型极其完备的功能状态说明", desc: "在最简单的框线内实现复杂表格呈现，包含无职位数据、筛选加载长等各种状态的精准提示语言规划。", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/polaris3.png" },
            { title: "步骤 3: 结合可用性 A/B 最终调优的路径报告", desc: "以真实的漏斗追踪了 200+ 人，发现将多余字段并归即可显著降低申请流失率，减少 25% 磨合故障。", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/polaris4.png" }
          ],
          detailText: "本 PRD 体现了极高标准的产品经理敏锐度。不仅是好看的UI，更是在交互深层对行为心理学的运用（如心理摩擦力计算），确保每步用户选择都有充分的科学论据。"
        },
        {
          id: "port-3",
          title: "2040年的AI历史",
          category: "VIDEO DOCUMENTARY / AI HISTORY",
          isVideo: true,
          videoUrl: "https://player.bilibili.com/player.html?bvid=BV1Uxjh6CEF7&autoplay=0",
          desc: "一部以电影风格呈现的双时间线纪录片，聚焦于2024年一场真实的诉讼——一位母亲因儿子与AI伴侣产生情感依附后轻生，将Character.AI告上法庭。这场诉讼成为分叉点，将AI伴侣行业引向了两条截然不同的未来。繁荣时间线里，集体行动困境被打破，一个更健康的行业默认值得以锁定；萎缩时间线里，同样的行业从中得出了相反的教训——一千万个局部理性的选择，悄悄侵蚀了人类对亲密关系的能力。影片将价值锁定、渐进式失权、拟人化的逆转等9个行为科学概念贯穿于双时间线叙事中。",
          subtext: "宾夕法尼亚大学 · 行为决策科学硕士课程 · 2026",
          link: "https://www.bilibili.com/video/BV1Uxjh6CEF7",
          linkText: "在B站观看 / WATCH ON B站"
        }
      ]
    },
    share: {
      title: "SHARE / 生活 & 洞察",
      subtitle: "Vlogger, Writer, Traveler, Badminton 与 Cycling 的个人生活与思考片段"
    },
    footer: {
      location: "宾夕法尼亚州费城 / Philadelphia, PA, USA",
      copyNotice: "© 2026 昝亲贝 Jade Zan. 极致逻辑, 至简秩序。本站采用工业极简单色调设计。"
    }
  },
  en: {
    nav: {
      about: "ABOUT",
      profile: "PROFILE",
      projects: "PROJECTS",
      portfolio: "PORTFOLIO",
      share: "SHARE"
    },
    header: {
      title: "Academic Research & Career Portfolio",
      subtitle: "Consulting / Market Research / Behavior Science / Product Manager",
      brand: "Jade ZAN",
      name: "Jade Zan"
    },
    about: {
      motto: "About me",
      desc: "Behavioral and consumer insights researcher with training in Psychology (NYU) and Behavioral & Decision Sciences (Penn), and hands-on experience at Ogilvy and Ipsos. I specialize in behavior analysis, quantitative and qualitative research, consumer insights, and UX strategy. Beyond this, I combine behavioral methods (FGD) with tech-driven tools (R, Figma, LLM prompt engineering) to turn how people think and choose into insight that shapes real products and decisions. Bilingual in English and Mandarin.",
      mindsetLabel: "MINDSET",
      mindsetVal: "Reflective, Structured, Depth-oriented; both intuitive and analytical",
      characterLabel: "CHARACTER",
      characterVal: "Self-driven, Resilient, High standards, Warm but boundaried",
      setsApartLabel: "WHAT SETS ME APART",
      setsApartList: [
        { title: "Bilingual & cross-cultural", desc: "I've lived across the US and China, from New York to Shanghai to Philadelphia" },
        { title: "A storyteller who does research", desc: "Most researchers only produce data; I weave numbers and insights into narratives" },
        { title: "Creative across mediums", desc: "I think in images, writing, and video, and bring that imagination into how I shape and tell research" }
      ],
      suitedForLabel: "WHAT I'M SUITED FOR",
      suitedForList: [
        "Consumer Insights",
        "User / UX Research",
        "Qualitative Research (focus groups, in-depth interviews)",
        "Applied Behavioral Science (frameworks like COM-B and EAST, grounded in real problems)"
      ],
      languages: "Bilingual in English and Mandarin. Currently learning Japanese, Spanish, Cantonese, Shanghainese.",
      resumeButton: "Download My Resume (PDF)",
      copiedEmail: "Email successfully copied to clipboard!",
      tooltipEmail: "Click to copy personal email",
      metaLoc: "Philadelphia, PA, USA",
      contactPhone: "+1 (917) 302-2861",
      contactEmail: "zan1@sas.upenn.edu"
    },
    profile: {
      title: "PROFILE",
      subtitle: "Skin in the game. The principle I work and live by.",
      eduTitle: "EDUCATION背景",
      eduList: [
        {
          school: "University of Pennsylvania",
          degree: "M.S. in Behavioral and Decision Sciences",
          period: "Sep 2025 - Jul 2026 (Expected)",
          GPA: "Expected July 2026",
          courses: "Relevant Coursework: Behavioral Research Methods, AI and Human Behavior, Product Design"
        },
        {
          school: "New York University",
          degree: "B.A. in Psychology, Minor in Public Health",
          period: "Sep 2021 - May 2025",
          GPA: "Graduated May 2025",
          courses: "Relevant Coursework: Statistics and Data Analysis, Industrial Organizational Psychology, Market Psychology"
        }
      ],
      skillsTitle: "CAPABILITIES",
      skillsDesc: "See the methods in action →",
      skillsCategories: [
        {
          id: "consulting",
          category: "Qualitative & Consumer Insight",
          tools: ["Survey Design", "Focus Groups (FGD)", "In-Depth Interviews (IDI)", "User Journey Mapping"],
          evidence: "At Ipsos & Ogilvy, executed 10+ major questionnaires and IDI scripts, touching 1,200+ active consumers. Built comprehensive competitive dossiers for 11 elite lifestyle brands (Lululemon, Valentino, etc.) to inform campaign playbook structures."
        },
        {
          id: "analytics",
          category: "Quantitative & Modeling",
          tools: ["R Studio", "Excel Pivot & VLOOKUP"],
          evidence: "Analyzed 2,800+ consumer ads for P&G Olay on 160+ micro-variables utilizing 'AI + Human' double-annotation pipelines. Deployed PSM and Conjoint modeling to validate relaunch frameworks supporting 20% brand price premium thresholds."
        },
        {
          id: "product",
          category: "AI-Augmented Research & UX",
          tools: ["Figma Wireframes", "Prompt Engineering (Claude/NotebookLM)", "A/B Partition Evaluation", "Usability Testing"],
          evidence: "Directed the complete lifecycle of Polaris AI recruitment platforms for the US market. Designed wireframes and executed A/B experiments on filtering nodes, successfully purging usability barriers by 25% over 5 iterative sprint launches."
        },
        {
          id: "content",
          category: "Content, Story & Campaigns",
          tools: ["Free Writing / Essays", "Video Editing", "Content Strategy", "Social Media Growth", "Campaign & Event Planning"],
          evidence: "As Content & Campaign intern at Muhe Health (NY), led psychology content across Instagram & WeChat — owning content briefs, coordinating copy and video production, and growing the audience ~33%. Drove 5+ online and offline events (recruitment, lectures, consultations), converting 120+ participants end-to-end. Independently write essays and produce/edit my own content as an ongoing creative practice."
        }
      ],
      expTitle: "PROFESSIONAL CHRONOLOGY",
      experiences: [
        {
          company: "Ogilvy (Shanghai, China)",
          role: "Marketing Strategist Intern",
          period: "Feb 2025 - Apr 2025",
          bullets: [
            "Conducted active behavioral decoding on 100+ social text nodes (Redbook, Weibo, Tmall) regarding skincare (Kiehl's) and wellness (Viagra); spearheaded Viagra's 520 holiday playbook, driving estimated engagement metrics up by 30%.",
            "Synthesized cross-category marketing cases spanning 11 iconic brands (including Lululemon, Valentino etc.) as quantitative assets that streamlined regulatory positioning parameters and inspired the design of Q2 campaign standards."
          ]
        },
        {
          company: "Ipsos (Shanghai, China) | Consumer Insights Department",
          role: "Quantitative Research Intern",
          period: "May 2024 - Sep 2024",
          bullets: [
            "Authored and conducted 10+ intricate survey datasets and FGD discussion guides for consumer goods and personal skincare brands; managed comprehensive primary responses of 1,200+ consumer participants to refine market boundaries.",
            "Created logical treemaps and interactive visual models to elevate reports readability scores by 25%; merged siloed insights regarding packaging and pricing to support an overall 12% rise in target consumer loyalty indicators."
          ]
        }
      ]
    },
    brands: {
      title: "BRANDS I'VE WORKED WITH",
      subtitle: "Brands I've contributed to through research & strategy",
      list: [
        { name: "Free People", project: "Online Return Behavior Pilot Study" },
        { name: "Olay / P&G", project: "AI Creative Meta-Learning Project" },
        { name: "Kiehl's", project: "UV Sunscreen Gen Z Creative Strategy" },
        { name: "Pfizer (Viagra)", project: "Holiday Marketing Consumer Insights" },
        { name: "Dove", project: "2024 China Core Relaunch Strategy" },
        { name: "Colgate", project: "China Oral Health Consumer Insights Proposal" },
        { name: "Abu Dhabi Tourism", project: "China Family Travel Insight Strategy" },
        { name: "Bimbo Bakeries", project: "SensoryBloom Concept Development" },
        { name: "Jelly Belly", project: "Brand Relaunch Strategy Project" }
      ]
    },
    projects: {
      title: "PROJECTS",
      subtitle: "Empirical business designs, mathematical rigor, and market results",
      prev: "PREV PROJECT",
      next: "NEXT PROJECT",
      viewMetrics: "SHOW OUTCOMES",
      items: [
        {
          id: "proj-1",
          name: "Free People — New Customer Retention & Growth Strategy",
          timeline: "Oct 2025 - Present",
          methodology: "User Journey Friction Diagnosis, AI Engine Synthesis (Claude & NotebookLM), Behavioral Decision Modeling",
          role: "Lead Growth Researcher (University of Pennsylvania)",
          deliverables: "Comprehensive user touchpoint map, actionable behavioral intervention rules, and digital campaign flow blueprint.",
          background: "Leveraged UPenn's scientific behavioral framework to address a hard business case on retention for Free People. Designed an end-to-end audit tracking buyer dropoffs. Used AI tools to distill massive cross-market trend datasets, creating actionable guidance for retention campaigns.",
          metrics: "Predicted 18% improvement in customer second-purchase conversions based on validated empirical nudging loops."
        },
        {
          id: "proj-2",
          name: "Jelly Belly China Candy Brand Re-Launch Study (Ipsos)",
          timeline: "Oct 2024",
          methodology: "Premium Driver Mapping, Sentiment Modeling, Co-creation Prosumer Workshops",
          role: "Strategic Researcher & Analyst",
          deliverables: "Strategic relaunch playbook covering multi-flavor bundle formulation, premium gift packaging, and localized promo sequences.",
          background: "To refresh Jelly Belly's market share in local regions, conducted thorough competitive benchmarking against Alps and Skittles. Unlocked premium market niches and hosted workshops with core consumers to align rebranding strategies.",
          metrics: "Verified and supported a 20% price premium capability backed by solid quantitative consumer price sensitivity analysis."
        },
        {
          id: "proj-3",
          name: "Olay & P&G AI-Powered Creative Database & Meta-Learning Study",
          timeline: "May 2024",
          methodology: "Double-Annotation System (160+ variables), Regression Analysis on High-Performance Creative Levers",
          role: "Quantitative Researcher",
          deliverables: "WTR driver models, custom annotation rules, and optimized marketing investment dashboards.",
          background: "Managed major data curation tasks on P&G's 'CreativeNow' repository, assessing 2,800+ consumer-facing video materials and competitor campaigns under 'AI+Human' double coding pipelines. Formulated regression algorithms to decode specific content triggers driving brand retention.",
          metrics: "Improved the accuracy of purchase intent projections by approximately 15% through scientific data isolation parameters."
        }
      ]
    },
    portfolio: {
      title: "PORTFOLIO",
      subtitle: "Empirical artifacts, product PRDs, and commercial analysis design catalogs",
      view: "VIEW ARTIFACT METADATA",
      items: [
        {
          id: "port-1",
          title: "Ogilvy Case Studies Framework Slides",
          category: "BRAND STRATEGY / OGILVY",
          thumbnail: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/1.001.jpeg",
          desc: "I led a 'International Women's Day Marketing Strategy Playbook' tailored for Ogilvy, cross-analyzing diverse industries to provide a panoramic guide for cross-category female marketing practices.",
          slides: [
            { title: "Cover", desc: "Ogilvy Case Studies Framework Slides", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/1.001.jpeg" },
            { title: "Part 01: Core Category Market Opportunity & Competitive Landscape", desc: "Analyzing multi-platform competitor performances to unpack core competition status, pricing brackets, and white space opportunities.", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og1.png" },
            { title: "Part 02: Social Listening Text Processing and Consumer Funnels", desc: "Harvesting high-traffic social media voice nodes to extract user friction barriers and refine brand communication anchors.", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og2.png" },
            { title: "Part 03: Competitor Positioning Matrix & Sound Share Benchmarking", desc: "Plotting volume vectors alongside premium brand perceptions to isolate functional blue-ocean niches.", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og3.png" },
            { title: "Part 04: Consumer Persona Segmentation & Behavioral Psychology Decoder", desc: "Analyzing high-potential segments, charting interest zones, channel sensitivity, and key cognitive barriers.", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og4.png" },
            { title: "Part 05: Brand Mental Re-Engineering & Strategic Content Playbook", desc: "Formulating multi-wave organic and paid content frameworks designed to break through communication fatigue.", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og5.png" },
            { title: "Part 06: Holiday Activation Scenarios & Emotional Response Triggers", desc: "Structuring seasonal event touchpoint maps focusing on rituals, gift-giving psychology, and organic word-of-mouth.", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og6.png" },
            { title: "Part 07: Multi-Channel Media Leverages & Full-Funnel Outcomes Estimation", desc: "Correlating media expenditures against brand lift metrics to simulate conversions, retention rate, and LTV parameters.", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/og7.png" }
          ],
          detailText: "I led a 'International Women's Day Marketing Strategy Playbook' tailored for Ogilvy, cross-analyzing diverse industries to provide a panoramic guide for cross-category female marketing practices."
        },
        {
          id: "port-2",
          title: "Polaris AI Intelligent Applicant Portal Prototype (parts)",
          category: "AI Product / Figma Layout",
          thumbnail: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/polaris1.png",
          desc: "I led the end-to-end UX research and product design for the Polaris AI Intelligent Applicant Portal, leveraging 5 design iterations and A/B testing to optimize search and application workflows.",
          slides: [
            { title: "Step 1: Job Post Navigation and Intelligent Screening Filters Map", desc: "Mapped out multi-stage conversion vectors at the AI-filter stage to outline automatic user qualification conditions.", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/polaris2.png" },
            { title: "Step 2: Responsive Wireframes & Complete Error Condition States", desc: "Simplistic grey-box structures displaying complex metadata with clean labels, including edge states for slow-loading APIs.", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/polaris3.png" },
            { title: "Step 3: Post-A/B Optimizer & Journey Usability Analysis", desc: "Tracked 200+ target users, proving that consolidating high-friction inputs mitigated drop-off risks and decreased UX errors by 25%.", image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/polaris4.png" }
          ],
          detailText: "I led the end-to-end UX research and product design for the Polaris AI Intelligent Applicant Portal, leveraging 5 design iterations and A/B testing to optimize search and application workflows."
        },
        {
          id: "port-3",
          title: "AI Histories from 2040",
          category: "VIDEO DOCUMENTARY / AI HISTORY",
          isVideo: true,
          videoUrl: "https://player.bilibili.com/player.html?bvid=BV1Uxjh6CEF7&autoplay=0",
          desc: "A cinematic dual-timeline documentary set in 2040, tracing how a single 2024 lawsuit — a mother suing Character.AI after her son's death — became the fork point that split the future of AI companionship in two. In the Flourishing timeline, coordinated outrage broke a collective action problem, locking in a healthier default. In the Atrophy timeline, the same industry took the opposite lesson — and ten million locally rational choices quietly eroded humanity's capacity for intimacy. The film deploys 9 behavioral science concepts across both timelines — including value lock-in, gradual disempowerment, and an inversion of anthropomorphism — to show how the same mechanisms produce opposite outcomes depending on which default gets locked in first.",
          subtext: "MBDS 5410 · University of Pennsylvania · 2026",
          link: "https://www.bilibili.com/video/BV1Uxjh6CEF7",
          linkText: "WATCH ON BILIBILI"
        }
      ]
    },
    share: {
      title: "SHARE / LIFE & INSIGHTS",
      subtitle: "My snippets as Vlogger, Writer, Traveler, Badminton player, and Cyclist"
    },
    footer: {
      location: "Philadelphia, Pennsylvania, USA",
      copyNotice: "© 2026 Jade Zan (昝亲贝). Logic, Rationality, Order First. Built under strict monochrome guidelines."
    }
  }
};

const SHARE_ITEMS = {
  zh: {
    vlogger: [
      {
        title: "vlog | 在宾大读行为科学的一周是怎样的🦾🧠",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/IMG_5355.jpg",
        content: "这周记录了我在宾大（UPenn）社会与情绪行为实验室的日常，包括如何利用实验工具追踪情绪波动。我们探讨了决策学在个体决策过程中的微妙偏误，也分享了我日常在图书馆写论文与实验室的小日常。",
        platform: "小红书 / Red",
        link: "http://xhslink.com/o/2272IItEfLb"
      },
      {
        title: "mini vlog | 宾大停课的3天❄️",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/IMG_5354.jpg",
        content: "费城迎来了罕见的一场暴雪，宾大也因此停课了三天。这三天里，我大部分时间待在温暖的室内，整理我的科研数据，偶尔趴在窗台看外面被积雪覆盖的校园，重新感受节奏放慢带来的宁静。",
        platform: "哔哩哔哩 / Bilibili",
        link: "http://xhslink.com/o/69w33gaN6yH"
      }
    ],
    writer: [
      {
        title: "做只自由的鸟 飞向你的山",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/IMG_5363.jpg",
        images: [
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/IMG_5363.jpg"
        ],
        content: "人永远在生活的阶段里困惑于同一个问题：\n我是谁，我要去哪。\n\n我尝试在各种经历里急于寻求答案，亦或是想要准确地标签化自己为某一类人。标签很重要，是对我们自我价值的肯定。看到了标签，等于读懂了自己：我要成为伟大的市场洞察分析师，我是enfj，我想…\n\n所有对自己的认知起始于对“我”的表达。可是，并不是每一个表达都是真实且纯粹的。在其他个体的“凝视”下，我们倾向把所有看起来更加光鲜的标签放在第一位。于是我们开始说：是的，我是一位伟大的市场洞察分析师，同时，我有一个旅行梦。其实我更想做的，是变成风飞到山的那一边。\n\n那些更重要的事情被放在后面了，我们却总是选择短暂的忽略。可这一举动，很多人选择了忽略一辈子。选择了一辈子不去成为自己真正想要成为的人。\n\n从我的本科开始，我就总是在桌前苦恼，自己该要找什么样的工作，去往何方呢？我总觉得自己被困在一个瓶子里，无法打破那些属于社会亦或是成人世界间默认的规则。我总是强行说服自己，名校毕业后，要争取成为一个会赚钱的人。\n\n人生的白纸是不是就只有这一种画法，不。毕业后，我在印尼旅居了十八天，我喜欢这里的风，海，食物，和人们。我发现，只要在一个我喜欢的地方，我就能够紧紧地抓住一个我想看见的我。我发现，巴厘岛是个能够让我静下来，进行修行、运动和写作的地方。这种感觉同样发生在别处，例如我能够上海自然地社交、看展和骑行；我能够在巴黎自然地享受艺术、美食和日落。\n\n我对所有我过去接触过的工种，都没有什么意见。而我发现其中的玄机就是，如果我能在一个我喜欢的地方做，生活就会顺利很多。说直白点，那就是把自己当成一只自由的鸟吧。如果你热爱旅行，想在不同的地方生活，那就不要去纠结所有其他次要的问题。把这个当成你的人生主线任务，让其他选择成为辅佐实现这个目标的工具。\n\n我曾经的爱人跟我说过，人一旦找到自己，就永远不会忘记那种感觉。如今我终于领会到其中的奥妙，那种感觉会一直跟着你，直到你愿意承认并把它捧在手心。不要去忽略自己最真实的感受，刻意压抑它。\n\n自由如风，人生苦短，做自己吧。",
        platform: "小红书"
      }
    ],
    traveler: [
      {
        title: "Solo trip to Bali",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji1.JPG",
        images: [
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji1.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji2.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji3.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji4.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji5.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji6.HEIC",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji7.HEIC"
        ],
        content: "Solo Trip从不是为了躲避，而是为了主动将自己降维并投放到一个全然陌生的信号网络中。当语言和习惯都不再是拐杖时，你会重新学会用直觉、好奇心与这个世界的底层逻辑进行对话。这是一种绝佳的认知重启。",
        platform: "小红书 / Red"
      },
      {
        title: "My Europe Trip",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur8.jpg",
        images: [
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur8.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur2.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur3.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur4.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur5.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur6.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur7.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur1.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur9.JPG"
        ],
        content: "费城的老城（Old City）拥有一种沉静的时间感。周末清晨，漫步在微凉的青石板路上，穿梭在那些隐藏在艺术街区的小众独立画廊，再在散发着旧书香气的小木屋咖啡馆里点一杯手冲，静静读完一章论文。这是治愈自我的极致仪式。",
        platform: "小红书 / Red"
      },
      {
        title: "Solo Trip to Hainan",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan1.JPG",
        images: [
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan1.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan2.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan3.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan4.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan5.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan6.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan7.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan8.JPG"
        ],
        content: "在海南的椰风海浪里独行，这片热带土地让我静下心来。傍晚坐在海滩边，听着涛声拍打海岸，重新思考生活的本质和未来的方向。海浪带着温热，安抚着旅途中的疲惫与思绪。",
        platform: "小红书 / Red"
      }
    ],
    badminton: [
      {
        title: "Guangzhou 广州",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/bd1.jpg",
        content: "高强度的对攻局是打破长时间科研工作疲惫的最佳解药。球速在电光石火间变化，你需要将所有感知力、微缩步法与预判力集中在一颗小小的羽毛球上。多巴胺与汗水狂飙的瞬间，工作里的死结似乎也迎刃而解。"
      },
      {
        title: "Shanghai 上海",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/bd4.jpg",
        content: "真正的羽毛球技术不只有蛮力，更是一场立体的物理与心理算力对决。反手吊球的精髓在于虚实结合，用极高相似度的挥拍动作欺骗对手重心。在被动防守的死局里，这一拍精确的落点控制，往往能瞬间逆转攻防姿态。"
      },
      {
        title: "Indonesia 印尼",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/bd6.jpg",
        content: "在羽毛球王国的印尼，体验了纯粹、充满激情的羽毛球文化。每一次击球，每一个起跳扣杀，都能听到全场雷鸣般的欢呼。那种深植于社区血脉里的热爱与欢愉，是这项运动最大的魅力所在。"
      },
      {
        title: "America 美国",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/bd2.jpg",
        content: "在美留学期间，羽毛球不仅是强健体魄的方式，更是一座跨文化交流的桥梁。球场上没有语言障碍，只有默契的轮转、清脆的击球音和球友之间真挚的击掌，跨越背景，因热爱凝聚在一起。"
      }
    ],
    reading: [
      {
        title: "我的书单 Book List",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/b1.png",
        images: [
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/b1.png",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/b2.png"
        ],
        content: "我的书单 Book List"
      }
    ]
  },
  en: {
    vlogger: [
      {
        title: "vlog | A week studying Behavioral Science at UPenn 🦾🧠",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/IMG_5355.jpg",
        content: "This week records my life in the Social and Emotional Behavior Lab at UPenn. I show how we track emotional fluctuations, discuss biases in individual decision-making, and capture daily routines in libraries.",
        platform: "Instagram / YouTube",
        link: "http://xhslink.com/o/2272IItEfLb"
      },
      {
        title: "mini vlog | 3 days of snow-day class cancellations at UPenn ❄️",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/IMG_5354.jpg",
        content: "Philly saw a massive blizzard, which led to 3 days of class cancellation at UPenn. Spending my time in cozy rooms reviewing data, I felt a deep sense of calm watching the quiet, snow-covered campus.",
        platform: "Bilibili",
        link: "http://xhslink.com/o/69w33gaN6yH"
      }
    ],
    writer: [
      {
        title: "Be a Free Bird, Fly Towards Your Mountain",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/IMG_5363.jpg",
        images: [
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/IMG_5363.jpg"
        ],
        content: "People are always confused by the same question at different stages of life:\nWho am I, and where am I going?\n\nI used to seek answers eagerly in various life experiences, trying to categorize myself under tidy labels. Labels can feel important—they validate our self-worth. Seeing a label feels like understanding oneself: 'I want to be a great market analyst,' 'I am an ENFJ,' 'I want to...'\n\nAll self-awareness starts with expressing 'me.' However, not every expression is pure or authentic. Under the gaze of others, we tend to prioritize the most glamorous labels first. We say, 'Yes, I am a market analyst, and I also dream of traveling.' But in truth, what we really want is to become the wind, flying over to the other side of the mountain.\n\nThe truly critical things get pushed to the end, briefly ignored by us. Yet, many choose to ignore them for a lifetime, never choosing to become who they genuinely want to be.\n\nSince my undergraduate years, I was constantly agonizing at my desk: what job should I look for, and where should I go? I felt trapped in a jar, unable to break the default rules of society. I kept telling myself that after graduating from a top university, I should strive to be someone who makes good money.\n\nIs there really only one way to paint this blank canvas of life? No. After graduation, I spent 18 days living in Indonesia. I fell in love with the breeze, the ocean, the food, and the people here. I realized that as long as I am in a land I adore, I can tightly hold on to the self I want to see. Bali became a sanctuary for me to quiet down, practice, exercise, and write. The same natural connection happens elsewhere: socializing, visiting galleries, and cycling in Shanghai; enjoying art, fine food, and sunsets in Paris.\n\nI have no complaints about any of the industries I worked in. The secret is simple: if I can do it in a place I truly love, life flows much more smoothly. Put simply, treat yourself as a free bird. If you love traveling and want to live in different places, don't sweat the secondary issues. Make this your primary life quest, and let all other choices serve as tools to support it.\n\nA former love once told me: 'Once someone finds themselves, they will never forget that feeling.' Today, I finally understand the essence of it. That feeling will reside with you, waiting until you acknowledge it and hold it high. Do not ignore your most authentic feelings; do not deliberately suppress them.\n\nFreedom is like the wind, and life is short—just be yourself.",
        platform: "Xiaohongshu"
      }
    ],
    traveler: [
      {
        title: "Solo trip to Bali",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji1.JPG",
        images: [
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji1.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji2.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji3.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji4.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji5.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji6.HEIC",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/dji7.HEIC"
        ],
        content: "Solo travel is never about escaping, but consciously down-scaling yourself into a completely foreign network. When normal cues disappear, you rely on pure instinct to interact with the world.",
        platform: "Personal Blog"
      },
      {
        title: "My Europe Trip",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur8.jpg",
        images: [
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur8.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur2.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur3.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur4.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur5.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur6.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur7.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur1.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/eur9.JPG"
        ],
        content: "Philly's Old City holds a calm, antique resonance. Walking on historical cobbled streets, stepping into tucked-away galleries, and finishing a research paper chapter at a small, warm bookstore.",
        platform: "Instagram"
      },
      {
        title: "Solo Trip to Hainan",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan1.JPG",
        images: [
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan1.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan2.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan3.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan4.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan5.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan6.jpg",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan7.JPG",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/hainan8.JPG"
        ],
        content: "Traveling solo through the tropical breezes of Hainan, this island sanctuary allowed me to quiet down. Sitting by the beach at dusk, listening to the waves, and reflecting on the essence of life and future directions.",
        platform: "Personal Blog"
      }
    ],
    badminton: [
      {
        title: "Guangzhou 广州",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/bd1.jpg",
        content: "Fast rallies are the ultimate fatigue antidote. When the shuttle flies at high speed, you focus your posture, steps, and predictions entirely on that one point, releasing all analytical stress."
      },
      {
        title: "Shanghai 上海",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/bd4.jpg",
        content: "Badminton is a physical and psychological duel. The reverse drop shot relies on deceptive swings to misdirect your opponent. One precise placement completely shifts the tide of defense and attack."
      },
      {
        title: "Indonesia 印尼",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/bd6.jpg",
        content: "Experiencing the legendary badminton culture in Indonesia. From local community clubs to professional arenas, the absolute passion and thumping energy here are incredibly infectious."
      },
      {
        title: "America 美国",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/bd3.jpg",
        content: "During my time studying in America, the local badminton community became my bridge for cross-cultural connections. On the court, background drops away; all that remains is chemistry, communication, and clear strikes."
      }
    ],
    reading: [
      {
        title: "我的书单 Book List",
        image: "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/b1.png",
        images: [
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/b1.png",
          "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/b2.png"
        ],
        content: "我的书单 Book List"
      }
    ]
  }
};

const TAB_REMARKS = {
  zh: {
    vlogger: "我平常会运营个人自媒体,持续进行拍东西与剪辑创作。这是一种我热爱的创意表达方式。这促使我不断练习着如何把洞察转化为叙事与画面。",
    writer: "写作是我保持了十几年的习惯。我记录当下的感受,也借文字自省,沉淀成长里的种种感悟。",
    traveler: "我喜欢旅行, 成为一个环游世界的背包客是我一辈子的梦想。",
    badminton: "我带着羽毛球走遍我爱的地方",
    reading: "持续阅读，不断思考与反思"
  },
  en: {
    vlogger: "I run a personal media channel, filming and editing regularly. This is my creative outlet, helping me practice transforming consumer insights into engaging narratives and visuals.",
    writer: "Writing is a habit I have kept for over a decade. I record present feelings, reflect on myself, and crystallize various insights along my journey of growth.",
    traveler: "I love traveling; becoming a backpacker who travels around the world is my lifelong dream.",
    badminton: "I travel around the places I love with badminton.",
    reading: "Keeping reading, keeping reflecting on thoughts"
  }
};

export default function App() {
  const [lang, setLang] = useState<"zh" | "en">("zh");
  const [activeSection, setActiveSection] = useState<string>("about");
  const [selectedSkill, setSelectedSkill] = useState<string>("consulting");
  const [activeProjectIdx, setActiveProjectIdx] = useState<number>(0);
  const [activeShareTab, setActiveShareTab] = useState<string>("vlogger");
  const shareScrollRef = useRef<HTMLDivElement>(null);
  const [shareScrollPct, setShareScrollPct] = useState<number>(0);
  
  // States for interactive Modal
  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [modalSlideIdx, setModalSlideIdx] = useState<number>(0);
  const [activeShareCard, setActiveShareCard] = useState<{
    title: string;
    image: string;
    images?: string[];
    content: string;
    platform?: string;
  } | null>(null);
  const [showNotification, setShowNotification] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<string>("");

  const sectionRefs = {
    about: useRef<HTMLElement>(null),
    profile: useRef<HTMLElement>(null),
    projects: useRef<HTMLElement>(null),
    portfolio: useRef<HTMLElement>(null),
    share: useRef<HTMLElement>(null),
  };

  const t = TRANSLATIONS[lang];

  const showToast = (message: string) => {
    setCopiedText(message);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  // Logic to monitor scrolling and set active navigation point
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      
      const aboutOffset = sectionRefs.about.current?.offsetTop || 0;
      const profileOffset = sectionRefs.profile.current?.offsetTop || 0;
      const projectsOffset = sectionRefs.projects.current?.offsetTop || 0;
      const portfolioOffset = sectionRefs.portfolio.current?.offsetTop || 0;
      const shareOffset = sectionRefs.share.current?.offsetTop || 0;

      if (scrollPos >= shareOffset) {
        setActiveSection("share");
      } else if (scrollPos >= portfolioOffset) {
        setActiveSection("portfolio");
      } else if (scrollPos >= projectsOffset) {
        setActiveSection("projects");
      } else if (scrollPos >= profileOffset) {
        setActiveSection("profile");
      } else {
        setActiveSection("about");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset tab scroll when switching tabs
  useEffect(() => {
    if (shareScrollRef.current) {
      shareScrollRef.current.scrollLeft = 0;
      setShareScrollPct(0);
    }
  }, [activeShareTab]);

  const handleShareScroll = () => {
    const el = shareScrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setShareScrollPct(0);
      return;
    }
    const pct = (el.scrollLeft / maxScroll) * 100;
    setShareScrollPct(pct);
  };

  const scrollShare = (direction: "left" | "right") => {
    const el = shareScrollRef.current;
    if (!el) return;
    const amount = direction === "left" ? -320 : 320;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  const scrollToSection = (section: keyof typeof sectionRefs) => {
    setActiveSection(section);
    sectionRefs[section].current?.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("zan1@sas.upenn.edu");
    setCopiedText(t.about.copiedEmail);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 2000);
  };

  const copyWechat = () => {
    navigator.clipboard.writeText("jade123123");
    setCopiedText(lang === "zh" ? "微信号 jade123123 已复制到剪贴板！" : "WeChat ID jade123123 copied to clipboard!");
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 2000);
  };

  return (
    <div className="bg-white min-h-screen font-sans text-neutral-900 selection:bg-neutral-900 selection:text-white relative antialiased leading-relaxed">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-neutral-950 text-white px-6 py-3 border border-neutral-800 text-xs font-mono tracking-wider shadow-xl flex items-center gap-3"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            {copiedText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* FIXED TOP BAR */}
      <header className="fixed top-0 left-0 w-full z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200/80 px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg font-bold tracking-tight text-neutral-950 uppercase selection-none cursor-pointer" onClick={() => scrollToSection("about")}>
            {t.header.brand}
          </span>
          <span className="hidden sm:inline text-xs font-mono text-neutral-400 border-l border-neutral-200 pl-3 uppercase">
            {t.header.subtitle}
          </span>
        </div>

        {/* Dynamic Header Nav links for fast jumping */}
        <div className="hidden lg:flex items-center gap-6 font-mono text-[10px] tracking-wider">
          {(Object.keys(sectionRefs) as Array<keyof typeof sectionRefs>).map((sec) => {
            const isActive = activeSection === sec;
            return (
              <button
                key={sec}
                onClick={() => scrollToSection(sec)}
                className={`transition-all duration-200 hover:text-neutral-950 uppercase cursor-pointer ${
                  isActive ? "text-neutral-950 font-bold border-b border-neutral-950" : "text-neutral-400"
                }`}
              >
                {t.nav[sec]}
              </button>
            );
          })}
        </div>

        {/* Elegant Bilingual Switcher */}
        <div className="flex items-center gap-4">
          {/* Global Localized Clock representing high strategic efficiency */}
          <div className="hidden md:flex items-center gap-2 text-neutral-400 font-mono text-xs mr-2">
            <Clock className="w-3.5 h-3.5" />
            <span>{lang === "zh" ? "时区: 美国东部" : "Time zone: EST"}</span>
          </div>

          <button 
            id="lang-toggler"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            className="font-mono text-xs font-medium border border-neutral-900 hover:bg-neutral-950 hover:text-white transition-colors duration-200 px-3.5 py-1.5 focus:outline-none flex items-center gap-1.5 cursor-pointer"
          >
            <Globe className="w-3 h-3" />
            <span>{lang === "zh" ? "ENGLISH" : "中文"}</span>
          </button>
        </div>
      </header>

      {/* FIXED RIGHT NAVIGATION WHEEL (Liang Kaitie Design Inspiration) */}
      <nav className="fixed right-6 lg:right-12 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-6 font-mono text-[10px] tracking-widest text-neutral-400">
        {(Object.keys(sectionRefs) as Array<keyof typeof sectionRefs>).map((sec) => {
          const isActive = activeSection === sec;
          return (
            <button
              key={sec}
              onClick={() => scrollToSection(sec)}
              className="group flex items-center justify-end gap-3 hover:text-neutral-950 text-right transition-colors duration-200 focus:outline-none cursor-pointer"
            >
              <span className={`transition-all duration-300 ${isActive ? "text-neutral-950 font-bold scale-102 translate-x-0 font-display" : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-neutral-400"}`}>
                {t.nav[sec]}
              </span>
              <span className={`w-2 h-2 rounded-full border transition-all duration-300 ${isActive ? "bg-neutral-950 border-neutral-950 scale-125" : "bg-transparent border-neutral-300 group-hover:border-neutral-500"}`} />
            </button>
          );
        })}
      </nav>

      {/* MOBILE HEADER BOTTOM FLOATING INDICATOR */}
      <div className="md:hidden fixed bottom-6 right-6 z-40 bg-white/95 border border-neutral-200 p-2 shadow-lg flex flex-col gap-1.5">
        {(Object.keys(sectionRefs) as Array<keyof typeof sectionRefs>).map((sec) => {
          const isActive = activeSection === sec;
          return (
            <button
              key={sec}
              onClick={() => scrollToSection(sec)}
              className={`w-8 h-8 flex items-center justify-center font-mono text-[10px] border transition-colors cursor-pointer ${isActive ? "bg-neutral-950 text-white border-neutral-950" : "bg-white text-neutral-400 border-neutral-200"}`}
            >
              {sec.charAt(0).toUpperCase()}
            </button>
          );
        })}
      </div>

      {/* MAIN LAYOUT CONTAINER */}
      <main className="pt-24 pb-16 px-6 lg:px-24 xl:px-32 max-w-7xl mx-auto space-y-32">
        
        {/* SECTION 1: ABOUT ME (关于我) */}
        <section 
          id="about" 
          ref={sectionRefs.about}
          className="min-h-[80vh] flex flex-col justify-center border-b border-neutral-200 pb-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual Portrait Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div 
                id="portrait-frame" 
                className="relative group border border-neutral-900 p-2.5 max-w-sm w-full bg-white transition-transform duration-300 hover:scale-[1.01] shadow-sm select-none"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src="https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/avatar2.png" 
                    alt="Jade Zan Portrait"
                    className="w-full h-auto object-cover block"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Structural border visualizer to showcase architectural design elements */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neutral-900" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-neutral-900" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-neutral-900" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neutral-900" />

                <div className="mt-4 border-t border-neutral-200 pt-3 flex flex-col gap-1 text-[10px] font-mono text-neutral-400">
                  <div className="flex justify-between items-center">
                    <span>Jade Zan</span>
                    <span>{t.about.metaLoc}</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-dotted border-neutral-200 pt-1.5 mt-1.5">
                    <span className="flex items-center gap-1 text-neutral-500"><Phone className="w-3 h-3" /> {t.about.contactPhone}</span>
                    <span className="flex items-center gap-1 text-neutral-500"><Mail className="w-3 h-3" /> {t.about.contactEmail}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Structured Information Column */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-8">
              
              {/* Header segment */}
              <div className="border-l-4 border-neutral-950 pl-6 space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-neutral-950">
                  {t.about.motto}
                </h2>
                <p className="text-neutral-500 font-mono text-xs leading-relaxed tracking-wide max-w-xl mt-2">
                  {lang === "zh" 
                    ? "消费者与用户洞察研究员，毕业于纽约大学（心理学）与宾夕法尼亚大学（行为与决策学）。致力于将人们的思维与选择转化为塑造真实数字化产品与深度决策的洞见。中英双语，目前正在学习日语、西班牙语、粤语及上海话。" 
                    : "Behavioral and consumer insights researcher, trained at NYU and Penn. I turn how people think and choose into insight that shapes real products and decisions. Bilingual in English and Mandarin. Currently learning Japanese, Spanish, Cantonese, Shanghainese"
                  }
                </p>
              </div>

              {/* What Sets Me Apart */}
              <div className="space-y-3.5 pt-2">
                <div className="text-xs font-mono tracking-wider text-neutral-950 font-bold uppercase border-b border-neutral-100 pb-1.5 flex items-center justify-between">
                  <span>{t.about.setsApartLabel}</span>
                  <span className="text-[9px] text-neutral-400 font-normal">03 / BLOCKS</span>
                </div>
                <div className="space-y-3">
                  {t.about.setsApartList.map((item: { title: string; desc: string }, idx: number) => (
                    <div key={idx} className="flex gap-3 items-start text-xs">
                      <div className="font-mono text-neutral-400 mt-0.5 select-none text-[10px] w-6">0{idx + 1}/</div>
                      <div className="space-y-0.5 flex-1">
                        <strong className="text-neutral-900 font-medium font-sans text-xs">{item.title}:</strong>
                        <span className="text-neutral-500 block sm:inline sm:ml-1 font-sans font-normal text-xs">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* What I'm Suited For */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-mono tracking-wider text-neutral-950 font-bold uppercase border-b border-neutral-100 pb-1.5 flex items-center justify-between">
                  <span>{t.about.suitedForLabel}</span>
                  <span className="text-[9px] text-neutral-400 font-normal">04 / TRACKS</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {t.about.suitedForList.map((item: string, idx: number) => (
                    <div key={idx} className="flex gap-2.5 items-center bg-neutral-50/30 px-3 py-2 border border-dashed border-neutral-200 hover:border-neutral-400 transition-colors duration-200">
                      <div className="w-1.5 h-1.5 bg-neutral-900" />
                      <span className="text-xs text-neutral-700 font-sans tracking-wide font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons in Grid */}
              <div className="flex flex-wrap gap-4 pt-4">
                
                {/* Copy email helper */}
                <button 
                  onClick={copyEmail}
                  className="flex items-center gap-2 px-5 py-3 border border-neutral-900 bg-white hover:bg-neutral-50 font-mono text-xs tracking-wider transition-colors duration-200 shadow-sm cursor-pointer"
                  title={t.about.tooltipEmail}
                >
                  <Mail className="w-4 h-4" />
                  <span>zan1@sas.upenn.edu</span>
                </button>

                {/* Copy WeChat helper */}
                <button 
                  onClick={copyWechat}
                  className="flex items-center gap-2 px-5 py-3 border border-neutral-900 bg-white hover:bg-neutral-50 font-mono text-xs tracking-wider transition-colors duration-200 shadow-sm cursor-pointer"
                  title={lang === "zh" ? "点击复制微信号" : "Click to copy WeChat ID"}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Wechat: jade123123</span>
                </button>

                {/* External LinkedIn Link */}
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-600 hover:text-neutral-950 font-mono text-xs tracking-wider transition-colors duration-200 shadow-sm cursor-pointer"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LINKEDIN</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
                </a>

                {/* Resume PDF action */}
                <a 
                  href={lang === "zh" 
                    ? "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/%E6%98%9D%E4%BA%B2%E8%B4%9D_%E5%AE%BE%E5%A4%95%E6%B3%95%E5%B0%BC%E4%BA%9A%E5%A4%A7%E5%AD%A6_%E7%AE%80%E5%8E%86.pdf" 
                    : "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/Jade_Zan_Resume_Upenn.pdf"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setCopiedText(lang === "zh" ? "昝亲贝 宾夕法尼亚大学简历已打开！" : "Jade Zan Resume CV opened!");
                    setShowNotification(true);
                  }}
                  className="flex items-center gap-2 px-5 py-3 bg-neutral-950 hover:bg-neutral-900 text-white font-mono text-xs tracking-wider transition-colors duration-200 shadow-sm cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t.about.resumeButton}</span>
                  <Download className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

          </div>
        </section>

        {/* SECTION 2: PROFILE (我的简介) */}
        <section 
          id="profile" 
          ref={sectionRefs.profile}
          className="border-b border-neutral-200 pb-24 scroll-mt-24"
        >
          <div className="space-y-16">
            
            {/* Header segment */}
            <div className="border-l-4 border-neutral-950 pl-6 space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-neutral-950">
                {t.profile.title}
              </h2>
              <p className="text-neutral-500 font-mono text-xs tracking-wider">
                {t.profile.subtitle}
              </p>
            </div>

            {/* 2-Row Split Layout for elegant side-by-side structures */}
            <div className="space-y-12">
              
              {/* Row 1 Grid: Education & Experiences */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* EDUCATION PANEL (Left, lg:col-span-5) */}
                <div className="lg:col-span-5 space-y-12">
                  {/* Education section in clean container */}
                  <div className="border border-neutral-200 p-6 space-y-6 bg-white shadow-sm">
                    <div className="flex items-center gap-2 pb-3 border-b border-neutral-200">
                      <BookOpen className="w-4 h-4 text-neutral-950" />
                      <h3 className="font-mono text-xs font-bold tracking-widest text-neutral-950 uppercase">
                        {t.profile.eduTitle}
                      </h3>
                    </div>

                    {t.profile.eduList.map((edu, idx) => (
                      <div key={idx} className="space-y-3">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <h4 className="text-sm font-bold text-neutral-900 leading-snug">{edu.school}</h4>
                          <span className="font-mono text-[10px] text-neutral-400 border border-neutral-200 px-2 py-0.5">{edu.period}</span>
                        </div>
                        <p className="text-xs text-neutral-600 font-medium italic">{edu.degree}</p>
                        <p className="font-mono text-[11px] text-neutral-900 font-bold bg-neutral-100 px-2 py-1 inline-block">{edu.GPA}</p>
                        <p className="text-neutral-500 text-xs leading-relaxed">{edu.courses}</p>
                        {idx < t.profile.eduList.length - 1 && <div className="border-b border-dashed border-neutral-200 my-4" />}
                      </div>
                    ))}
                  </div>
                </div>

                {/* RELEVANT EXPERIENCES CHRONOLOGY (Right, lg:col-span-7) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="border border-neutral-200 p-6 space-y-6 bg-white shadow-sm">
                    <div className="flex items-center gap-2 pb-3 border-b border-neutral-200">
                      <Briefcase className="w-4 h-4 text-neutral-950" />
                      <h3 className="font-mono text-xs font-bold tracking-widest text-neutral-950 uppercase">
                        {t.profile.expTitle}
                      </h3>
                    </div>

                    {/* Standard chronological listing */}
                    <div className="space-y-8 divide-y divide-neutral-200">
                      {t.profile.experiences.map((exp, idx) => (
                        <div key={idx} className={`space-y-4 ${idx > 0 ? "pt-8" : ""}`}>
                          
                          {/* Company & Role row */}
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <div>
                              <h4 className="text-neutral-950 font-bold text-base tracking-tight">{exp.company}</h4>
                              <p className="text-xs font-mono text-neutral-500 mt-1">{exp.role}</p>
                            </div>
                            <span className="font-mono text-xs text-neutral-900 border border-neutral-900 bg-white px-2.5 py-1">
                              {exp.period}
                            </span>
                          </div>

                          {/* Bullets lists */}
                          <ul className="space-y-3 list-none font-sans">
                            {exp.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex items-start text-xs text-neutral-500 leading-relaxed gap-2.5">
                                <span className="text-neutral-950 font-mono font-bold mt-0.5 select-none">[•]</span>
                                <span className="text-neutral-600 hover:text-neutral-900 transition-colors">{bullet}</span>
                              </li>
                            ))}
                          </ul>

                        </div>
                      ))}
                    </div>

                  </div>
                </div>

              </div>

              {/* Row 2 Grid: Capabilities & Brands Side-By-Side (Aligned to top) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-neutral-200">
                
                {/* INTERACTIVE CAPABILITY DASHBOARD (Left, lg:col-span-5) */}
                <div className="lg:col-span-5">
                  <div className="border border-neutral-200 p-6 space-y-6 bg-white shadow-sm">
                    <div className="flex items-center gap-2 pb-3 border-b border-neutral-200 justify-between">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-neutral-950" />
                        <h3 className="font-mono text-xs font-bold tracking-widest text-neutral-950 uppercase">
                          {t.profile.skillsTitle}
                        </h3>
                      </div>
                      <span className="font-mono text-[9px] text-[#a3a3a3] uppercase">{lang === 'zh' ? '交互看板' : 'INTERACTIVE'}</span>
                    </div>

                    <p className="text-neutral-400 text-xs leading-relaxed">{t.profile.skillsDesc}</p>

                    <div className="flex flex-col gap-3">
                      {t.profile.skillsCategories.map((cat) => {
                        const isSelected = selectedSkill === cat.id;
                        return (
                          <div 
                            key={cat.id}
                            className={`border p-4 transition-all duration-300 cursor-pointer ${
                              isSelected 
                                ? "bg-neutral-950 text-white border-neutral-950 shadow-md"
                                : "border-neutral-200 hover:border-neutral-400 bg-white"
                            }`}
                            onClick={() => setSelectedSkill(cat.id)}
                          >
                            <div className="flex justify-between items-center mb-2">
                              <h4 className="text-xs font-bold tracking-wider font-mono">{cat.category}</h4>
                              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? "rotate-90 text-white" : "text-neutral-400"}`} />
                            </div>

                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {cat.tools.map((tool, i) => (
                                <span 
                                  key={i} 
                                  className={`text-[9px] font-mono border px-2 py-0.5 ${
                                    isSelected 
                                      ? "bg-neutral-800 text-neutral-200 border-neutral-700" 
                                      : "bg-neutral-50 text-neutral-800 border-neutral-200"
                                  }`}
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>

                            {isSelected && (
                              <motion.p 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="text-[11px] text-neutral-300 border-t border-neutral-800 mt-3 pt-3 leading-relaxed"
                              >
                                <strong>{lang === 'zh' ? '实战证据:' : 'Evidence:'}</strong> {cat.evidence}
                              </motion.p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* BRAND EXPERIENCES PANEL (Right, lg:col-span-7) */}
                <div className="lg:col-span-7">
                  <div className="border border-neutral-200 p-6 space-y-6 bg-white shadow-sm h-full flex flex-col justify-between">
                    <div className="space-y-6">
                      <div className="flex items-center gap-2 pb-3 border-b border-neutral-200 justify-between">
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-neutral-950" />
                          <h3 className="font-mono text-xs font-bold tracking-widest text-[#171717] uppercase">
                            {lang === "zh" ? "BRANDS / 合作品牌" : "BRANDS I'VE WORKED WITH"}
                          </h3>
                        </div>
                        <span className="font-mono text-[9px] text-[#a3a3a3] uppercase">{lang === 'zh' ? '品牌矩阵' : 'BRAND SPECTRUM'}</span>
                      </div>

                      <p className="text-neutral-500 text-xs leading-relaxed font-mono">
                        {lang === 'zh' 
                          ? '曾深度参与研究与策略工作的全球品牌矩阵' 
                          : "Global brands I've contributed to through deep consumer research & brand strategy"}
                      </p>

                      {/* 3-Column sub-grid for brand cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {t.brands.list.map((brand, idx) => {
                          // Custom minimal logo styles based on brand name
                          const getLogoPlaceholder = (name: string) => {
                            const lowerName = name.toLowerCase();
                            if (lowerName.includes("free") || lowerName.includes("people")) {
                              return (
                                <span className="font-serif italic font-light tracking-[0.2em] text-neutral-800 uppercase text-xs text-center">
                                  Free People
                                </span>
                              );
                            }
                            if (lowerName.includes("olay") || lowerName.includes("p&g")) {
                              return (
                                <div className="flex flex-col items-center leading-none text-center">
                                  <span className="font-sans font-black tracking-[0.15em] text-neutral-950 text-[11px] uppercase border-b border-neutral-950 pb-0.5">OLAY</span>
                                  <span className="text-[6.5px] font-mono tracking-wider text-neutral-400 mt-1 uppercase">P&G PROJECT</span>
                                </div>
                              );
                            }
                            if (lowerName.includes("kiehl")) {
                              return (
                                <div className="border border-neutral-800 px-2.5 py-0.5 font-mono text-center text-neutral-900 text-[10px] font-semibold uppercase tracking-wider bg-white">
                                  Kiehl's
                                </div>
                              );
                            }
                            if (lowerName.includes("pfizer") || lowerName.includes("viagra")) {
                              return (
                                <span className="font-sans font-black italic tracking-tighter text-neutral-900 text-xs uppercase text-center">
                                  PFIZER <span className="font-mono text-[8px] font-normal not-italic text-neutral-400">®</span>
                                </span>
                              );
                            }
                            if (lowerName.includes("dove")) {
                              return (
                                <span className="font-serif italic tracking-widest text-[#262626] text-xs font-medium lowercase text-center">
                                  dove
                                </span>
                              );
                            }
                            if (lowerName.includes("colgate")) {
                              return (
                                <div className="border-l border-r border-neutral-950 px-2 py-0.5 font-sans font-black tracking-widest text-neutral-900 text-[10px] uppercase text-center">
                                  COLGATE
                                </div>
                              );
                            }
                            if (lowerName.includes("abu dhabi") || lowerName.includes("tourism")) {
                              return (
                                <span className="font-serif tracking-[0.25em] font-light text-neutral-950 text-[9px] text-center uppercase leading-tight">
                                  ABU DHABI
                                </span>
                              );
                            }
                            if (lowerName.includes("bimbo")) {
                              return (
                                <span className="font-sans font-extrabold tracking-widest text-white bg-neutral-950 px-1.5 py-0.5 text-[9px] uppercase text-center">
                                  BIMBO
                                </span>
                              );
                            }
                            if (lowerName.includes("jelly")) {
                              return (
                                <span className="font-mono font-bold tracking-widest text-neutral-900 text-[9px] border border-dashed border-neutral-950 py-0.5 px-1.5 uppercase text-center">
                                  JELLY BELLY
                                </span>
                              );
                            }
                            return (
                              <span className="font-sans font-black text-xs tracking-wider text-neutral-800 uppercase text-center">
                                {name}
                              </span>
                            );
                          };

                          return (
                            <div 
                              key={idx} 
                              className="border border-neutral-200 hover:border-neutral-950 transition-all duration-300 flex flex-col bg-white overflow-hidden group select-none shadow-sm"
                            >
                              {/* Top half: stylized logo placeholder container, full width */}
                              <div className="bg-neutral-50 h-[72px] flex items-center justify-center p-2.5 border-b border-neutral-200 select-none">
                                <div className="transform group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                                  {getLogoPlaceholder(brand.name)}
                                </div>
                              </div>

                              {/* Bottom half: brand name + project details */}
                              <div className="p-3 bg-white flex flex-col justify-between flex-1 text-left">
                                <div>
                                  <h4 className="font-bold text-[10px] text-neutral-900 leading-tight uppercase">
                                    {brand.name}
                                  </h4>
                                  <p className="text-[10px] text-neutral-400 font-mono leading-tight mt-1.5 line-clamp-2">
                                    {brand.project}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* SECTION 3: PROJECTS (我的项目) */}
        <section 
          id="projects" 
          ref={sectionRefs.projects}
          className="border-b border-neutral-200 pb-24 scroll-mt-24"
        >
          <div className="space-y-12">
            
            {/* Title section with Audit header design */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-neutral-900 pb-4 gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-neutral-950">
                  {t.projects.title}
                </h2>
                <p className="text-neutral-400 font-mono text-xs tracking-widest mt-1">
                  {t.projects.subtitle}
                </p>
              </div>

              {/* Slider Controller buttons */}
              <div className="flex gap-2">
                <button 
                  onClick={() => setActiveProjectIdx((prev) => (prev > 0 ? prev - 1 : t.projects.items.length - 1))}
                  className="w-10 h-10 border border-neutral-900 flex items-center justify-center hover:bg-neutral-950 hover:text-white transition-colors duration-200 focus:outline-none cursor-pointer"
                  title={t.projects.prev}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="w-16 flex items-center justify-center font-mono text-xs border-y border-neutral-900">
                  {activeProjectIdx + 1} / {t.projects.items.length}
                </div>
                <button 
                  onClick={() => setActiveProjectIdx((prev) => (prev < t.projects.items.length - 1 ? prev + 1 : 0))}
                  className="w-10 h-10 border border-neutral-900 flex items-center justify-center hover:bg-neutral-950 hover:text-white transition-colors duration-200 focus:outline-none cursor-pointer"
                  title={t.projects.next}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Slider container */}
            <div className="bg-neutral-50/50 p-6 lg:p-12 border border-neutral-200">
              
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeProjectIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
                >
                  
                  {/* Left Column: Visual Asset representation */}
                  <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
                    <div className="border border-neutral-950 bg-white p-2 shadow-sm">
                      <img 
                        src={
                          activeProjectIdx === 0 
                            ? "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/IMG_5347.JPG" 
                            : activeProjectIdx === 1
                            ? "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/IMG_5351.JPG"
                            : "https://raw.githubusercontent.com/mn5t4jbm48-sudo/my-images/main/olay.png"
                        }
                        alt="Project Diagram"
                        className="w-full h-auto object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="text-center font-mono text-[10px] text-neutral-400">
                      <span>DOC REF: {t.projects.items[activeProjectIdx].id.toUpperCase()} // RESEARCH_MATRIX.JPG</span>
                    </div>
                  </div>

                  {/* Right Column: Audit Table format layout */}
                  <div className="lg:col-span-7 space-y-6 text-left">
                    <div className="space-y-2">
                      <span className="font-mono text-xs text-neutral-400">ACTIVE PROJECT REPORT</span>
                      <h3 className="text-neutral-950 font-bold text-xl sm:text-2xl tracking-tight leading-snug">
                        {t.projects.items[activeProjectIdx].name}
                      </h3>
                    </div>

                    {/* Strict audit report matrix */}
                    <div className="border-y border-neutral-300 divide-y divide-neutral-200 font-sans text-xs">
                      
                      <div className="grid-audit py-3">
                        <span className="font-mono text-neutral-400 font-bold tracking-widest">{lang === 'zh' ? '项目时间' : 'TIMELINE'}</span>
                        <span className="text-neutral-900 font-medium pl-4 border-l border-neutral-200">{t.projects.items[activeProjectIdx].timeline}</span>
                      </div>

                      <div className="grid-audit py-3">
                        <span className="font-mono text-neutral-400 font-bold tracking-widest">{lang === 'zh' ? '研究方法' : 'METHODOLOGY'}</span>
                        <span className="text-neutral-800 font-medium pl-4 border-l border-neutral-200">{t.projects.items[activeProjectIdx].methodology}</span>
                      </div>

                      <div className="grid-audit py-3">
                        <span className="font-mono text-neutral-400 font-bold tracking-widest">{lang === 'zh' ? '我的角色' : 'ROLE'}</span>
                        <span className="text-neutral-900 font-bold pl-4 border-l border-neutral-200">{t.projects.items[activeProjectIdx].role}</span>
                      </div>

                      <div className="grid-audit py-3 bg-neutral-100/50">
                        <span className="font-mono text-neutral-900 font-bold tracking-widest">{lang === 'zh' ? '量化成果' : 'KEY METRICS'}</span>
                        <span className="text-neutral-950 font-mono font-bold pl-4 border-l border-neutral-200 select-all">{t.projects.items[activeProjectIdx].metrics}</span>
                      </div>

                      <div className="grid-audit py-4">
                        <span className="font-mono text-neutral-500 tracking-widest h-full flex items-start">{lang === 'zh' ? '核心产出' : 'DELIVERABLES'}</span>
                        <span className="text-neutral-600 pl-4 border-l border-neutral-200 block text-[11px] leading-relaxed italic">{t.projects.items[activeProjectIdx].deliverables}</span>
                      </div>

                    </div>

                    {/* Full paragraph description of background and insight */}
                    <div className="bg-white p-4 border border-neutral-200 space-y-2">
                      <span className="font-mono text-[10px] text-neutral-400 tracking-wider block">{lang === 'zh' ? '项目背景与深度洞察 DESCRIPTION' : 'CONTEXT & DEEP INSIGHT DESCRIPTION'}</span>
                      <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed">
                        {t.projects.items[activeProjectIdx].background}
                      </p>
                    </div>

                  </div>

                </motion.div>
              </AnimatePresence>

            </div>

          </div>
        </section>

        {/* SECTION 4: PORTFOLIO (我的作品) */}
        <section 
          id="portfolio" 
          ref={sectionRefs.portfolio}
          className="pb-16 scroll-mt-24"
        >
          <div className="space-y-16">
            
            {/* Header section with minimal vertical mark */}
            <div className="border-l-4 border-neutral-950 pl-6 space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-neutral-950">
                {t.portfolio.title}
              </h2>
              <p className="text-neutral-400 font-mono text-xs tracking-wider">
                {t.portfolio.subtitle}
              </p>
            </div>

            {/* Grid display layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {t.portfolio.items.map((item) => {
                if (item.isVideo) {
                  return (
                    <div 
                      key={item.id}
                      className="border border-neutral-200 bg-white group p-5 flex flex-col justify-between space-y-6 hover:shadow-lg hover:border-neutral-900 transition-all duration-300 md:col-span-2"
                    >
                      <div className="space-y-4 text-left">
                        {/* Title & category tag above video */}
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-neutral-100 pb-3">
                          <h3 className="text-neutral-950 font-bold text-base sm:text-lg tracking-tight">
                            {item.title}
                          </h3>
                          <div className="inline-block bg-neutral-950 text-white font-mono text-[9px] tracking-widest uppercase px-2 py-0.5 max-w-max">
                            {item.category}
                          </div>
                        </div>

                        {/* Video iframe */}
                        <div className="relative overflow-hidden border border-neutral-200 bg-neutral-50 w-full h-[400px]">
                          <iframe
                            src={item.videoUrl}
                            className="w-full h-full border-0"
                            scrolling="no"
                            border="0"
                            frameborder="no"
                            framespacing="0"
                            allowFullScreen={true}
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Description and subtext below video */}
                        <div className="space-y-3">
                          <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                            {item.desc}
                          </p>
                          <p className="text-[10px] font-mono text-neutral-400">
                            {item.subtext}
                          </p>
                        </div>
                      </div>

                      {/* Bottom action bar */}
                      <div className="border-t border-neutral-100 pt-4 flex justify-between items-center">
                        <span className="font-mono text-[9px] text-[#a3a3a3] uppercase">BILIBILI SPECIAL PROJECT</span>
                        <a 
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-xs font-bold text-neutral-950 tracking-wider flex items-center hover:underline focus:outline-none cursor-pointer"
                        >
                          <span>{item.linkText}</span>
                          <ChevronRight className="w-4 h-4 ml-0.5" />
                        </a>
                      </div>
                    </div>
                  );
                }

                return (
                  <div 
                    key={item.id}
                    className="border border-neutral-200 bg-white group p-5 flex flex-col justify-between space-y-6 hover:shadow-lg hover:border-neutral-900 transition-all duration-300"
                  >
                    
                    {/* Photo screenshot container with subtle ratio overlay */}
                    <div className="space-y-3 text-left">
                      <div className="relative overflow-hidden border border-neutral-100 bg-neutral-50 aspect-video grayscale group-hover:grayscale-0 transition-all duration-500">
                        <img 
                          src={item.thumbnail} 
                          alt={item.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3 bg-neutral-950 text-white font-mono text-[9px] tracking-widest uppercase px-2 py-0.5">
                          {item.category}
                        </div>
                      </div>

                      <h3 className="text-neutral-950 font-bold text-sm tracking-tight pt-2 group-hover:text-neutral-900 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-neutral-500 text-xs leading-relaxed line-clamp-2">
                        {item.desc}
                      </p>
                    </div>

                    {/* Micro interaction action bar */}
                    <div className="border-t border-neutral-100 pt-4 flex justify-between items-center">
                      <span className="font-mono text-[9px] text-[#a3a3a3] uppercase">INTELLIGENCE REPORT</span>
                      <button 
                        onClick={() => {
                          setActiveModalId(item.id);
                          setModalSlideIdx(0);
                        }}
                        className="font-mono text-xs font-bold text-neutral-950 tracking-wider flex items-center hover:underline focus:outline-none cursor-pointer"
                      >
                        <span>{t.portfolio.view}</span>
                        <ChevronRight className="w-4 h-4 ml-0.5" />
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* SECTION 5: SHARE (生活 & 洞察) */}
        <section 
          id="share" 
          ref={sectionRefs.share}
          className="pb-16 scroll-mt-24 border-t border-neutral-200 pt-16"
        >
          <div className="space-y-12">
            
            {/* Header section matching previous sections */}
            <div className="border-l-4 border-neutral-950 pl-6 space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-neutral-950">
                {t.share.title}
              </h2>
              <p className="text-neutral-400 font-mono text-xs tracking-wider">
                {t.share.subtitle}
              </p>
            </div>

            {/* Tab Controller Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200/60 pb-3">
              <div className="flex flex-wrap gap-1.5 text-left" id="share-tab-container">
                {["vlogger", "writer", "traveler", "badminton", "reading"].map((tab) => {
                  const isActive = activeShareTab === tab;
                  const label = {
                    vlogger: lang === 'zh' ? 'Vlogger 视频生活' : 'Vlogger',
                    writer: lang === 'zh' ? 'Writer 散文随笔' : 'Writer',
                    traveler: lang === 'zh' ? 'Traveler 走走停停' : 'Traveler',
                    badminton: lang === 'zh' ? 'Badminton 运动羽球' : 'Badminton',
                    reading: lang === 'zh' ? 'Reading 读书阅读' : 'Reading'
                  }[tab as "vlogger" | "writer" | "traveler" | "badminton" | "reading"];
                  return (
                    <button
                      key={tab}
                      id={`btn-share-tab-${tab}`}
                      onClick={() => setActiveShareTab(tab)}
                      className={`font-mono text-xs font-bold tracking-wider px-4 py-2 border select-none transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "bg-neutral-950 text-white border-neutral-950 shadow-sm"
                          : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Tips */}
              <span className="font-mono text-[10px] text-neutral-400 tracking-wider">
                {lang === 'zh' ? '← 左右滑动/拖拽浏览内容 →' : '← Drag/Scroll horizontally to view →'}
              </span>
            </div>

            {/* Selected Tab Remark Note */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeShareTab}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="bg-neutral-50 border-l-2 border-neutral-900 p-4 text-left rounded-r"
              >
                <div className="flex flex-col space-y-1">
                  <span className="font-mono text-[9px] uppercase font-bold text-neutral-400 tracking-widest">
                    {lang === 'zh' ? '主页备注 / PROFILE MEMO' : 'PROFILE MEMO'}
                  </span>
                  <p className="text-neutral-700 text-xs sm:text-[12px] leading-relaxed font-sans font-medium">
                    {TAB_REMARKS[lang][activeShareTab as keyof typeof TAB_REMARKS['zh']]}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider cards with horizontal scroll indicator */}
            <div className="relative">
              
              {/* Cards Container */}
              <div 
                ref={shareScrollRef}
                onScroll={handleShareScroll}
                className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory scrollbar-none"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {SHARE_ITEMS[lang][activeShareTab as keyof (typeof SHARE_ITEMS)["zh"]].map((card, idx) => {
                  const cardLink = (card as any).link;
                  const content = (
                    <>
                      {/* Cover image wrap */}
                      <div className="relative overflow-hidden flex items-center justify-center bg-white">
                        <img 
                          src={card.image} 
                          alt={card.title}
                          className="w-full h-auto block group-hover:scale-[1.01] transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-neutral-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="font-mono text-[9px] text-white bg-neutral-950/80 px-2.5 py-1 tracking-widest uppercase rounded">
                            {cardLink 
                              ? (lang === 'zh' ? '跳转链接' : 'VISIT')
                              : (lang === 'zh' ? '点击阅读' : 'READ')
                            }
                          </span>
                        </div>
                      </div>

                      {/* Meta info & description */}
                      <div className="p-3 flex-1 flex flex-col justify-start text-left">
                        <p className="text-neutral-800 text-[11px] sm:text-[11px] leading-relaxed font-sans font-medium">
                          {card.title}
                        </p>
                      </div>
                    </>
                  );

                  if (cardLink) {
                    return (
                      <a 
                        key={idx}
                        href={cardLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 w-[220px] sm:w-[260px] md:w-[280px] bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col justify-between snap-start group cursor-pointer hover:border-neutral-800 hover:shadow-md transition-all duration-300"
                      >
                        {content}
                      </a>
                    );
                  }

                  return (
                    <div 
                      key={idx}
                      onClick={() => setActiveShareCard(card)}
                      className="flex-shrink-0 w-[220px] sm:w-[260px] md:w-[280px] bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col justify-between snap-start group cursor-pointer hover:border-neutral-800 hover:shadow-md transition-all duration-300"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Scrollbar Indicator Bar (replicated from Xiaohongshu trace tracker) */}
              <div className="flex justify-between items-center mt-6">
                
                {/* Visual track line indicator */}
                <div className="flex items-center gap-4">
                  <div className="w-32 h-[3px] bg-neutral-100 rounded-full relative overflow-hidden">
                    <div 
                      className="absolute top-0 bottom-0 bg-neutral-900 rounded-full transition-all duration-150" 
                      style={{ left: `${shareScrollPct * 0.75}%`, width: '25%' }}
                    />
                  </div>
                  <span className="font-mono text-[9px] text-neutral-400 tracking-wider">
                    {Math.round(shareScrollPct)}%
                  </span>
                </div>

                {/* Quick Slide Arrow controls for desktop/trackpad convenience */}
                <div className="flex gap-1.5 font-mono">
                  <button 
                    onClick={() => scrollShare("left")}
                    className="w-8 h-8 border border-neutral-200 hover:border-neutral-800 flex items-center justify-center text-neutral-500 hover:text-neutral-950 transition-colors cursor-pointer rounded-full"
                    id="btn-scroll-share-prev"
                    title={lang === 'zh' ? '向左滑动' : 'Scroll Left'}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => scrollShare("right")}
                    className="w-8 h-8 border border-neutral-200 hover:border-neutral-800 flex items-center justify-center text-neutral-500 hover:text-neutral-950 transition-colors cursor-pointer rounded-full"
                    id="btn-scroll-share-next"
                    title={lang === 'zh' ? '向右滑动' : 'Scroll Right'}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>

          </div>
        </section>

      </main>

      {/* PORTFOLIO SLIDESHOW MODAL POPUP */}
      <AnimatePresence>
        {activeModalId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark overlay backdrop with blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalId(null)}
              className="absolute inset-0 bg-neutral-950/70 backdrop-blur-sm"
            />

            {/* Modal Body card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative bg-white border border-neutral-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto z-10 p-6 sm:p-10 shadow-2xl flex flex-col justify-between"
            >
              
              {/* Close corner button */}
              <button 
                onClick={() => setActiveModalId(null)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Internal Content layout */}
              {(() => {
                const item = t.portfolio.items.find(x => x.id === activeModalId);
                if (!item || item.isVideo) return null;
                const activeSlide = item.slides[modalSlideIdx];
                
                return (
                  <div className="space-y-8 text-left">
                    
                    {/* Header bar */}
                    <div className="border-b border-neutral-200 pb-4 pr-10">
                      <span className="font-mono text-[10px] text-neutral-400 tracking-wider uppercase block">{item.category}</span>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-neutral-950 mt-1">{item.title}</h3>
                    </div>

                    {/* Horizontal split */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      
                      {/* Left: Presentation wire representation */}
                      <div className="lg:col-span-7 space-y-4">
                        <div className="border border-neutral-900 p-2 bg-neutral-50 aspect-video flex items-center justify-center relative overflow-hidden">
                          
                          {/* Use image if available, otherwise display inner slate illustration */}
                          {(activeSlide as any).image ? (
                            <img 
                              src={(activeSlide as any).image} 
                              alt={activeSlide.title}
                              className="w-full h-full object-contain"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-full h-full border border-neutral-200 bg-white p-6 justify-between flex flex-col relative select-none">
                              
                              {/* Slide Mock header */}
                              <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
                                <span className="font-mono text-[8px] text-neutral-400">JADE ZAN RESEARCH SHEET // PAGE {modalSlideIdx + 1}</span>
                                <div className="w-1.5 h-1.5 bg-neutral-950 rounded-full" />
                              </div>

                              {/* Slide Content text */}
                              <div className="space-y-2 py-4">
                                <h4 className="font-display font-bold text-neutral-950 text-xs sm:text-sm">
                                  {activeSlide.title}
                                </h4>
                                <p className="text-[11px] text-neutral-400 leading-relaxed font-mono">
                                  {activeSlide.desc}
                                </p>
                              </div>

                              {/* Slide footer decoration */}
                              <div className="flex justify-between items-center border-t border-neutral-100 pt-2 text-[8px] font-mono text-neutral-300">
                                <span>UPENN 행동学 및 의사결정</span>
                                <span>CONFIDENTIAL // OGILVY_IPSOS_REF</span>
                              </div>

                            </div>
                          )}

                          <div className="absolute bottom-4 right-4 bg-neutral-950 text-white font-mono text-[10px] px-2.5 py-0.5">
                            {modalSlideIdx + 1} / {item.slides.length}
                          </div>
                        </div>

                        {/* Pagination control circles */}
                        <div className="flex justify-between items-center">
                          <div className="flex gap-1">
                            {item.slides.map((_, i) => (
                              <button 
                                key={i}
                                onClick={() => setModalSlideIdx(i)}
                                className={`w-6 h-1.5 transition-all cursor-pointer ${i === modalSlideIdx ? "bg-neutral-950" : "bg-neutral-200"}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right: Analytical context text */}
                      <div className="lg:col-span-5 space-y-4 text-xs">
                        <div className="space-y-2">
                          <span className="font-mono text-[10px] text-[#a3a3a3] uppercase tracking-wider block">DELIVERABLE STANDARD</span>
                          <p className="text-neutral-500 leading-relaxed text-[11px]">
                            {item.detailText}
                          </p>
                        </div>
                      </div>

                    </div>



                  </div>
                );
              })()}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SHARE CARD INTERACTIVE DETAIL MODAL */}
      <AnimatePresence>
        {activeShareCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark fuzzy backdrop overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveShareCard(null)}
              className="absolute inset-0 bg-neutral-950/70 backdrop-blur-sm"
              id="share-modal-backdrop"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", duration: 0.35 }}
              className="relative bg-white border border-neutral-900 w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10 p-6 sm:p-8 shadow-2xl flex flex-col justify-between rounded"
              id="share-modal-content"
            >
              
              {/* Close corner button */}
              <button 
                onClick={() => setActiveShareCard(null)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer z-20"
                id="share-modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Full Content */}
              <div className="space-y-6 text-left">
                
                {/* Visual Image / Scrollable Album */}
                <div 
                  className={`border border-neutral-200 bg-neutral-50 rounded relative ${activeShareCard.images && activeShareCard.images.length > 0 ? "flex gap-3 overflow-x-auto p-4 scroll-smooth snap-x snap-mandatory w-full scrollbar-none h-[280px] sm:h-[360px]" : "flex items-center justify-center overflow-hidden"}`}
                  style={activeShareCard.images && activeShareCard.images.length > 0 ? { scrollbarWidth: "none", msOverflowStyle: "none" } : undefined}
                >
                  {activeShareCard.images && activeShareCard.images.length > 0 ? (
                    activeShareCard.images.map((imgUrl, i) => (
                      <img 
                        key={i} 
                        src={imgUrl} 
                        alt={`${activeShareCard.title} ${i + 1}`}
                        className="flex-shrink-0 w-[85%] sm:w-[75%] snap-center object-cover h-full block rounded border border-neutral-200 bg-white"
                        referrerPolicy="no-referrer"
                        id={i === 0 ? "share-modal-img" : undefined}
                      />
                    ))
                  ) : (
                    <img 
                      src={activeShareCard.image} 
                      alt={activeShareCard.title}
                      className="max-w-full max-h-[380px] object-contain block rounded"
                      referrerPolicy="no-referrer"
                      id="share-modal-img"
                    />
                  )}
                </div>

                {/* Album Scrollable Help Indicator */}
                {activeShareCard.images && activeShareCard.images.length > 0 && (
                  <div className="flex justify-between items-center text-[10px] text-neutral-400 font-mono -mt-3 px-1">
                    <span className="flex items-center gap-1">
                      <span className="inline-block w-2 h-2 rounded-full bg-neutral-900 animate-pulse" />
                      {lang === 'zh' ? '多图相册' : 'MULTI-PHOTO'} ({activeShareCard.images.length})
                    </span>
                    <span>{lang === 'zh' ? '← 往右滑动查看更多照片 →' : '← Swipe / Scroll right for more →'}</span>
                  </div>
                )}

                {/* Info and text */}
                <div className="space-y-4">
                  {/* Category and platform publishing location tag */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-white bg-neutral-900 px-2 py-0.5 uppercase tracking-wider font-extrabold rounded">
                        {activeShareTab.toUpperCase()}
                      </span>
                    </div>

                    {(activeShareCard.platform || activeShareTab === 'traveler' || activeShareTab === 'writer') && (
                      <div className="flex items-center gap-1 text-neutral-500 font-mono text-[10px]">
                        <span>
                          {(activeShareTab === 'traveler' || activeShareTab === 'writer') 
                            ? (lang === 'zh' ? '拍摄设备：' : 'Equipment: ') 
                            : (lang === 'zh' ? '发表平台：' : 'Platform: ')}
                        </span>
                        <span className="font-sans font-semibold text-neutral-800">
                          {activeShareTab === 'traveler' 
                            ? 'DJI Pocket 3' 
                            : (activeShareTab === 'writer' ? 'DJI Pocket 3, iphone' : activeShareCard.platform)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Title of the article */}
                  <h3 className="font-sans text-xs sm:text-sm font-bold text-neutral-950 leading-snug">
                    {activeShareCard.title}
                  </h3>

                  {activeShareTab === "writer" && activeShareCard.content && (
                    <div className="mt-4 pt-4 border-t border-neutral-100 text-xs sm:text-[13px] text-neutral-600 space-y-4 whitespace-pre-wrap font-sans leading-relaxed text-left">
                      {activeShareCard.content}
                    </div>
                  )}


                </div>
              </div>

              {/* Footer action to close or indicate read status */}
              <div className="mt-6 pt-4 border-t border-neutral-100 flex justify-end">
                <button
                  onClick={() => setActiveShareCard(null)}
                  className="font-mono text-[10px] uppercase font-bold tracking-wider px-4 py-2 border border-neutral-900 bg-neutral-950 text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                  id="share-modal-footer-close-btn"
                >
                  {lang === 'zh' ? '返回列表 / CLOSE' : 'CLOSE'}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 bg-neutral-50 py-16 text-center text-xs text-neutral-400 space-y-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-mono">
            <MapPin className="w-3.5 h-3.5" />
            <span>{t.footer.location}</span>
          </div>
          <p className="text-[#737373] text-center max-w-md md:max-w-none leading-relaxed">
            {t.footer.copyNotice}
          </p>
        </div>
      </footer>

    </div>
  );
}
