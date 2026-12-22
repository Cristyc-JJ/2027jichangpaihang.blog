# 2027jichangpaihang.blog · SEO 审计与 V3.0 升级报告

生成时间：2026-12-22

## 一、已调用的真实 SEO Skills / 脚本与未连接项

- **已实际调用**：
  - `bing-blog-seo`（含 `scripts/check.mjs`、`scripts/overlap.mjs`）
  - `seo-audit`（技术 SEO 与内容深度框架检查）
  - 自建工程脚本：[audit-site.mjs](scripts/audit-site.mjs)（Title / Description / Canonical / JSON-LD / 内链 / 图片 / Sitemap / Pagefind）、[audit-articles.mjs](scripts/audit-articles.mjs)（有效中文汉字统计、H1、内链）
- **未连接 / 不存在的外部账号与付费插件（未假装调用）**：
  - Bing Webmaster Tools API（未连接）
  - Google Search Console API（未连接）
  - IndexNow 自动推送（未配置密钥，且未获正式上线授权）
  - 付费关键词/外链 SaaS（按规则禁用）

## 二、升级前后可核查数据对比

| 指标 | 初始审计 baseline | 本轮完成状态 |
| :--- | :---: | :---: |
| 全站 HTML 页面数 | 66（65 可索引 + 404） | 66（65 可索引 + 404） |
| Sitemap 收录 URL | 65 | 65 |
| Pagefind 索引 | 65 页 / 8,296 词 | 65 页 / 8,299 词 |
| 缺 Title / 重复 Title | 0 / 0 | 0 / 0 |
| 缺 Description | 0 | 0 |
| Canonical 异常 | 0 | 0 |
| H1 异常文章 | 0 | 0 |
| JSON-LD 语法错误 | 0 | 0（已升级 `Article`、`ItemList`、3 层 `BreadcrumbList`） |
| 404 死链 / 破图 | 0 / 0 | 0 / 0 |
| 孤立页面（`bing-blog-seo check.mjs`） | 0（65/65 reachable） | 0（65/65 reachable） |
| 重复标题 / 重复长段落（`overlap.mjs`） | 0 / 0 | 0 / 0 |
| **内链不足 2 条的文章** | **23 / 30** | **0 / 30（全部 ≥ 4 条相关内链）** |
| **知识库文章总数** | 30 | 30（待分批扩充至 60） |
| **达 5,000 有效汉字的文章** | 0 / 30 | 0 / 30（当前有效中文总计 5,432 字，均篇 181 字） |

## 三、本轮已完成的技术 SEO 与工程落地

1. **JSON-LD 结构化数据升级**（[config.ts](docs/.vitepress/config.ts)）：
   - 首页：`Organization` + `WebSite`
   - `/ranking/`：`ItemList`（完整 12 家品牌顺序，不含虚构评分）
   - `/articles/*`：`Article`（`headline`、`description`、`dateModified`、`author`、`publisher`、`mainEntityOfPage`）
   - 全站内页：升级为 `首页 → 栏目 → 当前页` **3 层 `BreadcrumbList`**
2. **全站内链集群重构**（[upgrade-internal-links.mjs](scripts/upgrade-internal-links.mjs)）：
   - 30 篇文章全部补齐按主题匹配的「相关阅读与专题入口」，消除全部 23 篇弱内链页面（`lowInternalLinksCount`: `23 → 0`）。
3. **新增统一审计命令**（[package.json](package.json)）：
   - `npm.cmd run audit`：一键跑 `audit-site.mjs` + `audit-articles.mjs`
4. **品牌与商业披露保持严格口径**：
   - 12 条官方注册参数保持原样；边缘节点（EdgeNova）`¥15/月` 月付体验与 `约 ¥5.9/月` 年付折算（45GB/月 + 码 `xk808`）严格分开披露；B 级品牌缺项维度维持「待核验」。

## 四、尚未完成项与分批扩写计划（诚实披露）

> 按「不得用重复段落/AI 废话凑字数」底线，本轮未强行灌水生成 33 万字低质量文本。要达成 **60 篇 × 5,000+ 有效汉字** 的旗舰目标，建议按 6 个专题分批精写并用 `npm.cmd run audit` 逐批验收：

1. **批次 1（A 组 10 篇）**：选购指南与方法论（如《2027机场推荐完整指南》《新手第一次购买》《月付 vs 年付》）
2. **批次 2（B 组 10 篇）**：套餐、价格、倍率、每 GB 成本、优惠码与退款
3. **批次 3（C 组 10 篇）**：稳定性判断、晚高峰、节点延迟与订阅排障
4. **批次 4（D 组 10 篇）**：品牌资料核验、横向对比方法与商业披露解读
5. **批次 5（E 组 10 篇）**：Clash / Windows / macOS / Android / iOS / AI 工具指南
6. **批次 6（F 组 10 篇）**：风险识别、账户安全与 FAQ 专题汇总

## 五、Bing / Google / IndexNow 人工上线清单

1. 正式部署 `docs/.vitepress/dist/` 至 Apache，确认 `https://2027jichangpaihang.blog/`、`/robots.txt`、`/sitemap.xml` 返回 HTTP 200。
2. 在 **Bing Webmaster Tools** 添加站点并提交 `https://2027jichangpaihang.blog/sitemap.xml`。
3. 在 **Google Search Console** 验证所有权并提交同一 Sitemap。
4. 可选：在生产站部署 IndexNow key 文件后，仅对新增或实质更新的 URL 手动触发推送。
5. 上线后第 7 天检查抓取状态（Crawl / Sitemaps），第 28 天观察核心词曝光与点击。
