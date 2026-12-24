# Fkem Zire 马钰 · 个人作品集与笔记

一个以「控制平面上的工作手记」为概念的个人站点：暖纸底色、墨色正文、钴蓝与藏红做信号色，宋体标题 + 黑体正文的编辑式排版 + 定制基础设施插图。

- **首页 `/`**：个人简介概览（Bento 首屏）、精选项目（4 个深度案例 + 其他项目）、能力经验（能力矩阵 / 工作方法 / 经历 / 资质）、最新写作、联系方式。
- **笔记 `/posts`**：沿用原博客的 37 篇文章与标签、归档、搜索、RSS 与 MDX 组件，配色与字体已切换为新设计系统。
- **旧地址**：`/about` → `/#profile`，`/projects` → `/#work`（静态重定向）。

## 设计说明

| 维度 | 做法 |
| --- | --- |
| 配色 | 纸 `#EBE8E0` / 墨 `#13171D` / 钴蓝 `#2A43E0` / 藏红 `#F1B03A` / 陶土 `#E48765`，四个项目各配一套浅色或深色视觉底板 |
| 字体 | 中文标题 Noto Serif SC（思源宋体）、中文正文 Noto Sans SC（思源黑体），均为本地子集化的可变字体 woff2；西文与数字 Space Grotesk、技术标签 JetBrains Mono、斜体点缀 Instrument Serif |
| 插图 | 全部为手写 SVG：首屏「交付控制台」、能源行业云双池拓扑、汽车集团私有云权限树与服务目录、高校智算平台资源池与发版阶梯、轨道交通企业多云纳管，与项目内容一一对应 |
| 动效 | 仅两种：进入视口时一次性的淡入上移（IntersectionObserver，触发后取消观察），以及克制的悬停反馈（描边、箭头位移、按钮反色）；`prefers-reduced-motion` 下全部关闭 |
| 无障碍 | 语义化标题层级、跳转链接、可见焦点环、SVG 均带 `role="img"` 与描述、移动端菜单管理 `aria-expanded` |

## 目录结构

```text
src/
  data/portfolio.ts          # 全站资料唯一数据源：简介、数字、项目、能力、方法、经历、资质
  layouts/
    PortfolioLayout.astro    # 首页布局（字体预加载、SEO/OG、一次性淡入脚本）
    Layout.astro             # 笔记页布局（深浅色切换、搜索、旧导航）
  pages/
    index.astro              # 首页：按顺序组装六个区块
    posts/ archive tags      # 笔记列表、详情、归档、标签
    about.astro projects.astro # 旧地址重定向
  components/portfolio/      # 首页组件：Nav / Footer / ProjectRow / figures/*.svg 插图
  styles/
    portfolio.css            # 首页设计系统（全部样式与响应式）
    global.css               # 笔记页样式（Tailwind v4）
public/
  fonts/                     # CJK 子集：NotoSerifSC / NotoSansSC；拉丁子集：SpaceGrotesk / JetBrainsMono / InstrumentSerif（woff2）
  favicon.svg / favicon.png / og-home.jpg
```

