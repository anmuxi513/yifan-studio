# YIFAN — 个人站 / 作品集接单页

面向跨境卖家、外贸工厂与海外 DTC 小品牌的 **AI 商品短视频 + 多语种数字人口播** 个人作品集站。
纯静态站，无框架、无构建步骤、无外部依赖（只用了 Google Fonts，加载失败会自动回退系统字体）。

> **已上线（真实网址）**：https://anmuxi513.github.io/yifan-studio/
> 仓库：https://github.com/anmuxi513/yifan-studio （GitHub Pages，main 分支根目录）

- 中 / 英一键切换（默认按浏览器语言自动选择，可用 `?lang=zh` 或 `?lang=en` 强制指定）
- 深色编辑风格 + 荧光绿强调色，桌面 / 平板 / 手机全响应式
- 5 条完整样片脚本（点击卡片弹出「目标 / 脚本 / 规格 / 为什么有效」的拆解弹窗）
- 三档服务报价（A / B / C 包）+ D 加项，中文显示人民币、英文显示美元
- 9 条 FAQ、流程、关于、联系表单（mailto 直发，无需后端）
- 支持把自己的 MP4 样片塞进弹窗播放
- SEO / OG 卡片 / JSON-LD / 无障碍（键盘、读屏、减少动效）已配好

---

## 1. 先看效果（本地预览）

在这个目录打开终端：

```bash
node serve.mjs
```

然后访问 **http://localhost:4173**。
或者直接双击 `index.html` 也能打开（表单 mailto 与字体加载在 file:// 下同样可用）。

强制看某一语言：`http://localhost:4173/?lang=zh` 或 `?lang=en`

---

## 2. 上线前必须改的 4 件事

### ① 联系方式 —— 改 `site.config.js`

把里面的占位符换成你的真实信息（这是唯一必须改的文件）：

```js
email: "hello@yourdomain.com",        // 邮箱
wechat: "your-wechat-id",             // 微信号
whatsappDisplay: "+86 138 0000 0000", // 显示号码
whatsappUrl: "https://wa.me/8613800000000", // 点击跳转
upwork / fiverr / linkedin / instagram: "https://..."   // 留 "" 即隐藏该链接
```

### ② 自定义域名 —— 改 `index.html` / `robots.txt` / `sitemap.xml`

目前全站 canonical / og:url / og:image / sitemap 已指向 GitHub Pages 地址 `https://anmuxi513.github.io/yifan-studio/`。
等你买了自己的域名（如 `yifan.studio`），在 GitHub 仓库 Settings → Pages → Custom domain 绑定，然后全站搜索 `anmuxi513.github.io/yifan-studio` 替换成 `https://你的域名/`（三个文件都要改）。
（`og:image` 指向 `assets/og-cover.png`，已生成 1200×630 封面。）

### ③ 身份信息 —— 名字 / 头像 / 简介

- 当前品牌名是 **YIFAN Studio**（取自你的用户名），全站搜索 `YIFAN` 可统一替换成你的真实名字或工作室名。
- `#about` 的卡片目前是字母 **Y** 占位。要换真人头像：把照片放到 `assets/img/avatar.jpg`，把 `index.html` 中
  `<div class="id-mono" aria-hidden="true">Y</div>` 换成 `<img class="id-photo" src="assets/img/avatar.jpg" alt="Yifan">`，
  并在 `styles.css` 末尾加：

```css
.id-photo { width: 108px; height: 108px; border-radius: 50%; object-fit: cover; border: 6px solid rgba(11,12,12,.14); }
```

- 个人简介在 `index.html` 的 `data-i18n="about.p1"` / `about.p2` 与 `app.js` 的 `ZH['about.p1']` / `['about.p2']`。

### ④ 真实样片 —— 二选一

- **最快**：把做好的 MP4 放到 `assets/videos/`，然后在 `app.js` 顶部的 `WORKS` 里对应条目填上
  `video: 'assets/videos/blender.mp4'`（详见 `assets/videos/README.md`）。弹窗会自动显示播放器。
- **以后再说**：现在卡片是自制的 5 条「脚本样片」，已经能拿去谈客户；等第一条真实成片出来再替换。
  想换卡片上的文案：英文改 `index.html` 里 `data-i18n="c1.*" ` 的文本，中文改 `app.js` 的 `ZH['c1.*']` 与 `WORKS`。

---

## 3. 怎么改文案和价格

| 想改什么 | 改哪里 |
|---|---|
| 英文文案 | `index.html`（带 `data-i18n="..."` 的元素里，默认就是英文） |
| 中文文案 | `app.js` 里的 `ZH = { ... }` 字典（key 和 `data-i18n` 一一对应） |
| 价格 / 套餐内容 | 英文：`index.html` 中 `svc.a.price` 等；中文：`app.js` 中 `ZH['svc.a.price']` 等 |
| 样片弹窗内容 | `app.js` 的 `WORKS`（每条含 en / zh 两套） |
| FAQ | `index.html` 的 `<details>` + `app.js` 的 `ZH['faq.q1'...]` |
| 颜色 / 圆角 / 字体 | `styles.css` 顶部 `:root` 变量（`--lime`、`--bg` 等） |
| 表单收件邮箱 | `site.config.js` 的 `email`（表单会自动同步） |

