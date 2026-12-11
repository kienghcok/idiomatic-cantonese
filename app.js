(function () {
  const data = window.EASE_CANTONESE_DATA;
  if (!data || !Array.isArray(data.lessons) || !data.lessons.length) return;

  // ==================== 靜態配置與對照表 ====================
  const STORAGE_KEY = "didao_yueyu_prefs_v1";
  const COMM_VIEW_ID = "comm";
  const TABS = [
    { key: "text", icon: "📖", label: "課文對讀" },
    { key: "vocab", icon: "🗂️", label: "生詞卡片" },
    { key: "dialogues", icon: "💬", label: "微型會話" },
    { key: "slang", icon: "🍵", label: "鬼馬詞語" }
  ];

  // 廣拼 → 香港粵拼（LSHK Jyutping）映射表（支援本書變調符號 ⁶⁻²、⁴⁽²⁾ 等）
  const SUP_TONE_MAP = {
    "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6",
    "⁻": "-", "⁽": "(", "⁾": ")"
  };
  const JQX_INIT_MAP = { j: "z", q: "c", x: "s" };
  const YU_FINAL_MAP = { u: "yu", un: "yun", ud: "yut" };
  const Y_U_FINAL_MAP = { u: "yu", un: "yun", ud: "yut", ug: "uk", ung: "ung" };
  const GZ_FINAL_TO_JP = {
    a: "aa", ai: "aai", ao: "aau", am: "aam", an: "aan", ang: "aang", ab: "aap", ad: "aat", ag: "aak",
    ei: "ai", eo: "au", em: "am", en: "an", eng: "ang", eb: "ap", ed: "at", eg: "ak",
    "é": "e", "éi": "ei", "ém": "em", "én": "en", "éng": "eng", "éb": "ep", "éd": "et", "ég": "ek", "éo": "eu",
    "ê": "oe", "êu": "eoi", "ên": "eon", "êd": "eot", "êng": "oeng", "êg": "oek",
    i: "i", iu: "iu", im: "im", in: "in", ing: "ing", ib: "ip", id: "it", ig: "ik",
    o: "o", oi: "oi", ou: "ou", on: "on", ong: "ong", od: "ot", og: "ok",
    u: "u", ui: "ui", un: "un", ung: "ung", ud: "ut", ug: "uk",
    "ü": "yu", "ün": "yun", "üd": "yut"
  };

  // 建立全書順序清單：01–10 課 → 粵語傳意項目 → 11–20 課
  const NAV_SEQUENCE = [];
  data.lessons.filter((l) => l.id <= 10).forEach((l) => NAV_SEQUENCE.push({ type: "lesson", id: String(l.id), title: l.title }));
  if (data.communicative && Array.isArray(data.communicative.items) && data.communicative.items.length) {
    NAV_SEQUENCE.push({ type: "comm", id: COMM_VIEW_ID, title: data.communicative.title || "粵語傳意項目" });
  }
  data.lessons.filter((l) => l.id > 10).forEach((l) => NAV_SEQUENCE.push({ type: "lesson", id: String(l.id), title: l.title }));

  // ==================== 音頻映射注入 ====================
  (function initAudioMap(tb, map) {
    if (!map || typeof map !== "object") return;

    tb.lessons.forEach((lesson) => {
      const lid = lesson.id;

      if (map[`L${lid}:text:full`]) {
        lesson.text = lesson.text || {};
        lesson.text.fullAudio = map[`L${lid}:text:full`];
      }
      const sents = (lesson.text && lesson.text.sentences) || [];
      sents.forEach((s, i) => {
        const spec = map[`L${lid}:text:${i}`];
        if (spec) s.audio = spec;
      });

      if (map[`L${lid}:vocab:full`]) lesson.vocabFullAudio = map[`L${lid}:vocab:full`];
      (lesson.vocab || []).forEach((v, i) => {
        const spec = map[`L${lid}:vocab:${i}`];
        if (spec) v.audio = spec;
      });

      (lesson.dialogues || []).forEach((dlg, dIdx) => {
        const dNum = dIdx + 1;
        if (map[`L${lid}:dlg${dNum}:full`]) dlg.fullAudio = map[`L${lid}:dlg${dNum}:full`];
        (dlg.lines || []).forEach((line, i) => {
          const spec = map[`L${lid}:dlg${dNum}:${i}`];
          if (spec) line.audio = spec;
        });
      });
    });

    if (tb.communicative && Array.isArray(tb.communicative.items)) {
      tb.communicative.fullAudio = map["C:full"] || tb.communicative.fullAudio || "audio/003.mp3";
      tb.communicative.items.forEach((grp) => {
        const cid = String(grp.id).padStart(2, "0");
        if (map[`C:${cid}:full`]) grp.fullAudio = map[`C:${cid}:full`];
        (grp.lines || []).forEach((line, i) => {
          const spec = map[`C:${cid}:${i}`];
          if (spec) line.audio = spec;
        });
      });
    }
  })(data, window.EASE_CANTONESE_AUDIO_MAP);

  // ==================== 廣拼 → 粵拼轉換引擎 ====================
  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

  function convertSyllableGzToJp(rawBase) {
    if (!rawBase) return null;
    const isCap = rawBase[0] !== rawBase[0].toLowerCase();
    const cap = (s) => (isCap && s ? s[0].toUpperCase() + s.slice(1) : s);

    const lower = rawBase.toLowerCase();
    if (lower === "hea") return cap("hea");
    if (lower === "m" || lower === "ng") return cap(lower);

    let s = lower.replace(/í/g, "i").replace(/[èē]/g, "ê");
    if (s === "cén" || s === "yén" || s === "gég" || s === "yég") s = s.replace("é", "ê");
    else if (s === "heu") s = "hêu";

    let init = "";
    let fin = s;
    if (/^(?:gu|ku)(?:[aeoéê]|i(?:ng|g))/.test(s)) {
      init = s[0] + "w";
      fin = s.slice(2);
    } else if (s.startsWith("ng") && s.length > 2) {
      init = "ng";
      fin = s.slice(2);
    } else if (s.startsWith("ch") && hasOwn(GZ_FINAL_TO_JP, s.slice(2))) {
      init = "c";
      fin = s.slice(2);
    } else if (/^[bpmfdtnlgkhzcsjqxyw]/.test(s)) {
      init = s[0];
      fin = s.slice(1);
    }

    if (JQX_INIT_MAP[init]) {
      const jpInit = JQX_INIT_MAP[init];
      if (YU_FINAL_MAP[fin]) return cap(jpInit + YU_FINAL_MAP[fin]);
      init = jpInit;
    } else if (init === "y") {
      if (Y_U_FINAL_MAP[fin]) return cap("j" + Y_U_FINAL_MAP[fin]);
      init = "j";
    }

    const mappedFin = GZ_FINAL_TO_JP[fin];
    return mappedFin ? cap(init + mappedFin) : null;
  }

  function toJp(str) {
    if (!str || state.pinyinScheme !== "jp") return str || "";
    const text = String(str);
    const tonePattern = "[¹²³⁴⁵⁶][¹²³⁴⁵⁶⁻⁽⁾]*";
    const re = new RegExp(`([A-Za-zêéüèēíÊÉÜ]+)(${tonePattern})`, "g");
    const nextRe = new RegExp(`^[A-Za-zêéüèēíÊÉÜ]+${tonePattern}`);
    return text.replace(re, (match, base, toneRaw, offset) => {
      const jp = convertSyllableGzToJp(base);
      if (!jp) return match;
      const tone = toneRaw.replace(/[¹²³⁴⁵⁶⁻⁽⁾]/g, (c) => SUP_TONE_MAP[c] || c);
      return jp + tone + (nextRe.test(text.slice(offset + match.length)) ? "-" : "");
    });
  }

  // ==================== 狀態管理與 DOM 參照 ====================
  function loadPrefs() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
    catch { return {}; }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        viewId: state.currentViewId,
        pinyinScheme: state.pinyinScheme
      }));
    } catch {}
  }

  const saved = loadPrefs();
  const validViewIds = new Set(NAV_SEQUENCE.map((n) => n.id));
  const state = {
    currentViewId: validViewIds.has(String(saved.viewId)) ? String(saved.viewId) : NAV_SEQUENCE[0].id,
    currentTab: "text",
    pinyinScheme: saved.pinyinScheme === "jp" ? "jp" : "gz",
    loadedFilePath: "",
    playToken: 0,
    segmentStart: 0,
    segmentEnd: null,
    isSeeking: false,
    seekGuardTimer: null,
    currentPlayingEl: null,
    playAllBtn: null,
    playAllDefaultLabel: "",
    rafId: null,
    toastTimer: null
  };

  const audio = new Audio();
  audio.preload = "auto";

  const $ = (id) => document.getElementById(id);
  const els = {
    bookTitle: $("bookTitle"),
    bookSubtitle: $("bookSubtitle"),
    lessonNav: $("lessonNav"),
    lessonContainer: $("lessonContainer"),
    pinyinSchemeBtn: $("pinyinSchemeBtn"),
    sidebar: $("sidebar"),
    sidebarOverlay: $("sidebarOverlay"),
    menuToggleBtn: $("menuToggleBtn"),
    closeSidebarBtn: $("closeSidebarBtn"),
    miniPlayer: $("miniPlayer"),
    miniPlayerText: $("miniPlayerText"),
    miniProgressFill: $("miniProgressFill"),
    miniStopBtn: $("miniStopBtn"),
    toast: $("toast")
  };

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    clearTimeout(state.toastTimer);
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    state.toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2400);
  }

  function parseTimeToSeconds(str) {
    if (!str) return null;
    const clean = str.trim();
    if (!clean.includes(":")) {
      const n = parseFloat(clean);
      return Number.isNaN(n) ? null : n;
    }
    const p = clean.split(":").map(Number);
    if (p.some(Number.isNaN)) return null;
    if (p.length === 2) return p[0] * 60 + p[1];
    if (p.length === 3) return p[0] * 3600 + p[1] * 60 + p[2];
    return null;
  }

  // ==================== 音頻播放引擎（rAF + timeupdate 雙重邊界監控） ====================
  function cancelPlaybackLoop() {
    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function clearSeekGuard() {
    if (state.seekGuardTimer !== null) {
      clearTimeout(state.seekGuardTimer);
      state.seekGuardTimer = null;
    }
  }

  function armSeekGuard(token) {
    clearSeekGuard();
    state.seekGuardTimer = setTimeout(() => {
      if (state.playToken !== token) return;
      state.isSeeking = false;
      audio.muted = false;
    }, 350);
  }

  function checkSegmentBounds(token) {
    if (state.playToken !== token || audio.paused || audio.seeking) return;
    if (state.isSeeking) {
      if (Math.abs(audio.currentTime - state.segmentStart) < 1.5) {
        state.isSeeking = false;
        audio.muted = false;
        clearSeekGuard();
      } else {
        return;
      }
    }
    const effEnd = state.segmentEnd !== null ? state.segmentEnd : (audio.duration || 0);
    const span = effEnd - state.segmentStart;
    if (span > 0) {
      const pct = Math.min(100, Math.max(0, ((audio.currentTime - state.segmentStart) / span) * 100));
      els.miniProgressFill.style.width = pct + "%";
    }
    if (state.segmentEnd !== null && audio.currentTime >= state.segmentEnd) stopAudio();
  }

  function startPlaybackLoop(token) {
    cancelPlaybackLoop();
    function tick() {
      if (state.playToken !== token || audio.paused) {
        state.rafId = null;
        return;
      }
      checkSegmentBounds(token);
      if (state.playToken === token && !audio.paused) state.rafId = requestAnimationFrame(tick);
    }
    state.rafId = requestAnimationFrame(tick);
  }

  function setElPlaying(el, playing) {
    if (!el) return;
    el.classList.toggle("is-playing", playing);
    const icon = el.querySelector(".js-play-icon");
    if (icon) icon.textContent = playing ? "■" : "▶";
  }

  function stopAudio() {
    state.playToken += 1;
    state.isSeeking = false;
    state.segmentEnd = null;
    cancelPlaybackLoop();
    clearSeekGuard();
    audio.pause();
    audio.muted = false;
    setElPlaying(state.currentPlayingEl, false);
    state.currentPlayingEl = null;
    if (state.playAllBtn) {
      state.playAllBtn.textContent = state.playAllDefaultLabel || "▶ 連播";
      state.playAllBtn = null;
      state.playAllDefaultLabel = "";
    }
    els.miniPlayer.classList.remove("show");
    els.miniProgressFill.style.width = "0%";
    document.body.classList.remove("audio-active");
  }

  function playSegment(src, targetEl, labelText, isPlayAll) {
    if (!isPlayAll && state.currentPlayingEl === targetEl && !audio.paused) {
      stopAudio();
      return;
    }

    const token = ++state.playToken;
    cancelPlaybackLoop();
    clearSeekGuard();
    audio.pause();

    if (!isPlayAll && state.playAllBtn) {
      state.playAllBtn.textContent = state.playAllDefaultLabel || "▶ 連播";
      state.playAllBtn = null;
      state.playAllDefaultLabel = "";
    }
    setElPlaying(state.currentPlayingEl, false);

    if (!src) {
      stopAudio();
      showToast("尚未配置此段音頻");
      return;
    }

    const [rawPath, startStr, endStr] = src.split("|");
    const filePath = rawPath.trim();
    const parsedStart = parseTimeToSeconds(startStr);
    const startTime = parsedStart !== null ? parsedStart : 0;
    const endTime = parseTimeToSeconds(endStr);

    state.segmentStart = startTime;
    state.segmentEnd = endTime;
    state.currentPlayingEl = targetEl;
    setElPlaying(targetEl, true);

    els.miniPlayerText.textContent = labelText || "正在播放錄音...";
    els.miniProgressFill.style.width = "0%";
    els.miniPlayer.classList.add("show");
    document.body.classList.add("audio-active");

    if (state.loadedFilePath === filePath && audio.readyState >= 1) {
      audio.muted = false;
      if (Math.abs(audio.currentTime - startTime) > 0.03) {
        state.isSeeking = true;
        audio.currentTime = startTime;
        armSeekGuard(token);
      } else {
        state.isSeeking = false;
      }
    } else {
      state.loadedFilePath = filePath;
      state.isSeeking = startTime > 0;
      audio.muted = startTime > 0;
      audio.src = filePath;
      audio.load();
      audio.addEventListener("loadedmetadata", () => {
        if (state.playToken !== token) return;
        if (startTime > 0) {
          audio.currentTime = startTime;
          armSeekGuard(token);
        } else {
          state.isSeeking = false;
          audio.muted = false;
        }
      }, { once: true });
    }

    const playPromise = audio.play();
    startPlaybackLoop(token);

    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          if (state.playToken !== token) return;
          if (!audio.seeking && Math.abs(audio.currentTime - startTime) < 1.0) {
            state.isSeeking = false;
            audio.muted = false;
            clearSeekGuard();
          }
          startPlaybackLoop(token);
        })
        .catch((err) => {
          if (state.playToken !== token || (err && err.name === "AbortError")) return;
          stopAudio();
          showToast("找不到音頻文件：" + filePath);
        });
    }
  }

  audio.addEventListener("play", () => startPlaybackLoop(state.playToken));
  audio.addEventListener("seeked", () => { state.isSeeking = false; audio.muted = false; clearSeekGuard(); });
  audio.addEventListener("timeupdate", () => checkSegmentBounds(state.playToken));
  audio.addEventListener("ended", stopAudio);
  audio.addEventListener("error", () => {
    if (!state.loadedFilePath) return;
    const badPath = state.loadedFilePath;
    state.loadedFilePath = "";
    stopAudio();
    showToast("音頻載入失敗：" + badPath);
  });

  function startPlayAll(btn) {
    if (state.playAllBtn === btn) {
      stopAudio();
      return;
    }
    const fullSrc = (btn.dataset.audio || "").trim();
    if (!fullSrc) {
      showToast("尚未配置整段音頻");
      return;
    }
    const defaultLabel = btn.dataset.defaultLabel || btn.textContent.trim();
    stopAudio();
    state.playAllBtn = btn;
    state.playAllDefaultLabel = defaultLabel;
    btn.textContent = "■ 停止連播";
    playSegment(fullSrc, btn, btn.dataset.label || "整段錄音", true);
  }

  // ==================== 共用視圖元件 ====================
  function speakerClass(speaker) {
    if (speaker === "乙") return "speaker-b";
    if (speaker && speaker !== "甲") return "speaker-c";
    return "";
  }

  function renderLineRow(item, num, useSpeaker) {
    const badge = (useSpeaker && item.speaker)
      ? `<span class="speaker-pill ${speakerClass(item.speaker)}">${esc(item.speaker)}</span>`
      : `<span class="line-num">${String(num).padStart(2, "0")}</span>`;

    return `
      <div class="dialogue-row interactive-tile js-audio-trigger" data-audio="${esc(item.audio || "")}" data-label="${esc((item.speaker ? item.speaker + "：" : "") + (item.cantonese || ""))}">
        <div class="audio-circle js-play-icon">▶</div>
        <div class="dialogue-content">
          <div class="dialogue-top-line">
            ${badge}
            <div class="text-cantonese">${esc(item.cantonese || "")}</div>
          </div>
          ${item.pinyin ? `<div class="text-pinyin">${esc(toJp(item.pinyin))}</div>` : ""}
          ${item.mandarin ? `<div class="text-mandarin">${esc(item.mandarin)}</div>` : ""}
        </div>
      </div>`;
  }

  function renderVocabCard(v) {
    const senses = Array.isArray(v.senses) && v.senses.length
      ? v.senses
      : (v.meaning || (v.examples && v.examples.length) ? [{ meaning: v.meaning || "", examples: v.examples || [] }] : []);

    const sensesHtml = senses.map((s, idx) => `
      <div class="vocab-sense">
        ${s.meaning ? `
          <div class="vocab-meaning">
            ${senses.length > 1 ? `<span class="sense-badge">${idx + 1}</span>` : ""}
            <span>${esc(toJp(s.meaning))}</span>
          </div>` : ""}
        ${(s.examples && s.examples.length) ? `
          <div class="vocab-example-list">${s.examples.map((ex) => `
            <div class="vocab-example">
              ${ex.cantonese ? `<div class="ex-line"><span class="ex-tag tag-yue">粵</span><span>${esc(ex.cantonese)}</span></div>` : ""}
              ${ex.mandarin ? `<div class="ex-line"><span class="ex-tag tag-pth">普</span><span class="ex-pth-text">${esc(ex.mandarin)}</span></div>` : ""}
            </div>`).join("")}
          </div>` : ""}
      </div>`).join("");

    return `
      <div class="vocab-card interactive-tile js-audio-trigger" data-audio="${esc(v.audio || "")}" data-label="${esc(v.word)}">
        <div class="vocab-top">
          <div>
            <div class="vocab-head-left">
              <span class="vocab-word">${esc(v.word)}</span>
              ${v.pos ? `<span class="vocab-pos">${esc(v.pos)}</span>` : ""}
            </div>
            ${v.pinyin ? `<div class="text-pinyin">${esc(toJp(v.pinyin))}</div>` : ""}
          </div>
          <span class="vocab-play-mini js-play-icon">▶</span>
        </div>
        ${sensesHtml}
      </div>`;
  }

  // ==================== 左側目錄渲染 ====================
  function renderNav() {
    const part1 = data.lessons.filter((l) => l.id <= 10);
    const part2 = data.lessons.filter((l) => l.id > 10);
    const hasComm = Boolean(data.communicative && Array.isArray(data.communicative.items) && data.communicative.items.length);

    const renderLessonBtns = (list) => list.map((lesson) => `
      <button type="button" class="nav-item ${state.currentViewId === String(lesson.id) ? "active" : ""}" data-view-id="${lesson.id}">
        <span class="nav-num">${String(lesson.id).padStart(2, "0")}</span>
        <span class="nav-title-text">${esc(lesson.title)}</span>
        ${lesson.topic ? `<span class="nav-topic-tag">${esc(lesson.topic)}</span>` : ""}
      </button>`).join("");

    const commBtn = hasComm ? `
      <div class="nav-group-title">專題訓練</div>
      <button type="button" class="nav-item ${state.currentViewId === COMM_VIEW_ID ? "active" : ""}" data-view-id="${COMM_VIEW_ID}">
        <span class="nav-num">傳</span>
        <span class="nav-title-text">${esc(data.communicative.title || "粵語傳意項目")}</span>
        <span class="nav-topic-tag">20組</span>
      </button>` : "";

    els.lessonNav.innerHTML =
      `<div class="nav-group-title">第 01–10 課</div>` + renderLessonBtns(part1) +
      commBtn +
      `<div class="nav-group-title">第 11–20 課</div>` + renderLessonBtns(part2);
  }

  // ==================== 課程內容與專題頁面渲染 ====================
  function renderFooterNav() {
    const idx = NAV_SEQUENCE.findIndex((n) => n.id === state.currentViewId);
    const prev = idx > 0 ? NAV_SEQUENCE[idx - 1] : null;
    const next = idx >= 0 && idx < NAV_SEQUENCE.length - 1 ? NAV_SEQUENCE[idx + 1] : null;
    return `
      <div class="lesson-footer-nav">
        <button type="button" class="pill-btn js-view-jump" data-view-id="${prev ? esc(prev.id) : ""}" ${prev ? "" : "disabled"}>← ${prev ? esc(prev.title) : "已到第一課"}</button>
        <button type="button" class="pill-btn accent-btn js-view-jump" data-view-id="${next ? esc(next.id) : ""}" ${next ? "" : "disabled"}>${next ? esc(next.title) : "已是最後一課"} →</button>
      </div>`;
  }

  function renderLessonHeader(lesson) {
    const paddedId = String(lesson.id).padStart(2, "0");
    const lead = lesson.leadSentence;
    const leadHtml = (lead && (lead.cantonese || lead.mandarin)) ? `
      <div class="lead-quote">
        ${lead.cantonese ? `<div class="lead-cantonese">${esc(lead.cantonese)}</div>` : ""}
        ${lead.mandarin ? `<div class="lead-mandarin">${esc(lead.mandarin)}</div>` : ""}
      </div>` : "";
    return `
      <header class="lesson-header">
        <div class="lesson-title-group">
          <span class="lesson-meta">第 ${paddedId} 課${lesson.topic ? " · " + esc(lesson.topic) : ""}</span>
          <h2 class="lesson-title">${esc(lesson.title)}</h2>
          ${lesson.pinyinTitle ? `<span class="lesson-pinyin">${esc(toJp(lesson.pinyinTitle))}</span>` : ""}
        </div>
        ${leadHtml}
      </header>`;
  }

  function renderLessonTab(lesson) {
    const lid = lesson.id;

    if (state.currentTab === "text") {
      const txt = lesson.text || {};
      const sentences = Array.isArray(txt.sentences) ? txt.sentences : [];
      const firstSent = sentences.find((s) => s && s.audio && String(s.audio).trim());
      const fullAudio = (txt.fullAudio || (firstSent ? String(firstSent.audio) : `audio/${lid}-1.mp3`)).split("|")[0].trim();
      const fullLabel = `第 ${String(lid).padStart(2, "0")} 課 · ${lesson.title}（課文朗讀）`;

      let bodyHtml = `<div class="empty-slot">尚未填入本課課文</div>`;
      if (sentences.length) {
        bodyHtml = `<div class="dialogue-list">${sentences.map((s, i) => renderLineRow(s, i + 1, false)).join("")}</div>`;
      } else if (txt.cantonese || txt.mandarin) {
        bodyHtml = `
          <div class="passage-box">
            ${txt.cantonese ? `<div class="text-cantonese">${esc(txt.cantonese)}</div>` : ""}
            ${txt.pinyin ? `<div class="text-pinyin">${esc(toJp(txt.pinyin))}</div>` : ""}
            ${txt.mandarin ? `<div class="passage-mandarin">${esc(txt.mandarin)}</div>` : ""}
          </div>`;
      }

      return `
        <section class="section-card">
          <div class="section-header-row">
            <h3 class="section-title">1. 課文</h3>
            <button type="button" class="pill-btn accent-btn js-play-all" data-default-label="▶ 連播課文" data-audio="${esc(fullAudio)}" data-label="${esc(fullLabel)}">▶ 連播課文</button>
          </div>
          ${bodyHtml}
        </section>`;
    }

    if (state.currentTab === "vocab") {
      const vocab = Array.isArray(lesson.vocab) ? lesson.vocab : [];
      const firstV = vocab.find((v) => v && v.audio && String(v.audio).trim());
      const fullAudio = (lesson.vocabFullAudio || (firstV ? String(firstV.audio) : `audio/${lid}-2.mp3`)).split("|")[0].trim();
      const fullLabel = `第 ${String(lid).padStart(2, "0")} 課 · 生詞朗讀`;

      return `
        <section class="section-card">
          <div class="section-header-row">
            <h3 class="section-title">2. 生詞（${vocab.length} 個）</h3>
            <button type="button" class="pill-btn accent-btn js-play-all" data-default-label="▶ 連播生詞" data-audio="${esc(fullAudio)}" data-label="${esc(fullLabel)}">▶ 連播生詞</button>
          </div>
          ${vocab.length ? `<div class="vocab-grid">${vocab.map(renderVocabCard).join("")}</div>` : `<div class="empty-slot">尚未填入本課生詞卡片</div>`}
        </section>`;
    }

    if (state.currentTab === "dialogues") {
      const dlgs = Array.isArray(lesson.dialogues) ? lesson.dialogues : [];
      if (!dlgs.length) {
        return `<section class="section-card"><h3 class="section-title">3. 微型會話</h3><div class="empty-slot">尚未填入微型會話</div></section>`;
      }
      const circleNums = ["①", "②", "③", "④"];
      return dlgs.map((dlg, idx) => {
        const lines = Array.isArray(dlg.lines) ? dlg.lines : [];
        const firstL = lines.find((l) => l && l.audio && String(l.audio).trim());
        const fullAudio = (dlg.fullAudio || (firstL ? String(firstL.audio) : `audio/${lid}-3.mp3`)).split("|")[0].trim();
        const numMark = circleNums[idx] || `(${idx + 1})`;
        const label = `第 ${String(lid).padStart(2, "0")} 課 · 微型會話${numMark} ${dlg.title || ""}`;

        return `
          <section class="section-card">
            <div class="section-header-row">
              <h3 class="section-title">3. 微型會話 ${numMark} ${esc(dlg.title || "")}</h3>
              <button type="button" class="pill-btn accent-btn js-play-all" data-default-label="▶ 連播會話" data-audio="${esc(fullAudio)}" data-label="${esc(label)}">▶ 連播會話</button>
            </div>
            ${lines.length ? `<div class="dialogue-list">${lines.map((l, i) => renderLineRow(l, i + 1, true)).join("")}</div>` : `<div class="empty-slot">尚未填入「${esc(dlg.title || "會話")}」內容</div>`}
          </section>`;
      }).join("");
    }

    if (state.currentTab === "slang") {
      const sl = lesson.slang || {};
      const items = Array.isArray(sl.items) ? sl.items : [];
      const hasBody = Boolean(sl.intro || items.length || sl.outro);

      const itemsHtml = items.length ? `
        <div class="slang-list">${items.map((it, idx) => `
          <div class="slang-card">
            ${(it.term || it.pinyin || it.tag) ? `
              <div class="slang-card-head">
                <span class="slang-num">${idx + 1}</span>
                ${it.term ? `<span class="slang-term">${esc(toJp(it.term))}</span>` : ""}
                ${it.pinyin ? `<span class="text-pinyin" style="margin-top:0;">${esc(toJp(it.pinyin))}</span>` : ""}
                ${it.tag ? `<span class="slang-pill">${esc(it.tag)}</span>` : ""}
              </div>` : `<div class="slang-card-head"><span class="slang-num">${idx + 1}</span></div>`}
            ${it.desc ? `<div class="slang-desc">${esc(toJp(it.desc))}</div>` : ""}
            ${it.example ? `<div class="slang-example">${esc(toJp(it.example))}</div>` : ""}
          </div>`).join("")}
        </div>` : "";

      return `
        <section class="section-card">
          <h3 class="section-title">4. 鬼馬詞語話你知${sl.title ? "：" + esc(toJp(sl.title)) : ""}</h3>
          ${hasBody ? `
            <div class="culture-box">
              ${sl.intro ? `<p class="culture-intro">${esc(toJp(sl.intro))}</p>` : ""}
              ${itemsHtml}
              ${sl.outro ? `<div class="culture-outro">${esc(toJp(sl.outro))}</div>` : ""}
            </div>` : `<div class="empty-slot">尚未填入「${esc(sl.title || "鬼馬詞語")}」內容</div>`}
        </section>`;
    }

    return "";
  }

  function renderCommunicativeView() {
    const comm = data.communicative || { title: "粵語傳意項目", items: [] };
    const items = Array.isArray(comm.items) ? comm.items : [];
    const commFullAudio = (comm.fullAudio || "audio/003.mp3").split("|")[0].trim();

    const headerHtml = `
      <header class="lesson-header">
        <div class="section-header-row" style="margin-bottom:0;">
          <div class="lesson-title-group">
            <span class="lesson-meta">專題訓練 · 20組交際語</span>
            <h2 class="lesson-title">${esc(comm.title || "粵語傳意項目")}</h2>
          </div>
          <button type="button" class="pill-btn accent-btn js-play-all" data-default-label="▶ 連播全部" data-audio="${esc(commFullAudio)}" data-label="粵語傳意項目（全軌 003.mp3）">▶ 連播全部</button>
        </div>
        ${comm.subtitle ? `<div class="lead-quote"><div class="lead-cantonese">${esc(comm.subtitle)}</div></div>` : ""}
      </header>`;

    const jumpBar = `
      <div class="comm-jump-grid">${items.map((grp) => `
        <button type="button" class="comm-jump-chip js-comm-jump" data-target="comm-${grp.id}">
          ${String(grp.id).padStart(2, "0")} ${esc(grp.title)}
        </button>`).join("")}
      </div>`;

    const cardsHtml = items.map((grp) => {
      const cid = String(grp.id).padStart(2, "0");
      const lines = Array.isArray(grp.lines) ? grp.lines : [];
      const timed = lines.filter((l) => l && l.audio && String(l.audio).includes("|"));
      let grpAudio = commFullAudio;
      if (timed.length) {
        const firstParts = String(timed[0].audio).split("|").map((x) => x.trim());
        const lastParts = String(timed[timed.length - 1].audio).split("|").map((x) => x.trim());
        if (firstParts[0] && firstParts[1] && lastParts[2]) {
          grpAudio = `${firstParts[0]}|${firstParts[1]}|${lastParts[2]}`;
        }
      } else if (grp.fullAudio && !grp.fullAudio.includes("comm-")) {
        grpAudio = grp.fullAudio;
      }

      return `
        <section id="comm-${grp.id}" class="section-card">
          <div class="section-header-row">
            <div class="comm-head-left">
              <h3 class="section-title">${cid}. ${esc(grp.title)}</h3>
              ${grp.tagline ? `<span class="comm-subtitle">${esc(grp.tagline)}</span>` : ""}
            </div>
            <button type="button" class="pill-btn accent-btn js-play-all" data-default-label="▶ 連播本組" data-audio="${esc(grpAudio)}" data-label="傳意項目 ${cid} · ${esc(grp.title)}">▶ 連播本組</button>
          </div>
          ${lines.length ? `<div class="dialogue-list">${lines.map((l, i) => renderLineRow(l, i + 1, false)).join("")}</div>` : `<div class="empty-slot">尚未填入「${esc(grp.title)}」交際例句</div>`}
        </section>`;
    }).join("");

    els.lessonContainer.innerHTML = headerHtml + jumpBar + cardsHtml + renderFooterNav();
  }

  function renderCurrentView() {
    if (state.currentViewId === COMM_VIEW_ID) {
      renderCommunicativeView();
      return;
    }
    const lesson = data.lessons.find((l) => String(l.id) === state.currentViewId) || data.lessons[0];
    els.lessonContainer.innerHTML =
      renderLessonHeader(lesson) +
      `<div class="tabs-bar">${TABS.map((t) => `
        <button type="button" class="tab-btn ${state.currentTab === t.key ? "active" : ""}" data-tab="${t.key}">
          <span class="tab-icon">${t.icon}</span><span class="tab-label">${t.label}</span>
        </button>`).join("")}</div>` +
      renderLessonTab(lesson) +
      renderFooterNav();
  }

  function switchView(viewId) {
    const idStr = String(viewId || "");
    if (!idStr || idStr === state.currentViewId) {
      closeSidebar();
      return;
    }
    stopAudio();
    state.currentViewId = idStr;
    state.currentTab = "text";
    savePrefs();
    renderNav();
    renderCurrentView();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== 事件監聽與啟動 ====================
  function syncTopbarUI() {
    const isJp = state.pinyinScheme === "jp";
    els.pinyinSchemeBtn.textContent = isJp ? "粵拼" : "廣拼";
    els.pinyinSchemeBtn.classList.toggle("active", isJp);
  }

  function openSidebar() {
    els.sidebar.classList.add("open");
    els.sidebarOverlay.classList.add("show");
  }

  function closeSidebar() {
    els.sidebar.classList.remove("open");
    els.sidebarOverlay.classList.remove("show");
  }

  els.lessonNav.addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-item");
    if (btn) switchView(btn.dataset.viewId);
  });

  els.lessonContainer.addEventListener("click", (e) => {
    const t = e.target;

    const tabBtn = t.closest(".tab-btn");
    if (tabBtn) {
      stopAudio();
      state.currentTab = tabBtn.dataset.tab;
      renderCurrentView();
      return;
    }

    const playAllBtn = t.closest(".js-play-all");
    if (playAllBtn) {
      startPlayAll(playAllBtn);
      return;
    }

    const audioTrigger = t.closest(".js-audio-trigger");
    if (audioTrigger) {
      playSegment(audioTrigger.dataset.audio, audioTrigger, audioTrigger.dataset.label, false);
      return;
    }

    const commJump = t.closest(".js-comm-jump");
    if (commJump) {
      const target = document.getElementById(commJump.dataset.target);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const jumpBtn = t.closest(".js-view-jump");
    if (jumpBtn && !jumpBtn.disabled && jumpBtn.dataset.viewId) {
      switchView(jumpBtn.dataset.viewId);
    }
  });

  els.pinyinSchemeBtn.addEventListener("click", () => {
    stopAudio();
    state.pinyinScheme = state.pinyinScheme === "gz" ? "jp" : "gz";
    syncTopbarUI();
    savePrefs();
    renderCurrentView();
    showToast(state.pinyinScheme === "jp" ? "已切換為香港粵拼（Jyutping）" : "已切換為原書《廣州話拼音方案》");
  });

  els.miniStopBtn.addEventListener("click", stopAudio);
  els.menuToggleBtn.addEventListener("click", openSidebar);
  els.closeSidebarBtn.addEventListener("click", closeSidebar);
  els.sidebarOverlay.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (els.sidebar.classList.contains("open")) closeSidebar();
    else if (!audio.paused) stopAudio();
  });

  els.bookTitle.textContent = data.bookTitle || "地道粵語（香港話）";
  els.bookSubtitle.textContent = data.bookSubtitle || "";
  syncTopbarUI();
  renderNav();
  renderCurrentView();
})();
