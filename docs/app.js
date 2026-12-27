/* AGENTS.md Oluşturucu — istemci mantığı (bağımlılık yok) */
(function () {
  "use strict";

  const DATA = window.KURAL_DATA;
  const ALL_IDS = DATA.ids;
  const LS_KEY = "agents-builder-v1";

  const I18N = {
    tr: {
      docTitle: "AGENTS.md Oluşturucu",
      brand: "AGENTS.md Oluşturucu",
      sub: "İstediğin kuralları seç, kopyala, OpenCode'da kullan.",
      heroTitle: "Kendi AGENTS.md dosyanı 30 saniyede oluştur",
      heroDesc: "Aşağıdaki **maddelerden** istediklerini işaretle; sağdaki kutuya yalnızca seçtiklerin yazılır. Hepsini almak zorunda değilsin — bir bölümün kutusu o bölümün tamamını açar/kapatır, tek tek maddeleri de kapatabilirsin.",
      steps: [
        "İstediğin maddelerin kutularını işaretle.",
        "**📋 Kopyala**'ya bas (veya **⬇️ AGENTS.md indir**).",
        "Dosyayı `~/.config/opencode/AGENTS.md` (Windows: `%USERPROFILE%\\.config\\opencode\\AGENTS.md`) olarak kaydet; OpenCode her sohbette okur."
      ],
      listTitle: "Maddeler",
      btnAll: "Tümünü seç",
      btnNone: "Temizle",
      count: (n, t) => `${n}/${t} madde`,
      outTitle: "Sonuç",
      outCount: (n) => `${n} madde seçili`,
      btnCopy: "📋 Kopyala",
      btnDownload: "⬇️ AGENTS.md indir",
      copied: "✅ Kopyalandı!",
      copyFail: "⚠️ Kopyalanamadı — metin seçildi, Ctrl+C'ye bas.",
      hint: "Kopyala yalnızca seçtiğin maddeleri panoya kopyalar. Yapıştır: `~/.config/opencode/AGENTS.md`",
      empty: "Henüz madde seçmedin. Soldan istediklerinin kutusunu işaretle.",
      repo: "GitHub deposu",
      vibe: "🤖 Bu proje vibecoding ile hazırlanmıştır."
    },
    en: {
      docTitle: "AGENTS.md Builder",
      brand: "AGENTS.md Builder",
      sub: "Pick the rules you want, copy, use in OpenCode.",
      heroTitle: "Build your own AGENTS.md in 30 seconds",
      heroDesc: "**Tick the items** you want below; only your selections are written to the box on the right. You don't have to take everything — a section's checkbox turns the whole section on/off, and you can turn individual items off too.",
      steps: [
        "Tick the boxes for the items you want.",
        "Click **📋 Copy** (or **⬇️ Download AGENTS.md**).",
        "Save it as `~/.config/opencode/AGENTS.md` (Windows: `%USERPROFILE%\\.config\\opencode\\AGENTS.md`); OpenCode reads it in every chat."
      ],
      listTitle: "Rules",
      btnAll: "Select all",
      btnNone: "Clear",
      count: (n, t) => `${n}/${t} items`,
      outTitle: "Result",
      outCount: (n) => `${n} items selected`,
      btnCopy: "📋 Copy",
      btnDownload: "⬇️ Download AGENTS.md",
      copied: "✅ Copied!",
      copyFail: "⚠️ Copy failed — text selected, press Ctrl+C.",
      hint: "Copy puts only your selected items on the clipboard. Paste into: `~/.config/opencode/AGENTS.md`",
      empty: "No items selected yet. Tick the boxes you want on the left.",
      repo: "GitHub repo",
      vibe: "🤖 This project was made with vibecoding."
    }
  };

  let lang = "tr";
  let active = new Set(ALL_IDS);
  let copyTimer = null;

  const $ = (id) => document.getElementById(id);

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function inlineMd(s) {
    let t = esc(s);
    t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
    t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    return t;
  }

  function itemDisplay(text) {
    const stripped = text.replace(/^(?:- |\d+\.\s+)/, "");
    return inlineMd(stripped).replace(/\n\s*-\s+/g, "<br>• ");
  }

  function buildMarkdown(data, set) {
    const out = [data.title, "", data.intro];
    data.sections.forEach((sec, si) => {
      const items = sec.items.filter((_, ii) => set.has(`s${si}i${ii}`));
      if (!items.length) return;
      out.push("", sec.title);
      // Preamble belongs to the items before the first subheading; skip it if only sub-section items remain
      if (sec.preamble && items.some((it) => !it.subhead)) out.push("", sec.preamble);
      let curSub = null;
      let needBlank = true;
      for (const it of items) {
        if (it.subhead && it.subhead !== curSub) {
          curSub = it.subhead;
          out.push("", it.subhead);
          needBlank = true;
        }
        if (needBlank) { out.push(""); needBlank = false; }
        out.push(it.text);
      }
    });
    return out.join("\n") + "\n";
  }

  function save() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ lang: lang, active: [...active] }));
    } catch (e) { /* ignore */ }
  }

  function load() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      if (s.lang === "tr" || s.lang === "en") lang = s.lang;
      if (Array.isArray(s.active)) {
        active = new Set(s.active.filter((id) => ALL_IDS.includes(id)));
      }
    } catch (e) { /* ignore */ }
    try {
      const qp = new URLSearchParams(location.search).get("lang");
      if (qp === "tr" || qp === "en") lang = qp;
    } catch (e) { /* ignore */ }
  }

  /* ---------- render ---------- */
  function renderSections() {
    const box = $("sections");
    const d = DATA[lang];
    box.innerHTML = d.sections.map((sec, si) => {
      const ids = sec.items.map((_, ii) => `s${si}i${ii}`);
      const on = ids.filter((id) => active.has(id)).length;
      const items = sec.items.map((it, ii) => {
        const id = `s${si}i${ii}`;
        const showSub = it.subhead && (ii === 0 || sec.items[ii - 1].subhead !== it.subhead);
        const subHtml = showSub ? `<div class="subhead">${esc(it.subhead.replace(/^###\s*/, ""))}</div>` : "";
        return `${subHtml}<li><label class="item"><input type="checkbox" data-id="${id}" ${active.has(id) ? "checked" : ""}><span class="item-text">${itemDisplay(it.text)}</span></label></li>`;
      }).join("");
      return `<section class="sec${on === 0 ? " off" : ""}" data-sec-index="${si}">
        <div class="sec-head">
          <label class="sec-all-wrap"><input type="checkbox" data-sec="${si}" ${on === ids.length ? "checked" : ""} aria-label="${esc(sec.title)}"><span class="sec-title">${esc(sec.title.replace(/^##\s*/, ""))}</span></label>
          <span class="sec-count">${on}/${ids.length}</span>
        </div>
        ${sec.preamble ? `<p class="preamble">${inlineMd(sec.preamble)}</p>` : ""}
        <ul class="items">${items}</ul>
      </section>`;
    }).join("");
    syncMasters();
  }

  function syncMasters() {
    document.querySelectorAll(".sec").forEach((card) => {
      const boxes = [...card.querySelectorAll("input[data-id]")];
      const on = boxes.filter((b) => b.checked).length;
      const master = card.querySelector("input[data-sec]");
      if (master) {
        master.checked = on > 0 && on === boxes.length;
        master.indeterminate = on > 0 && on < boxes.length;
      }
      const cnt = card.querySelector(".sec-count");
      if (cnt) cnt.textContent = `${on}/${boxes.length}`;
      card.classList.toggle("off", on === 0);
    });
  }

  function updateOutput() {
    const t = I18N[lang];
    const md = active.size ? buildMarkdown(DATA[lang], active) : "";
    const outText = $("outText");
    outText.textContent = md;
    outText.classList.toggle("hidden", !md);
    const emp = $("outEmpty");
    emp.textContent = t.empty;
    emp.classList.toggle("hidden", !!md);
    $("countPill").textContent = t.count(active.size, ALL_IDS.length);
    $("outCount").textContent = t.outCount(active.size);
    $("btnCopy").disabled = !md;
    $("btnDownload").disabled = !md;
  }

  function applyLang() {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.title = t.docTitle;
    $("brandTitle").textContent = t.brand;
    $("brandSub").textContent = t.sub;
    $("heroTitle").textContent = t.heroTitle;
    $("heroDesc").innerHTML = inlineMd(t.heroDesc);
    $("steps").innerHTML = t.steps.map((s) => `<li>${inlineMd(s)}</li>`).join("");
    $("listTitle").textContent = t.listTitle;
    $("btnAll").textContent = t.btnAll;
    $("btnNone").textContent = t.btnNone;
    $("outTitle").textContent = t.outTitle;
    $("outHint").innerHTML = inlineMd(t.hint);
    $("btnCopy").textContent = t.btnCopy;
    $("btnCopy").classList.remove("copied");
    $("btnDownload").textContent = t.btnDownload;
    $("repoLink").textContent = t.repo;
    $("vibeNote").textContent = t.vibe;
    $("langTr").classList.toggle("on", lang === "tr");
    $("langEn").classList.toggle("on", lang === "en");
    $("langTr").setAttribute("aria-pressed", lang === "tr" ? "true" : "false");
    $("langEn").setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    renderSections();
    updateOutput();
  }

  /* ---------- events ---------- */
  function onSectionChange(e) {
    const t = e.target;
    if (t.matches("input[data-id]")) {
      const id = t.dataset.id;
      if (t.checked) active.add(id); else active.delete(id);
    } else if (t.matches("input[data-sec]")) {
      const si = Number(t.dataset.sec);
      DATA[lang].sections[si].items.forEach((_, ii) => {
        const id = `s${si}i${ii}`;
        if (t.checked) active.add(id); else active.delete(id);
        const box = document.querySelector(`#sections input[data-id="${id}"]`);
        if (box) box.checked = t.checked;
      });
    } else {
      return;
    }
    syncMasters();
    updateOutput();
    save();
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* fallback below */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  function selectOutput() {
    const el = $("outText");
    try {
      el.focus();
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) { /* ignore */ }
  }

  async function onCopy() {
    const text = $("outText").textContent;
    if (!text) return;
    const ok = await copyToClipboard(text);
    if (!ok) selectOutput();
    const t = I18N[lang];
    const b = $("btnCopy");
    b.textContent = ok ? t.copied : t.copyFail;
    b.classList.toggle("copied", ok);
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      b.textContent = I18N[lang].btnCopy;
      b.classList.remove("copied");
    }, 1800);
  }

  function onDownload() {
    const text = $("outText").textContent;
    if (!text) return;
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AGENTS.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    save();
    applyLang();
  }

  /* ---------- init ---------- */
  load();
  $("sections").addEventListener("change", onSectionChange);
  $("btnAll").addEventListener("click", () => {
    active = new Set(ALL_IDS);
    renderSections();
    updateOutput();
    save();
  });
  $("btnNone").addEventListener("click", () => {
    active = new Set();
    renderSections();
    updateOutput();
    save();
  });
  $("btnCopy").addEventListener("click", onCopy);
  $("btnDownload").addEventListener("click", onDownload);
  $("langTr").addEventListener("click", () => setLang("tr"));
  $("langEn").addEventListener("click", () => setLang("en"));
  applyLang();
})();
