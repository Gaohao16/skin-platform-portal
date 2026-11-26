/* SKIN LAB PLATFORM — Interactive Portal Logic (Zero External Dependencies) */
(function () {
  "use strict";

  const outcomeGallery = document.getElementById("outcome-gallery");
  for (const outcome of window.SKIN_OUTCOMES) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "outcome-card";
    card.dataset.lightboxSrc = outcome.image;
    card.dataset.lightboxTitle = `${outcome.label} · ${outcome.status}`;
    card.dataset.lightboxCap = outcome.caption;
    card.setAttribute("aria-label", `查看${outcome.label}，${outcome.title}，${outcome.status}`);
    card.innerHTML = `
      <span class="outcome-image"><img alt="" loading="lazy" decoding="async"></span>
      <span class="outcome-meta">
        <span class="outcome-label"></span>
        <span class="outcome-status"></span>
        <span class="outcome-title"></span>
      </span>
    `;
    card.querySelector("img").src = outcome.image;
    card.querySelector(".outcome-label").textContent = outcome.label;
    card.querySelector(".outcome-status").textContent = outcome.status;
    card.querySelector(".outcome-title").textContent = outcome.title;
    outcomeGallery.append(card);
  }

  // -------------------------------------------------------------------------
  // 1. Six Modules + Shared Platform Data (Exact V6.2 Proposal Alignment)
  // -------------------------------------------------------------------------
  const MODULES = [
    {
      id: "m0",
      tag: "共用实验平台",
      name: "标准化皮肤器官芯片与共用平台",
      lead: "顾忠泽、陈早早团队 · 东南大学有关平台 · 江苏艾玮得生物科技有限公司",
      budget: "800 万元",
      share: "13.3%",
      modality: "可控微流控芯片载体（气液界面 ALI、流体剪切力、化学梯度、温氧与机械拉伸）",
      role: "全实验室中心物理载体：统一 Chip-ID 溯源编码，按同供体、同批次构建“主观测芯片 A 组（纵向无损）”与“平行锚定芯片 B 组（拐点组学）”，并组织独立验证芯片 V 组盲测。",
      fromM6: "基于 4 套皮肤参考图谱输出芯片保真度、年龄定位、脱靶比例及批间一致性体检报告，辅助免疫化与血管化芯片迭代。",
      toM6: "交付统一芯片编号与供体批次台账、微流控过程日志、主/平行芯片配对表及标准参考条件放行记录。",
    },
    {
      id: "m1",
      tag: "模块一 · 组学锚点",
      name: "基因与转录组分析平台",
      lead: "涂景团队",
      budget: "1,000 万元",
      share: "16.7%",
      modality: "单细胞转录组（scRNA-seq）、空间转录组、全基因组 / 外显子测序",
      role: "在损伤前、急性期、重塑期与恢复期等关键拐点对 B 组平行芯片进行细胞尺度分子解析，承担全平台“细胞身份与谱系坐标锚点层”。",
      fromM6: "提供已冻结的 HNOCA 皮肤单细胞参照坐标系、固定参考零重训接入脚本及 50–100 个高信息量皮肤屏障与炎症靶向基因集。",
      toM6: "按标准 AnnData/H5AD 格式交付原始计数矩阵、文库与组织层/分选门元数据，以及对应平行芯片时间戳与条件编号。",
    },
    {
      id: "m2",
      tag: "模块二 · 生化锚点",
      name: "蛋白与代谢组分析平台",
      lead: "谢卓颖团队",
      budget: "950 万元",
      share: "15.8%",
      modality: "分层蛋白质组、细胞外基质（ECM）、翻译后修饰、靶向/非靶向代谢组与角质层脂质组",
      role: "定量决定皮肤锁水屏障与真皮支撑强度的角质层神经酰胺脂质与分层基质蛋白，直接补齐单细胞转录组测不到非细胞结构的天然短板。",
      fromM6: "依据单细胞通路活性筛选角质层脂质合成与真皮基质优先候选靶标，提供转录—蛋白—脂质跨层关联分析工具。",
      toM6: "交付标准化定量的分层蛋白、ECM 与角质层脂质谱、标品校准记录及精确取样层级元数据。",
    },
    {
      id: "m3",
      tag: "模块三 · 纵向无损",
      name: "电学与电化学传感平台",
      lead: "刘宏团队",
      budget: "800 万元",
      share: "13.3%",
      modality: "跨上皮电阻（TEER）、电生理微电极阵列（MEA）、电化学传感（O₂ / pH / ROS / NO）",
      role: "在不破坏 A 组主观测芯片的前提下，于 0h 至第 7 天连续定量屏障致密性变化与局部微环境氧化应激、酸碱及代谢信号。",
      fromM6: "开发时序信号滤波与跨模态解码器，将 TEER 与电化学波形实时映射为屏障成熟度与细胞炎症分子状态。",
      toM6: "交付与刺激零点精确同步的时间戳序列、采样频率、传感器漂移校准记录与原始波形文件。",
    },
    {
      id: "m4",
      tag: "模块四 · 纵向无损",
      name: "光学成像监测平台",
      lead: "丁海波团队",
      budget: "950 万元",
      share: "15.8%",
      modality: "双光子显微成像（结构 / Ca²⁺ / 功能）、光学相干断层扫描（OCT）、荧光 / 共聚焦成像",
      role: "在同一芯片上连续无损获取表皮分层厚度、角质层形态与细胞动态表型，架起宏观形态变化与微观分子状态之间的三维视觉桥梁。",
      fromM6: "建立三维光学特征提取与跨模态反演算法，实现由无损双光子/OCT 图像定量推断表皮层化成熟度与分子坐标。",
      toM6: "交付统一视野 ROI 空间坐标基准、分层扫描深度参数、成像时间戳及与终点切片的空间配准锚点。",
    },
    {
      id: "m5",
      tag: "模块五 · 纵向无损",
      name: "声学成像监测平台",
      lead: "郜晓翔团队",
      budget: "500 万元",
      share: "8.3%",
      modality: "高频超声结构成像（U/S）、微血流监测与组织弹性力学成像",
      role: "无损探测皮肤深层组织结构与力学弹性演变，经预实验验证重复性与独立信息增量后，为世界模型引入关键生物物理约束。",
      fromM6: "在统一留出验证框架下量化评估超声弹性读数对屏障与真皮重塑预测的独立增量贡献，将其耦合入多尺度模型。",
      toM6: "交付预实验标品重复性检验数据、原始射频与弹性成像文件，以及与光学/电学同步的芯片采样定位记录。",
    },
    {
      id: "m6",
      tag: "模块六 · 大脑与中枢（核心汇报模块）",
      name: "人工智能大模型与多模态建模平台",
      lead: "张娟、蔺相团队",
      budget: "1,000 万元",
      share: "16.7%",
      modality: "多模态数据底座、联合图谱与三套独立皮肤图谱、SkinScope 在线平台、L1–L3 皮肤组织虚拟世界模型",
      role: "汇聚全部六类多模态数据，建设全生命周期追溯数据湖；先以单细胞图谱锚定细胞层坐标，再通过跨模态编码反演组织隐状态 St，驱动动力学转移 St+1 = F(St, At) 输出事前锁定预测并引导下一轮主动实验。",
      fromM6: "全平台统一数据字典与时空配准标准、固定参考图谱零重训注释入口、事前锁定预测清单、独立盲测误差审计报告及主动实验任务单。",
      toM6: "依托本地私有化 1,000 万元高性能 GPU 集群与 PB 级全闪分级存储，安全承载人源供体与合作企业多模态数据持续迭代。",
      span2: true,
    },
  ];

  const modCardsEl = document.getElementById("module-cards");
  const modDetailEl = document.getElementById("module-detail");
  let activeModId = "m6";

  function renderModules() {
    modCardsEl.innerHTML = MODULES.map((m) => `
      <button class="mod-card ${m.id === activeModId ? "active" : ""} ${m.span2 ? "span-2" : ""}" data-mod="${m.id}">
        <div class="mod-top">
          <span class="mod-tag">${m.tag}</span>
          <span class="mod-budget">${m.budget} (${m.share})</span>
        </div>
        <div class="mod-name">${m.name}</div>
        <div class="mod-lead">${m.lead}</div>
      </button>
    `).join("");

    const m = MODULES.find((x) => x.id === activeModId) || MODULES[0];
    modDetailEl.innerHTML = `
      <div class="mod-detail-head">
        <div>
          <span class="mod-tag">${m.tag}</span>
          <h3>${m.name}</h3>
          <div class="mod-lead" style="margin-top:4px;">牵头 / 协作参考：${m.lead}</div>
        </div>
        <span class="pill-badge">${m.budget}</span>
      </div>
      <dl class="kv-list">
        <div class="kv-box"><dt>核心测量或计算模态</dt><dd>${m.modality}</dd></div>
        <div class="kv-box"><dt>在闭环实验室中的定位</dt><dd>${m.role}</dd></div>
        <div class="kv-box"><dt>与模块六的协同输出 / 赋能</dt><dd>${m.fromM6}</dd></div>
        <div class="kv-box"><dt>标准数据接口与交付契约</dt><dd>${m.toM6}</dd></div>
      </dl>
    `;

    modCardsEl.querySelectorAll(".mod-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeModId = btn.dataset.mod;
        renderModules();
      });
    });
  }
  renderModules();

  // -------------------------------------------------------------------------
  // 2. 3D Digital Twin Reload Control
  // -------------------------------------------------------------------------
  const reloadTwinBtn = document.getElementById("reload-twin");
  const twinIframe = document.getElementById("twin-iframe");
  if (reloadTwinBtn && twinIframe) {
    reloadTwinBtn.addEventListener("click", () => {
      twinIframe.src = "./atelier/index.html?t=" + Date.now();
    });
  }

  // -------------------------------------------------------------------------
  // 3. Skin atlas explorer: joint and independent skin reference atlases.
  // -------------------------------------------------------------------------
  const ATLAS_TABS = [
    {
      id: "joint",
      label: "联合图谱",
      badge: "942,624",
      title: "联合图谱",
      desc: "联合图谱 v1.0.0 将人体皮肤、皮肤类器官和工程化 3D 皮肤的 942,624 个细胞映射到同一坐标。837,198 个锚点用于拟合参考。每个体系各保留一个校准来源和一个测试来源，用于评价新文库接入。",
      stats: [
        { k: "质控后细胞", v: "942,624" },
        { k: "建模锚点细胞", v: "837,198" },
        { k: "来源队列", v: "18" },
        { k: "物理文库或混池", v: "190" },
      ],
      mainImg: "assets/figures/tridomain_joint_atlas.png",
      mainCap: "联合主图展示复核后的细胞身份、三个来源体系在联合坐标中的位置，以及 16 个标志基因的实测表达。",
      suppImg: "assets/figures/tridomain_joint_supp.png",
      suppCap: "联合评测附图在 837,198 个锚点细胞上比较 12 种整合方法。图中另列 166 个锚点文库或混池的条件向量，以及 18 个来源在全图谱中的覆盖。",
      mainBtn: "主图",
      suppBtn: "方法评测附图",
    },
    {
      id: "human",
      label: "人体全周期",
      badge: "656,319",
      title: "人体全周期皮肤单细胞参考图谱（Human Skin · HNOCA v4）",
      desc: "人体原生皮肤独立拟合，按实际年龄、研究来源与采样方式展示主要谱系和免疫亚群。全层皮肤在胎儿 18 PCW 至出生前及婴幼儿阶段仍有覆盖缺口。",
      stats: [
        { k: "HNOCA v4 质控细胞", v: "656,319" },
        { k: "可追溯供体 / 物理文库", v: "49 供体 / 158 文库" },
        { k: "精细拆解免疫亚群", v: "10+ 类免疫谱系" },
        { k: "已识别年龄空白", v: "18 PCW–婴幼儿全层" },
      ],
      mainImg: "assets/figures/human_atlas.png",
      mainCap: "人体全周期皮肤图谱主图（Figure_Human_Skin_Atlas）：a 展示人体单独坐标中的主要谱系定位及下方 8 个年龄分期子图（7–9 PCW 至 61–70 岁）；b 统计全部物理文库按年龄段、研究来源及细胞捕获分选方式的细胞组成演变。",
      suppImg: "assets/figures/human_supp.png",
      suppCap: "人体图谱方法评测附图（FigureS1_Human_Skin_Integration）：12 种整合方法在人体皮肤队列上的 UMAP、scIB 九项定量排名、物理文库条件向量元数据诊断与跨年龄来源覆盖。",
      mainBtn: "人体全周期主图",
      suppBtn: "人体 scIB 评测附图",
    },
    {
      id: "organoid",
      label: "皮肤类器官",
      badge: "231,055",
      title: "皮肤类器官发育时序单细胞图谱（Skin Organoids · HNOCA v4）",
      desc: "皮肤类器官独立拟合，按培养日龄展示不同研究的细胞组成。从 D6 到 D133，图谱呈现表面外胚层、真皮与毛囊附属器等分化状态，也记录软骨样等脱靶谱系。",
      stats: [
        { k: "HNOCA v4 质控细胞", v: "231,055" },
        { k: "覆盖培养分化日龄", v: "D6–D133" },
        { k: "核心分化里程碑", v: "外胚层→真皮→毛囊" },
        { k: "已识别脱靶分支", v: "软骨样 / 骨骼肌样" },
      ],
      mainImg: "assets/figures/organoid_atlas.png",
      mainCap: "类器官主图展示独立坐标中的细胞类型与 D6–D133 的分期分布，并按培养日龄比较 5 个研究的细胞类型占比。",
      suppImg: "assets/figures/organoid_supp.png",
      suppCap: "类器官方法评测附图（Extended_Data_Fig1_Skin_Organoid_Integration）：展示皮肤类器官独立队列在 12 种整合配置下的 UMAP、scIB 九项评分、培养日龄与模型元数据诊断。",
      mainBtn: "类器官 D6–D133 主图",
      suppBtn: "类器官 scIB 评测附图",
    },
    {
      id: "engineered",
      label: "工程化 3D 皮肤",
      badge: "55,250",
      title: "工程化 3D 重建皮肤单细胞图谱（Engineered 3D Skin · 20261124_v2）",
      desc: "图谱独立整合 5 项研究（GSE190695、GSE282014、GSE283543、GSE298681、GSE351999），覆盖原代 HSE、微流控 HSE、全层 HSE、色素表皮和 StrataChip 表皮芯片。",
      stats: [
        { k: "质控保留细胞", v: "55,250" },
        { k: "纳入研究 / 文库", v: "5 GEO / 10 文库" },
        { k: "覆盖工程体系", v: "HSE / 微流控 / 芯片" },
        { k: "注释层级", v: "谱系 / 类型 / 亚型" },
      ],
      mainImg: "assets/figures/engineered_atlas.png",
      mainCap: "工程化 3D 皮肤图谱主图（Figure_Engineered_3D_Skin_Atlas）：a 展示基底层/棘层/颗粒层角质形成细胞、成纤维细胞、血管/壁细胞及引入的单核巨噬细胞分布；b 为 10 个文库的细胞组成；c 为 5 项研究在统一坐标中的覆盖对比。",
      suppImg: "assets/figures/engineered_supp.png",
      suppCap: "工程化 3D 皮肤方法评测附图（Supplementary_Fig_Engineered_3D_Skin_Integration）：工程化 3D 重建皮肤队列的 HNOCA 标准整合基准评测与文库条件诊断。",
      mainBtn: "工程化 3D 皮肤主图",
      suppBtn: "工程化 3D 评测附图",
    },
  ];

  const atlasTabsEl = document.getElementById("atlas-tabs");
  const atlasPanelEl = document.getElementById("atlas-panel");
  const atlasTitleEl = document.getElementById("atlas-title");
  const atlasDescEl = document.getElementById("atlas-desc");
  const atlasStatsEl = document.getElementById("atlas-stats");
  const atlasImgEl = document.getElementById("atlas-img");
  const atlasCapEl = document.getElementById("atlas-caption");
  const atlasFrameEl = document.getElementById("atlas-fig-frame");
  const atlasToggleEl = document.getElementById("atlas-view-toggle");

  let activeAtlasId = "joint";
  const atlasGroups = [
    { label: "联合参考", ids: ["joint"] },
    { label: "各自独立图谱", ids: ["human", "organoid", "engineered"] },
  ];
  atlasTabsEl.innerHTML = atlasGroups.map(({ label, ids }) => `
    <div class="atlas-nav-group" role="presentation">
      <span class="atlas-nav-label" aria-hidden="true">${label}</span>
      <div class="atlas-tab-list" role="presentation">
        ${ids.map((id) => {
          const tab = ATLAS_TABS.find((item) => item.id === id);
          return `<button type="button" id="atlas-tab-${id}" class="tab-btn" data-atlas="${id}" role="tab" aria-controls="atlas-panel">
            ${tab.label}${tab.badge ? `<small>${tab.badge}</small>` : ""}
          </button>`;
        }).join("")}
      </div>
    </div>
  `).join("");
  const atlasButtons = [...atlasTabsEl.querySelectorAll("[role=tab]")];

  function selectAtlasFigure(view) {
    for (const button of atlasToggleEl.querySelectorAll("button")) {
      const selected = button.dataset.mode === view.id;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    }
    atlasImgEl.src = view.img;
    atlasImgEl.alt = atlasTitleEl.textContent + " · " + view.label;
    atlasCapEl.textContent = view.caption;
    atlasFrameEl.dataset.lightboxSrc = view.img;
    atlasFrameEl.dataset.lightboxTitle = atlasImgEl.alt;
    atlasFrameEl.dataset.lightboxCap = view.caption;
  }

  function selectAtlas(id) {
    activeAtlasId = id;
    const t = ATLAS_TABS.find((item) => item.id === id);
    for (const button of atlasButtons) {
      const selected = button.dataset.atlas === id;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    }
    atlasPanelEl.setAttribute("aria-labelledby", "atlas-tab-" + id);
    atlasTitleEl.textContent = t.title;
    atlasDescEl.textContent = t.desc;
    atlasStatsEl.innerHTML = t.stats.map((s) => `
      <div class="mini-stat"><span>${s.k}</span><strong>${s.v}</strong></div>
    `).join("");

    const views = [
      { id: "main", label: t.mainBtn, img: t.mainImg, caption: t.mainCap },
      { id: "supp", label: t.suppBtn, img: t.suppImg, caption: t.suppCap },
    ];
    atlasToggleEl.replaceChildren(...views.map((view) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.mode = view.id;
      button.textContent = view.label;
      button.addEventListener("click", () => selectAtlasFigure(view));
      return button;
    }));
    selectAtlasFigure(views[0]);
  }
  for (const button of atlasButtons) {
    button.addEventListener("click", () => selectAtlas(button.dataset.atlas));
  }
  atlasTabsEl.addEventListener("keydown", (event) => {
    const index = atlasButtons.findIndex((button) => button.dataset.atlas === activeAtlasId);
    const last = atlasButtons.length - 1;
    const destinations = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const button = atlasButtons[next];
    selectAtlas(button.dataset.atlas);
    button.focus();
  });
  selectAtlas(activeAtlasId);

  const cellTypes = window.SKIN_ATLAS_CELL_TYPES;
  const formatCount = new Intl.NumberFormat("zh-CN");
  document.getElementById("cell-type-summary").innerHTML = cellTypes.systems.map((system) => `
    <div class="cell-type-tile">
      <span class="cell-type-system">${escapeHtml(system.name)}</span>
      <strong>${formatCount.format(system.types)} <small>种细胞类型</small></strong>
      <span>${formatCount.format(system.lineages)} 个谱系 · ${formatCount.format(system.subtypes)} 个亚型标签</span>
      <span>${formatCount.format(system.cells)} 个质控后细胞</span>
    </div>
  `).join("");
  function countCells(cells) {
    return cells.map((count) => `<td class="num${count === 0 ? " zero" : ""}">${formatCount.format(count)}</td>`).join("");
  }
  const cellTypeTable = document.getElementById("cell-type-table");
  const cellTypeControls = [...document.querySelectorAll("#cell-type-levels button")];
  const cellTypeRows = [];

  function renderCellBranches(branches, parents = []) {
    return branches.map((branch, index) => {
      const id = parents.length ? `${parents.at(-1)}-${index}` : String(index);
      const level = parents.length + 1;
      const expandable = Boolean(branch.children?.length);
      cellTypeRows.push({ id, parents, level, expandable });
      const name = escapeHtml(branch.name);
      const label = expandable
        ? `<button type="button" class="cell-branch-button" data-branch="${id}" aria-expanded="false">${name}</button>`
        : `<span class="cell-branch-leaf">${name}</span>`;
      const row = `<tr data-cell-level="${level}"${level > 1 ? " hidden" : ""}>
        <th scope="row" title="${escapeHtml(branch.sourceLabel)}">${label}</th>${countCells(branch.cells)}
      </tr>`;
      return expandable ? row + renderCellBranches(branch.children, [...parents, id]) : row;
    }).join("");
  }

  cellTypeTable.innerHTML = `
    <thead><tr><th scope="col">细胞分类</th>${cellTypes.systems.map((system) => `<th class="num" scope="col">${escapeHtml(system.name)}</th>`).join("")}</tr></thead>
    <tbody>${renderCellBranches(cellTypes.groups)}</tbody>
    <tfoot><tr><th scope="row">质控后细胞总数</th>${countCells(cellTypes.systems.map((system) => system.cells))}</tr></tfoot>
  `;
  const expandedBranches = new Set();
  const tableRows = [...cellTypeTable.tBodies[0].rows];
  function updateCellTypeTable(selectedLevel = null) {
    cellTypeRows.forEach(({ id, parents, expandable }, index) => {
      const row = tableRows[index];
      row.hidden = !parents.every((parent) => expandedBranches.has(parent));
      if (expandable) row.querySelector("button").setAttribute("aria-expanded", String(expandedBranches.has(id)));
    });
    for (const button of cellTypeControls) {
      const selected = Number(button.dataset.showLevel) === selectedLevel;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    }
  }

  cellTypeTable.addEventListener("click", (event) => {
    const toggle = event.target.closest("button[data-branch]");
    if (!toggle) return;
    const id = toggle.dataset.branch;
    if (expandedBranches.has(id)) expandedBranches.delete(id);
    else expandedBranches.add(id);
    updateCellTypeTable();
  });
  for (const button of cellTypeControls) {
    button.addEventListener("click", () => {
      const level = Number(button.dataset.showLevel);
      expandedBranches.clear();
      for (const row of cellTypeRows) {
        if (row.expandable && row.level < level) expandedBranches.add(row.id);
      }
      updateCellTypeTable(level);
    });
  }

  // -------------------------------------------------------------------------
  // 4. Four-Stage World Model Explorer
  // -------------------------------------------------------------------------
  const WM_TABS = [
    {
      id: "overview",
      label: "01 总览框架",
      title: "多细胞皮肤组织动态预测与留出评价总体框架",
      desc: "从多细胞表达程序与空间上下文形成基线组织状态，依托成对纵向训练观测学习给定条件与时间间隔下的变化量，最终与留出实测随访及简单基线严格比对。",
      img: "assets/figures/model_overview.png",
      cap: "总体框架图（multicellular_tissue_framework）：清晰定义输入（基线多细胞程序与空间信息）、监督信号（配对纵向变化）、输出（预测后续读数）与留出基准评价逻辑。",
    },
    {
      id: "mechanism",
      label: "02 共享编码与变化量机理",
      title: "首版模型 v0.3.0：不完全观测共享编码（z₁–z₃）与岭回归转移",
      desc: "处理人体创面空间切片（8 项 RNA + 2 项 H&E + 3 项空间邻接）与解离单细胞/类器官（仅 8 项 RNA）的缺测矩阵，经共享编码器压入统一坐标，再基于 WA25（2.61→7.23, +4.62）等 28 对学习变化量 Δx 并加回起点。",
      img: "assets/figures/model_mechanism.png",
      cap: "v0.3.0 原理图（figure1_skin_tissue_model）：a 展示实心已测 / 斜线缺测矩阵如何经共享编码器压缩为统一组织坐标 z₁–z₃（训练时仅重构实测特征）；b 展示岭回归转移模块预测变化量并执行 Forecast = x₀ + Δx。",
    },
    {
      id: "trajectories",
      label: "03 留出轨迹实测检验",
      title: "完整留出供体与类器官上的 8 项核心转录程序预测轨迹",
      desc: "在未参与训练的急性创伤供体（PWH20）、抗 IL-23 治疗患者（P4、P5）与留出类器官细胞系（DSP-GFP）上，逐项比对实测演变（黑线）与预测轨迹（红线）。",
      img: "assets/figures/model_trajectories.png",
      cap: "留出验证轨迹图（joint_heldout_trajectories）：模型准确捕捉了多项程序（如类器官表皮分化与间质基质上升）的变化方向，但在稀疏 28 对公开数据下总体 MAE（0.4716）仍高于同日均值基线（0.3353），直接量化了多模态配对芯片数据的核心价值。",
    },
    {
      id: "l1l3",
      label: "04 平台级 L1–L3 演进",
      title: "面向全实验室六类数据的皮肤组织虚拟世界模型（L1 → L2 → L3）",
      desc: "结合实验室新产出的电光声纵向连续观测与平行转录/蛋白/脂质锚点，从 L1 图谱标尺演进至 L2 跨模态状态反演，最终建成非线性动力学转移 St+1 = F(St, At) 与新供体独立芯片盲测回验闭环。",
      img: "assets/figures/world_model_l1_l3.png",
      cap: "平台级 L1–L3 演进框架图：左侧接入单细胞参照底座、电光声纵向监测与扰动条件 At；中间经跨模态编码形成结构化组织隐状态 St（屏障成熟度/细胞组成/衰老时钟/炎症态）并驱动动力学推演与跨年龄人体外推；右侧经事前锁定后接受独立芯片盲测回验。",
    },
  ];

  const wmTabsEl = document.getElementById("wm-tabs");
  const wmTitleEl = document.getElementById("wm-title");
  const wmDescEl = document.getElementById("wm-desc");
  const wmImgEl = document.getElementById("wm-img");
  const wmCapEl = document.getElementById("wm-caption");
  const wmFrameEl = document.getElementById("wm-fig-frame");
  let activeWmId = "overview";

  function renderWm() {
    wmTabsEl.innerHTML = WM_TABS.map((t) => `
      <button class="tab-btn ${t.id === activeWmId ? "active" : ""}" data-wm="${t.id}" role="tab" aria-selected="${t.id === activeWmId}">
        ${t.label}
      </button>
    `).join("");

    const t = WM_TABS.find((x) => x.id === activeWmId) || WM_TABS[0];
    wmTitleEl.textContent = t.title;
    wmDescEl.textContent = t.desc;
    wmImgEl.src = t.img;
    wmImgEl.alt = t.title;
    wmCapEl.textContent = t.cap;
    wmFrameEl.dataset.lightboxSrc = t.img;
    wmFrameEl.dataset.lightboxTitle = t.title;
    wmFrameEl.dataset.lightboxCap = t.cap;

    wmTabsEl.querySelectorAll(".tab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeWmId = b.dataset.wm;
        renderWm();
      });
    });
  }
  renderWm();

  // -------------------------------------------------------------------------
  // 5. Real 135-Entry Multimodal Catalog Explorer
  // -------------------------------------------------------------------------
  const CAT_GROUPS = [
    { id: "ALL", label: "全部数据源" },
    { id: "SC_SPATIAL", label: "单细胞与空间转录组", match: ["单细胞及单核", "空间组学与原位定位", "组织转录组", "基因组与表观组"] },
    { id: "PROT_LIPID", label: "蛋白、脂质与微生态", match: ["脂质组与代谢组", "蛋白组与基质", "微生物组"] },
    { id: "IMG_PHYS", label: "影像、力学与屏障生理", match: ["结构影像与力学", "临床影像与病理", "屏障生理与经皮吸收"] },
    { id: "ORG_CHIP", label: "类器官、3D 皮肤与芯片", match: ["皮肤类器官与组装体", "重建表皮与全层皮肤", "皮肤及多器官芯片", "毛囊汗腺皮脂腺与局部模型"] },
    { id: "PERTURB_MODEL", label: "扰动实验与虚拟模型", match: ["人体或离体扰动", "实测细胞扰动", "皮肤专用虚拟模型", "通用虚拟模型及基准", "数据库与跨物种参考", "肿瘤多组学"] },
  ];

  const catalogData = (window.SKIN_CATALOG && window.SKIN_CATALOG.rows) ? window.SKIN_CATALOG.rows : [];
  const searchEl = document.getElementById("catalog-search");
  const chipsEl = document.getElementById("cat-chips");
  const tbodyEl = document.getElementById("catalog-tbody");
  const countEl = document.getElementById("catalog-count");
  const pageInfoEl = document.getElementById("catalog-page-info");
  const prevBtn = document.getElementById("cat-prev");
  const nextBtn = document.getElementById("cat-next");
  const showAllBtn = document.getElementById("cat-show-all");

  let activeGroup = "ALL";
  let searchQuery = "";
  let page = 1;
  let showAll = false;
  const PAGE_SIZE = 15;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getFilteredCatalog() {
    const grp = CAT_GROUPS.find((g) => g.id === activeGroup);
    const q = searchQuery.trim().toLowerCase();
    return catalogData.filter((r) => {
      if (grp && grp.match && !grp.match.includes(r.cat)) return false;
      if (!q) return true;
      const hay = `${r.id} ${r.cat} ${r.sub} ${r.title} ${r.acc} ${r.dtype} ${r.target} ${r.evidence} ${r.limit}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderCatalog() {
    // Chips with real counts
    chipsEl.innerHTML = CAT_GROUPS.map((g) => {
      const cnt = g.match ? catalogData.filter((r) => g.match.includes(r.cat)).length : catalogData.length;
      return `<button class="chip ${g.id === activeGroup ? "active" : ""}" data-grp="${g.id}">${g.label} (${cnt})</button>`;
    }).join("");

    chipsEl.querySelectorAll(".chip").forEach((c) => {
      c.addEventListener("click", () => {
        activeGroup = c.dataset.grp;
        page = 1;
        renderCatalog();
      });
    });

    const filtered = getFilteredCatalog();
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (page > totalPages) page = totalPages;

    const slice = showAll ? filtered : filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    countEl.textContent = `匹配 ${filtered.length} / ${catalogData.length} 项记录`;

    if (slice.length === 0) {
      tbodyEl.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--text-muted);">未找到匹配的皮肤数据资源，请尝试其他关键词。</td></tr>`;
    } else {
      tbodyEl.innerHTML = slice.map((r) => `
        <tr>
          <td><span class="id-pill">${escapeHtml(r.id)}</span></td>
          <td>
            <span class="cat-badge">${escapeHtml(r.cat)}</span>
            <div style="font-size:11.5px;margin-top:4px;color:var(--text-muted);">${escapeHtml(r.sub)}</div>
          </td>
          <td>
            <div style="color:var(--text);font-weight:600;line-height:1.4;">${
              r.url
                ? `<a href="${escapeHtml(r.url)}" target="_blank" rel="noopener">${escapeHtml(r.title)} ↗</a>`
                : escapeHtml(r.title)
            }</div>
            <div style="font-size:11.5px;margin-top:3px;color:var(--text-muted);">${escapeHtml(r.status)} · ${escapeHtml(r.target)}</div>
          </td>
          <td style="font-family:var(--font-mono);font-size:12px;">
            <div style="color:var(--mint);">${escapeHtml(r.acc || "—")}</div>
            <div style="color:var(--text-muted);margin-top:3px;">${escapeHtml(r.year)}</div>
          </td>
          <td>
            <div style="color:var(--text);">${escapeHtml(r.dtype)}</div>
            <div style="font-size:11.5px;margin-top:3px;color:var(--text-muted);">${escapeHtml(r.scale)}</div>
          </td>
          <td>
            <div>${escapeHtml(r.evidence)}</div>
            ${r.limit ? `<div style="font-size:11.5px;margin-top:4px;color:var(--text-muted);">边界：${escapeHtml(r.limit)}</div>` : ""}
          </td>
        </tr>
      `).join("");
    }

    pageInfoEl.textContent = showAll
      ? `已展开全部 ${filtered.length} 条记录`
      : `第 ${page} / ${totalPages} 页（每页 ${PAGE_SIZE} 条）`;
    prevBtn.disabled = showAll || page <= 1;
    nextBtn.disabled = showAll || page >= totalPages;
    showAllBtn.textContent = showAll ? "恢复分页显示" : "展开全部匹配";
  }

  searchEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    page = 1;
    renderCatalog();
  });
  prevBtn.addEventListener("click", () => { if (page > 1) { page--; renderCatalog(); } });
  nextBtn.addEventListener("click", () => { page++; renderCatalog(); });
  showAllBtn.addEventListener("click", () => { showAll = !showAll; renderCatalog(); });
  renderCatalog();

  // -------------------------------------------------------------------------
  // 6. Universal High-Res Lightbox
  // -------------------------------------------------------------------------
  const lightbox = document.getElementById("lightbox");
  const lbTitle = document.getElementById("lb-title");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-cap");
  const lbStage = document.getElementById("lb-stage");
  const lbZoom = document.getElementById("lb-zoom");
  const lbClose = document.getElementById("lb-close");
  let lightboxTrigger = null;

  function openLightbox(frame) {
    lightboxTrigger = frame;
    const { lightboxSrc: src, lightboxTitle: title, lightboxCap: cap } = frame.dataset;
    lbImg.src = src;
    lbTitle.textContent = title || "高清图版预览";
    lbImg.alt = lbTitle.textContent;
    lbCap.textContent = cap || "";
    lbStage.classList.remove("zoomed");
    lbZoom.textContent = "放大至 165%";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    lbStage.scrollTo(0, 0);
    lbClose.focus({ preventScroll: true });
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    lightboxTrigger?.focus({ preventScroll: true });
    lightboxTrigger = null;
  }

  document.addEventListener("click", (e) => {
    const frame = e.target.closest("[data-lightbox-src]");
    if (frame?.dataset.lightboxSrc && (!frame.classList.contains("figure-frame") || e.detail === 0)) {
      openLightbox(frame);
    }
  });
  document.addEventListener("dblclick", (e) => {
    const frame = e.target.closest(".figure-frame[data-lightbox-src]");
    if (frame) openLightbox(frame);
  });
  lbZoom.addEventListener("click", () => {
    const zoomed = lbStage.classList.toggle("zoomed");
    lbZoom.textContent = zoomed ? "恢复适配宽度" : "放大至 165%";
  });
  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
    if (event.key === "Tab" && (event.shiftKey ? document.activeElement === lbZoom : document.activeElement === lbClose)) {
      event.preventDefault();
      (event.shiftKey ? lbClose : lbZoom).focus();
    }
  });

  // -------------------------------------------------------------------------
  // 7. Sticky Nav Active Link Highlight on Scroll
  // -------------------------------------------------------------------------
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const topbar = document.querySelector(".topbar");

  function updateActiveNav() {
    const y = window.scrollY + topbar.offsetHeight + 18;
    let current = sections[0];
    for (const s of sections) {
      if (s.offsetTop <= y) current = s;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      current = sections.at(-1);
    }
    if (!current) return;
    for (const link of navLinks) {
      const active = link.hash === "#" + current.id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  function syncTopbarHeight() {
    document.documentElement.style.setProperty("--topbar-offset", `${topbar.offsetHeight + 10}px`);
    updateActiveNav();
  }
  syncTopbarHeight();
  new ResizeObserver(syncTopbarHeight).observe(topbar);
  window.addEventListener("scroll", updateActiveNav, { passive: true });
})();
