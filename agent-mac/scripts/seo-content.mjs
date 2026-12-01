import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const siteUrl = 'https://wodemac.com';
export const verifiedDate = '2026-11-08';
// Date of the latest homepage content change; drives the homepage lastmod and dateModified.
export const homeUpdated = '2026-11-21';
export const guides = [
  {
    slug: 'mac-mini-rental',
    published: '2026-11-07',
    pair: 'mac-mini-rental-california',
    title: '美国加州 Mac mini 租赁：费用、用途与选型',
    description: '了解 WodeMac 美国加州独享 Mac mini 的租赁范围、四种付款周期、模型费用边界、远程开发与测试用途，以及下单前要确认的配置和交付事项。',
    answer: 'WodeMac 提供位于美国加州、由一位客户独享的实体 Mac mini，用于软件开发与测试。租机费用与第三方 AI 账号、订阅和模型用量分开；应先确认项目、配置、远程连接和账号资格，再选择付款周期。',
    sections: [
      ['租到的是整台机器，还是共享虚拟机？', '<p>服务条款说明，每台 Mac mini 只租给一位客户，不拆分给不同客户共用。你通过远程桌面或相应开发工具使用这台机器，可以为团队选择多台。具体芯片、内存、存储、远程访问方式和可交付台数，应以下单页面及确认的交付清单为准。</p><p>独享机器不等于只有客户能以任何方式访问：为了维护与排障，WodeMac 和托管服务商保留管理权限。涉及客户代码、密钥或商业数据时，应先确认访问权限、备份和团队共享安排。</p>'],
      ['可以用来做什么？', '<p>当前服务范围为软件开发与测试，例如制作产品原型、开发网页或小工具、运行自动化脚本、安装开发依赖，以及执行构建与测试。选择环境时，先列出操作系统、依赖、内存和存储需求，再用实际项目验证。</p><p>加州机器不是第三方 AI 服务的资格替代品。Claude Code、Codex 等工具使用客户本人或企业持有的账号，并遵守各自的地区、年龄、付款和使用规则。</p>'],
      ['租金和模型费用怎样区分？', '<p>下表为当前单台基础租赁方案，币种为美元，按所选周期一次支付。它不是完整 AI 订阅套餐，也不代表模型调用额度。第三方账号、订阅及其他约定服务的费用需单独确认。</p>{{PRICE_TABLE}}<p>需要多台、合同或配套支持时，请查看当前结算页与服务条款，另行确认报价、续订和退款条件。本指南不把合作方案中的测算数字作为实际成交价。</p>'],
      ['下单前的核对清单', '<ol><li>确定一个需要交付的开发任务，以及谁负责验收。</li><li>确认芯片、内存、磁盘、系统和依赖是否满足该项目。</li><li>确认远程连接方式及你所在网络到加州的实际体验。</li><li>确认第三方工具账号、订阅、地区与年龄资格。</li><li>核对一次支付金额、计费起点、交付期限、续订及退款条款。</li><li>确定代码、权限、备份和服务结束时的数据处理方式。</li></ol><p>官网当前说明通常 24 小时内交付，最迟 3 个工作日，计费从付款当天开始。以当前订单和服务条款为准；“已提交订单”不等于付款或交付完成。</p>'],
    ],
    faqs: [
      ['租 Mac mini 是否包含 Claude 订阅？', '机器租金与第三方 AI 账号、订阅及模型用量分开。下单前逐项确认费用，不把机器租赁当作 Claude 订阅或使用资格。'],
      ['国内用户可以远程连接吗？', '能否顺畅连接取决于你所在网络、所用远程工具和项目要求。应先确认连接方式和实际体验；本指南不承诺所有国内网络具有相同延迟或可用性。'],
      ['可以先只租一台吗？', '可以从一台和一个真实开发任务开始，确认配置、付款周期与验收要求，再决定是否为团队增加机器。实际可预订台数以当前服务信息为准。'],
    ],
  },
  {
    slug: 'mac-mini-rental-california',
    lang: 'en',
    published: '2026-11-20',
    pair: 'mac-mini-rental',
    about: ['Claude Code', 'Codex'],
    title: 'Mac mini rental in California: a dedicated hosted Mac for Claude Code, Codex and Xcode',
    description: 'Rent a physical M6 Mac mini hosted in California, used by one customer only and online 24/7. Claude Code and Codex preinstalled, admin rights, from $169 a month. What you get, what it costs and what to check before ordering.',
    answer: 'WodeMac rents physical M6 Mac minis hosted in California. Each machine goes to one customer, stays online 24/7, ships with Claude Code, Codex and a remote desktop app preinstalled, and gives you admin rights. Plans run from $169 a month to $1,723.80 a year, paid upfront for the machine only. Your Claude and OpenAI accounts, subscriptions and usage stay separate and stay yours. Delivery is usually within 24 hours and no later than 3 business days.',
    sources: 'claude',
    sections: [
      ['A whole machine, not a shared VM', '<p>Each Mac mini is rented to a single customer and is not split between customers. You reach it through the preinstalled WodeMac Remote Screen app, install whatever your project needs with admin rights, and can order several for a team. The current machine is an M6 Mac mini with a 12-core CPU, 16GB memory and 256GB storage.</p><p>Dedicated does not mean nobody else can ever reach it: WodeMac and the hosting provider keep administrative access for maintenance and troubleshooting. Before putting customer code, secrets or business data on it, agree on access, backups and what happens to the data when the rental ends.</p>'],
      ['What people use it for', '<ul><li>A hosted Mac for Claude Code or Codex that keeps working after you close your laptop.</li><li>Building and testing iOS and Mac apps with Xcode when your own computer runs Windows or Linux.</li><li>Long builds, test suites, automation scripts and scheduled jobs that need a machine which never sleeps.</li><li>One machine per developer for a team, so tasks, accounts and permissions stay apart.</li></ul><p>The service covers software development and testing. A Mac in California is not a substitute for eligibility: Claude Code and Codex run on your own or your company\'s accounts, under each provider\'s rules on regions, age, payment and use.</p>'],
      ['Pricing', '<p>Prices are per Mac, in US dollars, paid once for the chosen period. They cover the machine only, not an AI subscription or model credits.</p>{{PRICE_TABLE}}<p>Compared with paying monthly, the quarterly plan saves $25.35, half-yearly $101.40 and yearly $304.20. Yearly orders of 5 or more Macs get a further 2.5% off the first year; renewals are at the yearly price.</p>'],
      ['Checklist before you order', '<ol><li>Pick one real development task and decide who signs it off.</li><li>Check that the CPU, memory, disk, macOS version and dependencies fit that project.</li><li>Try the remote connection from your own network; latency to California depends on where you are.</li><li>Confirm your Claude, OpenAI or other tool accounts, subscriptions and eligibility.</li><li>Check the charge, billing start, delivery time, renewal and refund terms.</li><li>Decide how code, permissions, backups and end-of-rental data are handled.</li></ol><p>Delivery is usually within 24 hours and no later than 3 business days, and billing starts on the day of payment. A submitted order is not a payment or a delivery; the current order page and terms take precedence.</p>'],
    ],
    faqs: [
      ['Does the rental include a Claude or ChatGPT subscription?', 'No. The price covers the machine only. You sign in to Claude Code and Codex with your own accounts and pay the providers directly.'],
      ['Is the Mac shared with other customers?', 'No. Each physical Mac mini is rented to one customer. WodeMac and the hosting provider keep admin access for maintenance.'],
      ['How fast is delivery?', 'Usually within 24 hours, and no later than 3 business days after payment.'],
      ['Can I start with one Mac?', 'Yes. Start with one machine and one real task, check the setup and connection, then add more for the team if it works.'],
    ],
  },
  {
    slug: 'claude-code-remote-mac',
    published: '2026-11-07',
    pair: 'claude-code-mac-mini',
    title: '用远程 Mac 运行 Claude Code：准备与验收指南',
    description: '在租用远程 Mac 前，确认 Claude Code 账号与地区资格、项目权限、开发依赖、远程连接、构建测试及验收方式。机器与模型订阅分别核算。',
    answer: '远程 Mac 的作用是提供持续的开发与测试环境，保留项目、依赖和任务上下文。使用 Claude Code 前仍须具备符合官方规则的账号及服务资格；机器所在地、网络出口或租赁付款不能代替这些条件。',
    sections: [
      ['先确认账号与项目条件', '<p>先检查你本人或企业能否按 Anthropic 当前规则使用 Claude Code，账号是否由正确主体持有，以及订阅或 API 计费是否满足项目需要。WodeMac 提供机器与约定的环境支持，不转售、代持或共享第三方账号。</p><p>准备一个获得授权的代码仓库，写清项目负责人、要完成的任务和可以修改的范围。不要把生产密钥、客户数据或管理员权限直接塞进第一次试验；按照项目实际权限与数据要求配置。</p>'],
      ['连接与环境准备', '<ol><li>按交付说明完成首次远程登录，确认 macOS 和开发工具版本。</li><li>在客户授权范围内设置仓库访问，核实依赖安装与项目目录。</li><li>由客户通过官方流程登录自己的 Claude Code 账号或配置适用的服务方式。</li><li>先运行项目原有的构建、测试或检查命令，保存开始时的状态。</li><li>把需求拆成一个能验证的小任务，确认预期结果和禁止修改的内容。</li></ol><p>具体安装方式和系统要求会更新，执行前阅读 Claude Code 官方文档。不要把某一份安装命令长期当作唯一正确做法。</p>'],
      ['用真实任务验收', '<p>适合第一轮验收的任务包括：修复一个可复现问题、增加一项小功能、补齐一组有实际意义的测试，或把原型推进到可演示状态。记录任务输入、修改内容、检查命令、人工审查和可采用的结果。</p><p>同一项目应比较可复核的用时、返工与成果质量，不用未经验证的“提效几倍”代替验收。构建通过也不代表生产环境已经部署，更不代表业务收入发生变化。</p>'],
      ['持续运行与交接', '<p>远程机器可保留代码与依赖，但任务能否持续运行仍取决于电源、网络、进程、账号额度和工具状态。重要任务应保留日志、版本提交和明确的停止条件。不要把“全天候机器”表述为每个 Agent 任务都保证不中断。</p><p>验收后由负责人检查代码差异、权限和数据处理，再按项目流程决定是否合并或部署。服务结束前按条款安排导出、备份与数据清理。</p>'],
    ],
    faqs: [
      ['租一台美国 Mac 就一定能使用 Claude Code 吗？', '不能。客户仍须符合 Anthropic 当前的账号、地区、年龄及其他使用条件。机器所在地或网络出口不能替代资格。'],
      ['机器租金是否增加 Claude 的模型额度？', '不会因租用机器自动增加第三方订阅或模型额度。机器、第三方订阅和模型用量应分别核算。'],
      ['怎样判断这个环境适不适合我的项目？', '使用已获授权的真实项目，先跑原有构建与测试，再完成一个边界清楚的小任务，检查连接体验、结果质量与成本。'],
    ],
  },
  {
    slug: 'teams-and-educators',
    published: '2026-11-07',
    title: '出海开发团队与 AI 编程老师怎样选择远程 Mac',
    description: '按出海开发团队、成年 AI 编程老师和实施服务商的真实项目，确认独享远程 Mac 的任务、权限、交付物、验收及支持边界。',
    answer: '出海开发团队应先选择影响开发交付的真实任务；AI 编程老师应先跑通自己的可复现课程项目。两类客户都需要先核对账号资格、代码权限、环境配置和验收方式，再讨论机器数量和服务费用。',
    sections: [
      ['出海开发团队：先选一个项目', '<p>如果团队正在开发海外产品，可从产品原型、已有项目的一项功能、自动化脚本或构建测试开始。指定一个负责业务判断和代码验收的人，确定哪些结果可以被直接采用，哪些仍需要人工审查。</p><p>多台机器的需求应来自项目隔离、并行任务、权限或配置要求，而不是简单按团队人数推算。先核实单台机器的实际适配，再扩展到更多岗位和项目。</p>'],
      ['AI 编程老师：先完成自己的课程作品', '<p>选择一个老师本人有权使用、可以反复演示的编程项目，例如小网页、互动工具或自动化脚本。把需求、版本、操作过程、常见错误和验收命令一起整理，课程价值来自可复现的方法与真实作品。</p><p>老师认可环境和支持后，再讨论是否适合向有真实需求的成年学员或企业客户介绍。推广与教学分开表达，说明合作关系和费用，不承诺招生、收入或学习效果。</p>'],
      ['实施伙伴：先划清责任', '<p>业务诊断、代码开发、机器配置、第三方订阅、客户支持和故障处理，分别由谁承担，应写入交付清单。WodeMac 的机器租赁不自动包含第三方账号、应用开发合同或无限支持。</p><p>使用客户代码和业务数据之前，确认授权范围和共享方式。只有经客户授权的案例才能对外展示；没有授权或还未完成的项目，不能写成成功案例。</p>'],
      ['家庭编程场景如何沟通？', '<p>如涉及家庭共同创作，咨询和工具操作先由成年家长负责，并确认第三方工具的年龄、地区和账号条件。先选择一个适合共同完成的编程作品，再确认参与时间、环境与支持范围。</p><p>远程机器不能替代教师或家长的判断，也不保证学习成绩、升学、收入或某种能力提升。不要以未成年人的个人资料作为营销线索。</p>'],
    ],
    faqs: [
      ['老师是否必须先成为推广伙伴？', '不必。可以先按客户身份确认自己的项目和环境是否适合，认可价值后再单独讨论推广合作。'],
      ['能否把示意图当成客户成果？', '不能。场景示意、演示数据和真实客户案例应明确区分；公开客户成果需要授权和可核对的事实。'],
      ['团队采购前需要准备什么？', '准备项目负责人、实际任务、所需配置、代码和数据授权、账号资格、预算范围及验收方法，再确认机器台数和服务清单。'],
    ],
  },
  {
    slug: 'partners',
    published: '2026-11-07',
    title: 'Mac mini 租赁渠道合作：推广、经销与常见问题',
    description: '了解 WodeMac 推广伙伴与经销商的区别、客户首单佣金、归属与结算核对、交付分工、合作内容披露和联系入口。',
    answer: 'WodeMac 面向拥有开发团队、AI 编程教学或实施客户资源的伙伴开放合作。推广伙伴通过专属链接介绍客户，按符合规则的客户首单真实付款计佣；经销商的合作方式、价格和支持边界另行确认。',
    sections: [
      ['推广伙伴与经销商有什么区别？', '<p>推广伙伴登录后生成专属链接，介绍有真实开发或测试需求的客户，佣金以系统归属和有效首单为依据。经销商则需要单独确认客户关系、报价、合同、交付责任和支持安排。没有签约或确认合作前，候选对象不能称为已合作伙伴。</p><p>适合先讨论的对象包括 AI 编程老师、出海开发服务商、企业 IT 与 AI 实施团队。先选一个真实需求，明确服务能否交付，再决定是否持续推荐。</p>'],
      ['首单佣金怎样计算？', '<p>官网当前公布的客户首单佣金为：月付 7.5%、季付 10%、半年付 12.5%、年付 15%。续费、注册、未付款和退款订单不计佣，只有一级推广奖励。实际明细由账户中的有效订单与归属记录确认，每月对账，人工结算。</p><p>这些比例不保证任何人会获得收入。链接发出、客户访问或订单创建，都不等于已付费或已产生可结算佣金。管理员配置及正式规则如有更新，应先核对再传播。</p>'],
      ['合作前应确认哪些事？', '<ol><li>伙伴主要服务谁，是否存在明确的开发或测试任务。</li><li>客户同意由谁联系，代码、资料和账号怎样授权。</li><li>机器、环境、项目实施、第三方订阅及售后各由谁负责。</li><li>客户归属、链接有效条件、退款处理、结算凭据与争议处理如何核对。</li><li>经销价格、整套服务费用及合同条款是否已书面确认。</li></ol><p>批量报价与整套配套服务费用需要按当前官网结算和确认报价处理，不把营销方案测算当成自动生效的商业协议。</p>'],
      ['怎样开始一场有效的合作沟通？', '<p>提供你服务的客户类型和一个真实项目即可开始。第一轮先讨论客户要完成什么、现有环境缺什么、谁负责验收，以及双方能够承担的交付环节；不需要先发送私人客户表或账号密码。</p><p>推广内容应如实说明合作关系，遵守所在平台规则。对方拒绝或要求停止后，不继续追发；不买私人通讯录、不群发、不用虚构案例或收入承诺吸引伙伴。</p>'],
    ],
    faqs: [
      ['发了推广链接就会有佣金吗？', '不会。需要符合归属规则并有真实、有效的客户首单付款；访问、注册、未付款、退款和续费都不能直接记为首单佣金。'],
      ['经销商价格和整套支持费用是多少？', '需要根据客户任务、配置、支持清单及双方责任单独沟通，不能把机器基础租金或方案测算视为完整服务报价。'],
      ['如何联系 WodeMac 讨论合作？', '可通过官网合作区的微信或公开联系邮箱说明客户类型和真实项目；推广伙伴的专属链接从官网账户入口生成。'],
    ],
  },
  {
    slug: 'codex-remote-mac',
    published: '2026-11-07',
    pair: 'codex-mac-mini',
    title: '用远程 Mac 运行 OpenAI Codex：预装环境、账号与验收',
    description: '在美国加州独享 Mac mini 上使用 OpenAI Codex CLI 或 Codex 应用：机器已预装 Codex，客户用自己的 ChatGPT 或 API 账号登录。了解账号条件、项目准备、持续运行和验收方法。',
    answer: 'WodeMac 的独享 Mac mini 交付时已预装 OpenAI Codex 和 Claude Code，管理员权限归客户。Codex 使用客户本人或企业的 ChatGPT 账号或 OpenAI API 登录，WodeMac 不另收模型费用，也不提供或共享 OpenAI 账号；客户需自行符合 OpenAI 当前的地区与使用规则。',
    sources: 'openai',
    sections: [
      ['Codex 在这台 Mac 上怎样工作？', '<p>Codex 是 OpenAI 的编程 Agent，可以在终端里读写代码、运行命令和测试。机器交付时已经装好 Codex，你通过远程桌面打开终端，进入项目目录即可启动。它运行在这台加州 Mac 上，代码、依赖和任务记录都留在这台独享机器里，不占用你自己电脑的资源。</p><p>同一台 Mac 也预装了 Claude Code，可以在不同项目或不同终端里分别使用两种工具，再按真实结果决定团队的主力工具。</p>'],
      ['账号和费用怎样分开？', '<p>租金只含机器。Codex 用这台 Mac 上客户自己的登录：可以是客户的 ChatGPT 订阅账号，也可以是客户的 OpenAI API Key，按 OpenAI 的计费规则结算。WodeMac 不转售、代持或共享 OpenAI 账号，也不因租用机器增加任何模型额度。</p>{{PRICE_TABLE}}<p>机器所在地或网络出口不能替代 OpenAI 对地区、年龄和付款方式的要求；使用前请自行核对 OpenAI 当前支持的国家和地区。</p>'],
      ['第一次使用的准备步骤', '<ol><li>按交付说明远程登录，确认 macOS、Codex 和 Git 版本。</li><li>把有授权的代码仓库克隆到这台 Mac，安装项目依赖。</li><li>由客户本人通过官方流程登录 Codex，或在环境变量里配置自己的 API Key。</li><li>先运行项目原有的构建和测试，保存起点状态。</li><li>给 Codex 一个边界清楚的小任务，并说明不能修改的目录和密钥。</li></ol><p>Codex 的安装方式、权限模式和配置项会更新，执行前阅读 OpenAI 官方文档。</p>'],
      ['适合交给 Codex 的任务', '<p>适合第一轮验证的任务有：修复一个能复现的问题、补一组测试、重构一个模块、把原型推进到可演示状态，或者在 macOS 上跑 iOS 与 Mac 应用的构建。记录任务描述、改动、检查命令和人工审查结论，用可复核的结果判断是否扩展到团队。</p><p>长时间任务仍会受账号额度、网络和进程状态影响。重要任务要保留日志和版本提交，设好停止条件。</p>'],
    ],
    faqs: [
      ['WodeMac 的 Mac mini 预装了 Codex 吗？', '预装了。交付时 Claude Code 和 Codex 都已装好，管理员权限归客户，其他 Agent 可以自己安装。'],
      ['租机器包含 ChatGPT 或 OpenAI API 费用吗？', '不包含。价格只含机器；Codex 用客户自己的 ChatGPT 账号或 OpenAI API Key，按 OpenAI 的规则计费，WodeMac 不另收费。'],
      ['可以同时用 Codex 和 Claude Code 吗？', '可以。两种工具都已预装，可以在同一台 Mac 的不同终端或不同项目里使用，各自用客户自己的账号登录。'],
    ],
  },
  {
    slug: 'claude-code-vs-codex',
    published: '2026-11-07',
    pair: 'compare-claude-code-and-codex',
    title: 'Claude Code 和 Codex 怎么选：在同一台 Mac 上实测对比',
    description: 'Claude Code 与 OpenAI Codex 都能在终端里写代码、跑测试。与其看评测，不如在同一台预装两种工具的独享 Mac 上，用自己的项目对比结果、成本和协作方式。',
    answer: 'Claude Code 来自 Anthropic，Codex 来自 OpenAI，两者都是能在终端里读写代码、执行命令的编程 Agent。哪个更适合，取决于你的项目、语言栈、账号条件和预算；最可靠的办法是在同一台机器、同一个项目上，用相同任务分别跑一遍再比较。WodeMac 的独享 Mac mini 两种工具都已预装。',
    sources: 'both',
    sections: [
      ['两者有什么相同和不同？', '<p>相同点：都在本地终端运行，能读懂代码仓库、修改文件、运行构建和测试，并按你的确认推进任务；都需要使用者自己的官方账号。</p><p>不同点主要在模型、账号与计费方式、权限与审批设计、配置文件和生态集成。Claude Code 使用 Anthropic 的 Claude 订阅或 API；Codex 使用 OpenAI 的 ChatGPT 订阅或 API。两边功能更新都很快，具体以各自官方文档为准，本页不给出固定排名。</p>'],
      ['用同一台 Mac 做公平对比', '<ol><li>选一个有授权的真实项目，先跑原有测试，记下起点提交。</li><li>准备 2–3 个边界清楚的任务，例如修一个 bug、加一项小功能、补测试。</li><li>为每个工具新建分支，给出完全相同的任务描述。</li><li>记录完成时间、需要人工介入的次数、测试结果和代码审查意见。</li><li>按实际账单核算两边的订阅或 API 费用。</li></ol><p>在同一台机器上比较，可以排除硬件、网络和依赖版本带来的差异。</p>'],
      ['团队怎样落地？', '<p>很多团队不会只押一种工具：例如一人一台 Mac，各自用习惯的 Agent，再用统一的代码审查和测试流程把关。机器、账号和项目权限分开管理，人员变动时也更容易交接。</p><p>年付一单 5 台及以上，第一年整单再减 2.5%。批量配置、合同或单独报价请联系 WodeMac。</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['Claude Code 和 Codex 哪个更好？', '没有对所有项目都成立的答案。建议在同一台机器、同一项目上用相同任务各跑一遍，比较结果质量、人工介入次数和实际费用。'],
      ['一台 Mac 上能同时装 Claude Code 和 Codex 吗？', '能。WodeMac 的独享 Mac mini 交付时两种工具都已预装，各自使用客户自己的账号登录。'],
      ['对比时需要两个账号吗？', '需要。Claude Code 用 Anthropic 的账号或 API，Codex 用 OpenAI 的账号或 API，都应由客户本人或企业持有，并符合各自的地区与使用规则。'],
    ],
  },
  {
    slug: 'ai-coding-agent-always-on-mac',
    published: '2026-11-07',
    pair: 'run-claude-code-24-7-remote-mac',
    title: '让 Claude Code、Codex 持续工作：为什么用一台 7×24 在线的独享 Mac',
    description: '把 Claude Code 或 Codex 放在一台 7×24 在线的美国加州独享 Mac mini 上：笔记本合盖、断网或下班后任务照常运行，代码和环境长期保留。了解适用场景、边界和成本。',
    answer: '编程 Agent 跑长任务时，最常见的中断原因是本机合盖、休眠、断网或被其他工作占满资源。把 Claude Code 或 Codex 放在一台 7×24 在线的独享 Mac mini 上，可以让任务在你离开电脑后继续运行，项目和依赖长期保留。它不能保证每个任务都不中断，账号额度和工具状态仍需你管理。',
    sources: 'both',
    sections: [
      ['什么情况下值得用一台常开的 Mac？', '<ul><li>任务要跑很久：大规模重构、补测试、批量修复、跑完整构建。</li><li>你的电脑经常合盖或出差移动，网络不稳定。</li><li>需要 macOS 环境，例如构建 iOS 或 Mac 应用，而手头只有 Windows 或 Linux 电脑。</li><li>团队想一人一台，各自的项目、依赖和权限互不干扰。</li></ul><p>如果只是偶尔问几个问题、改几行代码，本机运行就够了，不必额外租机器。</p>'],
      ['WodeMac 提供的是什么？', '<p>一台位于美国加州、只租给你一位客户的实体 M6 Mac mini（16GB 内存、256GB 存储），7×24 小时在线，预装 Claude Code 和 Codex，管理员权限归你。你可以用预装的远程屏幕工具打开整个桌面，或只把一个应用窗口拉到自己的电脑上并排使用。</p><p>通常 24 小时内交付，最迟 3 个工作日，计费从付款当天开始。</p>{{PRICE_TABLE}}'],
      ['持续运行的边界', '<p>机器常开不等于任务永不中断：账号额度用完、工具升级、网络波动、进程崩溃或任务本身出错，都会让 Agent 停下来。重要任务请使用 Git 分支、日志和明确的停止条件，回来后先看差异再合并。</p><p>为了维护和排障，WodeMac 与托管服务商保留管理权限。涉及生产密钥或客户数据时，先确认访问范围和备份方式。</p>'],
    ],
    faqs: [
      ['笔记本合上后，Claude Code 的任务还会继续吗？', '在本机运行时通常会随休眠中断。放在一台 7×24 在线的远程 Mac 上运行，关闭本机后任务仍会继续，但仍受账号额度、网络和工具状态影响。'],
      ['这台 Mac 是共享的虚拟机吗？', '不是。每台实体 Mac mini 只租给一位客户；为维护与排障，WodeMac 和托管服务商保留管理权限。'],
      ['一个月多少钱？', '月付 $169，季付 $481.65，半年付 $912.60，年付 $1,723.80（折合每月 $143.65），价格只含机器，不含第三方模型费用。'],
    ],
  },
  {
    slug: 'ios-app-claude-code-codex',
    published: '2026-11-07',
    pair: 'ios-development-without-mac',
    title: '用 Claude Code 或 Codex 开发 iOS 和 Mac 应用：没有 Mac 怎么办',
    description: '构建和签名 iOS、macOS 应用需要 macOS 和 Xcode。没有 Mac 或不想占用自己的电脑时，可以租一台预装 Claude Code 和 Codex 的美国加州独享 Mac mini，让 Agent 在上面写代码、跑构建和测试。',
    answer: 'iOS 和 macOS 应用的构建、模拟器测试和签名都需要运行 macOS 的 Mac 与 Xcode。用 Windows 或 Linux 的开发者，可以远程使用一台独享 Mac mini：在上面安装 Xcode，让 Claude Code 或 Codex 修改代码、执行 xcodebuild 和测试，再由你审查和提交。按照 Apple 的 macOS 许可，租用的 Mac 用于软件开发与测试。',
    sources: 'apple',
    sections: [
      ['为什么一定要 Mac？', '<p>Xcode 只能在 macOS 上运行，iOS 模拟器、应用签名和上传 App Store Connect 也都依赖它。跨平台框架（如 React Native、Flutter）同样需要在 Mac 上完成 iOS 构建。没有 Mac 的团队，常见做法是买一台、借一台，或者远程租一台。</p>'],
      ['在独享 Mac 上的工作流', '<ol><li>远程登录这台 Mac mini，用 Apple ID 从 App Store 安装 Xcode。</li><li>克隆项目，安装 CocoaPods、Swift Package 或其他依赖。</li><li>用客户自己的账号登录预装的 Claude Code 或 Codex。</li><li>让 Agent 修改代码，并用 xcodebuild 跑构建和单元测试，在模拟器里检查界面。</li><li>你审查差异后提交；证书和签名由客户自己的 Apple 开发者账号管理。</li></ol>'],
      ['配置和费用', '<p>机器是 M6 Mac mini，16GB 内存、256GB 存储。Xcode 和模拟器占用空间较大，建议只保留需要的模拟器运行时。租金只含机器；Apple 开发者计划、Claude 或 OpenAI 的账号费用都另行由客户承担。</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['没有 Mac 能用 Claude Code 开发 iOS 应用吗？', '编辑代码可以在任何电脑上进行，但构建、模拟器测试和签名需要 macOS 与 Xcode。可以远程使用一台独享 Mac mini 完成这些步骤。'],
      ['租来的 Mac 能上架 App Store 吗？', '可以用于开发、构建和测试。上架使用客户自己的 Apple 开发者账号和证书，账号归客户所有。'],
      ['Xcode 是预装的吗？', '预装的是 Claude Code、Codex 和 WodeMac 的工具。Xcode 体积较大且版本随项目而定，建议客户按需从 App Store 安装。'],
    ],
  },
  {
    slug: 'claude-code-mac-mini',
    published: '2026-11-07',
    pair: 'claude-code-remote-mac',
    lang: 'en',
    title: 'Run Claude Code on a dedicated Mac mini in California',
    description: 'A dedicated M6 Mac mini in California, online 24/7, with Claude Code and Codex preinstalled and admin rights for you. From $169 a month. See setup, account rules, pricing and limits.',
    answer: 'WodeMac rents physical Mac minis hosted in California, each to one customer only. Claude Code and OpenAI Codex come preinstalled and you get admin rights. You sign in to Claude Code with your own Anthropic account; WodeMac charges only for the machine and does not resell or share AI accounts.',
    sources: 'both',
    sections: [
      ['Why run Claude Code on a remote Mac?', '<p>Long agent runs stop when your laptop sleeps, loses Wi-Fi or is busy with other work. A Mac that stays online 24/7 keeps the repository, dependencies and running tasks in one place, so Claude Code can keep working after you close your own computer. It also gives Windows and Linux developers a real macOS machine for Xcode builds and tests.</p>'],
      ['What you get', '<ul><li>A physical M6 Mac mini (16GB memory, 256GB storage), not a shared VM.</li><li>Claude Code and Codex preinstalled, with admin rights.</li><li>Remote desktop through the preinstalled WodeMac Remote Screen app.</li><li>Delivery usually within 24 hours and no later than 3 business days.</li></ul>{{PRICE_TABLE}}<p>Annual orders of 5 or more Macs get a further 2.5% off the first year.</p>'],
      ['Accounts and limits', '<p>The price covers the machine only. Claude Code runs on your own Claude subscription or API key, under Anthropic\'s usage policies and supported regions. Hosting the Mac in California does not change those rules. For maintenance, WodeMac and its hosting provider keep administrative access.</p>'],
    ],
    faqs: [
      ['Is Claude Code preinstalled?', 'Yes. Claude Code and Codex are installed when the Mac is delivered. You sign in with your own account.'],
      ['How much does it cost?', '$169 monthly, $481.65 quarterly, $912.60 half-yearly or $1,723.80 yearly (about $143.65 a month), paid upfront for the machine only.'],
      ['Is the Mac shared with other customers?', 'No. Each physical Mac mini is rented to one customer. WodeMac and the hosting provider keep admin access for maintenance.'],
    ],
  },
  {
    slug: 'codex-mac-mini',
    published: '2026-11-07',
    pair: 'codex-remote-mac',
    lang: 'en',
    title: 'Run OpenAI Codex on a dedicated remote Mac mini',
    description: 'Use the Codex CLI or app on a dedicated M6 Mac mini in California that stays online 24/7. Codex and Claude Code are preinstalled; you sign in with your own ChatGPT or OpenAI API account.',
    answer: 'A WodeMac Mac mini ships with OpenAI Codex and Claude Code preinstalled. You sign in to Codex with your own ChatGPT plan or OpenAI API key, and WodeMac charges only for the machine. The Mac stays online 24/7 in California, so Codex tasks keep running after you close your laptop.',
    sources: 'openai',
    sections: [
      ['How it works', '<ol><li>Open the Mac through the preinstalled remote desktop app.</li><li>Clone an authorized repository and install its dependencies.</li><li>Sign in to Codex with your own ChatGPT account or set your own OpenAI API key.</li><li>Run the existing build and tests first, then give Codex a clearly scoped task.</li><li>Review the diff and test results before merging.</li></ol>'],
      ['Pricing', '{{PRICE_TABLE}}<p>The price is for the machine only. OpenAI usage is billed by OpenAI under your own account and its supported-country rules.</p>'],
      ['Compare Codex and Claude Code on one machine', '<p>Both agents are preinstalled, so you can give each the same task on separate branches of the same project and compare results, human intervention and cost without hardware or dependency differences.</p>'],
    ],
    faqs: [
      ['Is Codex preinstalled on the Mac?', 'Yes. Codex and Claude Code are installed at delivery, and you have admin rights to add other tools.'],
      ['Does the rental include ChatGPT or API credits?', 'No. You use your own ChatGPT plan or OpenAI API key; WodeMac does not add model fees or share accounts.'],
      ['Where is the Mac hosted?', 'In California, USA, operated by WodeMac Inc.'],
    ],
  },
  {
    slug: 'ios-development-without-mac',
    published: '2026-11-07',
    pair: 'ios-app-claude-code-codex',
    lang: 'en',
    title: 'Build iOS apps with Claude Code or Codex without owning a Mac',
    description: 'iOS builds, simulators and signing need macOS and Xcode. Rent a dedicated Mac mini in California with Claude Code and Codex preinstalled and let the agent build and test your app.',
    answer: 'Xcode only runs on macOS, so building and testing iOS apps needs a Mac. Developers on Windows or Linux can rent a dedicated Mac mini from WodeMac, install Xcode, and let Claude Code or Codex edit code, run xcodebuild and tests, and leave the diff for review. The Mac is used for software development and testing under Apple\'s macOS license.',
    sources: 'apple',
    sections: [
      ['Workflow', '<ol><li>Log in remotely and install Xcode from the App Store with your Apple ID.</li><li>Clone the project and install CocoaPods or Swift packages.</li><li>Sign in to the preinstalled Claude Code or Codex with your own account.</li><li>Have the agent change code and run xcodebuild, unit tests and the simulator.</li><li>Review and commit; certificates stay in your own Apple Developer account.</li></ol>'],
      ['Machine and pricing', '<p>M6 Mac mini, 16GB memory, 256GB storage, online 24/7 in California. Keep only the simulator runtimes you need.</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['Can I build iOS apps with Claude Code on Windows?', 'You can edit code anywhere, but builds, simulators and signing need macOS and Xcode. A remote dedicated Mac mini covers those steps.'],
      ['Is Xcode preinstalled?', 'Claude Code and Codex are preinstalled. Install the Xcode version your project needs from the App Store.'],
      ['Can I publish to the App Store from it?', 'Yes, using your own Apple Developer account and certificates for development, builds and uploads.'],
    ],
  },
  {
    slug: 'claude-code-install-mac',
    published: '2026-11-08',
    updated: '2026-11-20',
    pair: 'install-claude-code-on-mac',
    about: ['Claude Code'],
    title: '在 Mac 上安装和登录 Claude Code：官方三种方式、系统要求与首次使用',
    description: 'Claude Code 在 macOS 上的三种官方安装方式（原生安装脚本、Homebrew、npm）、系统要求、支持的账号类型和首次登录步骤。WodeMac 的独享 Mac mini 已预装 Claude Code，用自己的账号登录即可。',
    answer: 'Claude Code 官方提供三种 macOS 安装方式：原生安装脚本 curl -fsSL https://claude.ai/install.sh | bash、Homebrew 的 brew install --cask claude-code，以及 npm 的 npm install -g @anthropic-ai/claude-code。要求 macOS 13 以上、至少 4GB 内存和可用的网络；登录需要 Claude Pro、Max、Ultra、Team、Enterprise 或 Console（API）账号，免费版不含 Claude Code。WodeMac 交付的 Mac mini 已预装 Claude Code，你只需用自己的账号登录。',
    sources: 'claude-install',
    sections: [
      ['系统要求和账号条件', '<p>按官方文档，Claude Code 支持 macOS 13.0 以上、Windows 10 1809 以上和主流 Linux 发行版，硬件要求是 4GB 以上内存、x64 或 ARM64 处理器，并且需要联网。Agent 本身很轻，模型推理在 Anthropic 的服务器上完成，真正占用本机资源的是你的项目构建和测试。</p><p>登录需要 Claude Pro、Max、Ultra、Team、Enterprise 订阅，或 Console（按用量计费的 API）账号；免费版 claude.ai 不包含 Claude Code。账号必须由你本人或企业持有，并符合 Anthropic 当前支持的国家和地区规则，机器放在哪里都不改变这一点。WodeMac 不提供、不代持、不共享 Claude 账号。</p>'],
      ['三种官方安装方式', '<p>原生安装脚本是官方推荐的方式，装好后会在后台自动更新：</p><pre><code>curl -fsSL https://claude.ai/install.sh | bash</code></pre><p>用 Homebrew 安装。claude-code 跟随稳定通道，通常比最新版晚一周左右；想第一时间拿到新版本可以装 claude-code@latest。Homebrew 安装默认不会自动更新，需要手动运行 brew upgrade --cask claude-code（装的是 @latest 就把名字换成 claude-code@latest）：</p><pre><code>brew install --cask claude-code</code></pre><p>用 npm 安装需要 Node.js 22 以上，不要加 sudo。npm 包装的是同一个原生程序，升级时同样运行这条命令：</p><pre><code>npm install -g @anthropic-ai/claude-code@latest</code></pre><p>安装完成后新开一个终端，运行 claude --version 看到版本号即成功；claude doctor 可以检查安装和配置状态。安装方式和要求会更新，执行前以 Claude Code 官方文档为准。</p>'],
      ['首次登录和第一个任务', '<ol><li>在终端里进入你的项目目录，运行 claude。</li><li>第一次会要求登录：按提示在浏览器里用你的 Claude 账号完成；如果已设置 ANTHROPIC_API_KEY 环境变量，也可以选择用它。</li><li>Claude Code 会询问是否信任这个目录，确认后开始会话。</li><li>先让它运行项目原有的构建或测试，确认环境正常，再交给它一个边界清楚的小任务。</li><li>每次修改先看差异再提交，重要目录和密钥在任务描述里写明不能动。</li></ol>'],
      ['在 WodeMac 的 Mac mini 上使用', '<p>WodeMac 交付的独享 Mac mini 已经装好 Claude Code 和 Codex，管理员权限归你，不需要再执行上面的安装命令。用预装的远程屏幕工具打开这台 Mac 的桌面，开一个终端，进入项目目录运行 claude，用你自己的账号登录即可；需要更新时运行 claude update。</p><p>这台机器 7×24 在线，所以适合放长时间任务：把会话放进 tmux，或者用 Remote Control 从手机继续。租金只含机器，Claude 账号和用量按 Anthropic 的规则由你自己支付。</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['Claude Code 免费账号能用吗？', '不能。官方说明 Claude Code 需要 Pro、Max、Ultra、Team、Enterprise 或 Console（API）账号，免费版 claude.ai 不包含 Claude Code。'],
      ['Claude Code 对 Mac 配置要求高吗？', '官方要求 macOS 13 以上和至少 4GB 内存。Claude Code 本身很轻，模型推理在云端，真正占资源的是你的项目构建、测试和模拟器。'],
      ['WodeMac 的 Mac mini 还需要自己装 Claude Code 吗？', '不需要。交付时已预装，用你自己的账号登录即可；需要更新时运行 claude update。'],
    ],
  },
  {
    slug: 'install-claude-code-on-mac',
    lang: 'en',
    published: '2026-11-20',
    pair: 'claude-code-install-mac',
    about: ['Claude Code'],
    title: 'How to install Claude Code on a Mac: native installer, Homebrew or npm',
    description: 'The official ways to install Claude Code on macOS, the system requirements, which accounts can sign in, and how to check and update the install. On a WodeMac Mac mini, Claude Code is already installed.',
    answer: 'Claude Code installs on macOS 13 or later in three official ways: the native installer (curl -fsSL https://claude.ai/install.sh | bash, recommended and self-updating), Homebrew (brew install --cask claude-code) or npm (npm install -g @anthropic-ai/claude-code@latest, Node.js 22+). It needs 4GB of RAM and an internet connection. To sign in you need a Claude Pro, Max, Ultra, Team or Enterprise plan or a Claude Console account; the free plan does not include Claude Code. A WodeMac Mac mini arrives with Claude Code preinstalled, so you only sign in.',
    sources: 'claude-install',
    sections: [
      ['Requirements and accounts', '<p>According to the official setup docs, Claude Code runs on macOS 13.0 or later with 4GB+ RAM on an x64 or ARM64 processor, and it needs an internet connection. The agent itself is light because the model runs on Anthropic\'s servers; what uses your Mac\'s resources is your own project\'s builds and tests.</p><p>To sign in you need a Claude Pro, Max, Ultra, Team or Enterprise subscription, or a Claude Console account with API credits. The free claude.ai plan does not include Claude Code. Your account must be your own or your company\'s and follow Anthropic\'s supported-country rules; where the Mac is located does not change that. WodeMac does not provide, hold or share Claude accounts.</p>'],
      ['Three official install methods', '<p>The native installer is the recommended method and updates itself in the background:</p><pre><code>curl -fsSL https://claude.ai/install.sh | bash</code></pre><p>Homebrew has two casks: claude-code follows the stable channel, usually about a week behind, and claude-code@latest gets each release as it ships. Homebrew installs do not update themselves by default; run brew upgrade --cask claude-code, or claude-code@latest if that is the cask you installed. For the full Homebrew routine, see <a href="./install-claude-code-homebrew.html">Install Claude Code with Homebrew</a>.</p><pre><code>brew install --cask claude-code</code></pre><p>npm needs Node.js 22 or later and installs the same native binary. Do not use sudo; run the same command again to upgrade:</p><pre><code>npm install -g @anthropic-ai/claude-code@latest</code></pre><p>Open a new terminal and run claude --version. If the shell cannot find claude, the install directory is not on your PATH yet. claude doctor prints install health, settings errors and update status without starting a session.</p>'],
      ['First sign-in and first task', '<ol><li>Open a terminal in your project directory and run claude.</li><li>Sign in through the browser with your Claude account. If ANTHROPIC_API_KEY is set and you approve it, Claude Code uses the key instead.</li><li>Confirm that you trust the directory to start the session.</li><li>Ask it to run the project\'s existing build or tests first, then give it one small, clearly scoped task.</li><li>Review the diff before committing, and say which directories and secrets it must not touch.</li></ol><p>Type /login inside a session to switch accounts, and claude update to update by hand.</p>'],
      ['On a WodeMac Mac mini', '<p>A WodeMac dedicated Mac mini comes with Claude Code and Codex installed and admin rights for you, so you can skip the install. Open the Mac through the preinstalled remote desktop app, open a terminal in your project and run claude, then sign in with your own account.</p><p>The Mac stays online 24/7 in California, which suits long tasks: keep sessions in tmux or continue them from your phone with Remote Control. The price covers the machine only; Claude usage is billed by Anthropic to your account.</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['Can I use Claude Code with a free Claude account?', 'No. The official docs say Claude Code needs a Pro, Max, Ultra, Team, Enterprise or Console account; the free claude.ai plan does not include it.'],
      ['Which install method should I use on a Mac?', 'The native installer, unless you manage tools with Homebrew or npm. It is the recommended method and the only one that updates itself in the background.'],
      ['How do I check that Claude Code installed correctly?', 'Open a new terminal and run claude --version. For a fuller check of install health and settings, run claude doctor.'],
      ['Do I need to install Claude Code on a WodeMac Mac mini?', 'No. It is preinstalled at delivery; sign in with your own account and run claude update when you want the latest version.'],
    ],
  },
  {
    slug: 'install-claude-code-homebrew',
    lang: 'en',
    published: '2026-12-01',
    about: ['Claude Code'],
    title: 'brew install claude code: Homebrew setup, updates and fixes',
    description: 'Run brew install --cask claude-code to install Claude Code on a Mac. Stable vs @latest casks, manual updates, fixing a missing cask or duplicate installs, and the desktop app.',
    answer: 'Run brew install --cask claude-code to install Claude Code with Homebrew on macOS 13 or later; it puts the claude command in Homebrew\'s bin folder (/opt/homebrew/bin on Apple silicon). That cask follows the stable channel, about a week behind; brew install --cask claude-code@latest gets each release as it ships, and you can only have one of the two. Homebrew installs do not update themselves by default, so run brew upgrade --cask claude-code from time to time. If Homebrew says the cask does not exist, run brew update first. The Claude desktop app is a different cask: brew install --cask claude.',
    sources: 'homebrew',
    sections: [
      ['Install', '<pre><code>brew install --cask claude-code\nclaude --version</code></pre><p>The cask installs the claude command into Homebrew\'s bin folder, /opt/homebrew/bin on Apple silicon Macs and /usr/local/bin on Intel Macs. Open a new terminal, go to a project folder and run claude to start; the first run asks you to sign in in the browser.</p><p>If Homebrew answers "Cask \'claude-code\' is unavailable: No Cask with this name exists", your local Homebrew index is older than the cask. Refresh it and try again:</p><pre><code>brew update\nbrew install --cask claude-code</code></pre>'],
      ['Stable or latest: pick one cask', '<div class="table-wrap"><table><caption>The two Homebrew casks for Claude Code</caption><thead><tr><th scope="col">Cask</th><th scope="col">Release channel</th></tr></thead><tbody><tr><th scope="row">claude-code</th><td>Stable, usually about a week behind, skips releases with major regressions</td></tr><tr><th scope="row">claude-code@latest</th><td>Latest, every release as soon as it ships</td></tr></tbody></table></div><pre><code>brew install --cask claude-code         # stable\nbrew install --cask claude-code@latest  # latest</code></pre><p>The two casks conflict, so only one can be installed. To see which one you have:</p><pre><code>brew list --cask | grep claude-code</code></pre>'],
      ['Updating', '<p>Unlike the official native installer, a Homebrew install does not update itself by default. Upgrade it yourself, using the cask name you installed:</p><pre><code>brew upgrade --cask claude-code\n# or\nbrew upgrade --cask claude-code@latest</code></pre><p>Upgrading the cask you did not install prints "Cask \'claude-code@latest\' is not installed". If Homebrew installs an older version than you expect, run brew update first, or switch to claude-code@latest. claude doctor prints install health, settings errors and update status without starting a session.</p><p>To have Claude Code run the Homebrew upgrade for you in the background, set the environment variable CLAUDE_CODE_PACKAGE_MANAGER_AUTO_UPDATE=1; it upgrades only the Claude Code package and asks you to restart when done.</p>'],
      ['Duplicate installs and uninstalling', '<p>Installing Claude Code more than one way (Homebrew, npm and the native installer) leaves several claude commands on your PATH, and the one that runs may not be the one you update. List them:</p><pre><code>which -a claude</code></pre><p>Keep one install and remove only the others. Pick the line for each install you are removing:</p><pre><code>brew uninstall --cask claude-code          # Homebrew, stable cask\nbrew uninstall --cask claude-code@latest   # Homebrew, latest cask\nnpm uninstall -g @anthropic-ai/claude-code  # npm</code></pre><p>To remove a native install, follow the official <a href="https://code.claude.com/docs/en/setup#uninstall-claude-code">uninstall steps</a>. The official docs recommend the native installer (curl -fsSL https://claude.ai/install.sh | bash) when you have no reason to prefer Homebrew, because it updates in the background.</p>'],
      ['Claude Code or the Claude desktop app?', '<p>claude-code is the command-line tool you run in a terminal. The Claude desktop app is a separate cask and installs Claude.app, which updates itself:</p><pre><code>brew install --cask claude</code></pre><p>The desktop app also lets you use Claude Code without a terminal. Claude Code and the desktop app both need macOS 13 or later (Homebrew itself has its own macOS support policy), and both sign in with your own Claude account: Pro, Max, Ultra, Team, Enterprise or Console for Claude Code; the free plan does not include it.</p>'],
      ['Already installed on a WodeMac Mac mini', '<p>A WodeMac dedicated Mac mini in California arrives with Claude Code and Codex installed, admin rights for you and 24/7 uptime, so there is nothing to install; sign in with your own account and run claude update when you want the newest version. You can still add Homebrew and any other tools you need.</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['What is the Homebrew command for Claude Code?', 'brew install --cask claude-code. For the newest release instead of the stable channel, use brew install --cask claude-code@latest.'],
      ['Does Homebrew update Claude Code automatically?', 'Not by default. Run brew upgrade --cask claude-code (or claude-code@latest) yourself, or set CLAUDE_CODE_PACKAGE_MANAGER_AUTO_UPDATE=1 to let Claude Code run the upgrade in the background.'],
      ['Why does Homebrew say the claude-code cask does not exist?', 'Your local Homebrew index is out of date. Run brew update, then install again.'],
      ['Is brew install --cask claude the same thing?', 'No. That installs the Claude desktop app (Claude.app). The command-line Claude Code cask is claude-code.'],
    ],
  },
  {
    slug: 'codex-install-mac',
    published: '2026-11-08',
    about: ['Codex'],
    title: '在 Mac 上安装和登录 OpenAI Codex CLI：安装命令、ChatGPT 登录与 API Key',
    description: 'Codex CLI 在 macOS 上的官方安装方式（安装脚本、Homebrew、npm），用 ChatGPT 账号或 API Key 登录的步骤，以及在远程机器上用设备码登录的方法。WodeMac 的独享 Mac mini 已预装 Codex。',
    answer: 'Codex CLI 可以用 OpenAI 官方安装脚本 curl -fsSL https://chatgpt.com/codex/install.sh | sh、Homebrew 的 brew install --cask codex 或 npm 的 npm install -g @openai/codex 安装。首次在项目目录运行 codex 时选择「Sign in with ChatGPT」用自己的 ChatGPT 账号登录，或改用 OpenAI API Key；通过 SSH 使用远程机器时可以用 codex login --device-auth 完成设备码登录。WodeMac 的 Mac mini 已预装 Codex，直接登录即可。',
    sources: 'codex-install',
    sections: [
      ['账号条件', '<p>OpenAI 官方仓库建议用 ChatGPT 账号登录，把 Codex 作为 Plus、Pro、Business、Edu 或 Enterprise 套餐的一部分使用，各套餐的用量上限不同；也可以改用按用量计费的 OpenAI API Key。具体包含哪些套餐、额度多少，以 OpenAI 当前说明为准。</p><p>账号由你本人或企业持有，并符合 OpenAI 支持的国家和地区及使用规则。WodeMac 只提供机器，不提供、不代持、不共享 ChatGPT 或 OpenAI 账号，机器所在地也不能替代这些条件。</p>'],
      ['三种官方安装方式', '<p>官方安装脚本（macOS 和 Linux），更新时再运行一次同样的命令：</p><pre><code>curl -fsSL https://chatgpt.com/codex/install.sh | sh</code></pre><p>用 Homebrew 安装：</p><pre><code>brew install --cask codex</code></pre><p>用 npm 安装：</p><pre><code>npm install -g @openai/codex</code></pre><p>安装后运行 codex --version 确认。命令和要求会随版本更新，执行前阅读 Codex CLI 官方文档。</p>'],
      ['登录：ChatGPT 账号或 API Key', '<ol><li>进入项目目录运行 codex，首次会出现登录选项，选择「Sign in with ChatGPT」，在浏览器里完成登录。</li><li>如果你通过 SSH 连接一台没有桌面的远程机器，运行 codex login --device-auth：终端显示一个代码，你在自己电脑的浏览器里输入即可。</li><li>要用 API Key，按官方文档配置（通常是 OPENAI_API_KEY 环境变量），费用按 API 用量计。</li><li>登录后先让 Codex 跑一遍项目原有的构建和测试，再交给它一个范围清楚的小任务。</li></ol>'],
      ['在 WodeMac 的 Mac mini 上使用', '<p>WodeMac 的独享 Mac mini 交付时已预装 Codex 和 Claude Code，管理员权限归你。用预装的远程屏幕打开桌面后，在这台 Mac 自己的浏览器里就能完成 ChatGPT 登录；只走 SSH 的话用设备码登录。两种工具可以在不同终端里同时使用，各用各的账号。</p><p>机器 7×24 在线，长任务放进 tmux 后关掉远程桌面也会继续。租金只含机器，ChatGPT 或 API 费用按 OpenAI 规则由你自己支付。</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['Codex CLI 需要哪种 ChatGPT 套餐？', 'OpenAI 官方仓库建议用 Plus、Pro、Business、Edu 或 Enterprise 套餐的 ChatGPT 账号登录，各套餐用量上限不同；也可以改用按用量计费的 API Key。以 OpenAI 当前说明为准。'],
      ['通过 SSH 连接远程 Mac 时怎样登录 Codex？', '运行 codex login --device-auth 做设备码登录：终端显示一个代码，你在自己电脑的浏览器里输入即可，不需要在远程机器上打开浏览器。'],
      ['Codex 和 Claude Code 能装在同一台 Mac 上吗？', '能。WodeMac 的 Mac mini 两者都已预装，各用各的账号，互不影响。'],
    ],
  },
  {
    slug: 'claude-code-remote-control-mac',
    published: '2026-11-08',
    updated: '2026-11-20',
    pair: 'claude-code-remote-control-mac-mini',
    about: ['Claude Code'],
    title: '用手机继续 Claude Code 的任务：Remote Control 怎么用，为什么需要一台常开的 Mac',
    description: 'Claude Code 的 Remote Control 能把本机运行的会话接到手机、平板或浏览器上继续。这里说明启动命令、支持的套餐、主机必须在线的要求，以及一台 7×24 在线的独享 Mac mini 怎样作为主机。',
    answer: 'Remote Control 是 Claude Code 的官方功能：用 claude remote-control 启动，或在会话里输入 /remote-control（简写 /rc），之后就能在 claude.ai/code 或 Claude 手机 App 里继续同一个会话，而代码执行和文件读写仍留在原来的机器上。它支持 Pro、Max、Ultra、Team 和 Enterprise 订阅，不支持 API Key。服务器模式（claude remote-control）一个进程能同时跑多个会话，适合把一台机器当成随时可接的 Claude Code 主机。前提是那台机器一直开着、claude 进程一直在跑：笔记本合盖时任务停住，服务器模式断网约 10 分钟后还会自动退出。所以很多人把它放在一台 7×24 在线的 Mac mini 上。',
    sources: 'remote-control',
    sections: [
      ['Remote Control 是什么，不是什么', '<p>Remote Control 把 claude.ai/code 或 Claude 的 iOS、Android App 连到你机器上正在运行的 Claude Code 会话。整个过程中 Claude Code 一直在你的机器上运行，文件系统、MCP 服务器、工具和项目配置都还在，网页和手机只是一个操作窗口；你可以在终端、浏览器和手机之间交替发消息，还能从手机发照片和文件给它。</p><p>它不同于云端会话（cloud sessions）：云端会话运行在 Anthropic 的基础设施上，Remote Control 运行在你自己的机器上。官方文档也写明，机器必须一直开着，claude 进程也要一直运行；关掉终端或退出桌面应用，会话就下线了。</p><p>连接方式上，本机的 Claude Code 只向外发 HTTPS 请求，不开放任何入站端口，消息经 Anthropic API 通过 TLS 转发；连接期间会话记录会保存在 Anthropic 的服务器上。</p>'],
      ['怎样启动', '<p>命令行有三种方式。服务器模式，启动后显示连接地址，按空格键显示二维码，用手机扫码即可打开：</p><pre><code>claude remote-control</code></pre><p>交互模式，本地终端照常使用，同时也能从远程控制：</p><pre><code>claude --remote-control</code></pre><p>已经在会话里的话，直接输入命令即可，也可以加一个名字方便在列表里找到：</p><pre><code>/remote-control 我的项目</code></pre><p>Claude 桌面应用和 VS Code 扩展里同样用 /remote-control 或 /rc。简写也可以：claude rc、claude --rc。首次使用会有一次性的确认提示。连接时打开 claude.ai/code 或 Claude App 里的 Code，按名字找到会话。</p>'],
      ['服务器模式和交互模式有什么不同', '<p><strong>服务器模式</strong>（claude remote-control）是一个常驻进程，不占用交互终端，可以同时承载多个远程会话，默认上限 32 个（用 --capacity 调整）。每个新会话默认在当前目录启动，也可以用 --spawn worktree 让每个会话各用一个 git worktree，互不覆盖：</p><pre><code>claude remote-control --name "我的项目" --spawn worktree</code></pre><p><strong>交互模式</strong>（claude --remote-control）和会话内的 /remote-control 都是一个进程对应一个会话，适合把手头这个任务接到手机上继续；/remote-control 会带上当前对话。</p><p>断网时两者表现不同：交互模式会一直重试，网络恢复后自动重连；服务器模式重试约 10 分钟后就退出。服务器停了以后，大约 4 小时内可以用 claude remote-control --continue 或 --session-id 接回原来的会话。服务器模式第一次在某个目录运行时会问是否信任这个目录，没有终端交互时会直接报“Workspace not trusted”退出，所以第一次要在终端里手动确认。</p>'],
      ['套餐和登录要求', '<ul><li>支持 Pro、Max、Ultra、Team 和 Enterprise 订阅；不支持 API Key。</li><li>Team 和 Enterprise 需要管理员先在 Claude Code 管理设置里打开 Remote Control。</li><li>先运行 claude 并用 /login 登录 claude.ai 账号；没有合格登录时 claude remote-control 会报错退出。</li><li>没有信任过的目录会先询问是否信任。</li><li>不支持的情况：ANTHROPIC_API_KEY、claude setup-token 生成的令牌、Bedrock、Google Cloud、Microsoft Foundry，以及自定义 ANTHROPIC_BASE_URL（网关或代理）。</li></ul><p>以上均以 Claude Code 官方文档为准。</p>'],
      ['为什么要一台常开的 Mac', '<p>Remote Control 的价值在于「人走开了，任务还在跑」，但它本身不解决机器休眠和断网。把会话放在一台 7×24 在线的机器上，这个问题就没有了：在项目目录运行 claude remote-control（可以放在 tmux 里），然后在任何地方用手机或浏览器打开会话、下指令、看结果。</p><p>WodeMac 的独享 M6 Mac mini 托管在美国加州，7×24 在线，预装 Claude Code，管理员权限归你，用你自己的 Claude 订阅登录即可。要注意的边界：账号用量上限、工具升级、任务本身出错仍会让 Agent 停下来；重要任务用 Git 分支、日志和明确的停止条件，回来后先看差异再合并。</p>{{PRICE_TABLE}}'],
      ['Codex 的对应做法', '<p>Codex CLI 可以通过 SSH 在远程 Mac 上使用：用 codex login --device-auth 完成设备码登录，把会话放进 tmux 保持运行，手机上用任意 SSH 客户端接回去。Codex 的远程连接功能更新很快，具体以 OpenAI 官方文档为准。</p>'],
    ],
    faqs: [
      ['Remote Control 需要什么套餐？', '官方说明支持 Pro、Max、Ultra、Team 和 Enterprise 订阅，不支持 API Key；Team 和 Enterprise 需要管理员先在 Claude Code 管理设置里打开 Remote Control。'],
      ['手机上控制时，代码是在手机上跑吗？', '不是。代码执行和文件读写都在启动 Remote Control 的那台机器上，手机和浏览器只是操作界面。'],
      ['电脑合盖后 Remote Control 会怎样？', '会话会断开，任务停住。交互模式在机器恢复在线后自动重连；服务器模式断网约 10 分钟就退出，之后要用 claude remote-control --continue 接回。要让任务一直跑，就要把会话放在一台常开在线的机器上，例如独享 Mac mini。'],
      ['Remote Control 的服务器模式是什么？', '就是 claude remote-control 命令：一个常驻进程同时承载多个远程会话（默认最多 32 个），可以用 --spawn worktree 让每个会话用独立的 git worktree。会话内的 /remote-control 和 claude --remote-control 则是一个进程一个会话。'],
    ],
  },
  {
    slug: 'claude-code-parallel-projects',
    published: '2026-11-08',
    updated: '2026-11-20',
    pair: 'parallel-claude-code-sessions-mac',
    about: ['Claude Code', 'Codex'],
    title: '一台 Mac 同时跑多个 Claude Code 或 Codex 任务：git worktree、多终端与资源边界',
    description: '怎样在同一台 Mac 上并行运行几个 Claude Code 或 Codex 会话而不互相覆盖：用 git worktree 隔离分支、用多个终端或 tmux 保持会话，并看清内存和账号用量的边界。',
    answer: '并行跑多个编程 Agent 的关键是隔离：每个任务一个 git worktree（独立目录、独立分支），每个 Agent 一个终端或 tmux 窗口，任务范围写清楚。Claude Code 和 Codex 本身占用的内存不大，真正吃资源的是各任务同时触发的构建、测试和模拟器；账号的用量上限则是并行数量的实际天花板。以代码修改为主的任务可以同时开几个，每个都要跑完整构建或模拟器的就少开一些，用活动监视器里的实际占用来判断。',
    sources: 'parallel',
    sections: [
      ['为什么不能在同一个目录开两个 Agent', '<p>两个 Agent 同时改同一份文件、同一个 Git 索引，结果就是互相覆盖、提交混在一起。Git 自带的 worktree 可以让同一个仓库在多个目录里各自检出一个分支，每个 Agent 只在自己的目录里工作：</p><pre><code>git worktree add ../myapp-feature-a -b feature-a\ngit worktree add ../myapp-fix-login -b fix-login\ngit worktree list</code></pre><p>任务完成、分支合并后删除目录：</p><pre><code>git worktree remove ../myapp-feature-a</code></pre><p>Claude Code 还内置了这一步：claude --worktree feature-a（简写 -w）会在仓库根目录的 .claude/worktrees/feature-a 下新建 worktree 和名为 worktree-feature-a 的分支，并直接在里面开会话；换个名字在另一个终端再运行一次，就是第二个互不干扰的会话。仓库至少要有一次提交，第一次在这个目录用 Claude 时要先确认信任。退出时如果 worktree 里有改动，Claude 会问你保留还是删除。.env 这类被 git 忽略的文件不会自动带过去，可以写进 .worktreeinclude。建议把 .claude/worktrees/ 加进 .gitignore。</p><p>Codex 用上面的 git worktree 命令手动建目录即可；各自的项目配置文件（如 CLAUDE.md、AGENTS.md）随分支一起存在。</p>'],
      ['每个任务一个终端，用 tmux 保持', '<p>远程桌面或 SSH 断开时，普通终端里的进程可能跟着结束。把每个 Agent 放进独立的 tmux 会话，断开后它继续运行，回来再接上：</p><pre><code>tmux new -s feature-a      # 新建会话，在里面运行 claude 或 codex\n# 按 Ctrl-b 再按 d 离开，任务继续跑\ntmux attach -t feature-a   # 回来接着看\ntmux ls                    # 列出所有会话</code></pre><p>Claude Code 的会话还可以用 /remote-control 接到手机上；Codex 通过 SSH 加 tmux 同样能随时接回。</p>'],
      ['资源和账号的边界', '<ul><li>Agent 程序很轻：Claude Code 官方要求 4GB 以上内存，模型推理在云端。</li><li>重的是你的项目：几个任务同时跑 npm install、xcodebuild、Docker 或模拟器时，内存和磁盘会一起紧张。先开两个，看活动监视器再决定加不加。</li><li>账号用量：Claude 订阅和 ChatGPT 套餐都有用量上限，并行越多，额度消耗越快；API Key 则按用量计费。</li><li>网络：每个 Agent 都在持续和云端通信，机器所在网络要稳定。</li></ul>'],
      ['收尾：审查与合并', '<p>每个 worktree 对应一个分支和一个合并请求，由人审查差异、跑完整测试后再合并；不要让 Agent 直接改主分支。任务结束后清理 worktree 和 tmux 会话，避免过期分支越积越多。</p><p>团队里常见的做法是一人一台独享 Mac，各自的任务、账号和权限互不干扰；WodeMac 的 M6 Mac mini 预装 Claude Code 和 Codex，管理员权限归你，7×24 在线。年付一单 5 台及以上，第一年整单再减 2.5%。</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['两个 Claude Code 会话能同时改同一个仓库吗？', '可以，但要用 git worktree 给每个会话一个独立目录和分支；在同一目录同时跑会互相覆盖文件。'],
      ['一台 Mac mini 能同时跑几个 Agent？', '没有固定数字。Agent 本身很轻，瓶颈是各任务同时触发的构建、测试、模拟器占用的内存，以及账号的用量上限。先开两个，看活动监视器和额度再加。'],
      ['远程桌面断开后，终端里的任务会停吗？', '放在 tmux 里的会话不会随远程桌面断开而停止，重新连接后 tmux attach 即可接着看。'],
    ],
  },
  {
    slug: 'parallel-claude-code-sessions-mac',
    lang: 'en',
    published: '2026-11-20',
    pair: 'claude-code-parallel-projects',
    about: ['Claude Code', 'Codex'],
    title: 'Run several Claude Code or Codex sessions on one Mac with git worktrees',
    description: 'How to run parallel Claude Code or Codex sessions on one Mac without edits colliding: claude --worktree, plain git worktree for Codex, tmux to keep sessions alive, and the memory and usage limits that set the real ceiling.',
    answer: 'Give every parallel agent its own git worktree: a separate directory on its own branch that shares the repository history. Claude Code does this for you with claude --worktree name (or -w), which creates .claude/worktrees/name on a branch called worktree-name; run it again with another name in a second terminal for a second isolated session. For Codex, create worktrees with git worktree add. Keep each session in tmux so it survives disconnects. The agents are light; the real limits are the memory your builds, tests and simulators use at the same time, and your account\'s usage limits.',
    sources: 'parallel',
    sections: [
      ['Why two agents in one directory collide', '<p>Two agents editing the same files and the same Git index overwrite each other and mix their commits. A git worktree gives each task its own checkout and branch while sharing history and remotes, so each agent only touches its own directory.</p><p>Claude Code has this built in:</p><pre><code>claude --worktree feature-auth\nclaude -w fix-login      # in a second terminal</code></pre><p>The repository needs at least one commit. The first time you use Claude in a directory, run claude there once to accept the trust prompt, or --worktree exits with an error. A new worktree is a fresh checkout, so install dependencies in it; list gitignored files such as .env in a .worktreeinclude file to copy them in automatically. Add .claude/worktrees/ to .gitignore.</p>'],
      ['Codex and other tools: plain git worktree', '<pre><code>git worktree add ../myapp-feature-a -b feature-a\ngit worktree add ../myapp-fix-login -b fix-login\ngit worktree list\ngit worktree remove ../myapp-feature-a</code></pre><p>Start Codex inside each directory. Project instruction files such as CLAUDE.md and AGENTS.md travel with the branch, so every worktree gets the same rules.</p>'],
      ['Keep sessions alive with tmux', '<p>When a remote desktop or SSH connection drops, processes in a plain terminal can stop with it. Put each agent in its own tmux session and it keeps running:</p><pre><code>tmux new -s feature-a      # run claude or codex inside\n# press Ctrl-b, then d, to detach\ntmux attach -t feature-a   # come back later\ntmux ls                    # list sessions</code></pre><p>For Claude Code, Remote Control server mode can also host several sessions from one process, each in its own worktree with claude remote-control --spawn worktree, and you can follow them from your phone.</p>'],
      ['Limits and clean-up', '<ul><li>The agents are light: Claude Code needs 4GB+ RAM and the model runs in the cloud.</li><li>Your project is heavy: several npm installs, xcodebuild runs, Docker containers or simulators at once strain memory and disk. Start with two sessions and check Activity Monitor before adding more.</li><li>Usage: Claude and ChatGPT plans have usage limits, and parallel sessions use them up faster; API keys are billed per use.</li></ul><p>When you exit a worktree session, Claude Code removes a clean worktree (it asks first for a named session) and asks whether to keep or remove one that has changes. Merge each branch through a reviewed pull request after the full test suite passes; do not let agents push to the main branch.</p><p>Many teams give each developer a dedicated Mac so tasks, accounts and permissions stay apart. A WodeMac M6 Mac mini comes with Claude Code and Codex installed, admin rights and 24/7 uptime.</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['Can two Claude Code sessions work on the same repository at once?', 'Yes, if each runs in its own git worktree. claude --worktree name creates one and starts the session in it; two sessions in the same directory overwrite each other.'],
      ['How many agents can one Mac mini run?', 'There is no fixed number. The agents are light; the limits are the memory used by builds, tests and simulators running together, and your account\'s usage limits. Start with two and watch Activity Monitor.'],
      ['Does --worktree work with Codex?', 'No, it is a Claude Code flag. For Codex, create the worktrees yourself with git worktree add and start Codex in each directory.'],
      ['Do tasks stop when the remote desktop disconnects?', 'Not if they run inside tmux. Reconnect and run tmux attach to pick them up.'],
    ],
  },
  {
    slug: 'mac-mini-vs-linux-vps-claude-code',
    published: '2026-11-08',
    pair: 'mac-mini-vs-vps-for-claude-code',
    about: ['Claude Code', 'Codex'],
    title: '跑 Claude Code 和 Codex：远程 Mac mini 还是 Linux 云服务器？',
    description: '把 Claude Code 或 Codex 放到一台远程机器上常开运行，选 Mac mini 还是 Linux VPS？按费用、macOS 与 Xcode、图形界面、连接方式和团队管理逐项比较，说明各自适合的场景。',
    answer: '两种都能让编程 Agent 7×24 运行。只做后端、脚本或网页项目、习惯 SSH 的人，Linux 云服务器通常更便宜；需要 macOS 的场景（Xcode、iOS 和 Mac 应用、Safari 测试、Mac 桌面软件）只能用 Mac，因为按 Apple 的许可协议，macOS 只能运行在 Apple 硬件上，普通云主机装不了。需要远程桌面和图形界面、或者团队想给每个人一台「自己的电脑」的，独享 Mac mini 更省事。',
    sources: 'vps',
    sections: [
      ['逐项比较', '<div class="table-wrap"><table><caption>远程 Mac mini 与 Linux 云服务器（用于运行编程 Agent）</caption><thead><tr><th scope="col">项目</th><th scope="col">Linux 云服务器</th><th scope="col">独享 Mac mini</th></tr></thead><tbody><tr><th scope="row">费用</th><td>入门配置每月几美元起，按配置递增</td><td>WodeMac 月付 $169，年付折合每月 $143.65</td></tr><tr><th scope="row">操作系统</th><td>Linux 各发行版</td><td>macOS</td></tr><tr><th scope="row">Xcode、iOS 模拟器、签名</th><td>不可用</td><td>可用</td></tr><tr><th scope="row">图形界面</th><td>默认只有 SSH，桌面需自己搭</td><td>完整桌面，预装远程屏幕工具</td></tr><tr><th scope="row">Claude Code / Codex</th><td>自己安装，官方支持 Ubuntu、Debian 等</td><td>交付即预装</td></tr><tr><th scope="row">Safari / WebKit 测试</th><td>不可用</td><td>可用</td></tr><tr><th scope="row">适合</th><td>后端、脚本、网页项目，熟悉命令行</td><td>需要 macOS、桌面或整台独享电脑的人和团队</td></tr></tbody></table></div><p>费用一栏中云服务器的价格因服务商和配置差异很大，这里只说明量级；请以你选择的服务商报价为准。</p>'],
      ['什么时候 Linux 服务器就够了', '<ul><li>项目是网页、后端 API、脚本或数据处理，构建和测试都能在 Linux 上完成。</li><li>你习惯 SSH 和 tmux，不需要图形界面。</li><li>预算优先，接受自己安装和维护 Agent、运行时和依赖。</li></ul><p>这种情况下，Claude Code 和 Codex 在 Linux 上的核心功能与 macOS 相同，选一台内存够用的云主机即可。</p>'],
      ['什么时候必须是 Mac', '<ul><li>要构建、测试或签名 iOS、iPadOS、macOS 应用：Xcode 和模拟器只能在 macOS 上运行。</li><li>要在 Safari 或 WebKit 上测试网页。</li><li>项目依赖 Mac 上的桌面软件、脚本或自动化。</li><li>团队想给每个人一台有完整桌面、可以远程操作的独享电脑，而不是一个共享的命令行环境。</li></ul><p>Apple 的 macOS 软件许可协议规定 macOS 只能安装在 Apple 品牌的电脑上，所以普通 Linux 或 Windows 云主机上没有合法的 macOS。</p>'],
      ['远程 Mac 怎样用', '<p>WodeMac 提供位于美国加州、只租给你一位客户的实体 M6 Mac mini（16GB 内存、256GB 存储），7×24 在线，预装 Claude Code、Codex 和远程屏幕工具，管理员权限归你。既可以打开整个桌面，也可以只用终端加 tmux，或者用 Claude Code 的 Remote Control 从手机继续任务。通常 24 小时内交付，最迟 3 个工作日。</p>{{PRICE_TABLE}}<p>租金只含机器；Claude、OpenAI 的账号和用量按各自规则由你自己支付。</p>'],
    ],
    faqs: [
      ['能在云服务器上装 macOS 跑 Xcode 吗？', '按 Apple 的 macOS 软件许可协议，macOS 只能运行在 Apple 品牌硬件上，所以普通 Linux 或 Windows 云主机不能合法安装 macOS；需要 macOS 就要用真正的 Mac。'],
      ['Claude Code 在 Linux 和 macOS 上功能一样吗？', '核心功能相同，官方支持 macOS 13 以上、Ubuntu 20.04 以上、Debian 10 以上等系统。差别主要来自你的项目需要哪种系统的工具链。'],
      ['远程 Mac mini 的费用怎么算？', 'WodeMac 的独享 M6 Mac mini 月付 $169、季付 $481.65、半年付 $912.60、年付 $1,723.80，只含机器；Claude 或 OpenAI 的账号费用按各自规则另计。'],
    ],
  },
  {
    slug: 'm6-mac-mini-16gb-claude-code',
    published: '2026-11-08',
    about: ['Claude Code', 'Codex'],
    title: 'M6 Mac mini 16GB 跑 Claude Code 和 Codex 够不够？看任务类型，不看跑分',
    description: 'Claude Code 和 Codex 的模型推理在云端完成，本机只运行 Agent 程序和你的项目。16GB 内存、256GB 存储的 M6 Mac mini 对哪些任务绰绰有余，哪些任务要留意内存和磁盘，这里按场景说明。',
    answer: 'Claude Code 和 Codex 的模型运算在 Anthropic 和 OpenAI 的服务器上完成，Agent 程序本身很轻，Claude Code 官方只要求 4GB 以上内存。真正消耗 Mac 资源的是你的项目：依赖安装、构建、测试、Docker、iOS 模拟器和浏览器。对网页、脚本、后端和多数 App 项目，16GB 的 M6 Mac mini 足够；同时开多个模拟器、大型 Docker 环境或并行多个重度构建时，要留意内存和 256GB 磁盘。',
    sources: 'both',
    sections: [
      ['Agent 不是本地大模型', '<p>很多人把「跑 AI」和「要很大内存」联系在一起，那是本地运行大模型（例如用 Ollama 加载几十 GB 的模型）的情况。Claude Code 和 Codex 不同：模型在云端，本机只运行一个命令行程序，负责读文件、改代码、执行你项目的命令。官方给出的 Claude Code 硬件要求只是 4GB 以上内存和 x64 或 ARM64 处理器。</p><p>所以评估一台 Mac 够不够，看的不是 Agent，而是你项目本身在这台机器上跑构建和测试需要什么。WodeMac 的机器是 M6 Mac mini，12 核 CPU、12 核 GPU、16GB 内存、256GB 存储。</p>'],
      ['按项目类型看', '<ul><li><strong>网页、脚本、后端 API：</strong>Node、Python、Go 等项目的构建和测试通常远低于 16GB，Agent 同时开两三个也没问题。</li><li><strong>iOS、Mac 应用：</strong>Xcode 和一两个模拟器在 16GB 上可以正常工作；同时开多个模拟器或并行多个大型构建会更吃内存，建议按需开。</li><li><strong>Docker：</strong>容器占用取决于你分配给它的内存，大型多服务环境要少开几个并行任务。</li><li><strong>浏览器测试：</strong>Safari、Chrome 的自动化测试本身不重，但多个浏览器实例加模拟器一起开时要留意。</li></ul><p>不要只看别人的跑分。拿你自己的项目在机器上实际构建一次，看活动监视器，这才是有效的判断。</p>'],
      ['256GB 存储怎么用', '<p>主要占用是 Xcode 和模拟器运行时（通常是数十 GB）、各项目的 node_modules、Python 虚拟环境、Docker 镜像和构建缓存。几个习惯就够用：只安装项目需要的模拟器运行时；定期清理 Docker 镜像和构建产物；不再用的 worktree 及时删除；大文件和数据集放在外部存储或对象存储。</p>'],
      ['怎样自己验证', '<ol><li>先租一台，通常 24 小时内交付。</li><li>克隆你的真实项目，安装依赖，跑一遍完整构建和测试，记录用时和内存峰值。</li><li>让 Claude Code 或 Codex 做一个边界清楚的小任务，看整个流程是否顺畅。</li><li>再决定团队需要几台、用什么付款周期。</li></ol>{{PRICE_TABLE}}<p>硬件配置以下单页面为准；价格只含机器，不含第三方模型费用。</p>'],
    ],
    faqs: [
      ['Claude Code 对内存要求多少？', '官方系统要求是 4GB 以上内存。Agent 本身很轻，模型推理在云端。'],
      ['16GB 够做 iOS 开发吗？', 'Xcode 和一两个模拟器在 16GB 上可以正常工作；同时开多个模拟器、大型项目的并行构建会更吃内存。先用你的项目实际构建一次再决定台数。'],
      ['256GB 存储够吗？', '对多数项目够用。Xcode、模拟器运行时、node_modules 和 Docker 镜像是主要占用，按需安装模拟器并定期清理缓存即可。'],
    ],
  },
  {
    slug: 'what-is-claude-code-codex',
    published: '2026-11-08',
    about: ['Claude Code', 'Codex'],
    title: 'Claude Code 是什么？Codex 是什么？编程 Agent 名词解释和它们需要的环境',
    description: '一页看懂 Claude Code、OpenAI Codex、编程 Agent、CLI、MCP、git worktree、Remote Control 等常见名词，以及这些工具运行时需要什么样的机器和账号。',
    answer: 'Claude Code 是 Anthropic 推出的编程 Agent：在终端里读写代码、运行命令和测试，也有桌面应用和 IDE 扩展。Codex 是 OpenAI 推出的编程 Agent：有命令行工具 Codex CLI、IDE 扩展、Codex 应用和云端版本。两者都需要使用者自己的官方账号，都运行在一台有你代码的电脑上——可以是你的笔记本，也可以是一台 7×24 在线的远程 Mac。',
    sources: 'both',
    sections: [
      ['两个产品分别是什么', '<p><strong>Claude Code</strong> 由 Anthropic 开发。你在项目目录里运行 claude，它读懂仓库、按你的要求修改文件、运行构建和测试，重要操作先征求同意。登录用 Claude Pro、Max、Ultra、Team、Enterprise 订阅或 Console（API）账号。</p><p><strong>Codex</strong> 由 OpenAI 开发，是一组产品：Codex CLI 在终端里工作，另有 IDE 扩展、Codex 应用和在云端沙箱里运行的 Codex Cloud。登录用 ChatGPT 账号（官方建议 Plus、Pro、Business、Edu、Enterprise 套餐）或 OpenAI API Key。</p><p>两者定位相近，都属于「编程 Agent」，区别在模型、账号与计费、权限设计和生态。怎样选择，见我们的对比指南。</p>'],
      ['常见名词', '<ul><li><strong>编程 Agent（coding agent）：</strong>不只回答问题，而是能在你的电脑上读写文件、执行命令、循环检查结果直到完成任务的 AI 程序。</li><li><strong>CLI：</strong>命令行界面。Claude Code 和 Codex CLI 都在终端里运行，所以可以放在任何有终端的机器上，包括远程 Mac。</li><li><strong>订阅与 API：</strong>订阅（如 Claude Max、ChatGPT Pro）按月付费、有用量上限；API 按实际用量计费。两种方式都需要你自己的账号。</li><li><strong>MCP（Model Context Protocol）：</strong>让 Agent 连接外部工具和数据源的开放协议，Claude Code 和 Codex 都支持。</li><li><strong>CLAUDE.md / AGENTS.md：</strong>放在仓库里的说明文件，告诉 Agent 这个项目的规则、命令和注意事项。</li><li><strong>git worktree：</strong>Git 的功能，让同一个仓库在多个目录里各检出一个分支，多个 Agent 并行时互不干扰。</li><li><strong>Remote Control：</strong>Claude Code 的功能，把本机运行的会话接到手机或浏览器上继续，需要本机一直在线。</li><li><strong>tmux：</strong>终端复用器，远程连接断开后会话继续运行，回来再接上。</li><li><strong>独享远程 Mac：</strong>托管在机房、只租给一位客户的实体 Mac，通过远程桌面或 SSH 使用。WodeMac 提供的就是这种机器。</li></ul>'],
      ['运行它们需要什么', '<ol><li><strong>一台电脑：</strong>Claude Code 官方支持 macOS 13 以上、Windows 10 1809 以上和主流 Linux；Codex 支持 macOS 和 Linux，Windows 以官方当前说明为准。需要 macOS 的任务（如 iOS 开发）只能用 Mac。</li><li><strong>你自己的账号：</strong>符合 Anthropic 或 OpenAI 当前规则的订阅或 API 账号；机器所在地不能替代这些条件。</li><li><strong>稳定的网络：</strong>Agent 持续和云端通信。</li><li><strong>一个真实项目：</strong>有权限修改的代码仓库、能运行的构建和测试，以及一个边界清楚的任务。</li></ol><p>不想让这些任务占着自己的笔记本，或者没有 Mac，可以租一台预装了 Claude Code 和 Codex 的独享 Mac mini：7×24 在线，管理员权限归你，租金只含机器。</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['Claude Code 和 Claude 聊天有什么区别？', 'Claude 聊天是对话界面；Claude Code 是能直接在你的电脑上读写文件、运行命令、提交代码的 Agent，需要 Pro 及以上订阅或 Console 账号。'],
      ['Codex 是 GitHub Copilot 吗？', '不是。Codex 是 OpenAI 自己的编程 Agent 产品线，GitHub Copilot 是 GitHub 的产品；两者都能辅助写代码，但账号、计费和工作方式不同。'],
      ['用这些工具一定要 Mac 吗？', '不一定。Claude Code 支持 macOS、Linux 和 Windows，Codex 支持 macOS 和 Linux。只有 iOS、Mac 应用开发这类需要 macOS 的任务才必须用 Mac。'],
    ],
  },
  {
    slug: 'compare-claude-code-and-codex',
    lang: 'en',
    published: '2026-11-08',
    pair: 'claude-code-vs-codex',
    about: ['Claude Code', 'Codex'],
    title: 'Claude Code vs Codex: compare them on one Mac with your own project',
    description: 'Claude Code (Anthropic) and Codex (OpenAI) both edit code and run commands in your terminal. Instead of reading benchmarks, run the same tasks with both on one dedicated Mac mini where both come preinstalled.',
    answer: 'Claude Code and Codex are both terminal coding agents: they read a repository, edit files, run builds and tests, and ask before risky steps. They differ in models, accounts and billing, permission design and ecosystem, and both change quickly. The fair way to choose is the same task, the same project, the same machine. A WodeMac Mac mini ships with both preinstalled, so you only bring your own accounts.',
    sources: 'both',
    sections: [
      ['What is the same, what is different', '<p>Both run locally in a terminal, understand the repository, change files, run commands and tests, and need the user\'s own official account. Both also offer IDE extensions and desktop or cloud surfaces.</p><p>They differ in the underlying models, in accounts and billing (Claude Code uses Claude subscriptions or the Anthropic API; Codex uses ChatGPT plans or the OpenAI API), in how permissions and approvals are designed, in configuration files and in integrations. Features ship weekly on both sides, so this page gives no fixed ranking; check the official docs for current details.</p>'],
      ['A fair test on one machine', '<ol><li>Pick an authorized real project. Run its existing tests and note the starting commit.</li><li>Prepare two or three clearly scoped tasks: fix a reproducible bug, add a small feature, write tests for one module.</li><li>Create a separate branch (or git worktree) for each tool and give both the identical task text.</li><li>Record time to completion, how often you had to intervene, test results and code-review findings.</li><li>Check the actual bills for subscription or API usage on each side.</li></ol><p>Running both on the same Mac removes differences in hardware, network and dependency versions.</p>'],
      ['Rolling out to a team', '<p>Many teams do not bet on one tool: one Mac per developer, each using the agent they prefer, with shared code review and CI as the gate. Keeping machine, accounts and project permissions separate also makes handovers easier when people change.</p><p>Annual orders of 5 or more Macs get a further 2.5% off the first year. For bulk configuration, contracts or a separate quote, contact WodeMac.</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['Which is better, Claude Code or Codex?', 'There is no answer that holds for every project. Run the same tasks on the same project and machine and compare result quality, human intervention and real cost.'],
      ['Can one Mac have both Claude Code and Codex?', 'Yes. A WodeMac dedicated Mac mini ships with both preinstalled; each signs in with your own account.'],
      ['Do I need two accounts to compare them?', 'Yes. Claude Code uses an Anthropic account or API key, Codex uses an OpenAI account or API key, both held by you or your company under each provider\'s rules.'],
    ],
  },
  {
    slug: 'run-claude-code-24-7-remote-mac',
    lang: 'en',
    published: '2026-11-08',
    pair: 'ai-coding-agent-always-on-mac',
    about: ['Claude Code', 'Codex'],
    title: 'Run Claude Code or Codex 24/7 on a remote Mac that never sleeps',
    description: 'Long agent runs stop when a laptop sleeps or loses Wi-Fi. A dedicated Mac mini in California stays online 24/7 with Claude Code and Codex preinstalled, so tasks keep running after you close your own computer. Setup, limits and pricing.',
    answer: 'The most common reason a coding agent stops mid-task is the host: the laptop sleeps, the network drops or the machine is busy with other work. Running Claude Code or Codex on a dedicated Mac mini that stays online 24/7 keeps the repository, dependencies and running sessions in one place. It does not make every task uninterruptible: account usage limits, tool updates and task errors still stop an agent, so use branches, logs and clear stop conditions.',
    sources: 'both',
    sections: [
      ['When an always-on Mac is worth it', '<ul><li>Tasks that run for a long time: large refactors, writing tests across a codebase, batch fixes, full builds.</li><li>You travel or close your laptop often, or your network is unreliable.</li><li>You need macOS, for example to build iOS or Mac apps, but work from Windows or Linux.</li><li>A team wants one Mac per person so projects, dependencies and permissions stay separate.</li></ul><p>If you only ask a few questions or change a few lines now and then, running the agent on your own computer is enough.</p>'],
      ['How to set it up', '<p>Keep each agent in its own tmux session so it survives a disconnected remote desktop or SSH:</p><pre><code>tmux new -s feature-a     # then run claude or codex inside\n# press Ctrl-b, then d to detach; the task keeps running\ntmux attach -t feature-a  # come back later</code></pre><p>Give each task its own git worktree so parallel agents never edit the same files. With Claude Code you can also run claude remote-control (or type /rc in a session) and continue the same session from your phone or browser; the host must stay online, which is exactly what a dedicated Mac mini does. For Codex over SSH, sign in once with codex login --device-auth.</p>'],
      ['What WodeMac provides', '<p>A physical M6 Mac mini (16GB memory, 256GB storage) hosted in California and rented to one customer only, online 24/7, with Claude Code, Codex and the WodeMac Remote Screen app preinstalled. You get admin rights and can open the whole desktop or pull a single window next to your local ones. Delivery is usually within 24 hours and no later than 3 business days.</p>{{PRICE_TABLE}}<p>The price covers the machine only. Your Claude and OpenAI accounts stay your own and must meet each provider\'s eligibility rules; hosting the Mac in California does not change those rules.</p>'],
      ['Limits to keep in mind', '<p>An always-on machine does not mean an uninterrupted agent. Usage limits on your subscription, tool updates, network hiccups, a crashed process or a task that goes wrong all stop the run. Use Git branches, keep logs, set stop conditions, and review the diff before merging. For maintenance, WodeMac and the hosting provider keep administrative access; confirm access scope and backups before placing production secrets on the machine.</p>'],
    ],
    faqs: [
      ['Does Claude Code keep running when I close my laptop?', 'On your own laptop it usually stops when the machine sleeps. On a dedicated Mac that stays online, the session keeps running, subject to your account limits and the tool itself.'],
      ['Is the Mac a shared virtual machine?', 'No. Each physical Mac mini is rented to one customer. WodeMac and the hosting provider keep admin access for maintenance.'],
      ['How much does it cost per month?', '$169 monthly, $481.65 quarterly, $912.60 half-yearly or $1,723.80 yearly (about $143.65 a month), machine only, excluding third-party model usage.'],
    ],
  },
  {
    slug: 'claude-code-remote-control-mac-mini',
    lang: 'en',
    published: '2026-11-08',
    updated: '2026-11-20',
    pair: 'claude-code-remote-control-mac',
    about: ['Claude Code'],
    title: 'Claude Code Remote Control: continue sessions from your phone with an always-on Mac mini',
    description: 'Remote Control connects claude.ai/code or the Claude mobile app to a Claude Code session running on your machine. How to start it, which plans include it, why the host must stay online, and how a dedicated Mac mini fits.',
    answer: 'Remote Control is an official Claude Code feature. Start it with claude remote-control, or type /remote-control (or /rc) inside a session, then open the same session at claude.ai/code or in the Claude app for iOS and Android. Code execution and file access stay on the original machine. It is available on Pro, Max, Ultra, Team and Enterprise plans, not with API keys. Server mode (claude remote-control) runs several sessions from one process, so one machine can act as an always-available Claude Code host. The host has to stay on and the claude process has to keep running: a sleeping laptop pauses the work, and server mode exits after about 10 minutes without network. That is why many people run it on a Mac mini that never sleeps.',
    sources: 'remote-control',
    sections: [
      ['What it is', '<p>Remote Control turns the web and mobile apps into a window onto a session running on your own machine. Your filesystem, MCP servers, tools and project configuration stay available; messages from terminal, browser and phone stay in sync; you can attach photos and files from your phone. Unlike cloud sessions, nothing runs on Anthropic\'s infrastructure. The official docs say the computer has to stay on and the claude process has to keep running; closing the terminal or quitting the Desktop app takes the session offline.</p><p>On the network side, your local Claude Code makes outbound HTTPS requests only and never opens inbound ports. Messages are routed through the Anthropic API over TLS, and the session transcript is stored on Anthropic servers while connected.</p>'],
      ['How to start it', '<p>Server mode shows a URL and, with the spacebar, a QR code for your phone:</p><pre><code>claude remote-control</code></pre><p>Interactive mode keeps the terminal usable while the session is also reachable remotely:</p><pre><code>claude --remote-control</code></pre><p>Inside an existing session, optionally with a name:</p><pre><code>/remote-control My project</code></pre><p>The Claude Desktop app and the VS Code extension use the same /remote-control or /rc command. Short forms work too: claude rc and claude --rc. Then open claude.ai/code or the Code tab in the Claude app and pick the session by name.</p>'],
      ['Server mode vs interactive mode', '<p><strong>Server mode</strong> (claude remote-control) is a long-running process that does not need an open interactive session. It hosts several remote sessions at once, up to 32 by default (change it with --capacity). New sessions start in the current directory, or each in its own git worktree with --spawn worktree, so parallel tasks do not overwrite each other:</p><pre><code>claude remote-control --name "My project" --spawn worktree</code></pre><p><strong>Interactive mode</strong> (claude --remote-control) and /remote-control inside a session handle one session per process; /remote-control carries over the current conversation.</p><p>They react differently to network loss. An interactive session keeps retrying and reconnects when the network returns. Server mode gives up after roughly 10 minutes and exits. After the server stops you can pick the work back up for about four hours with claude remote-control --continue or --session-id. The first run in a directory asks whether to trust it; without a terminal it exits with "Workspace not trusted", so confirm it once by hand.</p>'],
      ['Plans and sign-in', '<ul><li>Available on Pro, Max, Ultra, Team and Enterprise subscriptions; API keys are not supported.</li><li>On Team and Enterprise an Owner must enable Remote Control in the Claude Code admin settings.</li><li>Sign in first with claude and /login; without an eligible login, claude remote-control exits with an error.</li><li>Not supported: ANTHROPIC_API_KEY, tokens from claude setup-token, Bedrock, Google Cloud, Microsoft Foundry, or a custom ANTHROPIC_BASE_URL (gateways and proxies).</li></ul><p>Details follow the official Claude Code documentation and may change.</p>'],
      ['Why an always-on Mac', '<p>Remote Control solves "I am away from my desk", not "my laptop went to sleep". Put the session on a machine that is always online and both problems disappear: run claude remote-control in the project directory (inside tmux if you like) and pick it up from anywhere. A WodeMac dedicated M6 Mac mini stays online 24/7 in California with Claude Code preinstalled; sign in with your own Claude subscription. Usage limits, tool updates and task errors still stop an agent, so keep branches, logs and stop conditions.</p>{{PRICE_TABLE}}'],
    ],
    faqs: [
      ['Which plans include Remote Control?', 'Pro, Max, Ultra, Team and Enterprise, according to the official docs. API keys are not supported, and Team or Enterprise owners must enable it first.'],
      ['Does the code run on my phone?', 'No. Execution and file access stay on the machine where Remote Control was started; the phone and browser are only the interface.'],
      ['What happens when the host laptop sleeps?', 'The session disconnects and the task stops. An interactive session reconnects when the machine is back online; server mode exits after about 10 minutes without network, and you resume with claude remote-control --continue. To keep tasks running, host the session on an always-on machine such as a dedicated Mac mini.'],
      ['What is Remote Control server mode?', 'It is the claude remote-control command: one long-running process that hosts several remote sessions at once (32 by default), optionally each in its own git worktree with --spawn worktree. /remote-control inside a session and claude --remote-control handle one session per process.'],
    ],
  },
  {
    slug: 'mac-mini-vs-vps-for-claude-code',
    lang: 'en',
    published: '2026-11-08',
    pair: 'mac-mini-vs-linux-vps-claude-code',
    about: ['Claude Code', 'Codex'],
    title: 'Mac mini or Linux VPS for Claude Code and Codex?',
    description: 'Both can host a coding agent around the clock. Compare cost, macOS and Xcode, desktop access, remote workflow and team management to decide between a Linux VPS and a dedicated remote Mac mini.',
    answer: 'A Linux VPS is usually cheaper and is enough for backend, script and web projects if you are happy with SSH. Anything that needs macOS, such as Xcode, iOS and Mac apps or Safari testing, needs a real Mac, because Apple\'s license allows macOS only on Apple hardware. If you want a full desktop, a preinstalled setup or one dedicated computer per team member, a remote Mac mini is the simpler choice.',
    sources: 'vps',
    sections: [
      ['Side by side', '<div class="table-wrap"><table><caption>Linux VPS vs dedicated Mac mini for running coding agents</caption><thead><tr><th scope="col">Item</th><th scope="col">Linux VPS</th><th scope="col">Dedicated Mac mini</th></tr></thead><tbody><tr><th scope="row">Cost</th><td>From a few dollars a month, rising with specs</td><td>WodeMac from $169 a month, about $143.65 on the yearly plan</td></tr><tr><th scope="row">Operating system</th><td>Linux distributions</td><td>macOS</td></tr><tr><th scope="row">Xcode, simulators, signing</th><td>Not available</td><td>Available</td></tr><tr><th scope="row">Desktop</th><td>SSH by default; a desktop takes extra setup</td><td>Full desktop with a preinstalled remote screen app</td></tr><tr><th scope="row">Claude Code / Codex</th><td>Install yourself; Linux is officially supported</td><td>Preinstalled at delivery</td></tr><tr><th scope="row">Safari / WebKit testing</th><td>Not available</td><td>Available</td></tr><tr><th scope="row">Best for</th><td>Backend, scripts and web projects, command-line users</td><td>Anyone who needs macOS, a desktop or a whole dedicated computer</td></tr></tbody></table></div><p>VPS prices vary widely by provider and configuration; the figure above only indicates the order of magnitude.</p>'],
      ['When a Linux server is enough', '<ul><li>Your project is a web app, API, script or data pipeline whose builds and tests run on Linux.</li><li>You are comfortable with SSH and tmux and do not need a graphical desktop.</li><li>Budget comes first and you will install and maintain the agents and runtimes yourself.</li></ul>'],
      ['When it has to be a Mac', '<ul><li>Building, testing or signing iOS, iPadOS or macOS apps: Xcode and simulators run only on macOS.</li><li>Testing in Safari or WebKit.</li><li>Projects that depend on Mac desktop software or automation.</li><li>Teams that want each person to have a dedicated computer with a full desktop rather than a shared shell.</li></ul><p>Apple\'s macOS Software License Agreement permits macOS only on Apple-branded hardware, so there is no legitimate macOS on a generic Linux or Windows cloud host.</p>'],
      ['Using a remote Mac', '<p>WodeMac rents a physical M6 Mac mini (16GB memory, 256GB storage) in California to one customer at a time, online 24/7, with Claude Code, Codex and a remote screen app preinstalled and admin rights for you. Open the whole desktop, or just a terminal with tmux, or continue Claude Code sessions from your phone with Remote Control. Delivery is usually within 24 hours.</p>{{PRICE_TABLE}}<p>The price covers the machine only; Claude and OpenAI accounts and usage are billed by those providers under your own account.</p>'],
    ],
    faqs: [
      ['Can I install macOS on a cloud VPS to run Xcode?', 'No. Apple\'s license allows macOS only on Apple-branded hardware, so generic Linux or Windows cloud hosts cannot legitimately run it. For Xcode you need a real Mac.'],
      ['Is Claude Code the same on Linux and macOS?', 'The core features are the same. Officially supported systems include macOS 13+, Ubuntu 20.04+ and Debian 10+. The difference comes from which toolchain your project needs.'],
      ['What does a remote Mac mini cost?', 'WodeMac charges $169 monthly, $481.65 quarterly, $912.60 half-yearly or $1,723.80 yearly for the machine only; Claude or OpenAI usage is billed separately by those providers.'],
    ],
  },
  {
    slug: 'ai-short-drama-game-studio-mac',
    published: '2026-11-12',
    pair: 'ai-video-game-studio-always-on-mac',
    about: ['Claude Code', 'Codex'],
    title: '游戏、AI 短剧与漫剧团队：用一台加州 Mac mini 夜里持续跑生产任务',
    description: '做游戏、AI 短剧、漫剧和影视内容出海的团队，怎样用一台美国加州独享 Mac mini 白天定创意、夜里跑脚本和构建：适合的任务、工作流搭法、费用边界与验收方式。',
    answer: '一台 7×24 在线的独享 Mac mini 适合承担不需要人盯着的生产环节：用 Claude Code 拆剧本和写工具，用脚本按顺序调用团队自己选用的生成服务批量出素材，夜里跑游戏构建和测试。机器只提供稳定的运行环境，生成模型的账号、额度和内容规则仍由各服务方决定。',
    sections: [
      ['哪些环节适合交给一台不关机的 Mac', '<p>内容团队的产能常常卡在“要有人开着电脑等”：批量任务跑到一半电脑休眠、网络切换、或者同事要用这台机器。把这些环节搬到一台独享的远程 Mac 上，本地电脑关机也不影响任务继续。</p><ul><li><strong>剧本与分镜</strong>：用 Claude Code 把大纲拆成分集剧本、台词和分镜表，多个版本并排比较。</li><li><strong>批量素材</strong>：用脚本按分镜表逐条调用团队已开通的图像、视频、配音服务，夜里排队生成，第二天挑选。</li><li><strong>游戏开发</strong>：用 Claude Code、Codex 写玩法原型、关卡脚本和内部工具，自动跑构建与测试。</li><li><strong>iOS 与 Mac 版本</strong>：需要 Xcode 的构建、签名和真机前测试只能在 macOS 上完成。</li></ul>'],
      ['工作流怎么搭', '<ol><li>白天由导演、主策或制作人确定本轮要出的内容和验收标准。</li><li>把任务写成一份清单或分镜表，放进代码仓库，由脚本读取。</li><li>在远程 Mac 上用 tmux 或后台进程启动任务，并把日志写到文件。</li><li>夜里任务持续运行；用手机或 iPad 打开远程桌面或 Claude Code Remote Control 查看进度。</li><li>第二天按清单验收：哪些镜头、台词或构建可以直接用，哪些需要重跑。</li></ol><p>这台 Mac mini 是 M6 芯片、16GB 内存，适合做调度、脚本、编码和构建。大型视频模型通常运行在各服务方的云端，本机负责发起任务、下载结果和整理素材；需要在本机运行大模型时，应先用真实任务确认内存是否够用。</p>'],
      ['费用与边界', '<p>租金只包含机器，按所选周期一次支付。Claude、OpenAI 以及各类图像、视频、配音服务的账号、订阅和用量由团队自己持有并单独付费。</p>{{PRICE_TABLE}}<p>机器位于美国加州，不代表获得任何第三方服务的使用资格。各生成服务的地区、内容和商用规则仍然适用；面向海外发行的内容还应符合目标市场的分级与平台要求。WodeMac 不代办第三方账号，也不代付。</p>'],
      ['怎样判断值不值', '<p>拿一集短剧或一个游戏版本做对比：原来从剧本到可用素材要几天，现在要几天；可以直接采用的镜头、台词和代码占几成；人工返工花了多少时间。把这些数字和租金、模型用量放在一起算，再决定是否增加到多台。</p><p>本指南描述的是使用方法，不是已完成项目的客户案例，也不承诺具体提效倍数。</p>'],
    ],
    faqs: [
      ['Mac mini 能直接在本机生成视频吗？', '多数团队使用的视频生成模型运行在服务方的云端，这台 Mac 负责调度脚本、发起任务和整理结果。16GB 内存可以运行部分轻量本地模型，但应先用真实任务测试，不要预设所有模型都能在本机运行。'],
      ['电脑关机后任务还会继续吗？', '任务运行在加州的远程 Mac 上，与你本地电脑是否开机无关。任务能否持续还取决于进程、网络、账号额度和所用服务的状态，重要任务应保留日志并设置停止条件。'],
      ['租了美国的机器，就能使用所有海外 AI 服务吗？', '不能。每项服务都有自己的账号、地区、付款和内容规则，机器所在地不能替代这些条件。团队应使用自己合规持有的账号。'],
      ['一个团队需要几台？', '建议先用一台和一个真实任务跑通流程，确认产能和成本后再按人或按项目增加。年付一次买 5 台及以上，首年再减 2.5%。'],
    ],
  },
  {
    slug: 'ai-video-game-studio-always-on-mac',
    lang: 'en',
    published: '2026-11-12',
    pair: 'ai-short-drama-game-studio-mac',
    about: ['Claude Code', 'Codex'],
    title: 'An always-on Mac mini for game, short-drama and AI video studios',
    description: 'How game, short-drama, comic-drama and film teams use a dedicated Mac mini in California to set ideas by day and run scripts, generation queues and builds overnight: suitable tasks, workflow, costs and limits.',
    answer: 'A dedicated Mac mini that stays online 24/7 is a good home for the production steps nobody needs to watch: breaking down scripts and writing tools with Claude Code, running scripts that call the generation services your team already uses, and building and testing games overnight. The machine provides a stable place to run; accounts, quotas and content rules for the generation models remain with each provider.',
    sections: [
      ['What to hand to a Mac that never sleeps', '<p>Content teams often lose capacity to "someone has to keep a laptop open": batch jobs stop when the lid closes, the Wi-Fi changes, or a colleague needs the machine. Moving those steps to a dedicated remote Mac means your own computer can be off while the job continues.</p><ul><li><strong>Scripts and storyboards</strong>: use Claude Code to turn an outline into episode scripts, dialogue and shot lists, and compare versions side by side.</li><li><strong>Batch assets</strong>: a script walks the shot list and calls the image, video and voice services your team has accounts with, queued overnight for review the next day.</li><li><strong>Game development</strong>: use Claude Code and Codex for gameplay prototypes, level scripts and internal tools, with builds and tests run automatically.</li><li><strong>iOS and Mac builds</strong>: anything that needs Xcode has to run on macOS.</li></ul>'],
      ['Setting up the workflow', '<ol><li>By day, the director, lead designer or producer decides what this round should produce and how it will be judged.</li><li>Write the work as a task list or shot list in a repository that a script can read.</li><li>Start the job on the remote Mac in tmux or as a background process, logging to a file.</li><li>Overnight the job keeps running; check progress from a phone or iPad through the remote desktop or Claude Code Remote Control.</li><li>Next morning, review against the list: which shots, lines or builds are usable and which need another pass.</li></ol><p>The machine is an M6 Mac mini with 16GB of memory, well suited to orchestration, scripting, coding and builds. Large video models usually run in the provider\'s cloud while the Mac starts jobs, downloads results and organises assets; if you plan to run a model locally, test memory with a real task first.</p>'],
      ['Costs and limits', '<p>The rent covers the machine only, paid upfront for the period you choose. Accounts, subscriptions and usage for Claude, OpenAI and any image, video or voice service belong to your team and are billed by those providers.</p>{{PRICE_TABLE}}<p>A machine in California does not make anyone eligible for a third-party service. Each provider\'s region, content and commercial-use rules still apply, and content for release abroad should meet the ratings and platform rules of its target market. WodeMac does not open or pay for third-party accounts on your behalf.</p>'],
      ['Deciding whether it pays', '<p>Compare one episode or one game build: how many days from script to usable assets before and after, what share of shots, lines and code you can use as is, and how much rework it took. Put those numbers next to the rent and model usage, then decide whether to add machines.</p><p>This guide describes a way of working. It is not a customer case study and does not promise a specific speed-up.</p>'],
    ],
    faqs: [
      ['Can the Mac mini generate video locally?', 'Most video models teams use run in the provider\'s cloud; the Mac orchestrates scripts, starts jobs and organises results. 16GB of memory can run some lightweight local models, but test with a real task instead of assuming any model will fit.'],
      ['Does the job keep running when my laptop is off?', 'Yes, the job runs on the remote Mac in California, independent of your own computer. Whether it keeps going also depends on the process, network, account quotas and the services it calls, so keep logs and set stop conditions for important jobs.'],
      ['Does a machine in the US give access to every AI service?', 'No. Each service has its own account, region, payment and content rules, and the location of the machine does not replace them. Use accounts your team holds legitimately.'],
      ['How many machines does a team need?', 'Start with one machine and one real task, confirm output and cost, then add by person or by project. Yearly orders of five or more Macs get a further 2.5% off the first year.'],
    ],
  },
  {
    slug: 'control-mac-from-phone-ipad',
    published: '2026-11-12',
    updated: '2026-12-01',
    pair: 'control-remote-mac-from-phone-ipad',
    about: ['Claude Code', 'Codex'],
    sources: 'remote-control',
    title: 'Mac mini 远程控制：用 iPad、iPhone 随时连接操作',
    description: '用 iPad、iPhone 的浏览器或电脑上的 Mac App 连接美国加州的独享 Mac mini；远程桌面和 Claude Code Remote Control 怎么分工，换设备时任务为什么不会停。',
    answer: '同一台远程 Mac mini 可以从手机、iPad 和电脑连接，换设备或你这边断开连接都不会让任务停下，因为任务一直运行在远程 Mac 上。手机和 iPad 用浏览器打开远程桌面，操作完整的系统；电脑用 WodeMac Mac App 或浏览器；只想跟进编码任务时，用 Claude Code Remote Control 在手机上继续同一个会话。',
    sections: [
      ['三种设备各自适合做什么', '<div class="table-wrap"><table><caption>从不同设备连接同一台远程 Mac</caption><thead><tr><th scope="col">设备</th><th scope="col">连接方式</th><th scope="col">适合的事</th></tr></thead><tbody><tr><th scope="row">手机</th><td>浏览器远程桌面；Claude Code Remote Control</td><td>路上看进度、回复 Agent 的确认、下一条指令</td></tr><tr><th scope="row">iPad</th><td>浏览器远程桌面</td><td>看设计稿和结果、做轻量修改、开会时演示</td></tr><tr><th scope="row">电脑</th><td>WodeMac Mac App 或浏览器</td><td>全屏操作整个桌面，长时间开发与调试</td></tr></tbody></table></div><p>单个 App 模式（只把远端的一个应用窗口拉到本机）目前仅支持 Mac。</p>'],
      ['为什么换设备不会打断任务', '<p>构建、测试和 Agent 会话都运行在加州的那台 Mac 上，你手里的设备只是显示画面和传递键鼠输入。关掉手机浏览器、合上笔记本或切换 Wi-Fi，断开的只是这条显示连接；重新连上后看到的是同一个桌面和同一批窗口。</p><p>长时间任务建议放在 tmux 或后台进程里运行并写日志，这样即使远程桌面会话被关闭，也能从任何设备重新查看输出。</p>'],
      ['在手机上继续 Claude Code 会话', '<p>Claude Code 提供 Remote Control：在远程 Mac 上开启会话后，可以在手机的 Claude App 或浏览器里看到同一个会话，查看输出并继续发指令。这比在小屏幕上操作整个桌面更顺手，适合只想确认进度和批准下一步的时候。</p><p>该功能由 Anthropic 提供，可用范围和要求以官方文档为准，并需要你本人符合条件的 Claude 账号。</p>'],
      ['安全与使用建议', '<ul><li>每台设备都用自己的方式登录，不在公共设备上保存连接凭据。</li><li>WodeMac 远程屏幕的画面和键鼠全程端到端加密。</li><li>手机网络不稳定时优先用 Remote Control 或终端类方式，数据量比整屏画面小。</li><li>连接体验取决于你所在网络到加州的线路，下单前可以先说明所在地区，确认连接方式。</li></ul>'],
    ],
    faqs: [
      ['iPad 可以当主力设备来操作远程 Mac 吗？', '可以通过浏览器打开完整的远程桌面，配合键盘做轻量开发和审阅没有问题。长时间编码仍建议用电脑；单个 App 模式目前只支持 Mac。'],
      ['手机断网后任务会停吗？', '不会。任务运行在远程 Mac 上，手机只是查看和输入的窗口。重新连上后会回到同一个桌面或同一个会话。'],
      ['需要在手机上安装专用 App 吗？', '查看远程桌面用浏览器即可。使用 Claude Code Remote Control 时，可以用 Claude 的手机 App 或浏览器，具体以 Anthropic 官方说明为准。'],
      ['可以几个人同时连同一台 Mac 吗？', '每台 Mac 只租给一位客户，团队内部如何共享由你们自己安排。多人长期并行工作时，建议每人一台，避免互相抢占桌面。'],
      ['可以用 iPhone 远程控制 Mac mini 吗？', '可以。在 iPhone 浏览器里打开远程桌面就能看到并操作整台 Mac；只想跟进编码任务时，用 Claude App 里的 Claude Code Remote Control 更顺手。'],
      ['和远程控制自己家里的 Mac mini 有什么不同？', '做法类似，区别是这台 Mac mini 放在美国加州的机房，7×24 在线，不用自己在家里保持一台机器开机和联网。你同样拿到完整桌面和管理员权限。'],
    ],
  },
  {
    slug: 'control-remote-mac-from-phone-ipad',
    lang: 'en',
    published: '2026-11-12',
    updated: '2026-12-01',
    pair: 'control-mac-from-phone-ipad',
    about: ['Claude Code', 'Codex'],
    sources: 'remote-control',
    title: 'Control a Mac mini from iPad or iPhone: remote desktop guide',
    description: 'Reach a dedicated Mac mini in California from your iPad, iPhone or computer through the browser, the Mac app or Claude Code Remote Control, without stopping running tasks.',
    answer: 'You can control one remote Mac mini from an iPhone, an iPad or a computer, and switching devices or dropping your own connection never stops a running task, because everything runs on the remote Mac. iPhones and iPads open the full remote desktop in a browser; computers use the WodeMac Mac App or a browser. When you only want to follow a coding task, Claude Code Remote Control continues the same session on your phone.',
    sections: [
      ['What each device is good for', '<div class="table-wrap"><table><caption>Reaching the same remote Mac from different devices</caption><thead><tr><th scope="col">Device</th><th scope="col">How it connects</th><th scope="col">Good for</th></tr></thead><tbody><tr><th scope="row">Phone</th><td>Browser remote desktop; Claude Code Remote Control</td><td>Checking progress on the go, answering an agent\'s question, sending the next instruction</td></tr><tr><th scope="row">iPad</th><td>Browser remote desktop</td><td>Reviewing designs and results, light edits, demos in a meeting</td></tr><tr><th scope="row">Computer</th><td>WodeMac Mac App or a browser</td><td>The full desktop, long development and debugging sessions</td></tr></tbody></table></div><p>Single-app mode, which brings one remote app window onto your own desktop, is currently Mac only.</p>'],
      ['Why switching devices does not interrupt work', '<p>Builds, tests and agent sessions run on the Mac in California; the device in your hand only shows the picture and passes along input. Closing the phone browser, shutting a laptop or changing Wi-Fi drops that display link and nothing else. Reconnect and you are back at the same desktop with the same windows.</p><p>For long jobs, run them in tmux or as a background process with a log file, so the output is there to read from any device even if a remote desktop session was closed.</p>'],
      ['Continuing a Claude Code session on your phone', '<p>Claude Code has Remote Control: start a session on the remote Mac and the same session appears in the Claude mobile app or a browser, where you can read output and keep giving instructions. On a small screen this is easier than driving a whole desktop, and suits the moments when you only need to check progress and approve the next step.</p><p>The feature is provided by Anthropic; availability and requirements follow the official documentation, and you need your own eligible Claude account.</p>'],
      ['Security and practical tips', '<ul><li>Sign in separately on each device and do not save credentials on shared ones.</li><li>WodeMac Remote Screen encrypts the picture and input end to end.</li><li>On a weak mobile connection, prefer Remote Control or a terminal, which use far less data than a full screen.</li><li>Responsiveness depends on your network path to California; tell us where you are before ordering to confirm the connection method.</li></ul>'],
    ],
    faqs: [
      ['Can an iPad be my main device for a remote Mac?', 'You can open the full remote desktop in the browser and, with a keyboard, do light development and reviews comfortably. For long coding sessions a computer is still better; single-app mode is currently Mac only.'],
      ['Does the task stop if my phone loses signal?', 'No. The task runs on the remote Mac and the phone is only a window for viewing and input. Reconnecting returns you to the same desktop or session.'],
      ['Do I need a dedicated app on my phone?', 'A browser is enough for the remote desktop. For Claude Code Remote Control you can use the Claude mobile app or a browser, as described in Anthropic\'s documentation.'],
      ['Can several people connect to one Mac at once?', 'Each Mac is rented to one customer, and how a team shares it is up to you. For people working in parallel over a long period, one Mac each avoids competing for the desktop.'],
      ['Can I control a Mac mini from my iPhone?', 'Yes. Open the remote desktop in the iPhone browser to see and operate the whole Mac, or use Claude Code Remote Control in the Claude app when you only need to follow and steer a coding session.'],
      ['Is this the same as remote desktop to a Mac mini I own?', 'The idea is the same, but this Mac mini is hosted in California and stays online 24/7, so you do not have to keep a machine at home powered on and reachable. You still get the full desktop and admin rights.'],
    ],
  },
];

export const sourceLinks = [
  ['WodeMac 官网与当前配置、付款方案', 'https://wodemac.com/'],
  ['WodeMac 服务条款', 'https://wodemac.com/legal/terms.html'],
  ['WodeMac 隐私政策', 'https://wodemac.com/legal/privacy.html'],
  ['Claude Code 官方安装与使用准备', 'https://code.claude.com/docs/en/setup'],
  ['Anthropic 当前支持地区与规则', 'https://www.anthropic.com/supported-countries'],
];

export const sourceSets = {
  claude: sourceLinks,
  'claude-install': [
    sourceLinks[0], sourceLinks[1],
    ['Claude Code 官方安装与使用准备', 'https://code.claude.com/docs/en/setup'],
    ['Claude Code 官方概览', 'https://code.claude.com/docs/en/overview'],
    ['Anthropic 当前支持地区与规则', 'https://www.anthropic.com/supported-countries'],
  ],
  'codex-install': [
    sourceLinks[0], sourceLinks[1],
    ['Codex CLI 官方说明', 'https://developers.openai.com/codex/cli'],
    ['Codex CLI GitHub 仓库', 'https://github.com/openai/codex'],
    ['OpenAI 支持的国家和地区', 'https://platform.openai.com/docs/supported-countries'],
  ],
  'remote-control': [
    sourceLinks[0], sourceLinks[1],
    ['Claude Code Remote Control 官方文档', 'https://code.claude.com/docs/en/remote-control'],
    ['Claude Code 官方概览', 'https://code.claude.com/docs/en/overview'],
    ['Codex CLI 官方说明', 'https://developers.openai.com/codex/cli'],
    ['Anthropic 当前支持地区与规则', 'https://www.anthropic.com/supported-countries'],
  ],
  vps: [
    sourceLinks[0], sourceLinks[1],
    ['Apple macOS 软件许可协议', 'https://www.apple.com/legal/sla/'],
    ['Claude Code 官方安装与使用准备', 'https://code.claude.com/docs/en/setup'],
    ['OpenAI Codex 官方文档', 'https://developers.openai.com/codex'],
  ],
  openai: [
    sourceLinks[0], sourceLinks[1],
    ['OpenAI Codex 官方文档', 'https://developers.openai.com/codex'],
    ['Codex CLI 官方说明', 'https://developers.openai.com/codex/cli'],
    ['OpenAI 支持的国家和地区', 'https://platform.openai.com/docs/supported-countries'],
  ],
  both: [
    sourceLinks[0], sourceLinks[1],
    ['Claude Code 官方概览', 'https://code.claude.com/docs/en/overview'],
    ['OpenAI Codex 官方文档', 'https://developers.openai.com/codex'],
    ['Anthropic 当前支持地区与规则', 'https://www.anthropic.com/supported-countries'],
    ['OpenAI 支持的国家和地区', 'https://platform.openai.com/docs/supported-countries'],
  ],
  homebrew: [
    sourceLinks[0], sourceLinks[1],
    ['Claude Code 官方安装与使用准备', 'https://code.claude.com/docs/en/setup'],
    ['Claude Code 官方安装排错', 'https://code.claude.com/docs/en/troubleshoot-install'],
    ['Homebrew claude-code 安装包', 'https://formulae.brew.sh/cask/claude-code'],
    ['Anthropic 当前支持地区与规则', 'https://www.anthropic.com/supported-countries'],
  ],
  parallel: [
    sourceLinks[0], sourceLinks[1],
    ['Claude Code 官方 worktree 并行会话文档', 'https://code.claude.com/docs/en/worktrees'],
    ['Claude Code 官方概览', 'https://code.claude.com/docs/en/overview'],
    ['OpenAI Codex 官方文档', 'https://developers.openai.com/codex'],
    ['Git worktree 官方文档', 'https://git-scm.com/docs/git-worktree'],
  ],
  apple: [
    sourceLinks[0], sourceLinks[1],
    ['Apple Xcode 官方页面', 'https://developer.apple.com/xcode/'],
    ['Claude Code 官方概览', 'https://code.claude.com/docs/en/overview'],
    ['OpenAI Codex 官方文档', 'https://developers.openai.com/codex'],
  ],
};

// Describes standard per-machine rental terms. Live availability is managed by the stock API.
export function rentalProduct(language, plans, intervals, label) {
  const english = language === 'en';
  const home = siteUrl + (english ? '/en.html' : '/');
  return {
    '@type': 'Product',
    '@id': siteUrl + '/#mac-mini-rental',
    name: english ? 'Dedicated M6 Mac mini rental in California' : '美国加州独享 M6 Mac mini 租赁',
    description: facts[language],
    image: siteUrl + '/assets/wodemac-og.jpg',
    brand: { '@type': 'Brand', name: 'WodeMac' },
    category: english ? 'Remote Mac rental' : '远程 Mac 租赁',
    offers: intervals.map(interval => {
      const { amountCents, months } = plans[interval];
      const price = (amountCents / 100).toFixed(2);
      return {
        '@type': 'Offer',
        name: label(interval, english),
        businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
        price,
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price,
          priceCurrency: 'USD',
          billingDuration: `P${months}M`,
        },
        url: home + '#pricing',
        seller: { '@id': siteUrl + '/#organization' },
      };
    }),
  };
}

export const facts = {
  zh: '美国加州独享实体 M6 Mac mini（12 核 CPU，16GB 内存，256GB 存储），7×24 小时在线；预装 Claude Code、Codex 与 WodeMac 远程屏幕，管理员权限归客户；通常 24 小时内交付，最迟 3 个工作日；价格只含机器，Claude 与 OpenAI 账号由客户自己持有。',
  en: 'Dedicated physical M6 Mac mini in California (12-core CPU, 16GB memory, 256GB storage), online 24/7; Claude Code, Codex and WodeMac Remote Screen preinstalled with admin rights for the customer; delivery usually within 24 hours, no later than 3 business days; price covers the machine only, and Claude and OpenAI accounts stay with the customer.',
};

// Brand films, read from the landing markup so the cards stay the single source of truth.
// Used for VideoObject data (prerender-home.mjs) and the video sitemap (generate-seo.mjs).
// Kept in this file because the production build only fetches an allowlist of scripts.
const filmRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Length in seconds and the date each film went on the site. Add an entry when a film is added.
const filmMeta = {
  factory: [22, '2026-11-14'],
  baton: [15, '2026-11-13'], rings: [15, '2026-11-13'], shovel: [15, '2026-11-13'], light: [15, '2026-11-13'],
  bet: [15, '2026-11-13'], knife: [15, '2026-11-13'], first: [15, '2026-11-13'], bolt: [24, '2026-11-13'],
  pillar: [24, '2026-11-13'], pier: [24, '2026-11-13'], camp: [24, '2026-11-13'], pad: [24, '2026-11-13'],
  road: [24, '2026-11-13'], tether: [24, '2026-11-13'], pivot: [24, '2026-11-13'],
};

const text = html => html.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

export function readFilms(language, siteUrl) {
  const source = readFileSync(path.join(filmRoot, 'src', language === 'en' ? 'source.en.html' : 'source.html'), 'utf8');
  const films = [...source.matchAll(/<figure class="wm-film[^"]*"[^>]*>[\s\S]*?<video[^>]*src="([^"]+)"[^>]*poster="\.\/([^"]+)"[\s\S]*?<figcaption><b>([\s\S]*?)<\/b><span>([\s\S]*?)<\/span><\/figcaption><\/figure>/g)]
    .map(([, src, poster, title, description]) => {
      const key = src.match(/wodemac-film-([a-z0-9-]+)\.mp4$/)?.[1];
      const meta = filmMeta[key];
      if (!meta) throw new Error(`Film "${key}" needs a length and date in scripts/seo-content.mjs.`);
      return { key, contentUrl: src, thumbnailUrl: `${siteUrl}/${poster}`, name: text(title), description: text(description), seconds: meta[0], uploadDate: `${meta[1]}T12:00:00-08:00` };
    });
  if (films.length < 1) throw new Error('No brand films found in the landing markup.');
  return films;
}

export const isoDuration = seconds => `PT${seconds}S`;
