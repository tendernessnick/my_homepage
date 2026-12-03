# 胡睿杰个人主页 · 静态发布产物目录（`site/`）

本目录为 CloudBase 静态网站托管的发布根目录，由同仓库下的前端源码工程 `web/`（**Vite 6 + React 19 + TypeScript + Tailwind CSS v4 + Motion + Vaul + Sonner + cmdk + 自托管 Geist 字体**）编译产出。原 `site/assets/`（67 份图片、证书与双语 `.pdfx` 简历）、`CNAME`、`.surgeignore` 与 `favicon.svg` 均原字节保留。

> 回退安全网：旧版零构建 Apple 极简收敛版完整保留于 Git 分支 `backup/apple-refinement-20261203`（提交 `03e7d07`）。

## 开发与构建

```powershell
cd F:\AICoding\my_homepage\web
pnpm install
pnpm dev      # 本地热更新开发（自动代理 ../site/assets/）
pnpm build    # TypeScript 严格校验 + Vite 11 入口静态打包至 ../site/
```

## 单一服务与数据配置

- 外部云端服务入口统一维护在 `web/src/config/services.ts`（`DEHAZE_DEMO_URL`、`WEATHER_APP_URL`、`DATAHELPER_DEMO_URL`、`TAXI_TABLEAU_URL`）；
- 全站内容单一数据源位于 `web/src/data/{profile,works,experience,life,dataCase,nycTaxi}.ts`，修改一处后首页、作品、简历、英文页与 `⌘K` 命令面板自动同步。
- `site/assets/taxi/` 存放 IS6335 NYC Taxi 的 Tableau 打包工作簿（`.twbx`）、高清 WebP 截图与转码 H.264 60s 演示录屏。

## 页面分组（共 11 个独立静态路由）

| 路由 | 说明 |
| --- | --- |
| `index.html` | 首页（暗色精密仪器风 + 瑞士亮色切换 + 自动实时 CloudBase 探活 + 交互沙盒 + 编辑风信息图） |
| `about.html` | 关于本人、核心方向、工具栈与校园日常 |
| `experience.html` | 五段实习（区分和宏在岗职责方向与已完成实习）、校园经历与工程落地 |
| `works.html` | 六项代表作品筛选（含 IS6335 NYC Taxi Tableau 交互看板复刻/60s 演示/工作簿下载）、8 篇公众号代表推文与 12 张证书原件灯箱 |
| `cv.html` | 在线简历、A4 自动白底打印优化与中英文 PDF 下载 |
| `life.html` | 12 帧摄影接触印样暗房灯箱、拍摄途中及书影音歌单 |
| `contact.html` | 邮箱、电话、微信（Rauno 状态机复制按钮 + Sonner 堆叠提示）及材料下载 |
| `dehaze.html` | SE-CGAN 去雾光学对比暗房、离线/在线规格与 API 契约 |
| `data-case.html` | Data Helper 评分下降深度数据判断案例（UCI Online Retail II + 字段投影模拟器） |
| `en.html` | 精炼英文总览入口 |
| `404.html` | 错误页与快捷返回入口 |
