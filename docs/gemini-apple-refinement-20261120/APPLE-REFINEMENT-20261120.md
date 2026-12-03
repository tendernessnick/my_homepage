# Apple 设计风格联网研究、视觉收敛与全站交付说明（2026-11-20）

本轮基于上轮独立成品（`redesigned-site/`），先通过本机 Chrome 无头浏览器直接联网访问并测量 Apple 官方 HIG 文档与真实产品页面，再据此将胡睿杰个人主页全部 11 个页面系统重构为**简洁、克制、重点突出、去解释性文案**的最终静态成品。

---

## 一、联网研究来源与实测数据

### 1. Apple 官方文档（已通过浏览器完整渲染正文，非空 JS 壳）
- [Typography — Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/typography)：
  - 强调可读性优先，推荐常规默认字号（iOS/iPadOS 默认 `17pt`、最小 `11pt`；macOS 默认 `13pt`）；
  - 明确建议**减少字体族数量**（避免混用多种字体削弱层级），避免 `Ultralight / Thin / Light` 细字重，优先使用 `Regular (400)`、`Medium (500)`、`Semibold (600)`、`Bold (700)`。
- [Layout — Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/layout)：
  - 信息按重要性自上而下排列，靠留白、对齐与表面区分建立分组，优先渐进披露，减少冗余边框与干扰控件。
- [Accessibility — Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/accessibility)：
  - 满足 WCAG AA 对比度要求、支持字号缩放与键盘可访问性、尊重减少动态效果偏好。