小提示：改中文时保持引号与逗号格式；改完刷新浏览器即可。想检查漏翻的 key，可对照 `index.html` 里的 `data-i18n` 名称。

---

## 4. 表单怎么工作

当前是 **mailto 模式**：填写后自动打开访客的邮件客户端，把需求正文填好；页面同时显示一份可复制的需求文本。
- 不依赖后端、不存储数据，适合个人站第一阶段。
- 如果访客电脑没配邮件客户端，页面会提示复制正文发到你的邮箱（邮箱地址来自 `site.config.js`）。
- 以后想升级：把 `<form action=...>` 接到 Formspree / Getform / Basin，或把 CTA 换成 Cal.com / Calendly 预约链接即可。

---

## 5. 部署上线（已上线 · GitHub Pages）

**当前状态：已上线** → https://anmuxi513.github.io/yifan-studio/
仓库：https://github.com/anmuxi513/yifan-studio （public，`main` 分支根目录，GitHub Pages 自动构建）

**更新网站（每次改完文案 / 样片 / 联系方式）：**

```bash
cd D:\aicb\personal-site
git add .
git commit -m "Update site"
git push
```

推送后 1–2 分钟 GitHub Pages 自动重建，刷新线上网址即可看到。

**绑定自己的域名（推荐）：**

1. 买域名（阿里云 / 腾讯云 / Cloudflare Registrar / Porkbun 等）。
2. GitHub 仓库 → Settings → Pages → Custom domain，填 `www.你的域名.com`（或裸域）→ Save。
3. 到域名 DNS 服务商添加记录：
   - `www` → CNAME → `anmuxi513.github.io`
   - 裸域 `@` → A 记录 → `185.199.108.153` / `185.199.109.153` / `185.199.110.153` / `185.199.111.153`（或 CNAME 到 `www`，看注册商支持）
4. 等 DNS 生效（几分钟到几小时）后，在 Pages 页面勾选 **Enforce HTTPS**。
5. 全站搜索 `anmuxi513.github.io/yifan-studio`，替换成 `https://你的域名/`（`index.html`、`robots.txt`、`sitemap.xml`）→ commit + push。

**备选托管（国内访问更快 / 想用私有仓库）：**

- **Cloudflare Pages**：连接 GitHub 仓库或上传文件夹，免费、无限流量，绑自定义域名；国内一般可访问（速度视线路）。
- **腾讯云 EdgeOne Pages**：国内访问更友好；国内加速需按腾讯云要求备案。
- **阿里云 OSS / 腾讯云 COS + CDN**：国内正式方案，需 ICP 备案。
- **Vercel / Netlify**：免费，但 `*.vercel.app` / `*.netlify.app` 国内访问不稳定，建议只作备选。

> 域名、备案、国内访问、卖货独立站（Shopify 等）的完整对比见 `D:\aicb\独立站上线指南_2026.md`。

---

## 6. 上线前检查清单

- [ ] `site.config.js` 里邮箱、微信、WhatsApp、社交链接都换成真的（没用的填 `""` 隐藏）
- [ ] 如果已绑定自定义域名：`index.html` / `robots.txt` / `sitemap.xml` 里的 `anmuxi513.github.io/yifan-studio` 已全部替换成新域名
- [ ] 用手机打开检查：首屏、作品弹窗、报价、表单、语言切换（EN ↔ 中文）
- [ ] 自己提交一次表单，确认邮件客户端能弹出、正文正确
- [ ] 点一遍 5 张作品卡片，确认中英文弹窗都能打开、Esc/点遮罩可关闭
- [ ] 选中文看一下所有价格是否变人民币；英文是否美元
- [ ] FAQ 展开/收起正常
- [ ] 若有真实视频：确认 `assets/videos/*.mp4` 能播放、体积不要太大（单条 < 15 MB）
- [ ] 确认没有写「保证出单 / 包爆款 / 包 ROI」等承诺
- [ ] 在微信内置浏览器里用 `?lang=zh` 打开看一眼（发给国内客户）

---

## 7. 文件结构

```
personal-site/
├─ index.html            # 页面结构与英文文案
├─ styles.css            # 全部样式（:root 变量在最上方）
├─ app.js                # 双语字典、样片弹窗数据、表单、交互、滚动动效
├─ site.config.js        # 联系方式（上线前必改）
├─ serve.mjs             # 本地预览服务器（node serve.mjs）
├─ README.md
└─ assets/
   ├─ favicon.svg
   ├─ og-cover.png       # 社交分享封面 1200×630
   └─ videos/            # 放真实样片 + 说明
```

## 8. 声明

- 字体通过 Google Fonts 加载（Space Grotesk / Instrument Serif / JetBrains Mono / Noto Sans SC）；访问不畅时会自动回退到系统字体，不影响使用。
- 站内 5 条「样片」是按真实带货脚本结构自制的示意案例，不是真实客户数据；替换成真实成片前，不要对客户称其为「客户案例 / 数据」。
- 上线的价格、交付周期、修改轮次与第 2 章手册口径一致；若要调价，改价格的同时记得同步 FAQ 与报价单。
