import { Calculator, SettingsIcon, UserCircle2Icon, ArrowUpRightFromCircleIcon, ClipboardMinus, CloudAlert, Dumbbell, HeartHandshake, LayoutGrid, ChartColumnIncreasing, User, CalendarDays, ClipboardList, BookOpen, Sparkles, Layers, Timer, MessageSquare } from 'lucide-react';

export const VersionRecords = {
  '2.0.0': [
    {
      icon: <HeartHandshake />,
      title: "连接华为运动健康",
      description: "将训练数据与华为运动健康进行同步整合，减少手动记录成本，训练数据更完整、更连续。",
      color: "from-yellow-500 to-orange-500",
      details: [
        {
          title: "未连接",
          description: "未连接时可以在【历史】<b>点击同步记录</b> 弹出的浮层中任意一项可快速进入【连接第三方APP】进行连接。或者在【设置】-> 【连接第三方APP】中进行连接。",
          image: [
            "/update-function/2.0/微信图片_20260105115106_120_59.jpg",
            "/update-function/2.0/微信图片_20260105115105_119_59.jpg",
          ]
        },
        {
          title: "已连接",
          description: `连接后可以 <b>点击取消授权</b> 取消所有授权，或者点击某一项授权，单独取消。
          `,
          image: [
            "/update-function/2.0/微信图片_20260105115107_121_59.jpg",
          ]
        },
        {
          title: "已连接-写入训练记录至华为运动健康权限",
          description: "授权  <b>写入训练记录至华为运动健康</b> 权限后，每次训练完成会同步到华为运动健康，同时训练数据更新或者删除也会同步更改华为运动健康中数据。也可在【历史】<b>点击同步记录</b> <b>同步训练记录到华为运动健康</b> 可以进行批量写入到华为运动健康。",
          image: [
            "/update-function/2.0/ba034d7cb6b24da039924e0299136fdf.jpg",
          ]
        },
        {
          title: "已连接-读取华为运动健康的运动记录",
          description: "授权  <b>读取华为运动健康的运动记录</b> 权限后，可以在【历史】<b>点击同步记录</b> <b>同步华为运动健康中运动记录</b> 可以进行批量导入华为运动健康中运动数据到系统。",
          image: [
            "/update-function/2.0/1984e11778b50585e6a64b2eec36f07d.jpg",
          ]
        }
      ]
    },
    {
      icon: <Calculator />,
      title: "工具箱",
      description: "工具箱内提供 卡路里计算器、RM 计算器、宏量营养素计算器 等实用工具，可辅助您更科学地评估训练强度、制定训练重量与饮食计划。通过数据化计算，让训练与营养安排更清晰、更高效，帮助您稳步提升训练表现。",
      color: "from-green-500 to-teal-500",
      details: [
        {
          title: "卡路里计算器",
          description: "根据个人基础信息与训练目标，快速估算每日所需热量，帮助合理控制能量摄入。",
          image: [
            "/update-function/2.0/微信图片_20260105115111_127_59.jpg",
          ]
        },
        {
          title: "RM 计算器",
          description: "根据训练重量与完成次数，智能推算 1RM 及不同 RM 区间，辅助制定更科学的训练重量与计划。",
          image: [
            "/update-function/2.0/微信图片_20260105115110_126_59.jpg",
            "/update-function/2.0/微信图片_20260105115109_125_59.jpg",
          ]
        },
        {
          title: "宏量营养素计算器",
          description: "基于热量需求，计算蛋白质、碳水化合物与脂肪的合理分配比例，帮助优化饮食结构",
          image: [
            "/update-function/2.0/微信图片_20260105115109_124_59.jpg",
            "/update-function/2.0/微信图片_20260105115108_123_59.jpg",
          ]
        }
      ]
    },
    {
      icon: <CloudAlert />,
      title: "离线训练",
      description: "在无网络环境下依然完成训练记录，确保每一次训练都不遗漏、不受网络限制。",
      color: "from-red-500 to-pink-500",
      details: [
        {
          title: "离线存储本地",
          description: `
          当无网络的情况下进行训练或者训练时突然断网，训练记录将会存储在本地。同时会有
          <img style='display: inline-block;width: 20px' src='/update-function/2.0/icloud_slash.png'/>
          标识。
          `,
          image: ["/update-function/2.0/微信图片_20260105115104_117_59.jpg"]
        },
        {
          title: "联网自动上传",
          description: `
          当网络恢复时，自动同步本地训练至云端。同步后，本地训练记录将自动删除。
          `,
          image: ["/update-function/2.0/1e05f0a950679c3ebfc81bb4b920aad8.jpg"]
        },
      ]
    },
    {
      icon: <ClipboardMinus />,
      title: "查看动作的历史数据",
      description: "直观回顾每个动作的训练重量、次数与进步轨迹，清晰掌握长期训练变化。",
      color: "from-blue-500 to-cyan-500",
      details: [
        {
          title: "动作历史",
          description: "通过从【动作库】中 <b>点击动作</b> 进入【动作历史】查看过往记录。",
          image: ["/update-function/2.0/微信图片_20260105115107_122_59.jpg"]
        },
      ]
    }
  ],
  '2.1.0': [
    {
      icon: <ChartColumnIncreasing />,
      title: "统计分析功能",
      description: "底部【历史】Tab页新增【统计】子页用于可视化展示总览、训练部位、肌群分布、疲劳状态等 8 大维度数据，让训练更科学高效。",
      color: "from-red-500 to-pink-500",
      details: [
        {
          title: "总览",
          description: "总览页面用于统计周/月训练数据以及对比上个周/月训练数据。统计包括训练次数、热量消耗、平均组间歇、训练容量、平均训练时长、平均训练负荷。",
          image: ["/update-function/2.1/97e6c64ac5da1428bf1f2603ee052d57.jpg"]
        },
        {
          title: "训练部位",
          description: "训练部位以人体热力图的形式展示，统计每个肌群的训练次数（暂时仅支持训练次数），颜色越深表示训练次数越多。（完成一个动作时，主要训练肌群计为 1，参与肌群计为 0.5。例如：杠铃卧推中，中下胸计为 1次，前束、三头各计为 0.5次。）",
          image: ["/update-function/2.1/c94d523fa61708d069269b2ff39f54a6.png"]
        },
        {
          title: "日历热力图",
          description: "统计月训练数据。支持组数、容量、训练时长、训练负荷、RPE等数据的热力图展示。数值越大颜色越深。",
          image: ["/update-function/2.1/a4f306310a2a45728e885a9ba42b7158.png"]
        },
        {
          title: "肌群分布柱状图（支持横屏展示）",
          description: "统计每个肌群的组数、容量、训练次数，同时可以切换主肌群（例如：胸、背这类大肌群）以及子集肌群（例如：胸-中下胸、胸-前束、胸-三头）。（完成一个动作时，主要训练肌群计为 1，参与肌群计为 0.5。例如：杠铃卧推中，中下胸计为 1次，前束、三头各计为 0.5次。）",
          image: ["/update-function/2.1/ab1a99af6c3ca702d061860381c26562.png"]
        },
        {
          title: "训练统计折线图（支持横屏展示）",
          description: "统计每天的组数、容量、训练次数数据。",
          image: ["/update-function/2.1/0fd39026-aff2-463c-b2e9-46a329dd9f56.png"]
        },
        {
          title: "整体负荷训练折线图（支持横屏展示）",
          description: "统计每天的训练负荷数据。",
          image: ["/update-function/2.1/d53cd1d0-295b-4091-9aaf-5d27396e6516.png"]
        },
      ]
    },
    {
      icon: <Dumbbell />,
      title: "训练中",
      description: "训练中新增主观整体强度（sRPE）",
      color: "from-blue-500 to-cyan-500",
      details: [
        {
          title: "",
          description: "通过从点击右上角 <b>整体强度</b> 主动设置整体训练强度，默认使用算法计算整体强度评分。（整体强度评分越高，训练负荷越高）",
          image: ["/update-function/2.1/f8d26e59-7996-4313-b3df-589ab3e29fd6.png"]
        },
      ]
    },
    {
      icon: <LayoutGrid />,
      title: "动作库",
      description: "动作库中补充常用，方便用户快速选择动作同时支持搜索全部动作。补充动作所训练到的肌群视图。",
      color: "from-yellow-500 to-orange-500",
      details: [
        {
          title: "常用分类展示",
          description: "在【动作库】中支持常用分类展示，方便用户快速选择动作。",
          image: [
            "/update-function/2.1/6da6e17d41bcea9e80f046cc7bcc93e3.jpg",
          ]
        },
        {
          title: "动作库支持搜索全部肌群中动作",
          description: "在【动作库】中支持搜索全部肌群中动作，方便用户快速选择动作。",
          image: [
            "/update-function/2.1/bb1ab8168eb56f709767173a801ff2a6.jpg",
          ]
        },
      ]
    },
  ],
  '2.2.0': [
    {
      icon: <SettingsIcon />,
      title: "全局记重单位",
      description: "支持全局设置记重单位，支持磅（lbs）和千克（kg），默认使用千克（kg）。",
      color: "from-red-500 to-pink-500",
      details: [
        {
          title: "",
          description: "切换记重单位后，训练记录中的重量会自动转换为新的单位.",
          image: ["/update-function/2.2/38c224f597b8a2859eaf912ab4a06b3d.jpg", "/update-function/2.2/1b7faa50e3274c24b34adcee740fcdf8.jpg"]
        },
        {
          title: "创建训练",
          description: "创建训练记录时，选择动作后自动将动作重量转换为新的单位。",
          image: ["/update-function/2.2/5f6bc5bd39d7ee22215bdc9c9ced357d.jpg"]
        },
        {
          title: "历史数据",
          description: "历史已完成的训练仅统计受影响，动作统计、组数据不受影响（动作设置的单位 > 全局计重单位）。",
          image: ["/update-function/2.2/b75db733470b149cf217efad67361f35.jpg"]
        },
      ]
    },
    {
      icon: <UserCircle2Icon />,
      title: "个人资料",
      description: "补充支持设置体脂，补充体脂体重历史曲线展示。",
      color: "from-blue-500 to-cyan-500",
      details: [
        {
          title: "体脂体重历史曲线",
          description: "选择近7条、近15条、近30条切换，展示体脂体重历史曲线（历史曲线中不包含当前的体脂体重数据）。",
          image: ["/update-function/2.2/4b094e00515b02074e5f5b7fa6fae30c.jpg"]
        },
      ]
    },
  ],
  '2.3.0': [
    {
      icon: <ArrowUpRightFromCircleIcon />,
      title: "统计分析分享功能",
      description: "统计分析页面右上角新增分享功能，支持系统分享当前统计页面截图",
      color: "from-red-500 to-pink-500",
      details: [
        {
          title: "",
          description: "",
          image: ["/update-function/2.3/ffb9856b20e15839277a9de2f4db66a2.jpg"]
        },
      ]
    },
    {
      icon: <Dumbbell />,
      title: "训练中",
      description: "训练中支持设置总消耗热量。",
      color: "from-blue-500 to-cyan-500",
      details: [
        {
          title: "训练中新增总消耗热量更改",
          description: "通过从点击右上角 <b>🔥</b> 主动设置总消耗热量，默认使用算法计算总消耗热量。",
          image: ["/update-function/2.3/ab79e6a5-b5ee-404c-9da2-a3696e6b96a7.png"]
        },
      ]
    },
    {
      icon: <LayoutGrid />,
      title: "动作详情",
      description: "动作详情页面支持查看动作训练肌群、器械类型。支持动作趋势数据图表（包含容量、次数、RPE、休息时长维度统计）。",
      color: "from-yellow-500 to-orange-500",
      details: [
        {
          title: "",
          description: "",
          image: [
            "/update-function/2.3/b5ed0d0cc904dd307f93d86da41a2e12.jpg",
          ]
        },
      ]
    },
  ],
  '2.3.1': [
    {
      icon: <Dumbbell />,
      title: "训练中",
      description: "新增实况窗功能，支持在训练中查看实况窗，支持查看训练数据、训练进度、训练状态等。",
      color: "from-red-500 to-pink-500",
      details: [
        {
          title: "",
          description: "",
          image: ["/update-function/2.3/1/20c27dde4cb82f06d1b8e88012c3ecb8.png"]
        },
      ]
    },
    {
      icon: <User />,
      title: "个人资料",
      description: "补充BMI和FFMI计算。",
      color: "from-blue-500 to-cyan-500",
      details: [
        {
          title: "",
          description: "",
          image: ["/update-function/2.3/1/b3e62dc0de1aa478fb12d686f606d0fd.jpg"]
        },
      ]
    },
  ],
  /**
   * 3.0.0 版本功能更新说明
   */
  '3.0.0': [
    {
      icon: <CalendarDays />,
      title: "训练计划",
      description: "新增训练计划系统，支持每周循环与多日周期排课，首页接入今日计划快捷开练，并支持自动顺延、多维预览与搭子共享。",
      color: "from-red-500 to-pink-500",
      details: [
        {
          title: "首页「今日计划」页签",
          description: "首页三环统计区下方拆分为 <b>今日训练</b> 与 <b>今日计划</b> 双页签，启用计划后可直观查看今日待练任务、下一次训练与休息日状态，支持一键开练或跳过单次任务。",
          image: ['/update-function/3.0.0/a9e8db8d4d060e08de36732098c652e2.jpg', '/update-function/3.0.0/b04f1bddc304a0f304c4cf6e3e5adb62.jpg'] as string[],
        },
        {
          title: "每周循环与多日周期编排",
          description: "支持 <b>每周循环</b>（固定周一至周日分化循环）与 <b>多日计划</b>（按固定天数或多周阶段性编排）两种模式，支持按日/按周复制清空、单日编辑，也可使用 <b>填充模板</b> 一键批量排课。",
          image: ['/update-function/3.0.0/3272d3ad06bed855917b80383110c111.jpg', '/update-function/3.0.0/c50e2510cc703ece4584e15ae8df5684.jpg', '/update-function/3.0.0/fd5d4016c1278f07d3e4f51a85081750.jpg'] as string[],
        },
        {
          title: "日历、肌群与长按多维预览",
          description: "编辑页内置 <b>训练安排 / 日历 / 肌群热力图</b> 预览，边排课即可检查肌群覆盖是否均衡；列表长按计划卡片支持四页签视图预览，包含星期排布、动作组数统计与多周进度。",
          image: ['/update-function/3.0.0/55c464726a42b271aeab06cecc7bcbe2.jpg', '/update-function/3.0.0/574c75e501fa1d9cf288cb89e5ccbbc4.jpg', '/update-function/3.0.0/20f9d265533eefd95a3d5541b33b14b2.jpg'] as string[],
        },
        {
          title: "自动顺延与计划分享",
          description: "支持开启 <b>自动顺延</b>（漏练自动向后顺延，关闭则按原日程跳过）；仅含系统动作的本人计划可分享给搭子，收到共享计划后支持只读预览或 <b>另存为我的计划</b> 独立修改与启用。",
          image: ['/update-function/3.0.0/b33debd34e55462c29daf06931c9fac4.jpg', '/update-function/3.0.0/28937853a359d8ab57c22e84c4121ef0.jpg', '/update-function/3.0.0/46684bfb0c1ace5d48467eb9c584d850.jpg'] as string[],
        },
      ]
    },
    {
      icon: <ClipboardList />,
      title: "训练模板",
      description: "新增训练模板管理与共享能力，支持快速复用单次训练课表、多维度筛选查找，并与训练计划、搭子分享深度联动。",
      color: "from-blue-500 to-cyan-500",
      details: [
        {
          title: "多种方式快速创建模板",
          description: "支持在模板页从零新建、在历史【记录详情】中一键 <b>复制到模板</b>，或将搭子分享的共享模板 <b>另存为我的模板</b> 进行二次微调。",
          image: ['/update-function/3.0.0/f0e70da843609db9d4e24801dbb3e405.jpg'] as string[],
        },
        {
          title: "搜索与多维度组合筛选",
          description: "顶栏支持按模板名称模糊搜索，并支持按 <b>模板来源（系统 / 我的 / 共享）</b>、<b>训练肌群</b> 与 <b>器械类型</b> 多维度组合筛选，快速定位目标模板。",
          image: ['/update-function/3.0.0/c30f981eab10cedcde232d43c53220e3.jpg'] as string[],
        },
        {
          title: "一键开练与计划批量填充",
          description: "点击模板卡片预览动作与组数安排后可直接 <b>开始训练</b>；编辑训练计划时也可通过 <b>填充模板</b> 多选模板，一键填入对应训练日。",
          image: ['/update-function/3.0.0/f269d078491be75a54bd56adc928f214.jpg', '/update-function/3.0.0/fd5d4016c1278f07d3e4f51a85081750.jpg'] as string[],
        },
        {
          title: "双页签「待确认」分享中心",
          description: "支持将仅含系统动作的个人模板分享给搭子，新增 <b>训练模板 / 训练计划</b> 双页签待确认分享中心集中预览、接受或拒绝邀请，并在【设置 → 通知管理】新增分享推送开关。",
          image: ['/update-function/3.0.0/565b85bccda8ffd27a6ef61a3dc6dd91.jpg'] as string[],
        },
      ]
    },
    {
      icon: <BookOpen />,
      title: "使用帮助中心与快捷反馈",
      description: "新增内置使用帮助中心与页面上下文帮助入口，覆盖核心使用技巧与规则说明，并支持随时提交问题与动作纠错反馈。",
      color: "from-green-500 to-teal-500",
      details: [
        {
          title: "内置使用帮助中心",
          description: "涵盖 <b>训练执行、历史统计、训练计划、训练模板、动作库、搭子协作、工具账号</b> 7 大核心模块共 48 条实用问答，支持顶栏关键字搜索与分类筛选，快速定位解答。",
          image: [] as string[],
        },
        {
          title: "页面上下文半模态帮助与快捷反馈",
          description: "在训练、统计、训练计划、训练模板等核心页面提供上下文 <b>半模态帮助</b> 入口，自动置顶当前页面高频问题，同时内置公共快捷反馈弹窗方便随时提交建议。",
          image: [] as string[],
        },
        {
          title: "动作步骤展示与纠错反馈",
          description: "动作详情页新增 <b>难度等级</b> 标签与 <b>查看步骤</b> 半模态展示，浏览标准动作要点时可在步骤弹窗右上角直接提交动作描述或步骤纠错反馈。",
          image: [] as string[],
        },
      ]
    },
  ],
  /**
   * 3.1.0 版本功能更新说明；配图后续可补充至 /update-function/3.1.0/
   */
  '3.1.0': [
    {
      icon: <Sparkles />,
      title: "年度训练统计报告",
      description: "新增年度训练统计报告页面，支持按年份回看全年训练数据、双半年热力图与肌群器械分布，并支持自定义海报与高清长图分享。",
      color: "from-red-500 to-pink-500",
      details: [
        {
          title: "入口与全年多维总览",
          description: "可在【历史统计】与【我的】菜单进入年度报告，支持 <b>切换年份</b> 查看全年训练总结、<b>双半年训练热力图</b>、肌群与器械分布等维度数据。",
          image: [] as string[],
        },
        {
          title: "自定义海报与高清长图分享",
          description: "支持自由配置海报展示模块，生成包含 <b>高容错二维码</b> 的年度长图分享海报，支持扫码直达对应年份报告与安装后延迟跳转。",
          image: [] as string[],
        },
        {
          title: "内置年度报告帮助",
          description: "页面右上角 <b>?</b> 入口提供年度报告统计口径与常见问题解答，方便快速了解数据来源与计算规则。",
          image: [] as string[],
        },
      ]
    },
    {
      icon: <Layers />,
      title: "超级组（Superset）全链路支持",
      description: "训练、计划与模板全面支持超级组编排与执行，重构详情页超级组展示卡片，训练节奏更清晰连贯。",
      color: "from-blue-500 to-cyan-500",
      details: [
        {
          title: "训练中超级组编排与交互",
          description: "训练中支持编排超级组（上限 <b>6 个动作</b>），提供展开/收起动画、成员栏折叠与排序弹窗，组间切换更顺畅。",
          image: [] as string[],
        },
        {
          title: "训练计划与模板编排",
          description: "训练计划与训练模板编辑页同步支持超级组编排，开练时即可按编排结构直接加载。",
          image: [] as string[],
        },
        {
          title: "详情页叠层头图与双列网格卡片",
          description: "重构训练详情与预览页超级组卡片为 <b>叠层头图 + 双列网格</b> 布局，合并成员字母角标与组号显示，层次一目了然。",
          image: [] as string[],
        },
      ]
    },
    {
      icon: <Timer />,
      title: "计时训练动作全链路支持",
      description: "动作库、训练执行、计划模板与趋势图表全面支持计时类动作，适配平板支撑、悬挂等按时长记录的训练场景。",
      color: "from-yellow-500 to-orange-500",
      details: [
        {
          title: "动作库支持计时类型",
          description: "动作库支持创建与展示 <b>计时类型</b> 训练动作，动作历史趋势图表同步新增 <b>时长维度</b> 展示。",
          image: [] as string[],
        },
        {
          title: "组内计时与计时偏好设置",
          description: "计时组默认 <b>60 秒</b>，合并计时与完成操作减少点击；设置页新增 <b>计时训练偏好设置</b>，支持云端与本地同步。",
          image: [] as string[],
        },
        {
          title: "计划、模板与统计适配",
          description: "训练计划与模板编辑页支持编排计时动作，训练容量统计自动排除计时动作，数据口径更准确。",
          image: [] as string[],
        },
      ]
    },
    {
      icon: <MessageSquare />,
      title: "意见反馈中心升级与效率优化",
      description: "升级为多轮双向工单反馈体验，并优化首页历史回看、模板复制、站内通知搜索与多项稳定性细节。",
      color: "from-green-500 to-teal-500",
      details: [
        {
          title: "意见反馈多轮工单回复",
          description: "【我的】新增 <b>反馈历史</b> 与工单详情半模态，支持带标题提交反馈、查看官方回复、编辑原反馈（官方回复前）、<b>多轮追评</b> 及推送直达工单详情。",
          image: [] as string[],
        },
        {
          title: "首页按日期切换查看历史训练",
          description: "首页支持按日期切换回看历史训练与本地离线记录；<b>已结束</b> 训练点击直达详情页，进行中训练进入训练页。",
          image: [] as string[],
        },
        {
          title: "长按记录原地复制到模板",
          description: "训练记录卡片长按菜单新增 <b>复制到模板</b> 入口，原地弹出新建模板弹窗，无需跳转模板列表页。",
          image: [] as string[],
        },
        {
          title: "站内通知搜索与体验细节优化",
          description: "站内通知聚焦系统通知并支持关键字检索；批量更新公共空状态插画；新增华为应用市场应用内好评引导，并修复华为运动健康同步时长校验、单位换算精度与统计口径等问题。",
          image: [] as string[],
        },
      ]
    },
  ],
}