- [Fonts for Apple platforms](https://developer.apple.com/fonts/)：
  - 了解 SF Pro / SF Mono 光学尺寸与等宽数字设计原则；**遵守授权规范，不下载、不打包任何 Apple 受限字体文件为 webfont**，仅使用合法可用的系统字体栈与可靠跨平台回退。

### 2. Apple 官方真实产品页桌面与手机实测（2026-11-20 本机 Chrome 计算样式）

| 官方页面 | 视口 | 顶栏高度 | H1 字号 / 行高 / 字重 | H2 典型字号 / 行高 | 正文字号 / 行高 | 主色 / 背景 / 按钮圆角 |
| --- | --- | --- | --- | --- | --- | --- |
| `https://www.apple.com/iphone/` | 1440×900 | `44px` | `80px / 84px / 600` | `56px / 60px`, `48px / 52px` | `17px / 25px` | `#1D1D1F` / `#FFFFFF` & `#F5F5F7` / `980px` |
| `https://www.apple.com/iphone/` | 390×844 | `48px` | `48px / 52px / 600` | `32px / 36px` | `17px / 25px` | 同上 |
| `https://www.apple.com/mac/` | 1440×900 | `44px` | `80px / 84px / 600` | `48px / 52px` | `17px / 25px` | 主按钮 `#0071E3` 白字 / 分段激活 `#1D1D1F` |
| `https://www.apple.com/mac/` | 390×844 | `48px` | `40px / 44px / 600` | `32px / 36px` | `17px / 25px` | 同上 |
| `https://www.apple.com.cn/iphone/` | 1440×900 | `44px` | `80px / 87px / 600` | `56px / 60px`, `48px / 52px` | `17px / 25px` | 中文栈含 `PingFang SC`, `letter-spacing: normal` |
| `https://www.apple.com.cn/iphone/` | 390×844 | `48px` | `48px / 52.5px / 600` | `32px / 39px` | `17px / 25px` | 中文行高略高于英文，保证汉字舒展 |

说明：采样得到的 `font-family` 为页面声明字体栈，不代表所有操作系统均实际渲染了 SF 字体；实测原始 JSON 与参考截图保存在干净目录 `apple-research/`，未混入站点交付文件。

---

## 二、落地到胡睿杰个人主页的设计取舍

1. **视觉体系彻底转向极简高聚焦**
   - 放弃上轮的暖纸衬线“专刊/账本”风格，全面重构为纯白 `#FFFFFF` 与浅雾灰 `#F5F5F7` 交替分节、深黑 `#000000` 承接视觉对比台与大图灯箱的克制界面；
   - 主文字 `#1D1D1F`、次级文字 `#515154` / `#6E6E73`（符合 AA 对比度），统一使用单一交互蓝 `#0071E3`（按钮）与 `#0066CC`（文字链接），避免多色标签分散焦点；
   - 取消厚重边框与装饰性图标盒，采用 Apple 式无边框大圆角卡片（`20–28px`）、极简 `44px / 48px` 磨砂顶栏、黑底白字激活态分段筛选器（借鉴 Mac 产品页筛选交互）与 `›` 箭头文字副链接。
2. **统一系统无衬线字体栈与克制字号层级**
   - 使用 `-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif`（不分发 Apple 受限字体文件、采用系统字体回退，避免外链字体加载依赖），仅在 SQL、指标对照表与联系方式中保留等宽字体及 `tabular-nums`；
   - 结合所测页面正文 `17px` 的可读表现，本网站正文选用 `17px`（行高 `1.56`），主标题流体缩放 `40px → 68px`（兼顾醒目与不过度拉长页面），模块标题 `28px → 44px`，全面采用 `400 / 500 / 600` 字重。
3. **全站“去解释性文字”实质删减**
   - 删除所有关于网站定位、阅读顺序、按钮用法、设计理念与自我评价的解释句（例如：“默认完整呈现工作与生活两类内容；点击上方按钮可聚焦单一视角”“点击任意照片查看大图，支持键盘左右方向键切换”“欢迎简单写下来意…”等），并用自然短标签替代带编号的英文眉题；
   - 经实测，在 100% 保留教育、五段实习、四个产品、NYC Taxi、SE-CGAN、VR 研究、8 篇推文、12 张证书、12 帧摄影与书影音以及全部真实口径边界的前提下，主要页面可见文本量精简约 **36%–52%**（`index.html` 4,452→2,272 字、`cv.html` 5,229→3,333 字、`data-case.html` 2,823→1,688 字、`dehaze.html` 1,609→776 字、`en.html` 6,444→3,962 字）。
   - **严守事实边界不因精简失真**：和宏保留“在岗 · 职责方向”；钰泰保留“历史回测”；四产品保留“AI 辅助”及各自边界（Weather Helper 0–100 启发式降雨风险指数非真实概率、历史截图时间 `2026-11-14 13:09 HKT`；MailHelper Canvas 模板限定与“示意 · 匿名样例”；NoticeMe 仅标注 Windows 版已发布与 AI 预览确认；Data Helper 1,067,371→805,549 有效销售口径筛选与 83.4→77.5 评分变化及 UCI CC BY 4.0 署名）；NYC Taxi 保留 2.73% 行程占比 / 10.12% 票面毛收入占比（`fare_amount` 非净利润）与 `TAXI_TABLEAU_URL` 空值待接入态；SE-CGAN 离线 SOTS 与在线推理规格分开标注。

---

## 三、本轮验收结果与交付状态

- **静态与素材保全校验（`verify_static.py` + 安装后校验）**：
  - `materials/asset-manifest.json` 全部 **67 项**内容素材（含 `resume.pdfx`、`resume-en.pdfx`）SHA-256 **67/67 一致**；
  - `CNAME` 与 `.surgeignore` 原字节保持一致；
  - 全部 11 路由保留全部历史兼容锚点、**0 重复 ID**、**0 本地失效链接或跨页死锚**。
- **本机 Chrome 无头浏览器验收（Playwright + 本机 Chrome，11 路由 × 4 视口：1440 / 768 / 390 / 320）**：
  - 横向溢出：**0**；控制台错误 / 未捕获异常：**0**；破图：**0**；本地 404：**0**；
  - 交互验证全部通过：首页「全部 / 专业 / 生活」切换、顶栏搜索弹窗与 Esc 关闭、作品页 6/4/2 筛选、去雾对比滑杆（键盘方向键 + 0–100 边界 + `touch-action: pan-y`）、Data Helper 6 列→4 列投影交互对照、生活页相册灯箱翻页与 Esc 回焦、联系页复制反馈、`TAXI_TABLEAU_URL` 空值待接入与填值双页激活、禁用 JS 正文可读性；
  - 已通过实际截图审视首页及主要子页，修正了首页统计条换行与生活页头图左对齐细节后复测通过。
- **交付与边界声明**：
  - 安装目录：`F:/AICoding/my_homepage/site/`；
  - 原站备份：`F:/AICoding/_backups/my_homepage-site-pre-gemini-redesign-20261120`；
  - 文档归档：`F:/AICoding/my_homepage/docs/gemini-apple-refinement-20261120/`；
  - 本轮未执行 `git commit`、`git push` 或 CloudBase 部署，未修改后端或原始简历文件，未中断 `http://127.0.0.1:18920/index.html` 既有预览服务。

---

## 四、纯文本事实准确性与去冗余收尾（同日复核更新）

在保持视觉与交互实现不变的前提下，完成以下 10 项口径与文本收尾，并同步干净目录 `redesigned-site/` 与目标目录 `F:/AICoding/my_homepage/site/`：

1. **和宏实习职责口径**：`about.html` 改为“现于深圳和宏战略与投资部实习，岗位职责方向为消费电子产业链与竞品资料整理”；`experience.html` 去掉与标签及逐条“拟参与”重复的提示条。
2. **钰泰期权回测限定**：`experience.html`、`cv.html` 与 `en.html` 将 Covered Call 回撤比较明确限定为沪深 300 历史研究回测，不扩大至中证 500/1000，不写实盘或保证性收益。
3. **MailHelper 发布表述**：`index.html`、`works.html` 与 `en.html` 收回“Win / macOS 已发布”断言，统一保留“已发布 / Released”事实。
4. **Data Helper 案例措辞**：`works.html` 将“留存案例”改为“电商预处理案例”，`data-case.html` 将“留存记录/留存计算结果”改为“体检对比/保存的计算结果”，避免与客户留存混淆。
5. **去编辑口吻与布局指向**：`works.html` 删除“仅标注 Windows 版已发布”“右侧截图为……”“右侧为匿名示意界面……”等说明，仅保留单处简洁的历史截图日期与匿名示意标签。
6. **去重复概括**：`index.html` 首段精炼为学历与定位，不再与下方指标条重复 GPA/雅思/实习数/产品数；`cv.html` 删除重复的“工作特点”三点概括（保留 `#approach` 兼容锚点）。
7. **英文页与去雾单位修正**：`en.html` 删除“Concise English summary (not a word-for-word mirror)”自我解释，保留简短 PDF 版本差异；Data Helper 改为行筛选与列投影同时变化（不可直接比较）；NYC Taxi 改为 `20 selected monthly observations`；`dehaze.html`、`index.html`、`works.html`、`cv.html`、`en.html` 统一为 PSNR `28.05 dB`。
8. **开发文档表述准确化**：将本说明中的 `17px` 改为基于所测页面表现的本站选择、注明 `font-family` 采样为声明栈，并将字体授权表述收敛为“不分发 Apple 受限字体文件、采用系统字体回退”。
9. **受影响页面复核**：执行 `verify_static.py`、受影响 8 页纯文本断言与 `1440px / 390px` 无溢出检查、67 份素材及 `CNAME` / `.surgeignore` SHA-256 校验，并确认 `http://127.0.0.1:18920/index.html` 持续正常返回 `HTTP 200`。
