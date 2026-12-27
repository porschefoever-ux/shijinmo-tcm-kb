/* ==========================================================================
   施今墨臨床經驗互動知識庫 — 核心臨床查詢與互動引擎
   支援：多症狀組合搜尋、同義詞與簡繁體自動擴展、雙向點擊查詢、
         16欄位治療方案檢視、相似方案比較、收藏、最近紀錄、原書校正頁定位
   ========================================================================== */
(function () {
  "use strict";

  // Simplified -> Traditional quick normalization map for user queries
  const S2T_CHAR = {
    "黄":"黃","芪":"耆","术":"朮","苍":"蒼","姜":"薑","郁":"鬱","药":"藥","剂":"劑",
    "症":"症","证":"證","气":"氣","虚":"虛","实":"實","热":"熱","湿":"濕","风":"風",
    "阴":"陰","阳":"陽","肾":"腎","脾":"脾","肝":"肝","肺":"肺","肠":"腸","胆":"膽",
    "脉":"脈","经":"經","络":"絡","痹":"痹","痿":"痿","泻":"瀉","泄":"泄","痢":"痢",
    "晕":"暈","痛":"痛","痒":"癢","疹":"疹","疮":"瘡","疡":"瘍","肿":"腫","瘤":"瘤",
    "癌":"癌","瘫":"癱","痉":"痙","挛":"攣","惊":"驚","悸":"悸","烦":"煩","躁":"躁",
    "梦":"夢","遗":"遺","带":"帶","产":"產","孕":"孕","胎":"胎","堕":"墮","闭":"閉",
    "发":"發","头":"頭","面":"面","眼":"眼","耳":"耳","鸣":"鳴","聋":"聾","鼻":"鼻",
    "渊":"淵","咽":"咽","喉":"喉","齿":"齒","龈":"齦","舌":"舌","声":"聲","哑":"啞",
    "咳":"咳","喘":"喘","痰":"痰","饮":"飲","呕":"嘔","吐":"吐","酸":"酸","胀":"脹",
    "满":"滿","滞":"滯","积":"積","结":"結","石":"石","淋":"淋","浊":"濁","血":"血",
    "瘀":"瘀","补":"補","泻":"瀉","清":"清","温":"溫","凉":"涼","寒":"寒","润":"潤",
    "燥":"燥","涩":"澀","固":"固","敛":"斂","升":"升","降":"降","散":"散","收":"收",
    "缓":"緩","急":"急","顽":"頑","久":"久","慢":"慢","压":"壓","糖":"糖","尿":"尿",
    "病":"病","医":"醫","案":"案","处":"處","方":"方","对":"對","单":"單","复":"複",
    "汤":"湯","丸":"丸","丹":"丹","膏":"膏","煎":"煎","参":"參","归":"歸","芍":"芍",
    "芎":"芎","地":"地","苓":"苓","连":"連","芩":"芩","柏":"柏","栀":"梔","翘":"翹",
    "银":"銀","菊":"菊","桑":"桑","叶":"葉","荆":"荊","防":"防","苏":"蘇","荷":"荷",
    "蝉":"蟬","蚕":"蠶","蝎":"蠍","龙":"龍","蛎":"蠣","龟":"龜","鳖":"鱉","鹿":"鹿",
    "胶":"膠","枣":"棗","麦":"麥","谷":"穀","楂":"楂","曲":"麴","莱":"萊","菔":"菔",
    "槟":"檳","榔":"榔","泽":"澤","猪":"豬","车":"車","滑":"滑","蓄":"蓄","萆":"萆",
    "薢":"薢","钱":"錢","砂":"砂","贝":"貝","蛎":"蠣","藻":"藻","昆":"昆","夏":"夏",
    "枯":"枯","橘":"橘","核":"核","荔":"荔","续":"續","断":"斷","杜":"杜","仲":"仲",
    "寄":"寄","鸡":"雞","藤":"藤","独":"獨","羌":"羌","细":"細","辛":"辛","附":"附",
    "桂":"桂","吴":"吳","茱":"茱","萸":"萸","乌":"烏","梅":"梅","诃":"訶","锁":"鎖",
    "蓯":"蓯","蓉":"蓉","补":"補","骨":"骨","脂":"脂","菟":"菟","丝":"絲","枸":"枸",
    "杞":"杞","贞":"貞","旱":"旱","莲":"蓮","鹤":"鶴","艾":"艾","炭":"炭","余":"餘",
    "蒲":"蒲","灵":"靈","乳":"乳","没":"沒","红":"紅","桃":"桃","丹":"丹","川":"川",
    "延":"延","胡":"胡","索":"索","香":"香","陈":"陳","枳":"枳","壳":"殼","朴":"朴",
    "木":"木","沉":"沉","檀":"檀","远":"遠","志":"志","菖":"菖","蒲":"蒲","欢":"歡",
    "酸":"酸","柏":"柏","天":"天","麻":"麻","钩":"鉤","蒺":"蒺","藜":"藜","决":"決",
    "胆":"膽","草":"草","芦":"蘆","茅":"茅","苇":"葦","竹":"竹","茹":"茹","瓜":"瓜",
    "蒌":"蔞","杏":"杏","贝":"貝","前":"前","紫":"紫","菀":"菀","款":"款","冬":"冬",
    "百":"百","部":"部","葶":"葶","苈":"藶","桔":"桔","梗":"梗","射":"射","干":"干",
    "马":"馬","勃":"勃","蓝":"藍","青":"青","黛":"黛","公":"公","英":"英","丁":"丁",
    "鲜":"鮮","苦":"苦","参":"參","肤":"膚","瘙":"搔","荨":"蕁","麻":"麻","肿":"腫",
    "胀":"脹","闷":"悶","惊":"驚","癫":"癲","狂":"狂","痫":"癇","风":"風","瘫":"癱",
    "瘘":"瘻","痔":"痔","脱":"脫","肛":"肛","疝":"疝","遗":"遺","痿":"痿","泄":"洩",
    "肾":"腎","脏":"臟","腑":"腑","经":"經","历":"歷","验":"驗","诊":"診","论":"論",
    "类":"類","总":"總","编":"編","辑":"輯","页":"頁","节":"節","条":"條","项":"項",
    "检":"檢","查":"查","询":"詢","搜":"搜","录":"錄","藏":"藏","较":"較","关":"關",
    "系":"係","统":"統","别":"別","鉴":"鑑","护":"護","调":"調","养":"養","节":"節",
  };

  function normalizeQuery(str) {
    if (!str) return "";
    let out = "";
    for (const ch of str.trim()) {
      out += S2T_CHAR[ch] || ch;
    }
    return out.replace(/黃芪/g, "黃耆").replace(/白術/g, "白朮").replace(/蒼術/g, "蒼朮").replace(/乾姜/g, "乾薑");
  }

  function esc(s) {
    if (s == null) return "";
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Global App State
  const DB = {
    stats: null,
    books_meta: [],
    pairs: [],
    formulas: [],
    diseases: [],
    cases: [],
    essays: [],
    herbs: [],
    scenarios: [],
    synonyms: [],
    symptoms_index: [],
    patterns_index: [],
    verify_list: { ocr_flags: [], entity_flags: [] },
    local_pages: null, // Optional: embedded in offline build for verbatim page viewing
    byId: new Map(),
    herbByName: new Map(),
    synMap: new Map(),
  };

  const STATE = {
    tab: "search",
    queryChips: [],
    rawInput: "",
    pairChapter: "all",
    pairSource: "all",
    diseaseDept: "all",
    caseDept: "all",
    herbSearch: "",
    scenarioId: "all",
    patternFilter: "",
    pageSize: 30,
    shownCount: 30,
    favs: loadStorage("sjm_favs", []),
    history: loadStorage("sjm_history", []),
    compareIds: loadStorage("sjm_compare", []),
    detailStack: [],
  };

  function loadStorage(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  }
  function saveStorage(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  // Build synonym lookup map
  function indexDatabase() {
    DB.byId.clear();
    DB.pairs.forEach((p) => {
      p._kind = "pair";
      p._blob = [p.name, p.category, p.herbs.join(" "), p.herbs_raw.join(" "), p.combined_action, p.indications_text, p.dosage, p.experience, p.single_actions, p.symptoms.join(" "), p.patterns.join(" ")].join(" ");
      DB.byId.set(p.id, p);
    });
    DB.formulas.forEach((f) => {
      f._kind = "formula";
      f._blob = [f.name, f.formula_type, f.composition, f.external_reference ? f.external_reference.composition : "", f.herbs.join(" "), f.functions, (f.indications || []).join(" "), f.special_experience, f.symptoms.join(" "), f.patterns.join(" ")].join(" ");
      DB.byId.set(f.id, f);
    });
    DB.diseases.forEach((d) => {
      d._kind = "disease";
      d._blob = [d.name, d.department, d.summary, d.shi_quote, d.herbs.join(" "), d.symptoms.join(" "), d.patterns.join(" "), d.full_text.slice(0, 4000)].join(" ");
      DB.byId.set(d.id, d);
    });
    DB.cases.forEach((c) => {
      c._kind = "case";
      c._blob = [c.title, c.western_diagnosis, c.department, c.chief_narrative, c.tongue_pulse, c.differentiation, c.prescription_raw, c.herbs.join(" "), c.commentary, c.symptoms.join(" "), c.patterns.join(" ")].join(" ");
      DB.byId.set(c.id, c);
    });
    DB.essays.forEach((e) => {
      e._kind = "essay";
      e._blob = [e.title, e.department, e.content].join(" ");
      DB.byId.set(e.id, e);
    });
    DB.herbByName.clear();
    DB.herbs.forEach((h) => {
      h._kind = "herb";
      DB.herbByName.set(h.name, h);
    });
    DB.synMap.clear();
    DB.synonyms.forEach((grp) => {
      const normGrp = grp.map(normalizeQuery);
      normGrp.forEach((term) => {
        const set = DB.synMap.get(term) || new Set();
        normGrp.forEach((g) => set.add(g));
        DB.synMap.set(term, set);
      });
    });
  }

  // Expand a query token into synonym variants
  function expandToken(token) {
    const t = normalizeQuery(token);
    if (!t) return [];
    const expanded = new Set([t]);
    if (DB.synMap.has(t)) {
      DB.synMap.get(t).forEach((s) => expanded.add(s));
    } else {
      // Partial match on synonym terms if token >= 2 chars
      if (t.length >= 2) {
        for (const [k, set] of DB.synMap.entries()) {
          if (k === t) set.forEach((s) => expanded.add(s));
        }
      }
    }
    return Array.from(expanded);
  }

  // Collect all active query terms (chips + space-separated text input)
  function getActiveTerms() {
    const rawTokens = STATE.rawInput
      .split(/[\s,，、+＋;；]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const merged = [...STATE.queryChips, ...rawTokens];
    // Deduplicate normalized
    const seen = new Set();
    const out = [];
    for (const m of merged) {
      const n = normalizeQuery(m);
      if (n && !seen.has(n)) {
        seen.add(n);
        out.push(n);
      }
    }
    return out;
  }

  // Score an item against multi-term expanded queries (ALL terms must match for multi-symptom AND accuracy!)
  function scoreItem(item, termGroups) {
    if (!termGroups.length) return 1;
    const title = (item.name || item.title || "");
    const blob = item._blob || "";
    let totalScore = 0;
    for (const variants of termGroups) {
      let bestForTerm = 0;
      for (let vi = 0; vi < variants.length; vi++) {
        const v = variants[vi];
        const isExact = vi === 0;
        if (title.includes(v)) {
          bestForTerm = Math.max(bestForTerm, isExact ? 30 : 20);
        } else if (item.herbs && item.herbs.includes(v)) {
          bestForTerm = Math.max(bestForTerm, isExact ? 24 : 16);
        } else if (item.symptoms && item.symptoms.includes(v)) {
          bestForTerm = Math.max(bestForTerm, isExact ? 18 : 12);
        } else if (item.patterns && item.patterns.includes(v)) {
          bestForTerm = Math.max(bestForTerm, isExact ? 16 : 11);
        } else if (blob.includes(v)) {
          bestForTerm = Math.max(bestForTerm, isExact ? 10 : 6);
        }
      }
      if (bestForTerm === 0) return 0; // Multi-symptom AND constraint
      totalScore += bestForTerm;
    }
    return totalScore;
  }

  function highlightText(text, terms) {
    let html = esc(text);
    if (!terms || !terms.length) return html;
    const flat = [];
    terms.forEach((t) => expandToken(t).slice(0, 6).forEach((v) => { if (v.length >= 2) flat.push(v); }));
    const uniq = Array.from(new Set(flat)).sort((a, b) => b.length - a.length).slice(0, 12);
    if (!uniq.length) return html;
    const re = new RegExp("(" + uniq.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "g");
    return html.replace(re, "<mark>$1</mark>");
  }

  // -------------------------------------------------------------------------
  // Rendering Helpers
  // -------------------------------------------------------------------------

  function isFav(id) { return STATE.favs.includes(id); }
  function isCompared(id) { return STATE.compareIds.includes(id); }

  function toggleFav(id) {
    if (isFav(id)) {
      STATE.favs = STATE.favs.filter((x) => x !== id);
    } else {
      STATE.favs.unshift(id);
    }
    saveStorage("sjm_favs", STATE.favs);
    updateTopBadges();
    renderCurrentView();
  }

  function toggleCompare(id) {
    if (isCompared(id)) {
      STATE.compareIds = STATE.compareIds.filter((x) => x !== id);
    } else {
      if (STATE.compareIds.length >= 4) {
        alert("比較面板最多可同時比較 4 個方案，請先移除其中一項。");
        return;
      }
      STATE.compareIds.push(id);
    }
    saveStorage("sjm_compare", STATE.compareIds);
    updateTopBadges();
    renderCurrentView();
  }

  function recordHistory(entry) {
    // entry: { type: 'query'|'item', label, id? }
    const key = entry.type + ":" + (entry.id || entry.label);
    STATE.history = STATE.history.filter((h) => (h.type + ":" + (h.id || h.label)) !== key);
    STATE.history.unshift({ ...entry, ts: Date.now() });
    if (STATE.history.length > 40) STATE.history = STATE.history.slice(0, 40);
    saveStorage("sjm_history", STATE.history);
  }

  function updateTopBadges() {
    document.getElementById("favCount").textContent = STATE.favs.length;
    document.getElementById("compareCount").textContent = STATE.compareIds.length;
  }

  function sourceString(src) {
    if (!src) return "";
    const bp = src.book_page ? `・原書 p.${src.book_page}` : "";
    const pe = src.pdf_page_end && src.pdf_page_end !== src.pdf_page ? `–${src.pdf_page_end}` : "";
    return `《${src.book_title}》${src.chapter || ""}（PDF p.${src.pdf_page}${pe}${bp}）`;
  }

  function renderHerbChips(herbs, limit = 12) {
    if (!herbs || !herbs.length) return "";
    const slice = herbs.slice(0, limit);
    const extra = herbs.length > limit ? `<span class="prov-badge">共 ${herbs.length} 味</span>` : "";
    return slice.map((h) => `<button class="herb-chip" data-herb="${esc(h)}">${esc(h)}</button>`).join("") + extra;
  }

  function renderTagRow(symptoms, patterns, maxS = 6, maxP = 3) {
    const sHtml = (symptoms || []).slice(0, maxS).map((s) => `<button class="tag-btn" data-sym="${esc(s)}">${esc(s)}</button>`).join("");
    const pHtml = (patterns || []).slice(0, maxP).map((p) => `<button class="tag-btn tag-pat" data-sym="${esc(p)}">${esc(p)}</button>`).join("");
    if (!sHtml && !pHtml) return "";
    return `<div class="tags-row">${pHtml}${sHtml}</div>`;
  }

  // --- Card Renderers ---
  function renderPairCard(p, terms) {
    const favCls = isFav(p.id) ? "active" : "";
    const cmpCls = isCompared(p.id) ? "active" : "";
    const warnHtml = p.contraindications && p.contraindications.length
      ? `<div class="warn-box"><strong>⚠ 禁忌／注意：</strong>${highlightText(p.contraindications[0].slice(0, 88), terms)}</div>` : "";
    const doseHtml = p.dosage
      ? `<div class="dose-box"><strong>⚖ 常用量：</strong>${highlightText(p.dosage.replace(/\n/g, "；").slice(0, 95), terms)}</div>` : "";
    const modHtml = p.modifications && p.modifications.length
      ? `<div class="mod-box"><strong>➕ 加減經驗：</strong>${highlightText(p.modifications[0].slice(0, 95), terms)}</div>` : "";
    const verifyBadge = p.needs_verify ? `<span class="prov-badge prov-warn">待核對</span>` : "";

    return `
      <article class="card">
        <div class="card-top">
          <div class="card-title-wrap">
            <h3 class="card-title" data-open="${esc(p.id)}">${highlightText(p.name, terms)}</h3>
            <div class="card-sub-meta">
              <span class="kind-badge kind-pair">對藥</span>
              <span class="prov-badge">${esc(p.category)}</span>
              <span class="prov-badge">${esc(p.provenance)}</span>
              ${verifyBadge}
            </div>
          </div>
          <div class="card-actions-mini">
            <button class="mini-btn ${cmpCls}" data-compare="${esc(p.id)}" title="加入相似比較">⚖️</button>
            <button class="mini-btn ${favCls}" data-fav="${esc(p.id)}" title="收藏">${isFav(p.id) ? "★" : "☆"}</button>
          </div>
        </div>
        <div class="comp-strip">
          <span class="comp-strip-label">組成：</span>${renderHerbChips(p.herbs, 6)}
        </div>
        <p class="card-desc"><strong>伍用功能：</strong>${highlightText((p.combined_action || p.indications_text || "").slice(0, 140), terms)}</p>
        ${doseHtml}
        ${modHtml}
        ${warnHtml}
        ${renderTagRow(p.symptoms, p.patterns, 6, 3)}
        <div class="card-foot">
          <span>${esc(sourceString(p.source))}</span>
          <button class="btn-read-more" data-open="${esc(p.id)}">展開完整詳情 →</button>
        </div>
      </article>
    `;
  }

  function renderFormulaCard(f, terms) {
    const favCls = isFav(f.id) ? "active" : "";
    const cmpCls = isCompared(f.id) ? "active" : "";
    const extHtml = f.external_reference
      ? `<div class="ext-box"><strong>📘 外部補充（${esc(f.external_reference.source)}）：</strong>${highlightText(f.external_reference.composition, terms)}</div>` : "";
    const doseHtml = f.dosage
      ? `<div class="dose-box"><strong>⚖ 劑量與用法：</strong>${highlightText((f.dosage + (f.course ? "｜" + f.course : "")).slice(0, 110), terms)}</div>` : "";
    const modHtml = f.modifications && f.modifications.length
      ? `<div class="mod-box"><strong>➕ 施師加減：</strong>${highlightText(f.modifications[0].slice(0, 100), terms)}</div>` : "";
    const warnHtml = f.contraindications && f.contraindications.length
      ? `<div class="warn-box"><strong>⚠ 禁忌注意：</strong>${highlightText(f.contraindications[0].slice(0, 90), terms)}</div>` : "";

    return `
      <article class="card">
        <div class="card-top">
          <div class="card-title-wrap">
            <h3 class="card-title" data-open="${esc(f.id)}">${highlightText(f.name, terms)}</h3>
            <div class="card-sub-meta">
              <span class="kind-badge kind-formula">${esc(f.formula_type)}</span>
              ${f.classic_source ? `<span class="prov-badge">${esc(f.classic_source)}</span>` : ""}
              ${f.external_reference ? `<span class="prov-badge prov-ext">附外部基準方參考</span>` : `<span class="prov-badge">原著原意</span>`}
            </div>
          </div>
          <div class="card-actions-mini">
            <button class="mini-btn ${cmpCls}" data-compare="${esc(f.id)}" title="加入比較">⚖️</button>
            <button class="mini-btn ${favCls}" data-fav="${esc(f.id)}" title="收藏">${isFav(f.id) ? "★" : "☆"}</button>
          </div>
        </div>
        <div class="comp-strip">
          <span class="comp-strip-label">方劑組成：</span>${highlightText(f.composition, terms)}
          ${f.herbs && f.herbs.length ? `<div style="margin-top:5px;">${renderHerbChips(f.herbs, 10)}</div>` : ""}
        </div>
        ${extHtml}
        <p class="card-desc"><strong>功能主治：</strong>${highlightText((f.functions || "").slice(0, 150), terms)}</p>
        ${doseHtml}
        ${modHtml}
        ${warnHtml}
        ${renderTagRow(f.symptoms, f.patterns, 6, 3)}
        <div class="card-foot">
          <span>${esc(sourceString(f.source))}</span>
          <button class="btn-read-more" data-open="${esc(f.id)}">查看完整 16 欄詳情 →</button>
        </div>
      </article>
    `;
  }

  function renderDiseaseCard(d, terms) {
    const favCls = isFav(d.id) ? "active" : "";
    return `
      <article class="card">
        <div class="card-top">
          <div class="card-title-wrap">
            <h3 class="card-title" data-open="${esc(d.id)}">${highlightText(d.name, terms)}</h3>
            <div class="card-sub-meta">
              <span class="kind-badge kind-disease">專病論治</span>
              <span class="prov-badge">${esc(d.department)}</span>
              <span class="prov-badge">原著原意</span>
            </div>
          </div>
          <div class="card-actions-mini">
            <button class="mini-btn ${favCls}" data-fav="${esc(d.id)}">${isFav(d.id) ? "★" : "☆"}</button>
          </div>
        </div>
        <p class="card-desc">${highlightText(d.summary, terms)}</p>
        ${d.herbs && d.herbs.length ? `<div class="comp-strip"><span class="comp-strip-label">常用核心藥：</span>${renderHerbChips(d.herbs, 10)}</div>` : ""}
        ${renderTagRow(d.symptoms, d.patterns, 6, 4)}
        <div class="card-foot">
          <span>${esc(sourceString(d.source))}</span>
          <button class="btn-read-more" data-open="${esc(d.id)}">閱讀辨證分型與驗案 →</button>
        </div>
      </article>
    `;
  }

  function renderCaseCard(c, terms) {
    const favCls = isFav(c.id) ? "active" : "";
    const verifyBadge = c.needs_verify ? `<span class="prov-badge prov-warn">待核對</span>` : "";
    const rxPreview = c.herbs_parsed && c.herbs_parsed.length
      ? c.herbs_parsed.slice(0, 8).map((h) => `<button class="herb-chip" data-herb="${esc(h.herb)}">${esc(h.raw)} ${esc(h.dosage)}</button>`).join("")
        + (c.herbs_parsed.length > 8 ? `<span class="prov-badge">共 ${c.herbs_parsed.length} 味</span>` : "")
      : esc((c.prescription_raw || "詳見內文").slice(0, 100));

    return `
      <article class="card">
        <div class="card-top">
          <div class="card-title-wrap">
            <h3 class="card-title" data-open="${esc(c.id)}">${highlightText(c.title, terms)}</h3>
            <div class="card-sub-meta">
              <span class="kind-badge kind-case">臨床醫案</span>
              <span class="prov-badge">${esc(c.department)}</span>
              ${c.patient ? `<span class="prov-badge">${esc(c.patient)}</span>` : ""}
              ${verifyBadge}
            </div>
          </div>
          <div class="card-actions-mini">
            <button class="mini-btn ${favCls}" data-fav="${esc(c.id)}">${isFav(c.id) ? "★" : "☆"}</button>
          </div>
        </div>
        <div class="comp-strip">
          <span class="comp-strip-label">初診處方：</span>${rxPreview}
        </div>
        ${c.tongue_pulse ? `<div class="dose-box"><strong>🩺 舌脈：</strong>${highlightText(c.tongue_pulse, terms)}</div>` : ""}
        <p class="card-desc"><strong>辨證立法：</strong>${highlightText((c.differentiation || c.chief_narrative || "").slice(0, 145), terms)}</p>
        ${renderTagRow(c.symptoms, c.patterns, 5, 3)}
        <div class="card-foot">
          <span>${esc(sourceString(c.source))}</span>
          <button class="btn-read-more" data-open="${esc(c.id)}">查看完整醫案與二三診 →</button>
        </div>
      </article>
    `;
  }

  function renderHerbCard(h, terms) {
    return `
      <article class="card">
        <div class="card-top">
          <div class="card-title-wrap">
            <h3 class="card-title" data-herb="${esc(h.name)}">${highlightText(h.name, terms)}</h3>
            <div class="card-sub-meta">
              <span class="kind-badge kind-herb">單味藥</span>
              <span class="prov-badge">對藥 ${h.pair_count}</span>
              <span class="prov-badge">方劑 ${h.formula_count}</span>
              <span class="prov-badge">醫案 ${h.case_count}</span>
              <span class="prov-badge">專病 ${h.disease_count}</span>
            </div>
          </div>
        </div>
        ${h.variants && h.variants.length ? `<div class="comp-strip"><span class="comp-strip-label">施師常用炮製／名稱：</span>${h.variants.slice(0, 7).map((v) => `<span class="prov-badge">${esc(v)}</span>`).join(" ")}</div>` : ""}
        ${h.common_dosages && h.common_dosages.length ? `<div class="dose-box"><strong>⚖ 常用劑量：</strong>${esc(h.common_dosages.slice(0, 3).join("；"))}</div>` : ""}
        ${h.top_co_herbs && h.top_co_herbs.length ? `<div class="tags-row"><span style="font-size:12px;color:var(--ink-500);">高頻配伍：</span>${h.top_co_herbs.slice(0, 6).map((c) => `<button class="herb-chip" data-herb="${esc(c.herb)}">${esc(c.herb)}(${c.count})</button>`).join("")}</div>` : ""}
        ${h.single_action ? `<p class="card-desc">${esc(h.single_action.slice(0, 130))}……</p>` : ""}
        <div class="card-foot">
          <span>點選查看跨三書所有對藥、方劑與醫案</span>
          <button class="btn-read-more" data-herb="${esc(h.name)}">開啟藥物全檔 →</button>
        </div>
      </article>
    `;
  }

  // -------------------------------------------------------------------------
  // Main Tab Views
  // -------------------------------------------------------------------------

  function renderCurrentView() {
    const viewRoot = document.getElementById("viewRoot");
    const filterBar = document.getElementById("filterBar");
    const synBanner = document.getElementById("synonymBanner");
    const resultMeta = document.getElementById("resultMeta");

    const terms = getActiveTerms();
    const termGroups = terms.map(expandToken);

    // Update search clear button & chips UI
    document.getElementById("btnClearSearch").classList.toggle("hidden", !terms.length && !STATE.rawInput);
    renderActiveQueryChips();

    // Synonym expansion notice
    const expandedNotes = [];
    terms.forEach((t, idx) => {
      const grp = termGroups[idx];
      if (grp.length > 1) {
        expandedNotes.push(`「${t}」→ 自動關聯：${grp.slice(1, 7).join("、")}${grp.length > 7 ? "等" : ""}`);
      }
    });
    if (expandedNotes.length && STATE.tab !== "audit" && STATE.tab !== "books") {
      synBanner.innerHTML = `<strong>🔎 同義詞／俗稱雙向擴展：</strong>${esc(expandedNotes.join(" ｜ "))}`;
      synBanner.classList.remove("hidden");
    } else {
      synBanner.classList.add("hidden");
    }

    // Route by active tab
    filterBar.classList.add("hidden");
    filterBar.innerHTML = "";
    resultMeta.classList.add("hidden");

    if (STATE.tab === "search") {
      renderSearchView(viewRoot, resultMeta, terms, termGroups);
    } else if (STATE.tab === "pairs") {
      renderPairsView(viewRoot, filterBar, resultMeta, terms, termGroups);
    } else if (STATE.tab === "formulas") {
      renderFormulasView(viewRoot, resultMeta, terms, termGroups);
    } else if (STATE.tab === "diseases") {
      renderDiseasesView(viewRoot, filterBar, resultMeta, terms, termGroups);
    } else if (STATE.tab === "cases") {
      renderCasesView(viewRoot, filterBar, resultMeta, terms, termGroups);
    } else if (STATE.tab === "herbs") {
      renderHerbsView(viewRoot, filterBar, resultMeta, terms);
    } else if (STATE.tab === "scenarios") {
      renderScenariosView(viewRoot, filterBar, terms, termGroups);
    } else if (STATE.tab === "books") {
      renderBooksView(viewRoot, terms);
    } else if (STATE.tab === "audit") {
      renderAuditView(viewRoot);
    }
  }

  function renderSearchView(viewRoot, resultMeta, terms, termGroups) {
    if (!terms.length) {
      // Clinical Home Dashboard!
      const s = DB.stats;
      const topSyms = DB.symptoms_index.slice(0, 26);
      const topPats = DB.patterns_index.slice(0, 18);
      const featuredPairs = DB.pairs.slice(0, 4);
      const featuredFormulas = DB.formulas.slice(0, 4);
      viewRoot.innerHTML = `
        <div class="hero-stats">
          <div class="stat-card" data-jump-tab="pairs">
            <div class="stat-num">${s.herb_pairs_total}</div>
            <div class="stat-lbl">施今墨對藥（含配伍補遺）</div>
          </div>
          <div class="stat-card" data-jump-tab="formulas">
            <div class="stat-num">${s.formulas_total}</div>
            <div class="stat-lbl">古方今用・成藥丸散・驗方</div>
          </div>
          <div class="stat-card" data-jump-tab="diseases">
            <div class="stat-num">${s.diseases_total}</div>
            <div class="stat-lbl">專病論治系統方案</div>
          </div>
          <div class="stat-card" data-jump-tab="cases">
            <div class="stat-num">${s.cases_total}</div>
            <div class="stat-lbl">完整臨床醫案（含二三診）</div>
          </div>
          <div class="stat-card" data-jump-tab="herbs">
            <div class="stat-num">${s.herbs_indexed}</div>
            <div class="stat-lbl">跨書單味藥物索引</div>
          </div>
        </div>

        <h2 class="section-heading">
          <span>從症狀反查治療方案（點選可多症狀組合查詢）</span>
          <small style="font-family:var(--font-sans);font-size:12px;color:var(--ink-500);">共索引 ${s.symptoms_indexed} 項症狀</small>
        </h2>
        <div class="tags-row" style="margin-bottom:16px;">
          ${topSyms.map((x) => `<button class="tag-btn" data-add-chip="${esc(x.name)}">${esc(x.name)} <small>(${x.count})</small></button>`).join("")}
        </div>

        <h2 class="section-heading">
          <span>從辨證分型與病機查詢</span>
          <small style="font-family:var(--font-sans);font-size:12px;color:var(--ink-500);">共索引 ${s.patterns_indexed} 種證型</small>
        </h2>
        <div class="tags-row" style="margin-bottom:18px;">
          ${topPats.map((x) => `<button class="tag-btn tag-pat" data-add-chip="${esc(x.name)}">${esc(x.name)} <small>(${x.count})</small></button>`).join("")}
        </div>

        <h2 class="section-heading">
          <span>經典對藥精選</span>
          <button class="btn-read-more" data-jump-tab="pairs">瀏覽全部 ${s.herb_pairs_total} 組對藥 →</button>
        </h2>
        <div class="cards-grid">${featuredPairs.map((p) => renderPairCard(p, [])).join("")}</div>

        <h2 class="section-heading">
          <span>施師古方今用與經驗名方</span>
          <button class="btn-read-more" data-jump-tab="formulas">瀏覽全部 ${s.formulas_total} 首方劑 →</button>
        </h2>
        <div class="cards-grid">${featuredFormulas.map((f) => renderFormulaCard(f, [])).join("")}</div>
      `;
      return;
    }

    // Active Multi-Symptom / Cross-Entity Search!
    const matchedHerbs = DB.herbs.filter((h) => {
      return termGroups.every((vg) => vg.some((v) => h.name.includes(v) || (h.variants && h.variants.some((vv) => vv.includes(v)))));
    }).slice(0, 6);

    const matchedPairs = DB.pairs.map((p) => ({ item: p, sc: scoreItem(p, termGroups) })).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc);
    const matchedFormulas = DB.formulas.map((f) => ({ item: f, sc: scoreItem(f, termGroups) })).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc);
    const matchedDiseases = DB.diseases.map((d) => ({ item: d, sc: scoreItem(d, termGroups) })).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc);
    const matchedCases = DB.cases.map((c) => ({ item: c, sc: scoreItem(c, termGroups) })).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc);

    const total = matchedHerbs.length + matchedPairs.length + matchedFormulas.length + matchedDiseases.length + matchedCases.length;
    resultMeta.innerHTML = `<span>組合查詢「<strong>${esc(terms.join(" + "))}</strong>」共找到 <strong>${total}</strong> 筆相關資料（單藥 ${matchedHerbs.length}｜對藥 ${matchedPairs.length}｜方劑 ${matchedFormulas.length}｜專病 ${matchedDiseases.length}｜醫案 ${matchedCases.length}）</span>`;
    resultMeta.classList.remove("hidden");

    if (total === 0) {
      viewRoot.innerHTML = `
        <div class="empty-state">
          <p>找不到同時符合「<strong>${esc(terms.join(" + "))}</strong>」的治療方案。</p>
          <p style="font-size:13px;">建議減少其中一個條件，或改以單一核心症狀／中醫證名搜尋。</p>
        </div>`;
      return;
    }

    let html = "";
    if (matchedHerbs.length) {
      html += `<h2 class="section-heading"><span>單味藥物全檔（${matchedHerbs.length}）</span></h2>
        <div class="cards-grid">${matchedHerbs.map((h) => renderHerbCard(h, terms)).join("")}</div>`;
    }
    if (matchedPairs.length) {
      html += `<h2 class="section-heading"><span>符合之施今墨對藥（${matchedPairs.length}）</span>
        ${matchedPairs.length > 8 ? `<button class="btn-read-more" data-jump-tab="pairs">查看全部 ${matchedPairs.length} 組 →</button>` : ""}</h2>
        <div class="cards-grid">${matchedPairs.slice(0, 8).map((x) => renderPairCard(x.item, terms)).join("")}</div>`;
    }
    if (matchedFormulas.length) {
      html += `<h2 class="section-heading"><span>符合之方劑與成藥（${matchedFormulas.length}）</span></h2>
        <div class="cards-grid">${matchedFormulas.slice(0, 8).map((x) => renderFormulaCard(x.item, terms)).join("")}</div>`;
    }
    if (matchedDiseases.length) {
      html += `<h2 class="section-heading"><span>符合之專病論治（${matchedDiseases.length}）</span></h2>
        <div class="cards-grid">${matchedDiseases.slice(0, 6).map((x) => renderDiseaseCard(x.item, terms)).join("")}</div>`;
    }
    if (matchedCases.length) {
      html += `<h2 class="section-heading"><span>符合之臨床醫案（${matchedCases.length}）</span>
        ${matchedCases.length > 8 ? `<button class="btn-read-more" data-jump-tab="cases">查看全部 ${matchedCases.length} 案 →</button>` : ""}</h2>
        <div class="cards-grid">${matchedCases.slice(0, 8).map((x) => renderCaseCard(x.item, terms)).join("")}</div>`;
    }
    viewRoot.innerHTML = html;
  }

  function renderPairsView(viewRoot, filterBar, resultMeta, terms, termGroups) {
    // Build chapter options
    const chapters = Array.from(new Set(DB.pairs.map((p) => p.category)));
    filterBar.innerHTML = `
      <label style="font-size:13px;font-weight:600;color:var(--green-900);">章節分類：</label>
      <select id="selPairChapter">
        <option value="all">全部 24 章 + 配伍補遺（${DB.pairs.length} 組）</option>
        ${chapters.map((ch) => `<option value="${esc(ch)}" ${STATE.pairChapter === ch ? "selected" : ""}>${esc(ch)}</option>`).join("")}
      </select>
      <button class="filter-pill ${STATE.pairSource === "all" ? "active" : ""}" data-pair-src="all">全部來源</button>
      <button class="filter-pill ${STATE.pairSource === "book3" ? "active" : ""}" data-pair-src="book3">《施今墨對藥》</button>
      <button class="filter-pill ${STATE.pairSource === "book1" ? "active" : ""}" data-pair-src="book1">《用藥配伍補遺》</button>
    `;
    filterBar.classList.remove("hidden");

    let list = DB.pairs.filter((p) => {
      if (STATE.pairChapter !== "all" && p.category !== STATE.pairChapter) return false;
      if (STATE.pairSource !== "all" && p.source.book_id !== STATE.pairSource) return false;
      return true;
    });
    if (termGroups.length) {
      list = list.map((p) => ({ item: p, sc: scoreItem(p, termGroups) })).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc).map((x) => x.item);
    }

    resultMeta.innerHTML = `<span>顯示 <strong>${Math.min(STATE.shownCount, list.length)}</strong> / 共 <strong>${list.length}</strong> 組施今墨對藥</span>`;
    resultMeta.classList.remove("hidden");

    if (!list.length) {
      viewRoot.innerHTML = `<div class="empty-state">查無符合條件之對藥。</div>`;
      return;
    }
    const slice = list.slice(0, STATE.shownCount);
    viewRoot.innerHTML = `
      <div class="cards-grid">${slice.map((p) => renderPairCard(p, terms)).join("")}</div>
      ${list.length > STATE.shownCount ? `<div class="load-more-wrap"><button class="btn-primary" id="btnLoadMore">載入更多（剩餘 ${list.length - STATE.shownCount} 筆）</button></div>` : ""}
    `;
  }

  function renderFormulasView(viewRoot, resultMeta, terms, termGroups) {
    let list = DB.formulas;
    if (termGroups.length) {
      list = list.map((f) => ({ item: f, sc: scoreItem(f, termGroups) })).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc).map((x) => x.item);
    }
    resultMeta.innerHTML = `<span>共 <strong>${list.length}</strong> 首方劑與成藥（古方今用均明確區分「原著施師發揮」與「外部補充標準基準方」）</span>`;
    resultMeta.classList.remove("hidden");
    viewRoot.innerHTML = list.length
      ? `<div class="cards-grid">${list.map((f) => renderFormulaCard(f, terms)).join("")}</div>`
      : `<div class="empty-state">查無符合條件之方劑。</div>`;
  }

  function renderDiseasesView(viewRoot, filterBar, resultMeta, terms, termGroups) {
    const depts = Array.from(new Set(DB.diseases.map((d) => d.department)));
    filterBar.innerHTML = `
      <label style="font-size:13px;font-weight:600;color:var(--green-900);">科別系統：</label>
      <button class="filter-pill ${STATE.diseaseDept === "all" ? "active" : ""}" data-dis-dept="all">全部 (${DB.diseases.length})</button>
      ${depts.map((dp) => `<button class="filter-pill ${STATE.diseaseDept === dp ? "active" : ""}" data-dis-dept="${esc(dp)}">${esc(dp)}</button>`).join("")}
    `;
    filterBar.classList.remove("hidden");

    let list = DB.diseases.filter((d) => STATE.diseaseDept === "all" || d.department === STATE.diseaseDept);
    if (termGroups.length) {
      list = list.map((d) => ({ item: d, sc: scoreItem(d, termGroups) })).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc).map((x) => x.item);
    }
    resultMeta.innerHTML = `<span>共 <strong>${list.length}</strong> 項專病論治方案（均取自《中醫臨床家施今墨》）</span>`;
    resultMeta.classList.remove("hidden");
    viewRoot.innerHTML = list.length
      ? `<div class="cards-grid">${list.map((d) => renderDiseaseCard(d, terms)).join("")}</div>`
      : `<div class="empty-state">查無符合條件之專病。</div>`;
  }

  function renderCasesView(viewRoot, filterBar, resultMeta, terms, termGroups) {
    const depts = Array.from(new Set(DB.cases.map((c) => c.department)));
    filterBar.innerHTML = `
      <label style="font-size:13px;font-weight:600;color:var(--green-900);">疾病科別：</label>
      <select id="selCaseDept">
        <option value="all">全部醫案（${DB.cases.length} 案）</option>
        ${depts.map((dp) => `<option value="${esc(dp)}" ${STATE.caseDept === dp ? "selected" : ""}>${esc(dp)}</option>`).join("")}
      </select>
    `;
    filterBar.classList.remove("hidden");

    let list = DB.cases.filter((c) => STATE.caseDept === "all" || c.department === STATE.caseDept);
    if (termGroups.length) {
      list = list.map((c) => ({ item: c, sc: scoreItem(c, termGroups) })).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc).map((x) => x.item);
    }
    resultMeta.innerHTML = `<span>顯示 <strong>${Math.min(STATE.shownCount, list.length)}</strong> / 共 <strong>${list.length}</strong> 則施今墨臨床醫案（個資均已去識別化）</span>`;
    resultMeta.classList.remove("hidden");

    if (!list.length) {
      viewRoot.innerHTML = `<div class="empty-state">查無符合條件之醫案。</div>`;
      return;
    }
    const slice = list.slice(0, STATE.shownCount);
    viewRoot.innerHTML = `
      <div class="cards-grid">${slice.map((c) => renderCaseCard(c, terms)).join("")}</div>
      ${list.length > STATE.shownCount ? `<div class="load-more-wrap"><button class="btn-primary" id="btnLoadMore">載入更多醫案（剩餘 ${list.length - STATE.shownCount} 則）</button></div>` : ""}
    `;
  }

  function renderHerbsView(viewRoot, filterBar, resultMeta, terms) {
    let list = DB.herbs;
    if (terms.length) {
      const tgs = terms.map(expandToken);
      list = list.filter((h) => tgs.every((vg) => vg.some((v) =>
        h.name.includes(v) ||
        (h.variants && h.variants.some((x) => x.includes(v))) ||
        (h.single_action && h.single_action.includes(v)) ||
        (h.top_symptoms && h.top_symptoms.some((x) => x.includes(v)))
      )));
    }
    resultMeta.innerHTML = `<span>顯示 <strong>${Math.min(STATE.shownCount, list.length)}</strong> / 共 <strong>${list.length}</strong> 味跨書索引中藥（依臨床高頻排序）</span>`;
    resultMeta.classList.remove("hidden");

    if (!list.length) {
      viewRoot.innerHTML = `<div class="empty-state">查無符合條件之藥物。</div>`;
      return;
    }
    const slice = list.slice(0, STATE.shownCount);
    viewRoot.innerHTML = `
      <div class="cards-grid grid-3">${slice.map((h) => renderHerbCard(h, terms)).join("")}</div>
      ${list.length > STATE.shownCount ? `<div class="load-more-wrap"><button class="btn-primary" id="btnLoadMore">載入更多藥物（剩餘 ${list.length - STATE.shownCount} 味）</button></div>` : ""}
    `;
  }

  function renderScenariosView(viewRoot, filterBar, terms, termGroups) {
    filterBar.innerHTML = `
      <button class="filter-pill ${STATE.scenarioId === "all" ? "active" : ""}" data-sc="all">全部特殊情境</button>
      ${DB.scenarios.map((sc) => `<button class="filter-pill ${STATE.scenarioId === sc.id ? "active" : ""}" data-sc="${esc(sc.id)}">${esc(sc.tag)} (${sc.item_refs.length})</button>`).join("")}
    `;
    filterBar.classList.remove("hidden");

    const scList = STATE.scenarioId === "all" ? DB.scenarios : DB.scenarios.filter((s) => s.id === STATE.scenarioId);
    const patsHtml = `
      <div class="detail-block" style="margin-top:0;">
        <h3 class="detail-block-title">🧭 辨證分型與病機速查（點擊任一證型直接交叉篩選全庫方案）</h3>
        <div class="tags-row">
          ${DB.patterns_index.map((p) => `<button class="tag-btn tag-pat" data-add-chip="${esc(p.name)}">${esc(p.name)} (${p.count})</button>`).join("")}
        </div>
      </div>
    `;

    const scHtml = scList.map((sc) => {
      const refs = sc.item_refs.filter((r) => !terms.length || terms.every((t) => (r.title + r.snippet).includes(t)));
      return `
        <div class="detail-block">
          <h3 class="detail-block-title">
            <span class="kind-badge ${sc.id === "sc_contra" ? "prov-warn" : "kind-pair"}">${esc(sc.tag)}</span>
            ${esc(sc.title)}（${refs.length} 筆）
          </h3>
          <p class="card-desc" style="margin-bottom:10px;">${esc(sc.description)}</p>
          <div class="cards-grid">
            ${refs.slice(0, STATE.scenarioId === "all" ? 8 : 60).map((r) => `
              <div class="${sc.id === "sc_contra" ? "warn-box" : "mod-box"}" style="cursor:pointer;" data-open="${esc(r.id)}">
                <strong>${esc(r.title)}</strong>
                <div style="font-size:12.5px;margin-top:3px;color:var(--ink-700);">${esc(r.snippet)}</div>
              </div>
            `).join("")}
          </div>
          ${STATE.scenarioId === "all" && refs.length > 8 ? `<div style="margin-top:10px;"><button class="btn-read-more" data-sc="${esc(sc.id)}">展開全部 ${refs.length} 筆 →</button></div>` : ""}
        </div>
      `;
    }).join("");

    viewRoot.innerHTML = patsHtml + scHtml;
  }

  function renderBooksView(viewRoot, terms) {
    const booksHtml = DB.books_meta.map((b) => `
      <article class="card">
        <div class="card-top">
          <div class="card-title-wrap">
            <h3 class="card-title">《${esc(b.title)}》</h3>
            <div class="card-sub-meta">
              <span class="kind-badge kind-essay">${esc(b.authors)}</span>
              <span class="prov-badge">共 ${b.page_count} 頁</span>
              <span class="prov-badge">完整 OCR 校正收錄</span>
            </div>
          </div>
        </div>
        <p class="card-desc">${esc(b.summary)}</p>
        <div class="card-foot">
          <span>原始檔案：${esc(b.source_file)}</span>
          ${DB.local_pages ? `<button class="btn-read-more" data-open-page="${esc(b.book_id)}:1">開啟本機校正全文閱讀器 →</button>` : `<span class="prov-badge">全文逐字稿留存本機離線版</span>`}
        </div>
      </article>
    `).join("");

    const filteredEssays = DB.essays.filter((e) => !terms.length || terms.every((t) => e._blob.includes(t)));
    const essaysHtml = filteredEssays.map((e) => `
      <article class="card">
        <div class="card-top">
          <div class="card-title-wrap">
            <h3 class="card-title" data-open="${esc(e.id)}">${highlightText(e.title, terms)}</h3>
            <div class="card-sub-meta">
              <span class="kind-badge kind-essay">原書總論／漫話</span>
              <span class="prov-badge">${esc(e.department || e.chapter || "")}</span>
            </div>
          </div>
          <button class="mini-btn ${isFav(e.id) ? "active" : ""}" data-fav="${esc(e.id)}">${isFav(e.id) ? "★" : "☆"}</button>
        </div>
        <p class="card-desc">${highlightText((e.summary || e.content || "").slice(0, 180), terms)}</p>
        <div class="card-foot">
          <span>${esc(sourceString(e.source))}</span>
          <button class="btn-read-more" data-open="${esc(e.id)}">閱讀全文 →</button>
        </div>
      </article>
    `).join("");

    viewRoot.innerHTML = `
      <h2 class="section-heading"><span>收錄三本施今墨原著專書（合計 1,245 頁）</span></h2>
      <div class="cards-grid">${booksHtml}</div>
      <h2 class="section-heading"><span>系統證治總論與診餘漫話（${filteredEssays.length} 篇）</span></h2>
      <div class="cards-grid">${essaysHtml}</div>
    `;
  }

  function renderAuditView(viewRoot) {
    const s = DB.stats;
    const vl = DB.verify_list;
    viewRoot.innerHTML = `
      <div class="detail-block" style="margin-top:0;">
        <h3 class="detail-block-title">📊 資料完整性統計與來源透明聲明</h3>
        <p class="detail-text">${esc(s.note_media)}</p>
        <div class="hero-stats" style="margin-top:12px;">
          <div class="stat-card"><div class="stat-num">${s.total_pdf_pages}</div><div class="stat-lbl">已辨識校正總頁數（100%）</div></div>
          <div class="stat-card"><div class="stat-num">${s.herb_pairs_total}</div><div class="stat-lbl">對藥總數（對藥 ${s.herb_pairs_book3} + 補遺 ${s.herb_pairs_book1_supplement}）</div></div>
          <div class="stat-card"><div class="stat-num">${s.formulas_total}</div><div class="stat-lbl">方劑與成藥研究</div></div>
          <div class="stat-card"><div class="stat-num">${s.diseases_total}</div><div class="stat-lbl">專病論治方案</div></div>
          <div class="stat-card"><div class="stat-num">${s.cases_total}</div><div class="stat-lbl">臨床醫案（已去識別化）</div></div>
        </div>
        <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;">
          <span class="prov-badge">原著原意：忠實保留三書施今墨臨證論述、處方與經驗</span>
          <span class="prov-badge prov-ext">外部補充：台灣衛福部基準方／原典基礎方組成參考</span>
          <span class="prov-badge prov-warn">待核對：掃描件 OCR 存疑字元（不自行臆測）</span>
        </div>
      </div>

      <div class="detail-block">
        <h3 class="detail-block-title">⚠ 條目層級待核對清單（${vl.entity_flags.length} 筆）</h3>
        <div class="compare-scroll">
          <table class="data-table">
            <thead><tr><th>類型</th><th>項目名稱</th><th>原書出處</th><th>待核原因</th><th>操作</th></tr></thead>
            <tbody>
              ${vl.entity_flags.map((e) => `
                <tr>
                  <td>${esc(e.type)}</td>
                  <td><strong>${esc(e.title)}</strong></td>
                  <td>《${esc(e.book_title)}》PDF p.${e.pdf_page}</td>
                  <td>${esc(e.reason)}</td>
                  <td><button class="btn-read-more" data-open="${esc(e.id)}">查看條目</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="detail-block">
        <h3 class="detail-block-title">🔍 全書 OCR 字元級待核對清單（${vl.ocr_flags.length} 處）</h3>
        <div class="compare-scroll">
          <table class="data-table">
            <thead><tr><th>原書</th><th>PDF 頁碼</th><th>異常類型</th><th>片段</th><th>上下文</th></tr></thead>
            <tbody>
              ${vl.ocr_flags.map((f) => `
                <tr>
                  <td>《${esc(f.book_title)}》</td>
                  <td>p.${f.pdf_page}${f.book_page ? `（書 p.${f.book_page}）` : ""}</td>
                  <td><span class="prov-badge prov-warn">${esc(f.category)}</span></td>
                  <td><code>${esc(f.match)}</code></td>
                  <td>${esc(f.context)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------
  // Detail Modal (Full 16-Field Clinical Breakdown + Single Herb Dossier + Local Page Reader)
  // -------------------------------------------------------------------------

  function openDetail(id, pushStack = true) {
    const item = DB.byId.get(id);
    if (!item) return;
    if (pushStack) STATE.detailStack.push({ type: "item", id });
    recordHistory({ type: "item", id, label: item.name || item.title });

    const overlay = document.getElementById("detailOverlay");
    const badge = document.getElementById("detailKindBadge");
    const body = document.getElementById("detailBody");
    const btnBack = document.getElementById("btnDetailBack");
    const btnFav = document.getElementById("btnDetailFav");
    const btnCmp = document.getElementById("btnDetailCompare");

    btnBack.classList.toggle("hidden", STATE.detailStack.length <= 1);
    btnFav.dataset.id = id;
    btnFav.textContent = isFav(id) ? "★ 已收藏" : "☆ 收藏";
    btnFav.classList.toggle("active", isFav(id));
    btnFav.classList.remove("hidden");

    const canCompare = item._kind === "pair" || item._kind === "formula";
    btnCmp.classList.toggle("hidden", !canCompare);
    if (canCompare) {
      btnCmp.dataset.id = id;
      btnCmp.textContent = isCompared(id) ? "⚖️ 已在比較中" : "⚖️ 加入比較";
      btnCmp.classList.toggle("active", isCompared(id));
    }

    if (item._kind === "pair") {
      badge.className = "kind-badge kind-pair";
      badge.textContent = "施今墨對藥";
      body.innerHTML = buildPairDetailHtml(item);
    } else if (item._kind === "formula") {
      badge.className = "kind-badge kind-formula";
      badge.textContent = item.formula_type;
      body.innerHTML = buildFormulaDetailHtml(item);
    } else if (item._kind === "disease") {
      badge.className = "kind-badge kind-disease";
      badge.textContent = `專病論治・${item.department}`;
      body.innerHTML = buildDiseaseDetailHtml(item);
    } else if (item._kind === "case") {
      badge.className = "kind-badge kind-case";
      badge.textContent = `臨床醫案・${item.department}`;
      body.innerHTML = buildCaseDetailHtml(item);
    } else if (item._kind === "essay") {
      badge.className = "kind-badge kind-essay";
      badge.textContent = "原書總論／漫話";
      body.innerHTML = buildEssayDetailHtml(item);
    }

    overlay.classList.remove("hidden");
    body.scrollTop = 0;
  }

  function buildSourceBlock(src) {
    if (!src) return "";
    const pageBtn = DB.local_pages
      ? `<button class="btn-outline-sm" style="margin-top:8px;" data-open-page="${esc(src.book_id)}:${src.pdf_page}">📖 查看本機原書校正掃描頁文本（PDF p.${src.pdf_page}）</button>`
      : "";
    return `
      <div class="detail-block">
        <h4 class="detail-block-title">📚 16. 原始資料出處</h4>
        <p class="detail-text">${esc(sourceString(src))}</p>
        ${pageBtn}
      </div>
    `;
  }

  function buildPairDetailHtml(p) {
    const similarCards = (p.similar_ids || []).map((sid) => DB.byId.get(sid)).filter(Boolean);
    // Find cases containing ALL herbs of this pair!
    const linkedCases = DB.cases.filter((c) => p.herbs.length >= 2 && p.herbs.every((h) => c.herbs.includes(h))).slice(0, 6);

    return `
      <h2 class="detail-h1" id="detailTitle">${esc(p.name)}</h2>
      <div class="card-sub-meta" style="margin-bottom:10px;">
        <span class="prov-badge">${esc(p.category)}</span>
        <span class="prov-badge">${esc(p.provenance)}</span>
        ${p.needs_verify ? `<span class="prov-badge prov-warn">⚠ 本條目含待核對字元，建議對照原書頁</span>` : ""}
      </div>

      <div class="comp-strip" style="margin-bottom:12px;">
        <span class="comp-strip-label">2. 對藥組成（點擊單藥反查全庫）：</span>
        ${renderHerbChips(p.herbs, 10)}
        ${p.herbs_raw && p.herbs_raw.join("") !== p.herbs.join("") ? `<div style="font-size:12px;color:var(--ink-500);margin-top:4px;">原書寫法：${esc(p.herbs_raw.join("、"))}</div>` : ""}
      </div>

      <div class="dose-box" style="margin-bottom:10px;">
        <strong>9. 實際劑量與常用比例：</strong>
        <div class="detail-text" style="margin-top:4px;">${esc(p.dosage || "原著未記載固定劑量")}</div>
      </div>

      ${p.modifications && p.modifications.length ? `
        <div class="mod-box" style="margin-bottom:10px;">
          <strong>8. 加減用藥與合方配伍：</strong>
          <ul class="detail-list" style="margin-top:4px;">${p.modifications.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
        </div>` : ""}

      ${p.contraindications && p.contraindications.length ? `
        <div class="warn-box" style="margin-bottom:10px;">
          <strong>12. 禁忌、反例與注意事項：</strong>
          <ul class="detail-list" style="margin-top:4px;">${p.contraindications.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>` : `
        <div class="detail-block"><h4 class="detail-block-title">12. 禁忌與注意事項</h4><p class="detail-text">原著本條未單獨列註禁忌（臨床請結合體質寒熱虛實辨證）。</p></div>`}

      <div class="detail-block">
        <h4 class="detail-block-title">3. 伍用功能與配伍機理（功能與主治）</h4>
        <p class="detail-text">${esc(p.combined_action || "原著未記載")}</p>
        ${p.indications && p.indications.length ? `
          <h5 style="margin:10px 0 5px;color:var(--green-800);font-size:13.5px;">主治病證：</h5>
          <ol class="detail-list">${p.indications.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>` : ""}
      </div>

      <div class="detail-block">
        <h4 class="detail-block-title">4 & 5. 適用症狀與辨證要點（點擊可雙向查詢）</h4>
        ${renderTagRow(p.symptoms, p.patterns, 20, 12) || `<p class="detail-text">詳見上方主治與下方經驗。</p>`}
      </div>

      <div class="detail-block">
        <h4 class="detail-block-title">13. 老師的特殊經驗與臨床心得（【經驗】原文）</h4>
        <p class="detail-text">${esc(p.experience || "原著未記載")}</p>
      </div>

      ${p.single_actions ? `
        <div class="detail-block">
          <h4 class="detail-block-title">🌿 單味功用原著解析</h4>
          <p class="detail-text">${esc(p.single_actions)}</p>
        </div>` : ""}

      ${linkedCases.length ? `
        <div class="detail-block">
          <h4 class="detail-block-title">14. 同用此對藥之施今墨臨床醫案（AI 自動跨書關聯・${linkedCases.length} 則）</h4>
          <div class="tags-row">
            ${linkedCases.map((c) => `<button class="tag-btn" data-open="${esc(c.id)}">📋 ${esc(c.title)}</button>`).join("")}
          </div>
        </div>` : ""}

      ${similarCards.length ? `
        <div class="detail-block">
          <h4 class="detail-block-title">15. 相似對藥比較推薦（AI 整理關聯）</h4>
          <div class="tags-row">
            ${similarCards.map((sp) => `
              <button class="tag-btn" data-open="${esc(sp.id)}">🌿 ${esc(sp.name)}</button>
            `).join("")}
            <button class="btn-outline-sm" data-quick-compare="${esc([p.id, ...similarCards.slice(0, 2).map((x) => x.id)].join(","))}">⚖️ 立即並排比較</button>
          </div>
        </div>` : ""}

      ${buildSourceBlock(p.source)}
    `;
  }

  function buildFormulaDetailHtml(f) {
    return `
      <h2 class="detail-h1" id="detailTitle">${esc(f.name)}</h2>
      <div class="card-sub-meta" style="margin-bottom:10px;">
        <span class="prov-badge">${esc(f.classic_source || f.formula_type)}</span>
        <span class="prov-badge">${esc(f.provenance)}</span>
      </div>

      <div class="comp-strip" style="margin-bottom:10px;">
        <span class="comp-strip-label">2. 方劑組成（原著記載）：</span>${esc(f.composition)}
        ${f.herbs && f.herbs.length ? `<div style="margin-top:6px;">${renderHerbChips(f.herbs, 25)}</div>` : ""}
      </div>

      ${f.external_reference ? `
        <div class="ext-box" style="margin-bottom:10px;">
          <strong>📘 外部補充・標準方劑組成參考（${esc(f.external_reference.source)}）：</strong>
          <div style="margin-top:4px;font-weight:700;">${esc(f.external_reference.composition)}</div>
          <div style="font-size:12px;margin-top:3px;opacity:0.9;">${esc(f.external_reference.notes)}</div>
        </div>` : ""}

      <div class="dose-box" style="margin-bottom:10px;">
        <strong>9–11. 劑量、用法與療程時機：</strong>
        <div class="detail-text" style="margin-top:4px;">劑量：${esc(f.dosage || "原著未固定")}
用法：${esc(f.usage || "水煎服")}${f.course ? "\n療程時機：" + esc(f.course) : ""}</div>
      </div>

      ${f.modifications && f.modifications.length ? `
        <div class="mod-box" style="margin-bottom:10px;">
          <strong>8. 施師加減用藥要點：</strong>
          <ul class="detail-list" style="margin-top:4px;">${f.modifications.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
        </div>` : ""}

      ${f.contraindications && f.contraindications.length ? `
        <div class="warn-box" style="margin-bottom:10px;">
          <strong>12. 禁忌與注意事項：</strong>
          <ul class="detail-list" style="margin-top:4px;">${f.contraindications.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>` : ""}

      <div class="detail-block">
        <h4 class="detail-block-title">3. 功能與主治</h4>
        <p class="detail-text">${esc(f.functions)}</p>
        ${f.indications && f.indications.length ? `<ol class="detail-list" style="margin-top:8px;">${f.indications.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>` : ""}
      </div>

      <div class="detail-block">
        <h4 class="detail-block-title">4–7. 適用症狀、辨證要點與病因病機</h4>
        ${renderTagRow(f.symptoms, f.patterns, 20, 12)}
        ${f.pathogenesis ? `<p class="detail-text" style="margin-top:8px;"><strong>病因病機：</strong>${esc(f.pathogenesis)}</p>` : ""}
        ${f.differentiation ? `<p class="detail-text" style="margin-top:6px;"><strong>辨證要點：</strong>${esc(f.differentiation)}</p>` : ""}
        ${f.differential_diagnosis ? `<p class="detail-text" style="margin-top:6px;"><strong>鑑別診斷：</strong>${esc(f.differential_diagnosis)}</p>` : ""}
      </div>

      <div class="detail-block">
        <h4 class="detail-block-title">13. 施今墨臨證發揮與完整原著闡述</h4>
        <p class="detail-text">${esc(f.special_experience)}</p>
      </div>

      ${buildSourceBlock(f.source)}
    `;
  }

  function buildDiseaseDetailHtml(d) {
    const relatedCases = DB.cases.filter((c) => c.title.includes(d.name.slice(0, 2)) || (c.western_diagnosis && d.name.includes(c.western_diagnosis.slice(0, 3)))).slice(0, 8);
    return `
      <h2 class="detail-h1" id="detailTitle">${esc(d.name)}</h2>
      <div class="card-sub-meta" style="margin-bottom:10px;">
        <span class="prov-badge">${esc(d.department)}</span>
        <span class="prov-badge">原著原意</span>
      </div>

      ${d.herbs && d.herbs.length ? `<div class="comp-strip" style="margin-bottom:10px;"><span class="comp-strip-label">本病高頻用藥（點擊反查）：</span>${renderHerbChips(d.herbs, 25)}</div>` : ""}

      <div class="detail-block">
        <h4 class="detail-block-title">💬 施師語錄・病因病機與治則總論</h4>
        <p class="detail-text">${esc(d.shi_quote)}</p>
      </div>

      ${d.contraindications && d.contraindications.length ? `
        <div class="warn-box" style="margin-bottom:10px;">
          <strong>⚠ 臨床禁忌與注意事項：</strong>
          <ul class="detail-list" style="margin-top:4px;">${d.contraindications.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>` : ""}

      <div class="detail-block">
        <h4 class="detail-block-title">🏷 相關症狀與辨證分型</h4>
        ${renderTagRow(d.symptoms, d.patterns, 24, 15)}
      </div>

      ${d.sections && d.sections.length ? d.sections.map((sec) => `
        <div class="detail-block">
          <h4 class="detail-block-title">📌 ${esc(sec.title)}</h4>
          <p class="detail-text">${esc(sec.content)}</p>
        </div>
      `).join("") : `
        <div class="detail-block">
          <h4 class="detail-block-title">📄 專病完整論治原文</h4>
          <p class="detail-text">${esc(d.full_text)}</p>
        </div>
      `}

      ${relatedCases.length ? `
        <div class="detail-block">
          <h4 class="detail-block-title">📋 相關《施今墨臨床經驗集》醫案關聯（${relatedCases.length} 則）</h4>
          <div class="tags-row">${relatedCases.map((c) => `<button class="tag-btn" data-open="${esc(c.id)}">${esc(c.title)}</button>`).join("")}</div>
        </div>` : ""}

      ${buildSourceBlock(d.source)}
    `;
  }

  function buildCaseDetailHtml(c) {
    // Detect which Shi Jinmo herb pairs appear in this case!
    const caseHerbSet = new Set(c.herbs || []);
    const matchedPairs = DB.pairs.filter((p) => p.herbs.length >= 2 && p.herbs.every((h) => caseHerbSet.has(h))).slice(0, 10);

    return `
      <h2 class="detail-h1" id="detailTitle">${esc(c.title)}</h2>
      <div class="card-sub-meta" style="margin-bottom:10px;">
        <span class="prov-badge">${esc(c.major_group)}・${esc(c.department)}</span>
        ${c.patient ? `<span class="prov-badge">患者：${esc(c.patient)}</span>` : ""}
        ${c.western_diagnosis ? `<span class="prov-badge prov-ext">西醫診斷：${esc(c.western_diagnosis)}</span>` : ""}
        <span class="prov-badge">${esc(c.provenance)}</span>
        ${c.needs_verify ? `<span class="prov-badge prov-warn">⚠ 處方劑量含待核對字元</span>` : ""}
      </div>

      <div class="comp-strip" style="margin-bottom:10px;">
        <span class="comp-strip-label">初診處方與劑量（點擊單藥反查全庫）：</span>
        ${c.herbs_parsed && c.herbs_parsed.length
          ? `<div class="rx-grid">${c.herbs_parsed.map((h) => `<button class="rx-pill" data-herb="${esc(h.herb)}"><strong>${esc(h.raw)}</strong><span>${esc(h.dosage)}</span></button>`).join("")}</div>`
          : `<div class="detail-text" style="margin-top:4px;">${esc(c.prescription_raw || "詳見病案全文")}</div>`}
        ${c.prescription_raw ? `<details style="margin-top:8px;font-size:12.5px;color:var(--ink-500);"><summary>檢視原書處方原文</summary><div style="margin-top:4px;color:var(--ink-900);">${esc(c.prescription_raw)}</div></details>` : ""}
      </div>

      ${matchedPairs.length ? `
        <div class="mod-box" style="margin-bottom:10px;">
          <strong>🌿 本案隱含之施今墨對藥（AI 自動識別・點擊檢視配伍心法）：</strong>
          <div class="tags-row" style="margin-top:6px;">
            ${matchedPairs.map((p) => `<button class="tag-btn" data-open="${esc(p.id)}">🌿 ${esc(p.name)}</button>`).join("")}
          </div>
        </div>` : ""}

      <div class="detail-block">
        <h4 class="detail-block-title">🩺 初診病情與舌脈</h4>
        <p class="detail-text">${esc(c.chief_narrative)}</p>
        ${c.tongue_pulse ? `<div class="dose-box" style="margin-top:8px;"><strong>舌脈關鍵：</strong>${esc(c.tongue_pulse)}</div>` : ""}
      </div>

      ${c.differentiation ? `
        <div class="detail-block">
          <h4 class="detail-block-title">🧭 辨證立法</h4>
          <p class="detail-text">${esc(c.differentiation)}</p>
        </div>` : ""}

      ${c.follow_ups && c.follow_ups.length ? `
        <div class="detail-block">
          <h4 class="detail-block-title">🔄 複診轉歸與加減處方（共 ${c.follow_ups.length} 次複診／丸方）</h4>
          ${c.follow_ups.map((fu) => `<div class="mod-box" style="margin-bottom:8px;"><p class="detail-text">${esc(fu)}</p></div>`).join("")}
        </div>` : ""}

      ${c.commentary ? `
        <div class="detail-block">
          <h4 class="detail-block-title">💡 按語與施師臨床心得</h4>
          <p class="detail-text">${esc(c.commentary)}</p>
        </div>` : ""}

      ${c.contraindications && c.contraindications.length ? `
        <div class="warn-box" style="margin-bottom:10px;">
          <strong>⚠ 本案禁忌與警示：</strong>
          <ul class="detail-list" style="margin-top:4px;">${c.contraindications.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>` : ""}

      <div class="detail-block">
        <h4 class="detail-block-title">🏷 症狀與辨證標籤</h4>
        ${renderTagRow(c.symptoms, c.patterns, 20, 12)}
      </div>

      ${buildSourceBlock(c.source)}
    `;
  }

  function buildEssayDetailHtml(e) {
    return `
      <h2 class="detail-h1" id="detailTitle">${esc(e.title)}</h2>
      <div class="card-sub-meta" style="margin-bottom:10px;">
        <span class="prov-badge">${esc(e.department || e.chapter || "")}</span>
        <span class="prov-badge">原著原意</span>
      </div>
      <div class="detail-block">
        <h4 class="detail-block-title">📖 全文內容</h4>
        <p class="detail-text">${esc(e.content)}</p>
      </div>
      ${buildSourceBlock(e.source)}
    `;
  }

  // Single-Herb Clinical Dossier Modal!
  function openHerbDossier(herbName, pushStack = true) {
    const h = DB.herbByName.get(herbName) || DB.herbByName.get(normalizeQuery(herbName));
    if (!h) {
      // Fallback: search for the herb string
      addQueryChip(herbName);
      switchTab("search");
      closeDetail();
      return;
    }
    if (pushStack) STATE.detailStack.push({ type: "herb", name: h.name });
    recordHistory({ type: "herb", id: h.name, label: `單味藥：${h.name}` });

    const overlay = document.getElementById("detailOverlay");
    const badge = document.getElementById("detailKindBadge");
    const body = document.getElementById("detailBody");
    document.getElementById("btnDetailBack").classList.toggle("hidden", STATE.detailStack.length <= 1);
    document.getElementById("btnDetailFav").classList.add("hidden");
    document.getElementById("btnDetailCompare").classList.add("hidden");

    badge.className = "kind-badge kind-herb";
    badge.textContent = "單味藥跨書全檔";

    const pairs = h.pair_ids.map((id) => DB.byId.get(id)).filter(Boolean);
    const formulas = h.formula_ids.map((id) => DB.byId.get(id)).filter(Boolean);
    const diseases = h.disease_ids.map((id) => DB.byId.get(id)).filter(Boolean);
    const cases = h.case_ids.map((id) => DB.byId.get(id)).filter(Boolean);

    body.innerHTML = `
      <h2 class="detail-h1" id="detailTitle">${esc(h.name)}</h2>
      <div class="card-sub-meta" style="margin-bottom:12px;">
        <span class="prov-badge">相關對藥 ${pairs.length} 組</span>
        <span class="prov-badge">相關方劑 ${formulas.length} 首</span>
        <span class="prov-badge">相關專病 ${diseases.length} 病</span>
        <span class="prov-badge">相關醫案 ${cases.length} 則</span>
      </div>

      ${h.variants && h.variants.length ? `
        <div class="comp-strip" style="margin-bottom:10px;">
          <span class="comp-strip-label">施師常用炮製品種與寫法：</span>
          ${h.variants.map((v) => `<span class="prov-badge">${esc(v)}</span>`).join(" ")}
        </div>` : ""}

      ${h.common_dosages && h.common_dosages.length ? `
        <div class="dose-box" style="margin-bottom:10px;">
          <strong>⚖ 施師常用劑量彙整：</strong>
          <div style="margin-top:4px;">${esc(h.common_dosages.join(" ｜ "))}</div>
        </div>` : ""}

      ${h.special_notes && h.special_notes.length ? `
        <div class="warn-box" style="margin-bottom:10px;">
          <strong>⚠ 禁忌與特殊注意事項：</strong>
          <ul class="detail-list" style="margin-top:4px;">${h.special_notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
        </div>` : ""}

      ${h.single_action ? `
        <div class="detail-block">
          <h4 class="detail-block-title">🌿 原著單味功用</h4>
          <p class="detail-text">${esc(h.single_action)}</p>
        </div>` : ""}

      ${h.top_co_herbs && h.top_co_herbs.length ? `
        <div class="detail-block">
          <h4 class="detail-block-title">🔗 施師最常配對藥物</h4>
          <div class="tags-row">
            ${h.top_co_herbs.map((c) => `<button class="herb-chip" data-herb="${esc(c.herb)}">${esc(c.herb)}（合用 ${c.count} 次）</button>`).join("")}
          </div>
        </div>` : ""}

      ${pairs.length ? `
        <div class="detail-block">
          <h4 class="detail-block-title">🌿 含「${esc(h.name)}」之施今墨對藥（${pairs.length} 組）</h4>
          <div class="cards-grid">
            ${pairs.map((p) => `
              <div class="mod-box" style="cursor:pointer;" data-open="${esc(p.id)}">
                <strong>${esc(p.name)}</strong> <span class="prov-badge">${esc(p.category)}</span>
                <div style="font-size:12.5px;margin-top:3px;color:var(--ink-700);">${esc((p.combined_action || p.indications_text || "").slice(0, 85))}</div>
              </div>
            `).join("")}
          </div>
        </div>` : ""}

      ${formulas.length ? `
        <div class="detail-block">
          <h4 class="detail-block-title">📜 含「${esc(h.name)}」之方劑與成藥（${formulas.length} 首）</h4>
          <div class="tags-row">
            ${formulas.map((f) => `<button class="tag-btn" data-open="${esc(f.id)}">📜 ${esc(f.name)}</button>`).join("")}
          </div>
        </div>` : ""}

      ${diseases.length ? `
        <div class="detail-block">
          <h4 class="detail-block-title">🩺 常用此藥之專病論治（${diseases.length} 病）</h4>
          <div class="tags-row">
            ${diseases.map((d) => `<button class="tag-btn" data-open="${esc(d.id)}">🩺 ${esc(d.name)}</button>`).join("")}
          </div>
        </div>` : ""}

      ${cases.length ? `
        <div class="detail-block">
          <h4 class="detail-block-title">📋 施今墨醫案實際處方紀錄（共 ${cases.length} 案，顯示前 24 案）</h4>
          <div class="tags-row">
            ${cases.slice(0, 24).map((c) => `<button class="tag-btn" data-open="${esc(c.id)}">📋 ${esc(c.title)}</button>`).join("")}
          </div>
        </div>` : ""}
    `;
    overlay.classList.remove("hidden");
    body.scrollTop = 0;
  }

  // Local Proofread Book Page Reader (Offline build feature!)
  function openLocalPageReader(bookId, pdfPage, pushStack = true) {
    if (!DB.local_pages || !DB.local_pages[bookId]) {
      alert("原書完整校正逐字頁僅保留於本機離線版（knowledge-base/offline/index.html），線上私人版僅提供整理後之結構化知識與去識別化案例。");
      return;
    }
    const pagesArr = DB.local_pages[bookId];
    const pIdx = Math.max(0, Math.min(pagesArr.length - 1, pdfPage - 1));
    const pgObj = pagesArr[pIdx];
    const bMeta = DB.books_meta.find((b) => b.book_id === bookId);

    if (pushStack) STATE.detailStack.push({ type: "page", bookId, pdfPage: pIdx + 1 });
    const overlay = document.getElementById("detailOverlay");
    const badge = document.getElementById("detailKindBadge");
    const body = document.getElementById("detailBody");
    document.getElementById("btnDetailBack").classList.toggle("hidden", STATE.detailStack.length <= 1);
    document.getElementById("btnDetailFav").classList.add("hidden");
    document.getElementById("btnDetailCompare").classList.add("hidden");

    badge.className = "kind-badge kind-essay";
    badge.textContent = "本機原書校正文本定位";

    body.innerHTML = `
      <h2 class="detail-h1" id="detailTitle">《${esc(bMeta ? bMeta.title : bookId)}》PDF 第 ${pIdx + 1} 頁${pgObj.bp ? `（原書第 ${pgObj.bp} 頁）` : ""}</h2>
      <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
        <button class="btn-outline-sm" data-open-page-replace="${esc(bookId)}:${Math.max(1, pIdx)}">← 上一頁</button>
        <button class="btn-outline-sm" data-open-page-replace="${esc(bookId)}:${Math.min(pagesArr.length, pIdx + 2)}">下一頁 →</button>
        <span class="prov-badge">共 ${pagesArr.length} 頁｜繁體中醫校對版</span>
      </div>
      <div class="detail-block">
        <p class="detail-text" style="font-family:var(--font-serif);font-size:15.5px;line-height:1.9;">${esc(pgObj.t)}</p>
      </div>
    `;
    overlay.classList.remove("hidden");
    body.scrollTop = 0;
  }

  function closeDetail() {
    document.getElementById("detailOverlay").classList.add("hidden");
    STATE.detailStack = [];
  }

  function stepBackDetail() {
    if (STATE.detailStack.length <= 1) { closeDetail(); return; }
    STATE.detailStack.pop();
    const prev = STATE.detailStack[STATE.detailStack.length - 1];
    if (prev.type === "item") openDetail(prev.id, false);
    else if (prev.type === "herb") openHerbDossier(prev.name, false);
    else if (prev.type === "page") openLocalPageReader(prev.bookId, prev.pdfPage, false);
  }

  // -------------------------------------------------------------------------
  // Side-by-Side Comparison Modal
  // -------------------------------------------------------------------------

  function openCompareModal() {
    const overlay = document.getElementById("compareOverlay");
    const body = document.getElementById("compareBody");
    const items = STATE.compareIds.map((id) => DB.byId.get(id)).filter(Boolean);

    if (!items.length) {
      body.innerHTML = `
        <div class="empty-state">
          <p>目前尚未加入比較方案。</p>
          <p style="font-size:13px;">請在任一「對藥」或「方劑」卡片點選 <strong>⚖️</strong> 按鈕，或在詳情頁點選「立即並排比較」，即可並排比較組成、功能、主治、劑量、加減與禁忌。</p>
        </div>`;
    } else {
      const rows = [
        ["類型／分類", (x) => x._kind === "pair" ? x.category : x.formula_type],
        ["組成藥物", (x) => x._kind === "pair" ? x.herbs.join("、") : x.composition + (x.external_reference ? `\n【外部標準參考】${x.external_reference.composition}` : "")],
        ["功能／伍用機理", (x) => x._kind === "pair" ? x.combined_action : x.functions],
        ["主治病證", (x) => (x.indications && x.indications.length) ? x.indications.join("\n• ") : (x.indications_text || "—")],
        ["辨證／症狀", (x) => [...(x.patterns || []).slice(0, 5), ...(x.symptoms || []).slice(0, 8)].join("、") || "—"],
        ["常用劑量", (x) => x.dosage || "—"],
        ["加減用藥", (x) => (x.modifications && x.modifications.length) ? x.modifications.slice(0, 3).join("\n") : "—"],
        ["禁忌與注意", (x) => (x.contraindications && x.contraindications.length) ? x.contraindications.join("\n") : "原著未單列禁忌"],
        ["原始出處", (x) => sourceString(x.source)],
      ];
      body.innerHTML = `
        <div class="compare-scroll">
          <table class="compare-table">
            <thead>
              <tr>
                <th>比較項目</th>
                ${items.map((x) => `
                  <th>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                      <span style="cursor:pointer;text-decoration:underline;" data-open-from-cmp="${esc(x.id)}">${esc(x.name)}</span>
                      <button class="mini-btn" data-rm-cmp="${esc(x.id)}" title="移除">✕</button>
                    </div>
                  </th>
                `).join("")}
              </tr>
            </thead>
            <tbody>
              ${rows.map(([lbl, fn]) => `
                <tr>
                  <th>${esc(lbl)}</th>
                  ${items.map((x) => `<td style="white-space:pre-wrap;">${esc(fn(x))}</td>`).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }
    overlay.classList.remove("hidden");
  }

  // -------------------------------------------------------------------------
  // Favorites & History Drawer
  // -------------------------------------------------------------------------

  function openDrawer(mode) {
    const overlay = document.getElementById("drawerOverlay");
    const title = document.getElementById("drawerTitle");
    const body = document.getElementById("drawerBody");

    if (mode === "fav") {
      title.textContent = `★ 我的臨床收藏（${STATE.favs.length}）`;
      const items = STATE.favs.map((id) => DB.byId.get(id)).filter(Boolean);
      body.innerHTML = items.length
        ? items.map((x) => `
          <div class="detail-block" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:8px 0;">
            <div style="cursor:pointer;flex:1;" data-open-from-drawer="${esc(x.id)}">
              <strong>${esc(x.name || x.title)}</strong>
              <div style="font-size:12px;color:var(--ink-500);">${esc(sourceString(x.source))}</div>
            </div>
            <button class="mini-btn" data-rm-fav="${esc(x.id)}">移除</button>
          </div>
        `).join("")
        : `<div class="empty-state">尚未收藏任何治療方案，點擊卡片右上角 ☆ 即可加入常用收藏。</div>`;
    } else {
      title.textContent = `🕒 最近查詢與瀏覽紀錄`;
      body.innerHTML = STATE.history.length
        ? `<div style="margin-bottom:10px;text-align:right;"><button class="btn-outline-sm" id="btnClearHistory">清除紀錄</button></div>`
          + STATE.history.map((h) => `
            <div class="detail-block" style="margin:8px 0;cursor:pointer;" data-hist-type="${esc(h.type)}" data-hist-id="${esc(h.id || "")}" data-hist-label="${esc(h.label)}">
              <strong>${h.type === "query" ? "🔍 " : h.type === "herb" ? "🌿 " : "📄 "}${esc(h.label)}</strong>
              <div style="font-size:11.5px;color:var(--ink-400);">${new Date(h.ts).toLocaleString("zh-TW")}</div>
            </div>
          `).join("")
        : `<div class="empty-state">目前尚無查詢或瀏覽紀錄。</div>`;
    }
    overlay.classList.remove("hidden");
  }

  // -------------------------------------------------------------------------
  // Query Chips & Navigation Helpers
  // -------------------------------------------------------------------------

  function renderActiveQueryChips() {
    const el = document.getElementById("activeQueryChips");
    el.innerHTML = STATE.queryChips.map((c, idx) => `
      <span class="q-active-chip">${esc(c)}<button data-rm-chip="${idx}" aria-label="移除">✕</button></span>
    `).join("");
  }

  function addQueryChip(raw) {
    const n = normalizeQuery(raw);
    if (!n) return;
    if (!STATE.queryChips.includes(n)) {
      STATE.queryChips.push(n);
      recordHistory({ type: "query", label: STATE.queryChips.join(" + ") });
    }
    STATE.shownCount = STATE.pageSize;
    renderCurrentView();
  }

  function switchTab(tab) {
    STATE.tab = tab;
    STATE.shownCount = STATE.pageSize;
    document.querySelectorAll(".nav-tab, .mnav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
    });
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // -------------------------------------------------------------------------
  // Event Wiring
  // -------------------------------------------------------------------------

  function bindEvents() {
    const searchInput = document.getElementById("globalSearch");
    let debounceTimer = null;

    searchInput.addEventListener("input", (e) => {
      STATE.rawInput = e.target.value;
      STATE.shownCount = STATE.pageSize;
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        if (STATE.tab === "audit" || STATE.tab === "books") switchTab("search");
        else renderCurrentView();
      }, 140);
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && searchInput.value.trim()) {
        e.preventDefault();
        const toks = searchInput.value.trim().split(/[\s,，、+＋]+/).filter(Boolean);
        toks.forEach(addQueryChip);
        searchInput.value = "";
        STATE.rawInput = "";
        if (STATE.tab === "audit" || STATE.tab === "books") switchTab("search");
        else renderCurrentView();
      } else if (e.key === "Backspace" && !searchInput.value && STATE.queryChips.length) {
        STATE.queryChips.pop();
        renderCurrentView();
      }
    });

    document.getElementById("btnAddChip").addEventListener("click", () => {
      const val = searchInput.value.trim();
      if (val) {
        val.split(/[\s,，、+＋]+/).filter(Boolean).forEach(addQueryChip);
        searchInput.value = "";
        STATE.rawInput = "";
        renderCurrentView();
      } else {
        searchInput.focus();
      }
    });

    document.getElementById("btnClearSearch").addEventListener("click", () => {
      STATE.queryChips = [];
      STATE.rawInput = "";
      searchInput.value = "";
      STATE.shownCount = STATE.pageSize;
      renderCurrentView();
    });

    document.getElementById("brandHome").addEventListener("click", () => {
      STATE.queryChips = [];
      STATE.rawInput = "";
      searchInput.value = "";
      switchTab("search");
    });

    // Quick chips
    document.getElementById("quickChips").addEventListener("click", (e) => {
      const btn = e.target.closest(".q-chip");
      if (!btn) return;
      if (btn.dataset.tab) {
        STATE.scenarioId = "sc_contra";
        switchTab(btn.dataset.tab);
        return;
      }
      if (btn.dataset.q) {
        addQueryChip(btn.dataset.q);
        if (STATE.tab !== "search" && STATE.tab !== "pairs" && STATE.tab !== "cases" && STATE.tab !== "diseases" && STATE.tab !== "formulas") {
          switchTab("search");
        }
      }
    });

    // Active chip removal
    document.getElementById("activeQueryChips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rm-chip]");
      if (!btn) return;
      STATE.queryChips.splice(Number(btn.dataset.rmChip), 1);
      renderCurrentView();
    });

    // Main nav & mobile nav
    document.querySelectorAll(".nav-tab, .mnav-btn").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.tab));
    });

    // Topbar buttons
    document.getElementById("btnCompareOpen").addEventListener("click", openCompareModal);
    document.getElementById("btnFavOpen").addEventListener("click", () => openDrawer("fav"));
    document.getElementById("btnHistoryOpen").addEventListener("click", () => openDrawer("history"));

    // Modal controls
    document.getElementById("btnDetailClose").addEventListener("click", closeDetail);
    document.getElementById("btnDetailBack").addEventListener("click", stepBackDetail);
    document.getElementById("btnDetailFav").addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.id;
      if (id) {
        toggleFav(id);
        e.currentTarget.textContent = isFav(id) ? "★ 已收藏" : "☆ 收藏";
        e.currentTarget.classList.toggle("active", isFav(id));
      }
    });
    document.getElementById("btnDetailCompare").addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.id;
      if (id) {
        toggleCompare(id);
        e.currentTarget.textContent = isCompared(id) ? "⚖️ 已在比較中" : "⚖️ 加入比較";
        e.currentTarget.classList.toggle("active", isCompared(id));
      }
    });

    document.getElementById("btnCompareClose").addEventListener("click", () => document.getElementById("compareOverlay").classList.add("hidden"));
    document.getElementById("btnCompareClear").addEventListener("click", () => {
      STATE.compareIds = [];
      saveStorage("sjm_compare", []);
      updateTopBadges();
      openCompareModal();
      renderCurrentView();
    });
    document.getElementById("btnDrawerClose").addEventListener("click", () => document.getElementById("drawerOverlay").classList.add("hidden"));

    // Click backdrop to close modals
    ["detailOverlay", "compareOverlay", "drawerOverlay"].forEach((oid) => {
      document.getElementById(oid).addEventListener("click", (e) => {
        if (e.target.id === oid) {
          if (oid === "detailOverlay") closeDetail();
          else document.getElementById(oid).classList.add("hidden");
        }
      });
    });

    // Escape key closes modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDetail();
        document.getElementById("compareOverlay").classList.add("hidden");
        document.getElementById("drawerOverlay").classList.add("hidden");
      }
    });

    // Delegated clicks inside mainContent, detailBody, compareBody, drawerBody
    document.addEventListener("click", (e) => {
      const t = e.target;
      const openBtn = t.closest("[data-open]");
      if (openBtn) { openDetail(openBtn.dataset.open, true); return; }

      const herbBtn = t.closest("[data-herb]");
      if (herbBtn) { openHerbDossier(herbBtn.dataset.herb, true); return; }

      const symBtn = t.closest("[data-sym]");
      if (symBtn) {
        closeDetail();
        addQueryChip(symBtn.dataset.sym);
        switchTab("search");
        return;
      }

      const addChipBtn = t.closest("[data-add-chip]");
      if (addChipBtn) {
        addQueryChip(addChipBtn.dataset.addChip);
        switchTab("search");
        return;
      }

      const favBtn = t.closest("[data-fav]");
      if (favBtn) { toggleFav(favBtn.dataset.fav); return; }

      const cmpBtn = t.closest("[data-compare]");
      if (cmpBtn) { toggleCompare(cmpBtn.dataset.compare); return; }

      const qcmp = t.closest("[data-quick-compare]");
      if (qcmp) {
        STATE.compareIds = qcmp.dataset.quickCompare.split(",").slice(0, 4);
        saveStorage("sjm_compare", STATE.compareIds);
        updateTopBadges();
        closeDetail();
        openCompareModal();
        return;
      }

      const jumpTab = t.closest("[data-jump-tab]");
      if (jumpTab) { switchTab(jumpTab.dataset.jumpTab); return; }

      const pairSrc = t.closest("[data-pair-src]");
      if (pairSrc) { STATE.pairSource = pairSrc.dataset.pairSrc; STATE.shownCount = STATE.pageSize; renderCurrentView(); return; }

      const disDept = t.closest("[data-dis-dept]");
      if (disDept) { STATE.diseaseDept = disDept.dataset.disDept; renderCurrentView(); return; }

      const scBtn = t.closest("[data-sc]");
      if (scBtn) { STATE.scenarioId = scBtn.dataset.sc; renderCurrentView(); return; }

      if (t.id === "btnLoadMore") {
        STATE.shownCount += STATE.pageSize;
        renderCurrentView();
        return;
      }

      const openPg = t.closest("[data-open-page]");
      if (openPg) {
        const [bid, pg] = openPg.dataset.openPage.split(":");
        openLocalPageReader(bid, Number(pg), true);
        return;
      }
      const openPgRep = t.closest("[data-open-page-replace]");
      if (openPgRep) {
        const [bid, pg] = openPgRep.dataset.openPageReplace.split(":");
        if (STATE.detailStack.length) STATE.detailStack[STATE.detailStack.length - 1] = { type: "page", bookId: bid, pdfPage: Number(pg) };
        openLocalPageReader(bid, Number(pg), false);
        return;
      }

      const rmCmp = t.closest("[data-rm-cmp]");
      if (rmCmp) { toggleCompare(rmCmp.dataset.rmCmp); openCompareModal(); return; }

      const openFromCmp = t.closest("[data-open-from-cmp]");
      if (openFromCmp) {
        document.getElementById("compareOverlay").classList.add("hidden");
        openDetail(openFromCmp.dataset.openFromCmp, true);
        return;
      }

      const openFromDrawer = t.closest("[data-open-from-drawer]");
      if (openFromDrawer) {
        document.getElementById("drawerOverlay").classList.add("hidden");
        openDetail(openFromDrawer.dataset.openFromDrawer, true);
        return;
      }

      const rmFav = t.closest("[data-rm-fav]");
      if (rmFav) { toggleFav(rmFav.dataset.rmFav); openDrawer("fav"); return; }

      if (t.id === "btnClearHistory") {
        STATE.history = [];
        saveStorage("sjm_history", []);
        openDrawer("history");
        return;
      }

      const histRow = t.closest("[data-hist-type]");
      if (histRow) {
        document.getElementById("drawerOverlay").classList.add("hidden");
        const tp = histRow.dataset.histType;
        if (tp === "item") openDetail(histRow.dataset.histId, true);
        else if (tp === "herb") openHerbDossier(histRow.dataset.histId, true);
        else if (tp === "query") {
          STATE.queryChips = histRow.dataset.histLabel.split(" + ").filter(Boolean);
          STATE.rawInput = "";
          document.getElementById("globalSearch").value = "";
          switchTab("search");
        }
      }
    });

    // Delegated change events for dropdown filters
    document.addEventListener("change", (e) => {
      if (e.target.id === "selPairChapter") {
        STATE.pairChapter = e.target.value;
        STATE.shownCount = STATE.pageSize;
        renderCurrentView();
      } else if (e.target.id === "selCaseDept") {
        STATE.caseDept = e.target.value;
        STATE.shownCount = STATE.pageSize;
        renderCurrentView();
      }
    });
  }

  // -------------------------------------------------------------------------
  // Boot & Data Loading (Supports BOTH Offline Embedded Mode and Online Fetch Mode)
  // -------------------------------------------------------------------------

  async function loadData() {
    if (window.__SHIJINMO_DB__) {
      Object.assign(DB, window.__SHIJINMO_DB__);
      return;
    }
    const files = [
      ["stats", "./data/stats.json"],
      ["books_meta", "./data/books_meta.json"],
      ["pairs", "./data/herb_pairs.json"],
      ["formulas", "./data/formulas.json"],
      ["diseases", "./data/diseases.json"],
      ["cases", "./data/cases.json"],
      ["essays", "./data/essays.json"],
      ["herbs", "./data/herbs.json"],
      ["scenarios", "./data/scenarios.json"],
      ["synonyms", "./data/synonyms.json"],
      ["symptoms_index", "./data/symptoms_index.json"],
      ["patterns_index", "./data/patterns_index.json"],
      ["verify_list", "./data/verify_list.json"],
    ];
    const results = await Promise.all(files.map(([, url]) => fetch(url).then((r) => {
      if (!r.ok) throw new Error("Failed loading " + url);
      return r.json();
    })));
    files.forEach(([key], i) => { DB[key] = results[i]; });
  }

  async function init() {
    try {
      await loadData();
      indexDatabase();
      document.getElementById("cntPairs").textContent = DB.pairs.length;
      document.getElementById("cntFormulas").textContent = DB.formulas.length;
      document.getElementById("cntDiseases").textContent = DB.diseases.length;
      document.getElementById("cntCases").textContent = DB.cases.length;
      document.getElementById("cntHerbs").textContent = DB.herbs.length;
      updateTopBadges();
      bindEvents();
      document.getElementById("loadingBanner").classList.add("hidden");
      renderCurrentView();
    } catch (err) {
      document.getElementById("loadingBanner").innerHTML = `
        <div class="warn-box" style="max-width:520px;margin:20px auto;text-align:left;">
          <strong>資料載入失敗：</strong>${esc(err.message)}<br/>
          若您是直接點擊開啟網頁，請開啟本機離線單檔版 <code>offline/index.html</code>，或透過本機伺服器／線上網址開啟。
        </div>`;
    }
  }

  init();
})();
