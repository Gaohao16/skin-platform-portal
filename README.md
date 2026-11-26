# SKIN LAB PLATFORM · 器官芯片驱动的皮肤组织虚拟世界模型实验室综合门户

面向 6,000 万元级大平台汇报与全成果同步展示的一体化静态网站，零构建、零外部 CDN 依赖，支持直接双击打开 `index.html` 或一键部署至 GitHub Pages。

公开入口为 [SKIN LAB PLATFORM](https://gaohao16.github.io/skin-platform-portal/)。GitHub Pages 使用 `main` 分支的根目录发布，更新门户时将变更推送到该分支。

## 已同步的核心板块与真实成果

1. **平台总览与六大模块闭环架构（`#overview` / `#architecture`）**
   - 同步 6,000 万元六大专业模块（基因转录、蛋白代谢、电学电化学、光学成像、声学成像、多模态 AI 建模）与共用芯片平台双向数据接口，明确定位单细胞数据为细胞层坐标锚点；
   - 嵌入高清闭环架构总图（支持全屏放大检视）。
   - 首页成果展望展示 Nature、Cell、Science 正刊论文、发明专利与成果转化公司五类设想。每张图均可放大查看。
2. **3D 交互式数字孪生实验室（`#digital-twin`）**
   - 直接集成完整可运行的 `SKIN ATELIER`（`./atelier/index.html`），支持 3 大分区、10 台工位近景交互、12 步闭环播放、3 种运行场景（含批间漂移人工复核与高不确定性追加锚定）及 SHA-256 锁定记录导出。
3. **135 项皮肤多模态数据资产索引（`#data-catalog`）**
   - 直接同步 `皮肤数据资源索引.tsv` 全部 135 条人工核查记录，支持分类筛选、关键词实时搜索与外部来源直达。
4. **联合图谱与独立皮肤参考图谱（`#atlas`）**
   - 默认展示联合图谱 v1.0.0（942,624 个细胞）。主图包含各体系来源分布及 16 个标志基因，可切换方法评测附图。
   - 人体全周期（656,319）、皮肤类器官（231,055）和工程化 3D 皮肤（55,250）各有独立主图与配套评测附图。
   - 细胞分类表按联合图谱 v1.0.0 的 `identity_lineage`、`identity_cell_type` 与 `identity_cell_subtype` 展示三级标签。点击谱系或类型可展开下一级，各层均可对照三种体系的细胞数。汇总来自同级 `skin-automation-lab/catalog/identity_hierarchy.csv`，已用发布 H5AD 的逐细胞字段核对。沿用上一级名称的注释计入上一级，亚型数量按图谱原标签统计。
   - 双击图谱、架构图或模型图可放大。聚焦图片后可按 Enter 打开。
5. **皮肤组织虚拟世界模型（`#world-model`）**
   - 模型页展示 v0.3.0 留出 MAE 0.4716、起点保持基线 0.7998 和同条件、同测定、同日均值基线 0.3353，并提供共享编码、留出轨迹、DSP-GFP 案例与平台级 L1–L3 演进架构。
6. **GitHub 数字资产仓库（`#repositories`）**
   - 汇总图谱与参考模型、组织预测模型各自的版本链接、数据入口、原始计数表、复现说明和校验记录。GitHub 仓库与版本附件按已有权限访问。

## 本地预览

方式一（推荐，完整启用本地 HTTP 与 SHA-256 锁定功能）：

```powershell
cd "D:\A_Research\AI for Science-自动化皮肤实验室\skin-platform-portal"
python -m http.server 8788 --bind 127.0.0.1
```

随后在 Chrome 打开 `http://127.0.0.1:8788/`。

方式二：直接用 Chrome 打开本目录下的 `index.html` 亦可浏览所有图谱、模型、135 项索引与 3D 数字孪生。

## 后续同步新成果

如需同步更新后的图谱图片或数据索引，重新运行同步脚本将 `Figure/01图谱`、`Figure/02模型` 与 `皮肤数据资源索引.tsv` 覆盖至 `assets/figures/` 与 `data/catalog-data.js` 即可。

### 将首页设想图替换为真实成果

1. 将真实成果图片保存到 `assets/outcomes/`，建议采用新的文件名，保留原设想素材。
2. 在 `data/outcomes.js` 中修改对应条目的 `image`、`title`、`status` 和 `caption`。状态按实际进展填写，例如“已发表”“已授权”或“已完成技术转让”。图注可填写发表信息、专利号或合作项目名称。
3. 刷新页面后，首页缩略图和放大图使用同一张新图片。站点延续纯静态部署。

<details>
<summary>成果转化公司概念图的生成记录</summary>

`assets/outcomes/spinout-concept.png` 使用内置 ImageGen 生成。提示词如下。

> Product mockup for a fictional future skin-on-chip spinout, landscape 3:2. Photorealistic editorial photograph for a research platform presentation. Main focus centered: compact pearl-white organ-on-chip perfusion workstation, smoked glass window into a precise instrument, one palm-sized rectangular transparent multilayer microfluidic skin chip cartridge with a muted coral tissue insert on the foreground laboratory bench. Behind it two slightly out of focus startup researchers in a clean, credible translational laboratory, bright soft north-window light, very pale gray and muted teal, high-end industrial design photography. Designed to read at a small thumbnail and still be detailed at full size. A believable proposed product, no existing brand, no logos, no lettering, no fake signage, no charts, no printed text.

</details>
