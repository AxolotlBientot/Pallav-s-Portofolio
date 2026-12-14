/* In-browser project editor at #/admin. Saves to this browser (localStorage); "Export" produces the file to publish. */
(function () {
  const KEY = "pallav_projects", $ = s => document.querySelector(s), O = window.ORIGINS;
  const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const SEC = [["overview", "Project overview"], ["motivation", "Motivation and objectives"], ["requirements", "Requirements and constraints"], ["concepts", "Initial concepts and sketches"], ["research", "Research and technical feasibility"], ["calculations", "Engineering calculations and design"], ["components", "Components and technologies"], ["development", "Development and manufacturing"], ["testing", "Testing and validation"], ["problems", "Problems encountered and solutions"], ["results", "Results"], ["future", "Future improvements"], ["gallery", "Photo gallery and technical documentation"]];
  const base = window.PROJECTS.slice(), baseIds = new Set(base.map(p => p.id));
  let edit = null, msg = "";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); return true; }
    catch (e) { msg = "Browser storage is full. Export your projects, then use smaller or fewer images."; return false; }
  }
  function sync() { const loc = load(), over = new Map(loc.map(p => [p.id, p])); window.PROJECTS.length = 0; base.forEach(p => { const o = over.get(p.id); if (!o) window.PROJECTS.push(p); else if (!o._deleted) window.PROJECTS.push(Object.assign({ _local: true }, o)); }); loc.filter(p => !baseIds.has(p.id) && !p._deleted).forEach(p => window.PROJECTS.push(Object.assign({ _local: true }, p))); }
  sync();
  const list = s => s.split(",").map(x => x.trim()).filter(Boolean);
  const shrink = f => new Promise(res => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = im.width * k; c.height = im.height * k; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .8)); }; im.src = r.result; }; r.readAsDataURL(f); });
  const GK = "pallav_gh", gh = () => { try { return JSON.parse(localStorage.getItem(GK)) || {}; } catch (e) { return {}; } };
  const b64 = s => btoa(unescape(encodeURIComponent(s)));
  async function api(g, method, path, body) {
    const r = await fetch("https://api.github.com/repos/" + g.repo + "/contents/" + path + (method === "GET" ? "?ref=" + encodeURIComponent(g.branch) : ""), { method, headers: { Authorization: "Bearer " + g.token, Accept: "application/vnd.github+json" }, body: body ? JSON.stringify(body) : undefined });
    if (method === "GET" && r.status === 404) return null;
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || r.status);
    return r.json();
  }
  async function put(g, path, content64, message) { const ex = await api(g, "GET", path); await api(g, "PUT", path, Object.assign({ message, content: content64, branch: g.branch }, ex ? { sha: ex.sha } : {})); }
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  async function publish(g, say) {
    const all = JSON.parse(JSON.stringify(window.PROJECTS.map(({ _local, ...p }) => p)));
    for (const p of all) for (let i = 0; i < (p.images || []).length; i++) if (p.images[i].startsWith("data:")) {
      const path = "assets/projects/" + p.id + "/" + hash(p.images[i]) + ".jpg"; say("Uploading image " + (i + 1) + " of " + p.title + "…");
      await put(g, path, p.images[i].split(",")[1], "Add image for " + p.title); p.images[i] = path;
    }
    say("Saving projects…"); await put(g, "projects.js", b64("window.PROJECTS = " + JSON.stringify(all, null, 2) + ";\n"), "Update projects");
    say("Saving site settings…"); await put(g, "site.js", b64("window.SITE = " + JSON.stringify(window.SITE, null, 2) + ";\nwindow.ORIGINS = " + JSON.stringify(window.ORIGINS) + ";\nwindow.STATUSES = " + JSON.stringify(window.STATUSES) + ";\n"), "Update site settings");
    say("Published. GitHub Pages will show the changes in about a minute.");
  }
  const nav = () => { window.dispatchEvent(new Event("hashchange")); };
  const field = (id, label, val, type) => `<label>${label}<input id="${id}" type="${type || "text"}" value="${esc(val)}"></label>`;

  function html() {
    const e = edit && window.PROJECTS.find(p => p.id === edit) || {}, loc = window.PROJECTS;
    return `<h1>Project editor</h1><p class="notice">Projects you add here are saved in <strong>this browser only</strong>. To publish them, click <em>Export</em> and replace <code>projects.js</code> with the downloaded file, then push to GitHub.</p>${msg ? `<p class="notice" role="alert">${esc(msg)}</p>` : ""}
    <form id="f" class="form"><h2>${edit ? "Edit project" : "New project"}</h2>
      ${field("title", "Title", e.title)}
      <label>Description (shown on card)<textarea id="description" rows="3">${esc(e.description)}</textarea></label>
      <label>Type<select id="origin">${Object.entries(O).map(([k, v]) => `<option value="${k}" ${e.origin === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
      ${field("institution", "Institution (optional, e.g. ÉNA, ÉTS)", e.institution)}
      <div class="row">${field("start", "Start", e.start, "month")}${field("end", "End (blank if ongoing)", e.end, "month")}
      <label>Status<select id="status">${window.STATUSES.map(s => `<option ${e.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></label></div>
      ${field("technologies", "Technologies (comma separated)", (e.technologies || []).join(", "))}
      ${field("disciplines", "Disciplines (comma separated)", (e.disciplines || []).join(", "))}
      ${field("collaborators", "Co-op with (comma separated names, blank if solo)", (e.collaborators || []).join(", "))}
      <label>Links (one per line: Label | https://url)<textarea id="links" rows="2">${esc((e.links || []).map(l => l.label + " | " + l.url).join("\n"))}</textarea></label>
      <label>Images (first one is the cover)<input id="imgs" type="file" accept="image/*" multiple></label>
      ${(e.images || []).length ? `<div class="thumbs">${e.images.map((s, i) => `<label class="th"><img src="${esc(s)}" alt=""><span><input type="checkbox" class="rm" value="${i}"> remove</span></label>`).join("")}</div>` : ""}
      <details><summary>Documentation sections (optional, HTML allowed)</summary>${SEC.map(([k, h]) => `<label>${h}<textarea data-sec="${k}" rows="3">${esc((e.sections || {})[k])}</textarea></label>`).join("")}</details>
      <button class="btn dark" type="submit">${edit ? "Save changes" : "Add project"}</button>${edit ? ' <button class="btn dark" type="button" id="cancel">Cancel</button>' : ""}
    </form>
    <h2>Your projects</h2>
    ${loc.length ? `<ul class="plist">${loc.map(p => `<li><a href="#/project/${p.id}">${esc(p.title)}</a> <button class="chip" data-edit="${p.id}">Edit</button> <button class="chip" data-del="${p.id}">Delete</button></li>`).join("")}</ul>` : "<p>No projects yet.</p>"}
    <p><button class="btn dark" id="exp" type="button">Export projects.js</button> <button class="btn dark" id="imp" type="button">Import projects.js</button><input id="impf" type="file" accept=".js,.json" hidden></p>
    <h2>Publish to GitHub</h2><p>Saves your projects, About and Contact into your GitHub repository so the live site updates (GitHub Pages rebuilds in about a minute). Create a fine-grained token at github.com/settings/tokens, limited to this one repository, with <strong>Contents: read and write</strong>. The token stays in this browser only.</p>
    <form id="gf" class="form">${(g => `<label>Repository (owner/name)<input id="grepo" value="${esc(g.repo)}" placeholder="yourname/portfolio"></label><label>Branch<input id="gbranch" value="${esc(g.branch || "main")}"></label><label>Token<input id="gtoken" type="password" value="${esc(g.token)}" autocomplete="off"></label>`)(gh())}<div><button class="btn dark" type="submit">Publish to GitHub</button></div><p id="pubmsg" role="status"></p></form>`;
  }
  function bind() {
    const f = $("#f");
    f.onsubmit = async ev => {
      ev.preventDefault(); const loc = load(), old = window.PROJECTS.find(p => p.id === edit), v = i => $("#" + i).value.trim();
      const keep = (old ? old.images : []).filter((s, i) => ![...document.querySelectorAll(".rm:checked")].some(c => +c.value === i));
      const neu = await Promise.all([...$("#imgs").files].map(shrink));
      const sections = {}; document.querySelectorAll("[data-sec]").forEach(t => { if (t.value.trim()) sections[t.dataset.sec] = t.value.trim(); });
      let id = old ? old.id : v("title").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
      if (!old) { let n = id, i = 2; while (baseIds.has(n) || loc.some(p => p.id === n)) n = id + "-" + i++; id = n; }
      const p = { id, title: v("title"), description: v("description"), origin: v("origin"), institution: v("institution"), start: v("start"), end: v("end"), status: v("status"), technologies: list(v("technologies")), disciplines: list(v("disciplines")), collaborators: list(v("collaborators")), links: v("links").split("\n").map(l => l.split("|").map(x => x.trim())).filter(a => a[1]).map(a => ({ label: a[0] || a[1], url: a[1] })), images: keep.concat(neu), sections };
      const out = loc.some(x => x.id === id) ? loc.map(x => x.id === id ? p : x) : loc.concat(p);
      if (!p.title) { msg = "Add a title."; return nav(); }
      msg = save(out) ? "Saved “" + p.title + "”." : msg; edit = null; sync(); nav();
    };
    $("#cancel") && ($("#cancel").onclick = () => { edit = null; msg = ""; nav(); });
    document.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => { edit = b.dataset.edit; msg = ""; nav(); window.scrollTo(0, 0); });
    document.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { if (confirm("Delete this project? (Publish to make it permanent.)")) { const id = b.dataset.del, l = load().filter(p => p.id !== id); if (baseIds.has(id)) l.push({ id, _deleted: true }); save(l); msg = "Deleted."; sync(); nav(); } });
    $("#exp").onclick = () => { const all = window.PROJECTS.map(({ _local, ...p }) => p), a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["window.PROJECTS = " + JSON.stringify(all, null, 2) + ";\n"], { type: "text/javascript" })); a.download = "projects.js"; a.click(); };
    $("#gf").onsubmit = async ev => { ev.preventDefault(); const g = { repo: $("#grepo").value.trim(), branch: $("#gbranch").value.trim() || "main", token: $("#gtoken").value.trim() }, m = $("#pubmsg"); if (!/^[\w.-]+\/[\w.-]+$/.test(g.repo) || !g.token) { m.textContent = "Enter the repository as owner/name and a token."; return; } localStorage.setItem(GK, JSON.stringify(g)); try { await publish(g, t => m.textContent = t); } catch (x) { m.textContent = "Publish failed: " + x.message + ". Check the repository name, branch and token permissions."; } };
    $("#imp").onclick = () => $("#impf").click();
    $("#impf").onchange = e => { const r = new FileReader(); r.onload = () => { try { const m = r.result.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/), arr = JSON.parse(m ? m[1] : r.result); save(load().concat(arr.filter(p => p.id && !load().some(x => x.id === p.id) && !baseIds.has(p.id)))); msg = "Imported."; } catch (x) { msg = "Could not read that file."; } sync(); nav(); }; r.readAsText(e.target.files[0]); };
  }
  window.ADMIN = { html, bind };

  /* About + Contact: inline editing */
  const SK = "pallav_site", S = window.SITE, AB = [["bio", "About me"]];
  const CT = [["linkedin", "LinkedIn URL"], ["github", "GitHub URL"], ["email", "Email address"], ["cv", "CV file path or URL (e.g. assets/cv.pdf)"]];
  try { const st = JSON.parse(localStorage.getItem(SK)) || {}; Object.keys(st.about || {}).forEach(k => st.about[k] && (S.about[k] = st.about[k])); Object.keys(st.links || {}).forEach(k => st.links[k] && (S.links[k] = st.links[k])); } catch (e) { }
  const ed = { about: false, contact: false };
  const saveSite = () => { try { localStorage.setItem(SK, JSON.stringify({ about: S.about, links: S.links })); return true; } catch (e) { return false; } };
  const exportSite = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["window.SITE = " + JSON.stringify(S, null, 2) + ";\nwindow.ORIGINS = " + JSON.stringify(window.ORIGINS) + ";\nwindow.STATUSES = " + JSON.stringify(window.STATUSES) + ";\n"], { type: "text/javascript" })); a.download = "site.js"; a.click(); };
  const bar = k => `<p><button class="btn dark" id="ed" type="button">Edit</button> <button class="btn dark" id="exs" type="button">Export site.js</button> <a class="btn dark" href="#/admin">Publish to GitHub</a></p>`;
  function form(kind, rows, src) { return `<form id="sf" class="form"><h2>${kind === "about" ? "Edit About" : "Edit Contact"}</h2>${rows.map(([k, l]) => kind === "about" ? `<label>${l}<textarea data-k="${k}" rows="10">${esc(src[k])}</textarea></label>` : `<label>${l}<input data-k="${k}" value="${esc(src[k])}"></label>`).join("")}<div><button class="btn dark" type="submit">Save</button> <button class="btn dark" type="button" id="cn">Cancel</button></div></form><p class="pending">Saved in this browser. Use Export site.js and replace site.js to publish.</p>`; }
  function pageBind(kind, src) {
    const go = () => nav();
    $("#ed") && ($("#ed").onclick = () => { ed[kind] = true; go(); });
    $("#exs") && ($("#exs").onclick = exportSite);
    $("#cn") && ($("#cn").onclick = () => { ed[kind] = false; go(); });
    $("#sf") && ($("#sf").onsubmit = e => { e.preventDefault(); document.querySelectorAll("#sf [data-k]").forEach(i => src[i.dataset.k] = i.value.trim()); saveSite(); ed[kind] = false; go(); });
  }
  const filled = o => Object.values(o).some(Boolean);
  window.ADMIN.aboutHtml = () => ed.about ? "<h1>About</h1>" + form("about", AB, S.about) : `<h1>About</h1>${filled(S.about) ? `<div class="doc"><p class="rv">${esc(S.about.bio).replace(/\n/g, "<br>")}</p></div>${bar()}` : '<p class="notice">Nothing here yet. <button class="btn dark" id="ed" type="button">Edit</button></p>'}`;
  window.ADMIN.aboutBind = () => pageBind("about", S.about);
  window.ADMIN.contactHtml = () => { const L = S.links, it = [["LinkedIn", L.linkedin], ["GitHub", L.github], ["Email", L.email && "mailto:" + L.email], ["Download CV", L.cv]].filter(i => i[1]); return ed.contact ? "<h1>Contact</h1>" + form("contact", CT, L) : `<h1>Contact</h1>${it.length ? `<ul>${it.map(i => `<li><a href="${esc(i[1])}">${i[0]}</a></li>`).join("")}</ul>${bar()}` : '<p class="notice">Nothing here yet. <button class="btn dark" id="ed" type="button">Edit</button></p>'}`; };
  window.ADMIN.contactBind = () => pageBind("contact", S.links);
})();
