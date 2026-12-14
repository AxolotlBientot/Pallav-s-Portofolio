/* Hash-routed single-page app. Data lives in /data. No build step needed. */
const $ = s => document.querySelector(s), S = window.SITE, P = window.PROJECTS, O = window.ORIGINS;
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const years = p => p.start ? p.start.slice(0, 4) + (p.end ? "–" + p.end.slice(0, 4) : "–present") : "";
const collab = p => (p.collaborators || []).length ? `<span class="tag c">Co-op with ${p.collaborators.map(esc).join(", ")}</span>` : "";
const badges = p => `<span class="tag o">${O[p.origin] || esc(p.origin)}</span><span class="tag">${esc(p.status)}</span>${collab(p)}${years(p) ? `<span class="tag">${years(p)}</span>` : ""}`;
const card = p => `<a class="card rv" href="#/project/${p.id}">${(p.images || [])[0] ? `<div class="ph"><img src="${esc(p.images[0])}" alt="${esc(p.title)}" loading="lazy"></div>` : ""}<div class="b"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>${badges(p)}</div></a>`;
const nav = [["", "Home"], ["projects", "Projects"], ["about", "About"], ["contact", "Contact"]];
const SEC = [["overview", "Project overview"], ["motivation", "Motivation and objectives"], ["requirements", "Requirements and constraints"], ["concepts", "Initial concepts and sketches"], ["research", "Research and technical feasibility"], ["calculations", "Engineering calculations and design"], ["components", "Components and technologies"], ["development", "Development and manufacturing"], ["testing", "Testing and validation"], ["problems", "Problems encountered and solutions"], ["results", "Results"], ["future", "Future improvements"], ["gallery", "Photo gallery and technical documentation"]];
const pending = '<p class="pending">Awaiting documentation.</p>';
const empty = '<p class="notice">Nothing here yet. <a class="btn dark" href="#/admin">Edit</a></p>';

const pages = {
  "": () => ({ t: "Home", h: `<div class="hero"><svg class="orbit" viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="100" rx="90" ry="38" transform="rotate(-30 100 100)"/><ellipse cx="100" cy="100" rx="90" ry="38" transform="rotate(30 100 100)"/><circle cx="100" cy="100" r="4"/></svg><div><h1>${esc(S.tagline)}</h1><p>Personal engineering portfolio: projects, experiments and learning, from secondary school through aerospace technology and university to a professional career.</p><a class="btn" href="#/projects">Browse projects</a><a class="btn alt" href="#/about">About me</a></div></div>
    <section class="s"><h2>Recent projects</h2>${P.length ? `<div class="grid">${P.slice(-3).reverse().map(card).join("")}</div>` : empty}</section>` }),
  projects: () => ({ t: "Projects", h: `<h1>Projects</h1>${P.length ? `<div class="filters" role="search"><input id="q" type="search" placeholder="Search projects" aria-label="Search projects"><select id="ft" aria-label="Technology"></select><select id="fd" aria-label="Discipline"></select><select id="fs" aria-label="Status"></select></div><div id="chips" class="filters"></div><p id="count" aria-live="polite"></p><div class="grid" id="list"></div>` : empty}`, after: P.length ? projectFilters : null }),
  admin: () => ({ t: "Editor", h: window.ADMIN.html(), after: window.ADMIN.bind }),
  about: () => ({ t: "About", h: window.ADMIN.aboutHtml(), after: window.ADMIN.aboutBind }),
  contact: () => ({ t: "Contact", h: window.ADMIN.contactHtml(), after: window.ADMIN.contactBind })
};
function projectPage(id) {
  const p = P.find(x => x.id === id); if (!p) return { t: "Not found", h: '<h1>Project not found</h1><a href="#/projects">Back to projects</a>' };
  const im = p.images || [], sec = p.sections || {};
  return { t: p.title, h: `<a href="#/projects">‹ All projects</a><h1>${esc(p.title)}</h1><p>${badges(p)}${p.institution ? `<span class="tag">${esc(p.institution)}</span>` : ""}</p>${im[0] ? `<div class="ph big"><img src="${esc(im[0])}" alt="${esc(p.title)}"></div>` : ""}<p>${esc(p.description)}</p>
  <p>${(p.technologies || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}${(p.links || []).map(l => `<a class="tag" href="${esc(l.url)}">${esc(l.label)}</a>`).join("")}</p>
  <div class="doc">${SEC.map(([k, h], i) => `<h2 class="rv">${i + 1}. ${h}</h2>${sec[k] || pending}`).join("")}${im.length > 1 ? `<div class="grid">${im.slice(1).map(s => `<div class="ph rv"><img src="${esc(s)}" alt="${esc(p.title)} photo" loading="lazy"></div>`).join("")}</div>` : ""}</div>` };
}
function projectFilters() {
  const uniq = k => [...new Set(P.flatMap(p => p[k] || []))].sort(), st = { o: "all", q: "", t: "", d: "", s: "" };
  const opt = (el, label, vals) => $(el).innerHTML = `<option value="">${label}</option>` + vals.map(v => `<option>${esc(v)}</option>`).join("");
  opt("#ft", "All technologies", uniq("technologies")); opt("#fd", "All disciplines", uniq("disciplines")); opt("#fs", "All statuses", window.STATUSES);
  $("#chips").innerHTML = [["all", "All"], ...Object.entries(O)].map(([k, v]) => `<button class="chip" data-o="${k}" aria-pressed="${k === "all"}">${v}</button>`).join("");
  const run = () => {
    const r = P.filter(p => (st.o === "all" || p.origin === st.o) && (!st.t || (p.technologies || []).includes(st.t)) && (!st.d || (p.disciplines || []).includes(st.d)) && (!st.s || p.status === st.s) && (p.title + p.description + (p.technologies || []).join(" ")).toLowerCase().includes(st.q));
    $("#list").innerHTML = r.map(card).join(""); $("#count").textContent = r.length + " project" + (r.length === 1 ? "" : "s") + " shown"; reveal();
  };
  $("#q").oninput = e => { st.q = e.target.value.toLowerCase(); run(); };
  $("#ft").onchange = e => { st.t = e.target.value; run(); }; $("#fd").onchange = e => { st.d = e.target.value; run(); }; $("#fs").onchange = e => { st.s = e.target.value; run(); };
  $("#chips").onclick = e => { const b = e.target.closest("button"); if (!b) return; st.o = b.dataset.o; document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b)); run(); };
  run();
}
/* Scroll reveal animation */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 }) : null;
function reveal() { document.querySelectorAll(".rv:not(.in)").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + "ms"; io ? io.observe(el) : el.classList.add("in"); }); }
function route() {
  const h = location.hash.replace(/^#\/?/, ""), [a, b] = h.split("/");
  const pg = a === "project" ? projectPage(b) : (pages[a] || pages[""])();
  const cur = a === "project" ? "projects" : (pages[a] ? a : "");
  $("#nav").innerHTML = nav.map(n => `<a href="#/${n[0]}" ${n[0] === cur ? 'aria-current="page"' : ""}>${n[1]}</a>`).join("");
  $("#main").innerHTML = pg.h; document.title = (pg.t === "Home" ? S.name + " | Engineering Portfolio" : pg.t + " | " + S.name);
  pg.after && pg.after(); reveal(); window.scrollTo(0, 0); $("#main").focus({ preventScroll: true });
}
window.addEventListener("hashchange", route); route();
document.querySelector("footer").innerHTML = "© " + new Date().getFullYear() + " " + S.name + ' · <a href="#/admin">Edit</a>';
