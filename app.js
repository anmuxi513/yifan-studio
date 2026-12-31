/* =========================================================
   YIFAN Studio — app.js
   1) site config injection
   2) EN / 中文 language switch (EN copy lives in index.html)
   3) work-card case-study dialog
   4) contact form → mailto + copy
   5) reveal-on-scroll, mobile nav, copy buttons
   ========================================================= */

(function () {
  'use strict';

  /* ---------------- 1. Config ---------------- */
  const CFG = Object.assign({
    email: 'hello@yourdomain.com',
    wechat: 'your-wechat-id',
    whatsappDisplay: '+86 138 0000 0000',
    whatsappUrl: 'https://wa.me/8613800000000',
    upwork: 'https://www.upwork.com/',
    fiverr: 'https://www.fiverr.com/',
    linkedin: 'https://www.linkedin.com/',
    instagram: 'https://www.instagram.com/'
  }, window.SITE_CONFIG || {});

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------------- 2. Sample case studies ---------------- */
  const WORKS = {
    blender: {
      color: '#d9ff4f',
      video: '', // optional: drop an .mp4 in assets/videos/ and put the path here
      tag: { en: 'AI UGC · Home & Kitchen', zh: 'AI UGC · 家居小家电' },
      title: { en: 'JuiceGo — Portable Blender', zh: 'JuiceGo 便携榨汁杯' },
      meta: { en: '18s · EN / ES · TikTok Shop, Amazon', zh: '18 秒 · 英 / 西 · TikTok Shop、Amazon' },
      goal: {
        en: 'Turn a single product photo set into a $29 impulse buy — by reframing it as a daily money saver.',
        zh: '用一套产品图，把 29 美元的榨汁杯讲成“每天省钱”的冲动消费。'
      },
      lines: [
        { t: '0–3s', en: "Your $8 smoothie is why you're broke.", zh: '8 美元的奶昔，正在喝穷你。' },
        { t: '3–8s', en: 'This $29 blender crushes ice in 30 seconds.', zh: '这台 29 美元的榨汁杯，30 秒碎冰。' },
        { t: '8–12s', en: 'Leak-proof, USB-C, 400ml—toss it in your bag.', zh: '防漏、USB-C、400ml，随手塞进包里。' },
        { t: '12–16s', en: 'Rinse in 3 seconds. No blades to scrub.', zh: '3 秒冲净，不用刷刀头。' },
        { t: '16–18s', en: "Grab yours—link in bio. 30% off today.", zh: '点击主页链接，今天 7 折。' }
      ],
      specs: {
        en: ['18 seconds', '1080×1920 · 9:16', 'EN + ES subtitles', '2 business days', 'AI scenes + real product photo', 'AI disclosure on'],
        zh: ['18 秒', '1080×1920 · 9:16', '英 + 西双语字幕', '2 个工作日', 'AI 场景 + 真实产品图', '按平台要求标注 AI 生成']
      },
      why: {
        en: ['A money-angle hook turns a $29 gadget into a daily saving.', 'The real product photo stays untouched — AI only builds the kitchen around it.', 'Ends on price, discount and a one-tap action — not a logo.'],
        zh: ['“省钱账”钩子：把 29 美元的小家电讲成每天都在省的钱。', '真实产品图不变形，AI 只负责搭建厨房环境与镜头。', '结尾落到价格、折扣与一键行动，而不是放 Logo。']
      }
    },
    pet: {
      color: '#9bd6ff',
      video: '',
      tag: { en: 'AI UGC · Pet', zh: 'AI UGC · 宠物用品' },
      title: { en: 'PawFlow — Smart Pet Fountain', zh: 'PawFlow 智能宠物饮水机' },
      meta: { en: '20s · EN / DE · TikTok Shop, Amazon', zh: '20 秒 · 英 / 德 · TikTok Shop、Amazon' },
      goal: {
        en: 'Convert a common pet-owner frustration into a product benefit — without a single medical claim.',
        zh: '把养宠人常见的烦恼转成产品卖点——全程不碰医疗宣称。'
      },
      lines: [
        { t: '0–3s', en: "Your cat isn't picky—the water is.", zh: '不是猫挑食，是水不对。' },
        { t: '3–8s', en: 'Cats drink more from running water. PawFlow keeps it flowing 24/7.', zh: '猫更爱喝流动的水。PawFlow 24 小时循环流动。' },
        { t: '8–13s', en: 'A 3-stage filter catches hair, dust and odor—at 38dB, quieter than your fridge.', zh: '三重过滤拦毛发、灰尘和异味，38 分贝比冰箱还安静。' },
        { t: '13–17s', en: 'The 2.5L tank lasts a week for one cat. No daily refills.', zh: '2.5L 水箱够一只猫喝一周，不用天天加水。' },
        { t: '17–20s', en: 'Keep your cat hydrated. Link below.', zh: '让猫多喝水，链接在下方。' }
      ],
      specs: {
        en: ['20 seconds', '1080×1920 · 9:16', 'EN + DE subtitles', '2 business days', 'AI cat & room + real product photo', 'AI disclosure on'],
        zh: ['20 秒', '1080×1920 · 9:16', '英 + 德双语字幕', '2 个工作日', 'AI 猫与环境 + 真实产品图', '按平台要求标注 AI 生成']
      },
      why: {
        en: ["Opens with the cat owner's real problem, not the product.", 'The flowing-water benefit is shown in the shot, not just said.', 'No medical claims — keeps the ad account and platform review safe.'],
        zh: ['开头先讲养宠人的真实烦恼，而不是先摆产品。', '“流动水”的卖点用画面直接演示，不靠嘴说。', '全程不碰医疗宣称，投放审核更安全。']
      }
    },
    charger: {
      color: '#f0dfc2',
      video: '',
      tag: { en: 'AI UGC · 3C Accessories', zh: 'AI UGC · 3C 配件' },
      title: { en: 'TriFold — 3-in-1 Charging Stand', zh: 'TriFold 三合一磁吸充电座' },
      meta: { en: '18s · EN / ES · Amazon, Shopify', zh: '18 秒 · 英 / 西 · Amazon、Shopify' },
      goal: {
        en: 'Show three devices charging at once — and make it feel like a desk upgrade, not an accessory.',
        zh: '同时充三台设备，把一个小配件讲成桌面升级。'
      },
      lines: [
        { t: '0–3s', en: 'Three chargers. One palm-sized stand.', zh: '三个充电器，变成一个掌心支架。' },
        { t: '3–8s', en: 'Phone, watch, buds—charging together at 15W.', zh: '手机、手表、耳机，15W 同时充。' },
        { t: '8–12s', en: 'Folds flat, 180g, fits your pocket. Travel-ready.', zh: '对折 180g，放进口袋和行李箱，说走就走。' },
        { t: '12–15s', en: 'No more cable spaghetti on your desk.', zh: '桌面不再一团线。' },
        { t: '15–18s', en: "Tap to see today's bundle price.", zh: '点开看今天的套装价。' }
      ],
      specs: {
        en: ['18 seconds', '1080×1920 · 9:16', 'EN + ES subtitles', '2 business days', 'AI desk scenes + client render', 'AI disclosure on'],
        zh: ['18 秒', '1080×1920 · 9:16', '英 + 西双语字幕', '2 个工作日', 'AI 桌面场景 + 客户产品渲染图', '按平台要求标注 AI 生成']
      },
      why: {
        en: ['A visual before/after of cable chaos makes the benefit instant.', 'Product UI and specs are composited in post; no fake brand logos.', 'Bundle-price CTA fits Amazon and Shopify traffic.'],
        zh: ['乱线 → 整洁的视觉对比，一秒看懂好处。', '参数与屏幕动效后期合成，不出现品牌 Logo。', '结尾用套装价引导点击，适配 Amazon 与独立站流量。']
      }
    },
    wrench: {
      color: '#ff6b3d',
      video: '',
      tag: { en: 'AI Product Film · Tools', zh: 'AI PRODUCT FILM · 工具工业' },
      title: { en: 'TorqMax — 21V Impact Wrench', zh: 'TorqMax 21V 无刷冲击扳手' },
      meta: { en: '22s · EN / AR · Alibaba, Amazon Business', zh: '22 秒 · 英 / 阿 · Alibaba、Amazon Business' },
      goal: {
        en: 'Sell to a trade buyer in 22 seconds — with specs a buyer can trust and a B2B call to action.',
        zh: '22 秒打动 B 端买家：参数可信，行动直接指向询盘。'
      },
      lines: [
        { t: '0–3s', en: "Stuck lug nut? This 21V wrench doesn't care.", zh: '锈死的螺母？这把 21V 扳手不在乎。' },
        { t: '3–9s', en: '650 newton-meters—enough for trucks, trailers and farm gear.', zh: '650 牛·米，卡车、拖车、农机都够用。' },
        { t: '9–14s', en: 'Brushless motor: more torque, less heat, two batteries for all-day work.', zh: '无刷电机：扭矩更大、发热更少，双电池全天干活。' },
        { t: '14–19s', en: '4 torque settings, LED light, 6 sockets in the box.', zh: '4 档扭矩、LED 灯、6 个套筒直接配齐。' },
        { t: '19–22s', en: 'Trade pricing for 10+ units—message us.', zh: '10 件起批发价，私信联系我们。' }
      ],
      specs: {
        en: ['22 seconds', '1080×1920 · 9:16', 'EN + AR subtitles', '2 business days', 'Client product clip + AI garage scenes', 'AI disclosure on'],
        zh: ['22 秒', '1080×1920 · 9:16', '英 + 阿双语字幕', '2 个工作日', '客户产品实拍 + AI 车库场景', '按平台要求标注 AI 生成']
      },
      why: {
        en: ['Leads with the moment of use — the bolt coming loose — not a spec sheet.', "Every number comes from the client's datasheet; nothing invented.", 'Ends with trade pricing and a message CTA, matched to Alibaba and Amazon Business traffic.'],
        zh: ['开场直接给使用瞬间——拆下锈死的螺母——而不是参数表。', '所有数字来自客户资料，未提供的认证不写。', '结尾用批发价 + 私信引导，匹配阿里国际站与 Amazon Business。']
      }
    },
    factory: {
      color: '#f3f0e8',
      video: '',
      tag: { en: 'Digital Human · B2B Manufacturing', zh: 'DIGITAL HUMAN · B2B 制造' },
      title: { en: 'Ningbo Hengli Electric — OEM Small Appliances', zh: '宁波恒力电器 — 小家电 OEM 工厂' },
      meta: { en: '30s · EN / CN · Alibaba.com, LinkedIn', zh: '30 秒 · 英 / 中 · Alibaba.com、LinkedIn' },
      goal: {
        en: 'Give a factory a credible English voice and a reason for overseas buyers to send an RFQ.',
        zh: '给工厂一个可信的英文门面，让海外买家愿意发 RFQ。'
      },
      lines: [
        { t: '0–3s', en: 'Looking for an OEM factory that actually answers your emails?', zh: '想找一家真的会回邮件的代工厂？' },
        { t: '3–9s', en: "We're Hengli—15 years in small appliances, 300,000 units a month.", zh: '我们是恒力——小家电 15 年，月产 30 万台。' },
        { t: '9–15s', en: 'Two lines, in-house tooling, ISO9001 and BSCI audited.', zh: '两条产线、自有模具，ISO9001 与 BSCI 验厂。' },
        { t: '15–21s', en: 'UL, CE, RoHS ready. Samples in 7 days, MOQ 1,000.', zh: 'UL、CE、RoHS 齐全，7 天打样，MOQ 1,000。' },
        { t: '21–26s', en: 'From sketch to container—one team, weekly updates.', zh: '从图纸到装柜，一个团队，每周同步进度。' },
        { t: '26–30s', en: 'Send your RFQ. Reply within 12 hours.', zh: '发 RFQ 过来，12 小时内回复。' }
      ],
      specs: {
        en: ['30 seconds', '9:16 + 16:9', 'EN + CN subtitles', '3 business days', 'Digital presenter + factory B-roll', 'AI disclosure on'],
        zh: ['30 秒', '9:16 + 16:9 两版', '英 + 中双语字幕', '3 个工作日', '数字人口播 + 工厂 B-roll', '标注“虚拟形象 / AI 生成”']
      },
      why: {
        en: ['First line addresses the buyer’s real pain: suppliers who go quiet.', 'Claims are limited to what the factory can document.', 'Clear B2B CTA — RFQ with a response-time promise.'],
        zh: ['第一句就说中买家痛点：发了邮件没人回的供应商。', '所有资质只写工厂能拿出证明的内容。', '结尾给明确的 B2B 行动：发 RFQ，并承诺 12 小时回复。']
      }
    }
  };

  const DIALOG_EN = {
    'modal.close': 'Close',
    'modal.goal': 'Goal',
    'modal.script': 'Script',
    'modal.specs': 'Specs',
    'modal.why': 'Why it works',
    'modal.cta': 'Make one for my product →'
  };

  /* ---------------- 3. Chinese dictionary ---------------- */
  const ZH = {
    'meta.title': 'YIFAN — 跨境 AI 内容工作室｜商品短视频 · 多语种数字人口播',
    'meta.description': '为 Amazon、TikTok Shop 与独立站卖家制作 AI 商品短视频与多语种数字人口播。真人级脚本，48–72 小时交付，支持 10+ 语言。',

    'promo.text': '首发优惠 — 前 5 位客户 A 包 5 折。',
    'promo.link': '看报价 →',

    'nav.work': '作品',
    'nav.games': '小游戏',
    'nav.services': '服务与价格',
    'nav.process': '流程',
    'nav.faq': '常见问题',
    'nav.about': '关于',
    'nav.cta': '开始合作',
    'aria.menu': '打开菜单',

    'hero.eyebrow': 'AI 内容工作室 · 跨境出海',
    'hero.title': '让你的产品，30 秒<em>卖进海外市场。</em>',
    'hero.lead': '把产品图变成能直接投流的短视频——专为 Amazon、TikTok Shop 与独立站卖家打造。真人级脚本，AI 加速度，48–72 小时交付。',
    'hero.cta1': '看作品',
    'hero.cta2': '领一条免费样片',
    'hero.avail': '2026 年 12 月档期开放中',
    'hero.trust1': '48–72 小时初稿',
    'hero.trust2': '10+ 种语言',
    'hero.trust3': '1080×1920 直接投流',
    'hero.trust4': '含 1 轮修改',
    'hero.sample': '样片 01',
    'hero.card.hook': 'Your $8 smoothie is why you\'re broke.<span class="hook-cn">8 美元的奶昔，正在喝穷你。</span>',
    'hero.card.cta': '立即下单',
    'hero.card.sub': '便携榨汁杯 · 18 秒 · EN → ES',
    'hero.chip.c': '已适配 TikTok Shop',

    'ticker.items': 'TIKTOK SHOP ✦ AMAZON ✦ SHOPIFY ✦ REELS ✦ SHORTS ✦ AI 商品短视频 ✦ 多语种数字人 ✦ 10+ 种语言 ✦ 48 小时交付 ✦&nbsp;',

    'games.kicker': '新品 — 小游戏',
    'games.title': '16 款原创小游戏，<em>首批 5 款上线中。</em>',
    'games.lead': '一个人用 Cocos 3.8.8 做的休闲 / 益智小游戏，首发微信小游戏与 TapTap。无内购、无付费解锁、无广告轰炸；个人主体，纯 IAA。',
    'games.g1.name': '脑洞找茬',
    'games.g1.meta': '找茬 · 休闲',
    'games.g1.desc': '60 秒，一张脑洞插画，找出 3 处颜色不合理的地方；点对高亮、点错扣 5 秒，还有隐藏彩蛋。',
    'games.g1.status': '● 微信小游戏 · 备案中',
    'games.g2.name': '电梯满了',
    'games.g2.meta': '限重解谜 · 休闲',
    'games.g2.desc': '把邻居和行李拖进限重 800kg 的电梯，3 趟内、每趟最多停 4 层，把每个人送回家。',
    'games.g2.status': '● 微信小游戏 · 备案中',
    'games.g3.name': '旧物修复铺',
    'games.g3.meta': '解压修复 · 休闲',
    'games.g3.desc': '60 秒擦掉复古相机上的 24 块污渍，海绵 / 喷雾 / 毛刷 + 连击，清洁度到 90% 过关。',
    'games.g3.status': '● 微信小游戏 · 备案中',
    'games.g4.name': '记忆翻牌',
    'games.g4.meta': '记忆配对 · 益智',
    'games.g4.desc': '16 张牌 8 对图案，60 步内配对，连击加分，每日挑战金币 ×2。',
    'games.g4.status': '● TapTap · 准备中',
    'games.g5.name': '推箱子大师',
    'games.g5.meta': '推箱子 · 益智',
    'games.g5.desc': '8 个手调关卡，每关 3 次免费撤销，重置、选关、刷新最佳步数。',
    'games.g5.status': '● TapTap · 准备中',
    'games.foot': '上线后在此更新入口 · 也接小游戏定制 / 互动营销',
    'games.cta': '小游戏合作 / 定制 →',

    'work.kicker': '01 — 精选作品',
    'work.title': '五个产品，五个钩子，<em>条条都能直接投。</em>',
    'work.lead': '以下为工作室自制样片。每条都从真人级 Hook 出发，遵循「钩子 → 证据 → 行动」三段结构。点击任意卡片查看完整脚本。',
    'work.view': '看脚本 ↗',
    'work.cta.tag': '下一个，就是你的产品',
    'work.cta.title': '下一单：你的产品。',
    'work.cta.text': '发 3 张产品图，24 小时内给你脚本方向。前 5 位客户 A 包 5 折。',
    'work.cta.btn': '领 15 秒免费样片',

    'c1.tag': 'AI UGC · 家居小家电',
    'c1.hook': 'Your $8 smoothie is why you\'re broke.<span class="hook-cn">8 美元的奶昔，正在喝穷你。</span>',
    'c1.meta': '18 秒 · 英 / 西 · TikTok Shop、Amazon',
    'c1.product': 'JuiceGo 便携榨汁杯',
    'c1.type': 'A 包 · 商品短视频',
    'c1.aria': '查看 JuiceGo 的脚本与拆解',
    'c2.tag': 'AI UGC · 宠物用品',
    'c2.hook': 'Your cat isn\'t picky — the water is.<span class="hook-cn">不是猫挑食，是水不对。</span>',
    'c2.meta': '20 秒 · 英 / 德 · TikTok Shop、Amazon',
    'c2.product': 'PawFlow 智能宠物饮水机',
    'c2.type': 'A 包 · 商品短视频',
    'c2.aria': '查看 PawFlow 的脚本与拆解',
    'c3.tag': 'AI UGC · 3C 配件',
    'c3.hook': 'Three chargers. One palm-sized stand.<span class="hook-cn">三个充电器，变成一个掌心支架。</span>',
    'c3.meta': '18 秒 · 英 / 西 · Amazon、Shopify',
    'c3.product': 'TriFold 三合一磁吸充电座',
    'c3.type': 'A 包 · 商品短视频',
    'c3.aria': '查看 TriFold 的脚本与拆解',
    'c4.tag': 'AI PRODUCT FILM · 工具工业',
    'c4.hook': 'Stuck lug nut? This 21V wrench doesn\'t care.<span class="hook-cn">锈死的螺母？这把 21V 扳手不在乎。</span>',
    'c4.meta': '22 秒 · 英 / 阿 · Alibaba、Amazon Business',
    'c4.product': 'TorqMax 21V 无刷冲击扳手',
    'c4.type': 'A 包 · 工业品短视频',
    'c4.aria': '查看 TorqMax 的脚本与拆解',
    'c5.tag': 'DIGITAL HUMAN · B2B 制造',
    'c5.hook': 'Looking for an OEM factory that actually answers your emails?<span class="hook-cn">想找一家真的会回邮件的代工厂？</span>',
    'c5.meta': '30 秒 · 英 / 中 · Alibaba.com、LinkedIn',
    'c5.product': '宁波恒力电器 — 小家电 OEM 工厂',
    'c5.type': 'B 包 · 多语种数字人',
    'c5.aria': '查看宁波恒力电器工厂片的脚本与拆解',

    'services.pdf': '下载完整报价单 PDF ↓',
    'services.kicker': '02 — 服务与报价',
    'services.title': '三种合作方式，<em>价格透明，不玩虚的。</em>',
    'services.lead': '先做一条测效果，或者按月包持续供给素材。不用签年框，没有隐藏费用。',

    'svc.a.tag': 'A 包 · 入门试单',
    'svc.a.title': '单品 AI 商品短视频',
    'svc.a.desc': '一个产品、一个钩子、一条 15–20 秒竖版视频，3 秒留人，直接投流。',
    'svc.a.price': '¥399',
    'svc.a.unit': '/ 条',
    'svc.a.note': '3 条起 · ¥1,077 起 · 前 5 单 A 包 5 折（¥199/条）',
    'svc.a.li1': '15–20 秒 · 1080×1920 · 30fps',
    'svc.a.li2': 'Hook + 3 个卖点 + 行动引导',
    'svc.a.li3': '真人级脚本与分镜表',
    'svc.a.li4': '英文字幕 + 封面 1 张',
    'svc.a.li5': '成片 MP4（有字幕 + 无字幕两版）',
    'svc.a.li6': '含 1 轮修改（第 2 轮起 ¥99）',
    'svc.a.li7': '脚本确认后 2 个工作日交付',
    'svc.a.cta': '从 A 包开始',

    'svc.b.tag': 'B 包 · 最受欢迎',
    'svc.b.title': '多语种数字人口播',
    'svc.b.desc': 'AI 数字人出镜讲解产品：一个母版，切成你需要的所有语种。',
    'svc.b.price': '¥899',
    'svc.b.unit': '/ 条',
    'svc.b.note': '含 1 个语种 · 加语种 +¥149',
    'svc.b.li1': '30–45 秒 · 数字人 + 产品 B-roll',
    'svc.b.li2': '含 1 个语种——英、西、阿、德、法、葡、俄、日、韩等',
    'svc.b.li3': '脚本、字幕、分镜与封面',
    'svc.b.li4': '加语种：第 2 语种 ¥149，第 3 语种起 ¥99',
    'svc.b.li5': '每语种提供无字幕版 + SRT',
    'svc.b.li6': '含 1 轮修改',
    'svc.b.li7': '3 个工作日交付（多语种并行）',
    'svc.b.cta': '选 B 包',

    'svc.c.tag': 'C 包 · 月度内容包',
    'svc.c.title': '月度内容包',
    'svc.c.desc': '每月稳定供给素材：排期、交付、复盘都包了，你只管投流和接单。',
    'svc.c.price': '¥2,980',
    'svc.c.unit': '/ 月',
    'svc.c.note': 'C1 · 8 条 A + 2 条 B · C2 ¥4,980 · C3 ¥8,980',
    'svc.c.li1': '4 周内容日历与每周滚动交付',
    'svc.c.li2': 'C2：每月 12 条 A + 4 条 B（2 语种）· C3：20 条 A + 8 条 B（3 语种）+ 季度策略会',
    'svc.c.li3': '全部封面、SRT 与无字幕版',
    'svc.c.li4': '月度复盘报告 + 次月优化清单',
    'svc.c.li5': '专属沟通群 · 工作时段 4 小时内响应',
    'svc.c.li6': '每条含 1 轮修改',
    'svc.c.cta': '聊聊月包',

    'pricing.launch': '首发优惠',
    'pricing.promo': '前 5 位客户 A 包 5 折（¥199/条，3 条起 ¥597），条件是允许脱敏展示案例 + 48 小时内反馈。',
    'pricing.more': '更多合作方式',
    'pricing.extra1': '另可做：工厂/公司英文宣传片（90–150 秒）¥3,800 起 · 产品场景图 5 张 ¥299 · 纯脚本 ¥199/条。',
    'pricing.addons': '加项：24h 加急 +50% · 48h 加急 +30% · 2D 形象克隆 ¥1,499 · 声音克隆 ¥499 · 场景图 5 张 ¥299 · 封面 3 张 ¥99 · 投流切片 ¥299/条 · 额外修改 ¥99/轮。',
    'pricing.note': '中文客户显示人民币价格；海外客户切换 English 查看美元报价。报价 14 天有效，不含税。',

    'process.kicker': '03 — 合作流程',
    'process.title': '从产品图到成片，<em>只需要四步。</em>',
    'process.lead': '你负责产品，我负责钩子、制作与交付。',
    'step1.title': '发资料',
    'step1.text': '发 3 张以上产品图或 10 秒实拍、核心卖点、投放平台与目标国家。10 分钟搞定。',
    'step2.title': '脚本确认',
    'step2.text': '24 小时内给你脚本与逐镜头分镜。确认后开工；未确认前可改一次方向。',
    'step3.title': '制作',
    'step3.text': '基于你的真实产品图生成场景，AI 只做环境与转场。48–72 小时出初稿。',
    'step4.title': '交付',
    'step4.text': '交付成片 MP4（9:16）、SRT 字幕、封面与无字幕版，直接上传即可投流。',
    'process.needtitle': '你需要提供',
    'process.need1': '3 张以上产品图或 10 秒实拍',
    'process.need2': '3 个核心卖点',
    'process.need3': '投放平台与目标国家',
    'process.need4': '不能说的宣称',
    'process.need5': '1 位最终确认人',

    'why.kicker': '04 — 为什么找我',
    'why.title': '为 2026 年真实的跨境生意而做。',
    'why.lead': 'AI 解决速度；脚本、审美和合规，才决定一条视频能不能用。',
    'why.1.t': '先有钩子，再有画面',
    'why.1.d': '每条视频都从能留住前 3 秒的 Hook 开始，不是套模板的 AI 念稿。先写脚本，再动画面。',
    'why.2.t': '产品不变形',
    'why.2.d': '用你的真实产品图合成：不造 Logo、不扭曲标签、不伪造包装。',
    'why.3.t': '一个母版，十种语言',
    'why.3.d': '确认一个母版，再切成西语、阿语、德语等版本——品牌一致、信息一致、语言地道。',
    'why.4.t': '合规是底线',
    'why.4.d': '按平台要求标注 AI 内容；不写医疗功效，不造虚假评价，不用无授权音乐与品牌素材。',
    'why.5.t': '范围清楚，时间靠谱',
    'why.5.d': '48–72 小时交付，含 1 轮修改，每项交付物提前列明。若有延误，第一时间告诉你。',
    'why.6.t': '直接对接制作人',
    'why.6.d': '没有客户经理转述环节，你直接和写脚本、做剪辑、交付的人沟通。',

    'faq.kicker': '05 — 常见问题',
    'faq.title': '你想问的，<em>都在这里。</em>',
    'faq.lead': '还不确定？把需求发来，我会老实告诉你这条视频值不值得做。',
    'faq.q1': '多久能交付？',
    'faq.a1': 'A 包：脚本确认后 2 个工作日；B 包：3 个工作日；月包按周滚动交付。排期允许时可加急（24 小时 +50%、48 小时 +30%）。',
    'faq.q2': '开始前需要我提供什么？',
    'faq.a2': '3 张以上产品图或 10 秒实拍、核心卖点、投放平台与目标国家，以及不能说的内容。如有现成详情页或文案，一并发来会更快。',
    'faq.q3': '需要寄样品吗？',
    'faq.a3': '不需要。真实产品图或短视频就够了。工具、机械等复杂产品，补一段 10 秒手机实拍，能帮我把角度和细节做准确。',
    'faq.q4': '视频会标注 AI 吗？',
    'faq.a4': '会。只要平台或法规要求，成片会带 AI 生成标识或说明。我不伪造真实客户、明星代言、用户评价或医疗结果。',
    'faq.q5': '能保证播放量或销量吗？',
    'faq.a5': '不能——承诺这个的人都不诚实。我保证的是经过验证的钩子结构、交付质量和可 A/B 测试的多个版本；结果取决于产品、价格、offer 和投放。',
    'faq.q6': '一次修改包含什么？',
    'faq.a6': '一轮合并修改：字幕、节奏、镜头、音乐、Logo 位置和封面文案。换脚本方向或换产品算新单；额外修改 ¥99/轮（海外 $15）。',
    'faq.q7': '怎么付款？',
    'faq.a7': '新客户先付 50% 定金启动，交片验收前付尾款；也可全款预付。月包月初付。海外：PayPal / Payoneer / Wise；国内：微信 / 支付宝 / 对公；平台单走 Upwork / Fiverr 托管。',
    'faq.q8': '能做哪些语言？',
    'faq.a8': '英语、西班牙语、阿拉伯语、德语、法语、葡萄牙语、俄语、日语、韩语、泰语、越南语等。一个确认的母版，可以切出任意语种版本。',
    'faq.q9': '工厂 / B2B 企业能做吗？',
    'faq.a9': '可以。90–150 秒的英文企业宣传片 ¥3,800 起；发阿里国际站或 LinkedIn 的 30–45 秒数字人介绍 ¥899 起，含脚本、配音、字幕与 16:9 / 9:16 两版。',

    'about.kicker': '06 — 关于',
    'about.title': '你好，我是 Yifan，<em>也是每条视频的制作人。</em>',
    'about.p1': '我在跨境内容和 AI 制作之间工作：帮 Amazon、TikTok Shop 卖家、DTC 品牌与中国出海工厂，把产品图变成像为信息流而拍的短视频——用几天，而不是几周。',
    'about.p2': '中英文都能直接沟通，没有中间环节，没有隐藏费用。你始终知道视频是谁在做、什么时候交。',
    'about.fact1': '坐标中国 · 服务全球',
    'about.fact2': '12 小时内回复',
    'about.fact3': '中文 · English',
    'about.badge': '可接新项目',
    'about.role': '创始人 / 视频制作人',

    'contact.kicker': '07 — 开始合作',
    'contact.title': '告诉我你的产品，<em>我来出方案。</em>',
    'contact.lead': '填一份简短需求，12 小时内我会回复脚本方向与明确报价。不需要开会。',
    'contact.upsell': '免费 15 秒样片：每个产品限 1 条，需提供 3 张以上产品图，本月 5 个名额。',
    'contact.direct': '想直接联系？',
    'contact.channel.email': '邮箱',
    'contact.channel.wechat': '微信',
    'contact.channel.whatsapp': 'WhatsApp',
    'contact.copy': '复制',
    'contact.copied': '已复制',
    'contact.reply': '通常 12 小时内回复（北京时间）。',

    'form.name': '怎么称呼你',
    'form.namePh': '王先生 / Alex',
    'form.email': '邮箱或 WhatsApp',
    'form.emailPh': 'you@brand.com 或 +86 138…',
    'form.product': '产品名称或链接',
    'form.productPh': '例如：便携榨汁杯 — amazon.com/dp/…',
    'form.platform': '准备投在哪里？',
    'form.platform0': '选择平台',
    'form.plat1': 'Amazon',
    'form.plat2': 'TikTok Shop',
    'form.plat3': 'Shopify / 独立站',
    'form.plat4': 'Alibaba.com / B2B',
    'form.plat5': '其他',
    'form.service': '想做哪种？',
    'form.service0': '选择服务',
    'form.svc1': 'A 包 — 单品商品短视频',
    'form.svc2': 'B 包 — 多语种数字人口播',
    'form.svc3': 'C 包 — 月度内容包',
    'form.svc4': '工厂 / 公司英文宣传片',
    'form.svc5': '免费 15 秒样片',
    'form.svc6': '还没想好',
    'form.message': '补充说明（选填）',
    'form.messagePh': '核心卖点、目标国家、上线时间、不能说的内容……',
    'form.submit': '发送需求 →',
    'form.note': '点击后会打开你的邮件客户端，把需求填好发给我。网站不保存任何信息。',
    'form.resultTitle': '正在打开你的邮件客户端……',
    'form.resultText': '如果没有反应，复制下面的需求内容，发送到',
    'form.copyBrief': '复制需求',
    'form.copied': '需求已复制',

    'foot.tag': '为出海卖家制作 AI 商品短视频与多语种数字人口播。',
    'foot.explore': '快速导航',
    'foot.services': '服务',
    'foot.svc1': '单品商品短视频',
    'foot.svc2': '多语种数字人',
    'foot.svc3': '月度内容包',
    'foot.copy': '© 2026 YIFAN Studio · 保留所有权利。',
    'foot.loc': '坐标中国 · 服务全球',
    'foot.top': '回到顶部 ↑',

    'modal.close': '关闭',
    'modal.goal': '目标',
    'modal.script': '脚本',
    'modal.specs': '规格',
    'modal.why': '为什么有效',
    'modal.cta': '给我的产品也做一条 →'
  };

  /* ---------------- 4. Language engine ---------------- */
  const state = { lang: 'en', openWork: null, en: new Map(), enPh: new Map(), enAria: new Map() };
  const metaDesc = $('meta[name="description"]');
  const EN_META = { title: document.title, desc: metaDesc ? metaDesc.getAttribute('content') : '' };

  $$('[data-i18n]').forEach(el => state.en.set(el, el.innerHTML));
  $$('[data-i18n-aria]').forEach(el => state.enAria.set(el, el.getAttribute('aria-label') || ''));
  $$('[data-i18n-ph]').forEach(el => state.enPh.set(el, el.getAttribute('placeholder') || ''));

  function applyLang(lang, persist) {
    state.lang = lang === 'zh' ? 'zh' : 'en';
    const zh = state.lang === 'zh';
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.title = zh ? ZH['meta.title'] : EN_META.title;
    if (metaDesc) metaDesc.setAttribute('content', zh ? ZH['meta.description'] : EN_META.desc);

    $$('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      el.innerHTML = zh && ZH[k] != null ? ZH[k] : (state.en.get(el) || '');
    });
    $$('[data-i18n-aria]').forEach(el => {
      const k = el.dataset.i18nAria;
      el.setAttribute('aria-label', zh && ZH[k] != null ? ZH[k] : (state.enAria.get(el) || ''));
    });
    $$('[data-i18n-ph]').forEach(el => {
      const k = el.dataset.i18nPh;
      el.setAttribute('placeholder', zh && ZH[k] != null ? ZH[k] : (state.enPh.get(el) || ''));
    });
    $$('[data-lang]').forEach(btn => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (state.openWork && dialog && dialog.open) renderDialog(state.openWork);
    if (persist) { try { localStorage.setItem('yf-lang', state.lang); } catch (e) {} }
  }

  function initialLang() {
    try {
      const p = new URLSearchParams(location.search).get('lang');
      if (p === 'zh' || p === 'en') return p;
      const saved = localStorage.getItem('yf-lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return (navigator.language || 'en').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  }

  $$('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang, true));
  });

  /* ---------------- 5. Config injection ---------------- */
  function applyConfig() {
    $$('[data-site-text]').forEach(el => {
      const v = CFG[el.dataset.siteText];
      if (v != null && v !== '') el.textContent = v;
    });
    $$('[data-site-href]').forEach(el => {
      const k = el.dataset.siteHref;
      let href = '';
      if (k === 'email') href = 'mailto:' + CFG.email;
      else if (k === 'whatsapp') href = CFG.whatsappUrl;
      else href = CFG[k] || '';
      if (href) el.setAttribute('href', href);
      else el.style.display = 'none';
    });
    const mail = 'mailto:' + CFG.email;
    $$('a[href^="mailto:"]').forEach(a => {
      if (a.id !== 'result-email') a.setAttribute('href', mail);
    });
    const form = $('#brief-form');
    if (form) form.setAttribute('action', mail);
  }

  /* ---------------- 6. Work dialog ---------------- */
  const dialog = $('#work-dialog');
  const dialogInner = $('#dialog-inner');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function renderDialog(id) {
    const w = WORKS[id];
    if (!w || !dialogInner) return;
    const zh = state.lang === 'zh';
    const t = k => (zh ? w[k].zh : w[k].en);
    const L = k => (zh ? ZH[k] : DIALOG_EN[k]);
    const lines = w.lines.map(l =>
      '<div class="script-row"><span class="script-time">' + esc(l.t) + '</span><span class="script-line">' + esc(zh ? l.zh : l.en) + '</span></div>'
    ).join('');
    const specs = (zh ? w.specs.zh : w.specs.en).map(s => '<li>' + esc(s) + '</li>').join('');
    const why = (zh ? w.why.zh : w.why.en).map(s => '<li>' + esc(s) + '</li>').join('');
    dialogInner.innerHTML =
      '<div class="dialog-top" style="--accent:' + w.color + '">' +
        '<div class="dialog-head">' +
          '<span class="pill pill--dark">' + esc(t('tag')) + '</span>' +
          '<h3 id="dialog-title">' + esc(t('title')) + '</h3>' +
          '<p class="dialog-meta">' + esc(t('meta')) + '</p>' +
        '</div>' +
        '<button class="dialog-close" type="button" aria-label="' + esc(L('modal.close')) + '">✕</button>' +
      '</div>' +
      (w.video ? '<video class="dialog-video" src="' + esc(w.video) + '" controls playsinline preload="metadata"></video>' : '') +
      '<div class="dialog-body">' +
        '<div class="dialog-col">' +
          '<p class="dialog-label">' + esc(L('modal.goal')) + '</p>' +
          '<p class="dialog-goal">' + esc(t('goal')) + '</p>' +
          '<p class="dialog-label">' + esc(L('modal.script')) + '</p>' +
          '<div class="script-table">' + lines + '</div>' +
        '</div>' +
        '<div class="dialog-col">' +
          '<p class="dialog-label">' + esc(L('modal.specs')) + '</p>' +
          '<ul class="spec-list">' + specs + '</ul>' +
          '<p class="dialog-label">' + esc(L('modal.why')) + '</p>' +
          '<ul class="why-list">' + why + '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="dialog-foot"><a class="btn btn--lime" href="#contact" data-close-dialog>' + esc(L('modal.cta')) + '</a></div>';

    const closeBtn = $('.dialog-close', dialogInner);
    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    const ctaBtn = $('[data-close-dialog]', dialogInner);
    if (ctaBtn) ctaBtn.addEventListener('click', () => dialog.close());
  }

  function openWork(id) {
    if (!dialog || !WORKS[id]) return;
    state.openWork = id;
    renderDialog(id);
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
  }

  if (dialog) {
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
      state.openWork = null;
      document.body.classList.remove('modal-open');
    });
  }

  $$('[data-work]').forEach(card => {
    card.addEventListener('click', () => openWork(card.dataset.work));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openWork(card.dataset.work); }
    });
  });

  /* ---------------- 7. Copy buttons ---------------- */
  function fallbackCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }

  function flash(btn, copiedKey) {
    if (!btn) return;
    const original = state.en.get(btn) || btn.innerHTML;
    const copiedText = state.lang === 'zh'
      ? (ZH[copiedKey] || ZH['contact.copied'])
      : (copiedKey === 'form.copied' ? 'Brief copied' : 'Copied');
    btn.textContent = copiedText;
    clearTimeout(btn._flashTimer);
    btn._flashTimer = setTimeout(() => {
      const key = btn.dataset.i18n;
      btn.innerHTML = state.lang === 'zh' && ZH[key] != null ? ZH[key] : original;
    }, 1600);
  }

  function copyText(text, btn, copiedKey) {
    if (!text) return;
    const done = () => flash(btn, copiedKey);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => { if (fallbackCopy(text)) done(); });
    } else if (fallbackCopy(text)) {
      done();
    }
  }

  $$('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.copy;
      const val = k === 'email' ? CFG.email : (k === 'wechat' ? CFG.wechat : '');
      copyText(val, btn, 'contact.copied');
    });
  });

  const copyBriefBtn = $('#copy-brief');
  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', () => {
      const ta = $('#brief-output');
      if (ta) copyText(ta.value, copyBriefBtn, 'form.copied');
    });
  }

  /* ---------------- 8. Contact form → mailto ---------------- */
  const briefForm = $('#brief-form');
  if (briefForm) {
    briefForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(briefForm);
      const val = k => String(fd.get(k) || '').trim();
      const name = val('name'), contact = val('email'), product = val('product');
      const platform = val('platform'), service = val('service'), message = val('message');
      if (!name || !contact || !product) { briefForm.reportValidity(); return; }

      const body = [
        'Hi Yifan,', '',
        'Here is my brief:', '',
        'Name: ' + name,
        'Contact: ' + contact,
        'Product: ' + product,
        'Platform: ' + (platform || '-'),
        'Service: ' + (service || '-'),
        'Message: ' + (message || '-'), '',
        'Thanks,', name
      ].join('\n');
      const subject = 'Project brief — ' + product + (service ? ' — ' + service : '');
      const mailto = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      const out = $('#brief-output');
      if (out) out.value = body;
      const result = $('#form-result');
      const resultEmail = $('#result-email');
      if (resultEmail) { resultEmail.textContent = CFG.email; resultEmail.setAttribute('href', mailto); }
      if (result) result.hidden = false;
      window.location.href = mailto;
      if (result && result.scrollIntoView) result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* ---------------- 9. Mobile menu ---------------- */
  const burger = $('.burger');
  const mobileMenu = $('#mobile-menu');
  if (burger && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    };
    burger.addEventListener('click', () => {
      const open = !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', mobileMenu).forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  }

  /* ---------------- 10. Reveal on scroll ---------------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* ---------------- 11. Init ---------------- */
  applyConfig();
  applyLang(initialLang(), false);
})();