## 本地开发

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # 输出到 dist/
pnpm preview
```

> 依赖里 `@lucide/astro` 的 peer 范围与 Astro 6 有冲突，用 pnpm 安装即可；若用 npm，请加 `--legacy-peer-deps`。

## 换 GitHub 账号重新部署

1. **填写站点地址**：`astro.config.mjs` 的 `site` 已配置为 `https://fkemzi.github.io`（对应仓库 `fkemzi/fkemzi.github.io`）；若要改绑自定义域名，把 `site` 改成你的域名；也可以不改代码，在仓库 `Settings → Secrets and variables → Actions → Variables` 新增 `SITE_URL` 变量，工作流会在构建时注入。站点资源使用根路径，建议使用 `<username>.github.io` 用户主页仓库或绑定自定义域名；若必须部署在 `/<repo>/` 子路径下，需要配置 `base` 并把站内 `/fonts`、`/posts`、`/search.json` 等绝对路径统一加上前缀。
2. **填写个人链接**：`src/data/portfolio.ts` 的 `site.github` 已填为 `https://github.com/fkemzi`（页脚据此显示 GitHub 链接）；`site.email`、经历、项目、数字也都在这个文件里。
3. **推送到新仓库**：
   ```sh
   git init
   git add .
   git commit -m "feat: new portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
4. **开启 Pages**：仓库 `Settings → Pages → Build and deployment → Source` 选择 **GitHub Actions**。仓库自带的 `.github/workflows/deploy.yml` 会在每次 push 到 `main` 时构建并发布。
5. 如绑定自定义域名，在 `public/` 下添加 `CNAME` 文件并同步修改 `site`（或设置 `SITE_URL` 变量）。
6. 仓库一旦公开，所有已提交文件都会被公开访问；`.gitignore` 已排除 `node_modules/`、`dist/`、`.astro/`、`.env`、`.workbuddy/`。首次 `git add` 前可用 `git status --short` 确认待提交清单。

## 修改内容

- **首页任何文案**：`src/data/portfolio.ts`（`hero`、`projects`、`capabilities`、`method`、`experience`、`credentials`）。
- **联系区与页脚**：`src/components/portfolio/Footer.astro`（邮箱、定位、状态文案可在数据文件里改）。
- **换配色**：`src/styles/portfolio.css` 顶部的 `:root` 变量。
- **写新文章**：
  ```sh
  pnpm run new-post "文章标题"
  ```
  或在 `src/posts/` 新建 `.mdx`，frontmatter 格式：
  ```mdx
  ---
  title: "文章标题"
  date: "12/20/2026"
  frontmatter: "一句话摘要"
  tags: ["AI应用", "云原生"]
  ---
  ```

## 素材说明

- 插图均为项目内手写 SVG，无第三方图库依赖。
- 字体为开源字体（SIL Open Font License）：Noto Serif SC、Noto Sans SC、Space Grotesk、JetBrains Mono、Instrument Serif，均自托管。中文子集由 `fontTools` 按本站实际用字裁剪（约 960 字），每个文件约 230–300 KB；如果大幅改文案，缺字会回退到系统字体，需重新生成子集（见下方「改文案后补字体」）。
- 文章封面与内文配图来自 `src/assets/images/`，已统一压缩到长边 1600px 以内（单张多在 100–300 KB），仓库内图片总量约 3.6 MB。游戏体验类文章（《赛博朋克 2077》《辐射 4》）的封面使用了游戏官方宣传图，仅作文章配图；如需完全规避第三方版权素材，可替换为自绘封面并更新对应 `.mdx` 的 `image` 字段。

## 内容脱敏约定

站点的项目案例与经营类复盘文章已做统一脱敏，改动文案时请沿用同一套规则：

- **客户名称**：用行业描述代替（某能源央企、某新能源汽车集团、某双一流高校、某重载铁路企业），不出现具体单位、项目代号、总集与对接厂商名；插图组件也已按 `EnergyFigure / AutoFigure / CampusFigure / RailFigure` 命名。
- **经营数据**：不出现收入金额、毛利率、ROI 数值、合同额、人日、并发压测值与商机条数，改用「超额完成年度目标」「部门转为利润中心」「首个对外交付」这类定性表述；工程规模（资源类型数、发版阶段数、报表数量、需求条数）可以保留。
- **时间**：项目周期与里程碑精确到年，不写具体上线日期。
- **离职与复盘**：只写个人判断和方法，不评价前雇主、不披露其安全事件与人事细节；相关文章见 `career-transition-2022.mdx`、`system-management-transformation.mdx`、`profit-center-transformation.mdx`、`team-transformation.mdx`、`roi-implementation-learning.mdx`。
- **保留项**：本人姓名、邮箱、任职公司、学校与证书属于简历信息，按本人意愿公开。

## 改文案后补字体

中文子集只包含现有文案用到的字，大改文案后需要重新生成（思源宋体、思源黑体两个可变字体）：

```sh
# 1. 把新文案里出现的字补进字符表（同时包含 ASCII 与常用标点）
# 2. 重新裁剪子集
python -m fontTools.subset NotoSansSC.ttf  --text-file=chars-all.txt --flavor=woff2 --layout-features='kern,liga,locl,ccmp,mark,mkmk,vert' --no-hinting --desubroutinize --output-file=public/fonts/NotoSansSC-subset.woff2
python -m fontTools.subset NotoSerifSC.ttf --text-file=chars-all.txt --flavor=woff2 --layout-features='kern,liga,locl,ccmp,mark,mkmk,vert' --no-hinting --desubroutinize --output-file=public/fonts/NotoSerifSC-subset.woff2
```

两个字体均为可变字体，分别保留 `wght 100–900` 与 `200–900` 字重轴；源文件可从 Google Fonts 仓库 `ofl/notosanssc`、`ofl/notoserifsc` 获取。

## License

[MIT](LICENSE)
