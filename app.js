(() => {
  const KEY = "babyready.v1";
  const DAY = 864e5;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- state ----------
  const blank = () => ({ v: 1, settings: { due: "", birth: "", nameA: "", nameB: "", t: 0 }, items: {}, custom: {} });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = blank(); }
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  const now = () => Date.now();

  function merge(inc) {
    if (!inc || inc.v !== 1) throw new Error("Not a Baby Ready file");
    if ((inc.settings?.t || 0) > (S.settings.t || 0)) S.settings = inc.settings;
    for (const k of ["items", "custom"]) {
      for (const [id, val] of Object.entries(inc[k] || {})) {
        if (!S[k][id] || (val.t || 0) > (S[k][id].t || 0)) S[k][id] = val;
      }
    }
    save();
  }

  // ---------- dates ----------
  const parse = (s) => { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const diffDays = (a, b) => Math.round((a - b) / DAY);
  const fmt = (d) => d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });

  const name = (w) => w === "a" ? (S.settings.nameA || "Dad") : w === "b" ? (S.settings.nameB || "Mom") : "Both";

  function gestWeek() {
    const due = parse(S.settings.due);
    if (!due) return null;
    const ga = 280 - diffDays(due, today());
    return { w: Math.floor(ga / 7), d: ga % 7, ga };
  }

  // ---------- status ----------
  function renderStatus() {
    const due = parse(S.settings.due), birth = parse(S.settings.birth), t = today();
    let html;
    if (birth) {
      const age = diffDays(t, birth);
      html = `<b>Baby is ${age} day${age === 1 ? "" : "s"} old</b>${Math.floor(age / 7)} weeks ${age % 7} days`;
    } else if (due) {
      const g = gestWeek(), left = diffDays(due, t), term = diffDays(addDays(due, -21), t);
      html = `<b>${g.w} weeks ${g.d} days</b>${left >= 0 ? `${left} days to due date` : `${-left} days past due date`}` +
        (term > 0 ? ` · full term (37 weeks) in ${term} days` : " · full term");
    } else {
      html = `<b>Welcome</b>Set your due date in Settings to see what is due when.`;
    }
    $("#status").innerHTML = html;
  }

  // ---------- tasks ----------
  function allTasks() {
    const due = parse(S.settings.due), birth = parse(S.settings.birth);
    const out = [];
    for (const t of window.TASKS) {
      const st = S.items[t.id] || {};
      if (st.hidden) continue;
      let date = null, est = false;
      if (t.week != null && due) date = addDays(due, -(40 - t.week) * 7);
      if (t.day != null) { const base = birth || due; if (base) date = addDays(base, t.day); est = !birth; }
      out.push({ ...t, who: st.who || t.who, done: !!st.done, date, est, after: t.day != null, builtin: true });
    }
    for (const [id, c] of Object.entries(S.custom)) {
      if (c.deleted) continue;
      out.push({ id, title: c.title, who: c.who, cat: "Ours", note: "", date: parse(c.date), done: !!c.done, custom: true });
    }
    return out;
  }

  function taskHTML(t) {
    const when = t.date ? (t.est ? `around ${fmt(t.date)} (estimated)` : fmt(t.date)) :
      t.after ? `day ${t.day} after birth` : `by week ${t.week}`;
    return `<div class="task ${t.done ? "done" : ""}" data-id="${esc(t.id)}">
      <input type="checkbox" ${t.done ? "checked" : ""} aria-label="Done">
      <div class="body">
        <div class="title">${esc(t.title)}</div>
        <div class="meta"><button class="chip who" title="Tap to change who">${esc(name(t.who))}</button>${esc(t.cat)} · ${esc(when)}</div>
        ${t.note ? `<div class="note">${esc(t.note)}</div>` : ""}
      </div>
      <button class="x" title="${t.custom ? "Delete" : "Hide"}" aria-label="Remove">×</button>
    </div>`;
  }

  function renderTasks() {
    const f = $("#whoFilter").value || "all";
    const t0 = today(), wk = addDays(t0, 7), two = addDays(t0, 21);
    let list = allTasks().filter((t) => f === "all" || t.who === f || (f !== "both" && t.who === "both"));
    const byDate = (a, b) => (a.date || Infinity) - (b.date || Infinity);
    list.sort(byDate);
    const open = list.filter((t) => !t.done), done = list.filter((t) => t.done);
    const birthSet = !!S.settings.birth;
    const groups = [
      ["Overdue", "overdue", open.filter((t) => t.date && t.date < t0 && !(t.after && !birthSet))],
      ["This week", "week", open.filter((t) => t.date && t.date >= t0 && t.date <= wk && !(t.after && !birthSet))],
      ["Next few weeks", "", open.filter((t) => t.date && t.date > wk && t.date < two && !(t.after && !birthSet))],
      ["Later", "", open.filter((t) => (!t.date || t.date >= two) && !(t.after && !birthSet))],
      ["After the baby arrives", "", open.filter((t) => t.after && !birthSet)],
    ];
    let html = groups.filter((g) => g[2].length).map(([h, cls, ts]) => `<h2 class="${cls}">${h} (${ts.length})</h2>` + ts.map(taskHTML).join("")).join("");
    if (!html) html = `<p class="empty">Nothing open here. Nice work.</p>`;
    if (done.length) html += `<details><summary>Done (${done.length})</summary>${done.map(taskHTML).join("")}</details>`;
    $("#taskList").innerHTML = html;
  }

  $("#taskList").addEventListener("click", (e) => {
    const row = e.target.closest(".task"); if (!row) return;
    const id = row.dataset.id, isCustom = !!S.custom[id];
    const rec = isCustom ? S.custom[id] : (S.items[id] = S.items[id] || {});
    if (e.target.matches("input[type=checkbox]")) rec.done = e.target.checked;
    else if (e.target.matches(".who")) {
      const cur = rec.who || window.TASKS.find((t) => t.id === id)?.who || "both";
      rec.who = { both: "a", a: "b", b: "both" }[cur];
    } else if (e.target.matches(".x")) {
      if (isCustom) { if (!confirm("Delete this task?")) return; rec.deleted = true; }
      else rec.hidden = true;
    } else return;
    rec.t = now(); save(); render();
  });

  // add custom task
  const fillWho = (sel, withAll) => {
    sel.innerHTML = (withAll ? `<option value="all">Everyone</option>` : "") +
      ["both", "a", "b"].map((w) => `<option value="${w}">${esc(withAll && w !== "both" ? name(w) + " (+ shared)" : name(w))}</option>`).join("");
  };
  $("#addBtn").onclick = () => { $("#addForm").hidden = false; $("#addDate").value = iso(addDays(today(), 7)); $("#addTitle").focus(); };
  $("#addCancel").onclick = () => { $("#addForm").hidden = true; };
  $("#addForm").onsubmit = (e) => {
    e.preventDefault();
    const id = "c" + now().toString(36) + Math.random().toString(36).slice(2, 6);
    S.custom[id] = { title: $("#addTitle").value.trim(), date: $("#addDate").value, who: $("#addWho").value, done: false, t: now() };
    save(); e.target.reset(); $("#addForm").hidden = true; render();
  };
  $("#whoFilter").onchange = renderTasks;

  // ---------- know ----------
  function renderCards() {
    const q = $("#search").value.trim().toLowerCase();
    const g = gestWeek(), born = !!S.settings.birth;
    const cur = born ? 99 : (g ? g.w : 0);
    const cards = window.CARDS.filter((c) => !(S.items["k:" + c.id]?.hidden))
      .filter((c) => !q || (c.title + " " + c.bullets.join(" ") + " " + (c.callNow || "")).toLowerCase().includes(q));
    const now_ = cards.filter((c) => c.pin || c.from <= cur), later = cards.filter((c) => !c.pin && c.from > cur);
    const cardHTML = (c, open) => `<details class="card ${c.pin ? "pin" : ""}" ${open ? "open" : ""} data-id="${c.id}">
      <summary><h4 style="display:inline">${esc(c.title)}</h4> <span class="chip">${esc(c.tag)}</span></summary>
      <ul>${c.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      ${c.callNow ? `<div class="call"><b>Call now:</b> ${esc(c.callNow)}</div>` : ""}
      ${c.sources.length ? `<div class="src">Source: ${c.sources.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(" · ")}</div>` : ""}
    </details>`;
    let html = "";
    if (now_.length) html += `<h2>Relevant now</h2>` + now_.map((c) => cardHTML(c, c.pin || !!q)).join("");
    if (later.length) html += `<h2>Coming up</h2>` + later.map((c) => cardHTML(c, !!q)).join("");
    $("#cardList").innerHTML = html || `<p class="empty">No matches.</p>`;
  }
  $("#search").oninput = renderCards;

  // ---------- settings ----------
  for (const k of ["due", "birth", "nameA", "nameB"]) {
    const el = $("#" + (k === "due" ? "dueDate" : k === "birth" ? "birthDate" : k));
    el.onchange = () => { S.settings[k] = el.value.trim(); S.settings.t = now(); save(); render(); };
  }
  function renderSettings() {
    $("#dueDate").value = S.settings.due; $("#birthDate").value = S.settings.birth;
    $("#nameA").value = S.settings.nameA; $("#nameB").value = S.settings.nameB;
    const hidden = window.TASKS.filter((t) => S.items[t.id]?.hidden);
    $("#hiddenList").innerHTML = hidden.length
      ? hidden.map((t) => `<div>${esc(t.title)} <button class="chip" data-restore="${t.id}">Restore</button></div>`).join("")
      : "None.";
  }
  $("#hiddenList").onclick = (e) => {
    const id = e.target.dataset.restore; if (!id) return;
    S.items[id].hidden = false; S.items[id].t = now(); save(); render();
  };

  const b64 = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const unb64 = (s) => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));
  const msg = (t) => { $("#syncMsg").textContent = t; };

  $("#shareBtn").onclick = async () => {
    const url = location.origin + location.pathname + "#sync=" + b64(JSON.stringify(S));
    try {
      if (navigator.share) await navigator.share({ title: "Baby Ready sync", url });
      else { await navigator.clipboard.writeText(url); msg("Link copied. Open it on the other phone."); }
    } catch (e) { if (e.name !== "AbortError") { prompt("Copy this link:", url); } }
  };
  $("#exportBtn").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: "application/json" }));
    a.download = `baby-ready-${iso(today())}.json`; a.click();
  };
  $("#importFile").onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { merge(JSON.parse(await f.text())); msg("Backup merged."); render(); } catch (err) { msg("Could not read that file: " + err.message); }
    e.target.value = "";
  };

  function checkSyncHash() {
    const m = location.hash.match(/^#sync=(.+)$/); if (!m) return;
    try { merge(JSON.parse(unb64(m[1]))); alert("Synced. Progress from the other phone has been merged."); }
    catch (err) { alert("That sync link did not work: " + err.message); }
    history.replaceState(null, "", location.pathname);
  }

  // ---------- tabs ----------
  document.querySelectorAll("nav button").forEach((b) => b.onclick = () => {
    document.querySelectorAll("nav button, .tab").forEach((x) => x.classList.remove("on"));
    b.classList.add("on"); $("#" + b.dataset.tab).classList.add("on"); scrollTo(0, 0);
  });

  function render() {
    const f = $("#whoFilter").value;
    fillWho($("#whoFilter"), true); $("#whoFilter").value = f || "all";
    const w = $("#addWho").value; fillWho($("#addWho"), false); $("#addWho").value = w || "both";
    renderStatus(); renderTasks(); renderCards(); renderSettings();
  }

  checkSyncHash();
  window.addEventListener("hashchange", () => { checkSyncHash(); render(); });
  render();
  if (!S.settings.due) document.querySelector('nav button[data-tab="settings"]').click();
  // refresh "today" if the app stays open past midnight
  document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
