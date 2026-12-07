(() => {
  "use strict";

  const storageKey = "sitecraft-lab-v1";
  const briefs = [
    {
      id: "readers", title: "The reading club", kind: "Club notice", color: "mint",
      task: "Families need to know when the reading club meets and who made its site.",
      requirements: [
        "Give Home the page heading Reading Club.",
        "Say in the Home page text that the club meets on Tuesday.",
        "Put Library Team in the shared footer.",
        "Check the finished draft on a phone, then publish it at a practice address."
      ], device: "phone"
    },
    {
      id: "gallery", title: "The art gallery", kind: "Exhibition", color: "lilac",
      task: "Visitors to the art show want a separate gallery where they can see the work and watch a tour.",
      requirements: [
        "Create a page named Gallery so visitors can find it in navigation.",
        "Place the Student artwork image in the body of Gallery.",
        "Add the Gallery walk video to that same page.",
        "Check Gallery on a tablet after your edits, then publish the site."
      ], device: "tablet"
    },
    {
      id: "fair", title: "Find the science fair", kind: "Visitor guide", color: "peach",
      task: "The fair is in Oak Park. Visitors need directions and a way to follow fair updates.",
      requirements: [
        "Create a Contact Us page and say in its text that visitors enter through the north gate.",
        "Show Oak Park on a map on Contact Us.",
        "Add the fair’s social link to Contact Us using https://example.org/fair.",
        "Check Contact Us on a laptop after your edits, then publish the site."
      ], device: "laptop"
    }
  ];
  const themes = ["Lilac", "Mint", "Peach"];
  const themeName = {Lilac:"Simple", Mint:"Vision", Peach:"Impression"};
  const page = name => ({name, heading: name, body: "", image: "", video: "", map: "", social: ""});
  const fresh = () => ({
    siteName: "Clubhouse", pages: [page("Home")], footer: "", theme: "Lilac",
    address: "", rev: 0, previews: [], publication: null, completed: false, audience: "Class"
  });
  let storageWorks = true;
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch {
    saved = {};
    storageWorks = false;
  }
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) saved = {};
  if (!saved.drafts || typeof saved.drafts !== "object") saved.drafts = {};
  let root;
  let selected = briefs.some(b => b.id === saved.selected) ? saved.selected : briefs[0].id;
  let ui = {};
  let history = [];
  let future = [];
  const copy = value => JSON.parse(JSON.stringify(value));
  const esc = val => String(val ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const normalized = value => String(value ?? "").trim().replace(/\s+/g, " ").toLowerCase();
  const matches = (a,b) => normalized(a) === normalized(b);
  const chosen = () => briefs.find(b => b.id === selected);
  const draft = () => {
    if (!saved.drafts[selected] || !Array.isArray(saved.drafts[selected].pages) || !saved.drafts[selected].pages.length) saved.drafts[selected] = fresh();
    return saved.drafts[selected];
  };
  const persist = () => {
    saved.selected = selected;
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); }
    catch { storageWorks = false; }
  };
  const count = () => briefs.filter(b => saved.drafts[b.id]?.completed).length;
  const resetUI = () => {
    ui = {mode: "edit", tool: "insert", page: 0, device: "laptop", message: "", report: false};
    history = []; future = [];
  };
  const current = () => draft().pages[ui.page] || draft().pages[0];
  const commit = action => {
    const d = draft();
    history.push({siteName:d.siteName,pages:copy(d.pages),footer:d.footer,theme:d.theme,audience:d.audience});
    history = history.slice(-25); future = [];
    action(d);
    d.rev++; d.previews = []; ui.report = false;
    persist();
  };
  const swapHistory = direction => {
    const source = direction === "undo" ? history : future;
    const target = direction === "undo" ? future : history;
    if (!source.length) return;
    const d = draft();
    target.push({siteName:d.siteName,pages:copy(d.pages),footer:d.footer,theme:d.theme,audience:d.audience});
    Object.assign(d, source.pop());
    d.rev++; d.previews = []; ui.page = Math.min(ui.page,d.pages.length - 1);
    ui.tool = "insert"; ui.report = false; ui.message = direction === "undo" ? "Last edit undone." : "Edit restored.";
    persist();
  };
  const requiredPage = () => selected === "gallery" ? "Gallery" : selected === "fair" ? "Contact Us" : "Home";
  function checks() {
    const d = draft();
    const p = d.pages.find(item => matches(item.name, requiredPage())) || page("");
    let content;
    if (selected === "readers") content = [
      matches(p.heading,"Reading Club"),
      /\btuesdays?\b/i.test(p.body),
      /\blibrary team\b/i.test(normalized(d.footer))
    ];
    if (selected === "gallery") content = [
      Boolean(p.name), p.image === "Student artwork", p.video === "Gallery walk"
    ];
    if (selected === "fair") content = [
      Boolean(p.name) && /\bnorth gate\b/i.test(normalized(p.body)),
      p.map === "Oak Park", /^https:\/\/example\.org\/fair\/?$/i.test(p.social)
    ];
    const needed = chosen().device + ":" + normalized(requiredPage());
    const previewed = d.previews.includes(needed);
    return [...content, previewed && d.publication?.rev === d.rev && d.publication?.previews.includes(needed)];
  }
  const btn = (label, act, val = "", cls = "", attrs = "") =>
    `<button type="button" class="lab-button ${cls}" data-lab="${act}" data-value="${esc(val)}" ${attrs}>${esc(label)}</button>`;
  const field = (label, name, value, hint, multi = false) => {
    const tag = multi ? `<textarea id="lab-field" name="${name}" rows="3" maxlength="300" required>${esc(value)}</textarea>` :
      `<input id="lab-field" name="${name}" value="${esc(value)}" autocomplete="off" maxlength="100" required>`;
    return `<label class="lab-label" for="lab-field">${esc(label)}</label>${tag}${hint ? `<p class="lab-hint">${esc(hint)}</p>` : ""}`;
  };
  function briefPanel() {
    const b = chosen();
    const flags = ui.report ? checks() : [];
    return `<section class="lab-brief lab-${b.color}">
        <div class="lab-brief-head"><div><span class="lab-kicker">Your brief</span><h2>${esc(b.title)}</h2></div><span class="lab-type">${esc(b.kind)}</span></div>
        <p>${esc(b.task)}</p><ul>${b.requirements.map((r,i) => `<li>${ui.report ? `<b class="lab-status">${flags[i] ? "Met" : "Still to do"}</b> ` : ""}${esc(r)}</li>`).join("")}</ul>
      </section>`;
  }
  function art(label) {
    return `<div class="lab-art ${label === "Student artwork" ? "lab-art-gallery" : "lab-art-garden"}" role="img" aria-label="${esc(label)}"><i></i><i></i><i></i></div><span class="lab-caption">${esc(label)}</span>`;
  }
  function surface(d, active, editable) {
    const p = d.pages[active] || d.pages[0];
    return `<article class="lab-web lab-theme-${themes.includes(d.theme) ? d.theme.toLowerCase() : "lilac"}">
      <div class="lab-web-nav"><strong>${esc(d.siteName)}</strong><nav aria-label="Practice site pages">${d.pages.map((pg,i) => btn(pg.name,"page",String(i),i === active ? "lab-site-active" : "",i === active ? 'aria-current="page"' : "")).join("")}</nav></div>
      <div class="lab-web-heading"><span class="lab-web-shape" aria-hidden="true"></span><h3>${editable ? btn(p.heading || "Page heading","tool","heading","lab-heading-edit") : esc(p.heading || p.name)}</h3></div>
      <div class="lab-web-content">
        ${p.body ? `<p>${esc(p.body)}</p>` : ""}
        ${p.image ? art(p.image) : ""}
        ${p.video ? `<div class="lab-video"><span aria-hidden="true">▶</span><div><small>Practice video</small><strong>${esc(p.video)}</strong></div></div>` : ""}
        ${p.map ? `<div class="lab-map"><span aria-hidden="true">●</span><b>${esc(p.map)}</b></div>` : ""}
        ${p.social ? `<div class="lab-link-preview"><span>Social link</span>${esc(p.social)}</div>` : ""}
        ${editable ? btn(p.body ? "Edit page text" : "Add page text","tool","body","lab-canvas-button") : ""}
      </div>
      <footer class="lab-web-footer">${editable ? btn(d.footer || "+ Add footer","tool","footer","lab-canvas-button") : esc(d.footer)}</footer>
    </article>`;
  }
  const editFields = {
    siteName: ["Site name", "Name this practice site."],
    heading: ["Page heading", "This heading appears at the top of the selected page."],
    body: ["Page text", "Write the message visitors should read on this page."],
    footer: ["Shared footer", "This message appears at the bottom of every page."],
    social: ["Social link", "Use a fictional https:// address for this practice link."],
    addPage: ["New page name", "The name will also appear in the site navigation."]
  };
  const assets = {
    image: ["Images", ["Student artwork", "Garden photograph"]],
    video: ["YouTube", ["Gallery walk", "Planting a seed"]],
    map: ["Map", ["Oak Park", "Town Library", "School Hall"]]
  };
  function inspector() {
    const d = draft(), p = current(), tool = ui.tool;
    const tabs = ["insert","pages","themes"];
    const active = tabs.includes(tool) ? tool : tool === "addPage" ? "pages" : editFields[tool] || assets[tool] ? "insert" : "";
    let inner = "";
    if (tool === "insert") {
      inner = `<p class="lab-hint">Add to ${esc(p.name)}</p><div class="lab-tools">${[["Text box","body"],["Images","image"],["YouTube","video"],["Map","map"],["Social links","social"]].map(([label,key]) => btn(label,"tool",key)).join("")}</div>`;
    } else if (tool === "pages") {
      inner = `<p class="lab-hint">Choose a page to edit.</p><div class="lab-list">${d.pages.map((pg,i) => btn(pg.name,"page",String(i),i === ui.page ? "lab-current" : "")).join("")}${btn("+ New page","tool","addPage")}</div>`;
    } else if (tool === "themes") {
      inner = `<p class="lab-hint">Change colours across the site.</p><div class="lab-list">${themes.map(t => btn(themeName[t],"theme",t,`lab-swatch lab-swatch-${t.toLowerCase()} ${d.theme === t ? "lab-current" : ""}`,`aria-pressed="${t === d.theme}"`)).join("")}</div>`;
    } else if (editFields[tool]) {
      const [label,hint] = editFields[tool];
      const val = tool === "addPage" ? "" : (tool === "footer" || tool === "siteName") ? d[tool] : p[tool];
      inner = `<form class="lab-form" data-lab-form="${tool}">${field(label,tool,val,hint,tool === "body" || tool === "footer")}<button type="submit" class="lab-button lab-main">${tool === "addPage" ? "Create page" : "Apply"}</button></form>`;
    } else if (assets[tool]) {
      const [label, options] = assets[tool];
      inner = `<p class="lab-label">${label}</p><p class="lab-hint">Choose a practice item for ${esc(p.name)}.</p><div class="lab-list">${options.map(a => btn(a,"asset",a,p[tool] === a ? "lab-current" : "")).join("")}</div>`;
    } else if (tool === "more") {
      inner = `<p class="lab-label">More options</p><div class="lab-list">${btn("Site name","tool","siteName")}${btn("Share","tool","share")}${btn("Published link","tool","link")}</div>`;
    } else if (tool === "settings" || tool === "share") {
      inner = `<p class="lab-label">${tool === "settings" ? "Site settings" : "Share with viewers"}</p><p class="lab-hint">Choose who could see this practice site. No invitations are sent.</p><div class="lab-list">${["Class", "School"].map(a => btn(a,"audience",a,d.audience === a ? "lab-current" : "",`aria-pressed="${a === d.audience}"`)).join("")}</div>`;
    } else if (tool === "link") {
      inner = `<p class="lab-label">Published link</p><p class="lab-hint">${d.publication ? "Your imaginary visitor address:" : "Publish your practice site to get its visitor address."}</p>${d.publication ? `<code class="lab-address">sites.google.com/view/${esc(d.publication.address)}</code>${btn("View published site","visit")}` : ""}`;
    }
    return `<aside class="lab-inspector" aria-label="Site editor tools"><div class="lab-tabs">${tabs.map(t => btn(t[0].toUpperCase()+t.slice(1),"tool",t,active === t ? "lab-tab-current" : "",`aria-pressed="${active === t}"`)).join("")}</div><div class="lab-inspector-body">${inner}</div></aside>`;
  }
  function editor() {
    const d = draft();
    return `<div class="lab-toolbar"><span class="lab-editor-name">Practice editor</span><div>${btn("Undo","undo","","",history.length ? "" : "disabled")}${btn("Redo","redo","","",future.length ? "" : "disabled")}${btn("Site name","tool","siteName")}${btn("Link","tool","link")}${btn("Share","tool","share")}${btn("Preview","preview")}${btn("Publish","publish","","lab-main")}</div></div>
      <div class="lab-workspace"><div class="lab-canvas">${surface(d,ui.page,true)}</div>${inspector()}</div>`;
  }
  function preview() {
    const live = ui.mode === "live";
    const d = live ? draft().publication.site : draft();
    return `<div class="lab-toolbar"><span class="lab-editor-name">${live ? "Published practice site" : "Preview"}</span><div>${live ? "" : ["laptop","tablet","phone"].map(v => btn(v[0].toUpperCase()+v.slice(1),"device",v,ui.device === v ? "lab-current" : "",`aria-pressed="${ui.device === v}"`)).join("")}${btn(live ? "Return to editor" : "Close preview","edit")}</div></div>
      ${live ? `<p class="lab-address-bar">sites.google.com/view/${esc(draft().publication.address)}</p>` : ""}<div class="lab-preview-wrap"><div class="lab-preview-frame lab-frame-${live ? "laptop" : ui.device}">${surface(d,ui.page,false)}</div></div>`;
  }
  function publishBox() {
    const d = draft();
    return `<div class="lab-toolbar"><span class="lab-editor-name">Publish your practice site</span>${btn("Back to editor","edit")}</div><form class="lab-publish-form lab-form" data-lab-form="publish">
      <p>Visitors in this simulator will see a copy of your current draft.</p>${field("Web address ending","address",d.address,"Use lowercase letters, numbers and single hyphens, such as art-show-27.")}
      <p class="lab-hint">Practice audience: ${esc(d.audience)}</p><div><button type="submit" class="lab-button lab-main">Publish</button></div></form>`;
  }
  function paint() {
    if (!root) return;
    root.innerHTML = `<div class="lab-shell"><div class="lab-intro"><div><span class="lab-kicker">Independent practice</span><h1>Build lab</h1><p>Choose a brief, build the site and test it as a visitor.</p></div><span class="lab-counter">${count()} of 3 complete</span></div>
      <nav class="lab-picks" aria-label="Build briefs">${briefs.map(b => btn((saved.drafts[b.id]?.completed ? "✓ " : "") + b.title,"select",b.id,selected === b.id ? "lab-picked" : "",`aria-pressed="${selected === b.id}"`)).join("")}</nav>
      ${briefPanel()}
      <div class="lab-editor">${ui.mode === "edit" ? editor() : ui.mode === "publish" ? publishBox() : preview()}</div>
      <div class="lab-notice" role="status" aria-live="polite">${esc(ui.message)}${!storageWorks ? " Progress is available in this session only." : ""}</div>
      ${ui.report && draft().publication && ui.mode !== "live" ? btn("View published site","visit","","lab-main") : ""}
      </div>`;
  }
  function registerPreview() {
    const d = draft(), tag = ui.device + ":" + normalized(current().name);
    if (!d.previews.includes(tag)) { d.previews.push(tag); persist(); }
  }
  function click(event) {
    const b = event.target.closest("button[data-lab]");
    if (!b || !root.contains(b)) return;
    const {lab:action, value} = b.dataset;
    ui.message = "";
    switch (action) {
      case "select": selected = value; resetUI(); persist(); break;
      case "tool": ui.tool = value; break;
      case "page":
        ui.page = Number(value);
        if (ui.mode === "preview") registerPreview();
        break;
      case "undo": case "redo": swapHistory(action); break;
      case "asset":
        if (current()[ui.tool] !== value) commit(() => {current()[ui.tool] = value;});
        ui.message = `${value} is on ${current().name}.`; ui.tool = "insert"; break;
      case "theme":
        if (draft().theme !== value) commit(d => {d.theme = value;});
        ui.message = "Theme applied across the site."; break;
      case "audience":
        if (draft().audience !== value) commit(d => {d.audience = value;});
        ui.message = "Practice audience updated."; break;
      case "preview": ui.mode = "preview"; ui.device = "laptop"; registerPreview(); break;
      case "device": ui.device = value; registerPreview(); break;
      case "publish": ui.mode = "publish"; break;
      case "edit": ui.mode = "edit"; ui.page = Math.min(ui.page,draft().pages.length-1); break;
      case "visit": if (draft().publication) { ui.mode = "live"; ui.page = 0; } break;
    }
    paint();
    if (action === "tool" && editFields[value] || action === "publish") root.querySelector("#lab-field")?.focus();
    else {
      const restored = [...root.querySelectorAll("[data-lab]")].find(el => el.dataset.lab === action && el.dataset.value === value);
      (restored || root.querySelector(".lab-toolbar button:not([disabled])"))?.focus({preventScroll:true});
    }
  }
  function submit(event) {
    const form = event.target.closest("form[data-lab-form]");
    if (!form || !root.contains(form)) return;
    event.preventDefault();
    const input = form.elements.namedItem(form.dataset.labForm === "publish" ? "address" : form.dataset.labForm);
    const value = input.value.trim();
    const reject = message => { input.setCustomValidity(message); input.reportValidity(); };
    if (!value) {reject("Enter a few words first."); return;}
    const type = form.dataset.labForm, d = draft();
    if (type === "publish") {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) || value.length > 60) { reject("Use up to 60 lowercase letters, numbers and single hyphens."); return; }
      if (briefs.some(b => b.id !== selected && saved.drafts[b.id]?.publication?.address === value)) {reject("Another practice site already uses this address. Choose a different one."); return;}
      d.address = value;
      d.publication = {address:value,rev:d.rev,previews:[...d.previews],site:{siteName:d.siteName,pages:copy(d.pages),footer:d.footer,theme:d.theme}};
      ui.report = true;
      const complete = checks().every(Boolean);
      const newlyCompleted = complete && !d.completed;
      if (complete) d.completed = true;
      ui.message = complete ? "Brief complete. Your published practice site meets every requirement." : "Practice site published. Review the brief above to see what still needs work.";
      ui.mode = "edit"; ui.tool = "link";
      persist();
      if (newlyCompleted) window.dispatchEvent(new Event("labchange"));
    } else if (type === "addPage") {
      if (d.pages.some(p => matches(p.name,value))) { reject("A page already has that name."); return;}
      commit(data => {data.pages.push(page(value));});
      ui.page = d.pages.length-1; ui.tool = "pages"; ui.message = `${value} is now in the site navigation.`;
    } else {
      if (type === "social") {
        try {
          const link = new URL(value);
          if (link.protocol !== "https:" || !link.hostname.includes(".")) throw new Error("invalid");
        } catch {reject("Enter a complete https:// practice address."); return;}
      }
      const target = type === "siteName" || type === "footer" ? d : current();
      if (target[type] !== value) commit(() => {target[type] = value;});
      ui.tool = "insert"; ui.message = type === "footer" ? "Footer applied to every page." : "Draft updated.";
    }
    paint();
    const notice = root.querySelector(".lab-notice");
    if (notice) {notice.tabIndex = -1; notice.focus({preventScroll:true});}
  }
  function clearValidity(e) { if (typeof e.target.setCustomValidity === "function") e.target.setCustomValidity(""); }
  window.studioLab = {
    total: 3, completedCount: count,
    render(element) {
      if (root) {
        root.removeEventListener("click",click);
        root.removeEventListener("submit",submit);
        root.removeEventListener("input",clearValidity);
      }
      root = element;
      resetUI(); paint();
      root.addEventListener("click",click);
      root.addEventListener("submit",submit);
      root.addEventListener("input",clearValidity);
    }
  };
})();
