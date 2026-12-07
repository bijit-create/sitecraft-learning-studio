// Build lab, App Inventor part. Three briefs with no step prompts. The child places
// components in a practice Designer, puts blocks together in a practice Blocks view
// (click a block, then click a "Put here" gap) and runs the app on a practice phone.
// The phone and the checklist both run the child's own blocks: join adds nothing
// between pieces, a block outside the Click handler never runs, and a block with an
// empty gap is skipped by the practice phone (a practice rule) and marked as a problem. Drafts are kept per brief under their own storage key.
(() => {
  'use strict';
  const KEY = 'sitecraft-applab-v1';
  const PALETTE = { 'User Interface': ['Button', 'Image', 'Label', 'TextBox'], 'Media': ['TextToSpeech'] };
  const FILES = ['dog.png', 'school.png', 'welcome.png'];
  const briefs = [
    { id: 'greet', title: 'Good morning app', kind: 'Greeting', color: 'mint', app: 'MorningApp',
      task: 'Make an app that greets a person by name. They type their name, tap a button that says Hi, and read a good-morning message.',
      button: 'HiButton', buttonText: 'Hi', needs: ['TextBox', 'Button', 'Label'], message: n => `Good morning, ${n}!`,
      requirements: [
        'Put one TextBox, a Button and a Label on the screen.',
        'Rename the button HiButton and make it show Hi.',
        'When HiButton is clicked, the label shows the greeting with the typed name. If Asha is typed, it shows exactly: Good morning, Asha!',
        'Test the finished app on the practice phone. Type a name and tap Hi.'
      ], checks: [['comps'], ['button'], ['message'], ['test']] },
    { id: 'speak', title: 'Cheer speaker', kind: 'Talking app', color: 'lilac', app: 'CheerApp',
      task: 'Make an app that cheers for a friend. The phone shows the cheer and says it out loud.',
      button: 'CheerButton', buttonText: 'Cheer', needs: ['TextBox', 'Button', 'Label', 'TextToSpeech'], message: n => `Well done, ${n}!`,
      requirements: [
        'Put one TextBox, a Button, a Label and a TextToSpeech in the app.',
        'Rename the button CheerButton and make it show Cheer.',
        'When CheerButton is clicked, the label shows the cheer with the typed name. If Ravi is typed, it shows exactly: Well done, Ravi!',
        'When CheerButton is clicked, the phone also says the same message out loud.',
        'Test the finished app on the practice phone. Type a name and tap Cheer.'
      ], checks: [['comps'], ['button'], ['message'], ['speak'], ['test']] },
    { id: 'pet', title: 'Pet card', kind: 'Picture app', color: 'peach', app: 'PetCard',
      task: 'Make a pet card. It shows a picture of a dog. A person types the dog’s name, taps Meet, and reads a message about the dog.',
      button: 'MeetButton', buttonText: 'Meet', needs: ['TextBox', 'Button', 'Label'], picture: 'dog.png', message: n => `Meet ${n}, my dog!`,
      requirements: [
        'Put an Image on the screen and make it show the picture dog.png.',
        'Add one TextBox, a Button and a Label. Rename the button MeetButton and make it show Meet.',
        'When MeetButton is clicked, the label shows the message with the typed name. If Bruno is typed, it shows exactly: Meet Bruno, my dog!',
        'Test the finished app on the practice phone. Type a name and tap Meet.'
      ], checks: [['picture'], ['comps', 'button'], ['message'], ['test']] }
  ];

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let storageWorks = true;
  let saved;
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { saved = {}; storageWorks = false; }
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) saved = {};
  if (!saved.drafts || typeof saved.drafts !== 'object') saved.drafts = {};
  let selected = briefs.some(b => b.id === saved.selected) ? saved.selected : briefs[0].id;
  let root, ui;

  const fresh = () => ({ comps: [], media: [], blocks: [], hand: null, next: 1, rev: 0, test: null, completed: false });
  const brief = () => briefs.find(b => b.id === selected);
  const draft = () => {
    const d = saved.drafts[selected];
    if (!d || !Array.isArray(d.comps) || !Array.isArray(d.blocks) || !Array.isArray(d.media)) saved.drafts[selected] = fresh();
    return saved.drafts[selected];
  };
  const persist = () => { saved.selected = selected; try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { storageWorks = false; } };
  const count = () => briefs.filter(b => saved.drafts[b.id]?.completed).length;
  function resetUI() {
    ui = { view: 'designer', comp: 'screen', group: 'User Interface', upload: false, rename: false, drawer: null, sel: null, menu: false,
      report: false, message: '', typed: {}, labels: {}, spoken: '', skipped: 0 };
  }
  const change = fn => { const d = draft(); fn(d); d.rev++; ui.report = false; persist(); };

  // ---- Components ----
  const comp = (d, id) => d.comps.find(c => c.id === id);
  const nameOf = (d, id) => comp(d, id)?.name || '?';
  const listWords = list => list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];

  // ---- Blocks ----
  const kids = b => b.kind === 'event' ? b.body : b.kind === 'join' ? b.items : (b.kind === 'set' || b.kind === 'speak') ? [b.value] : [];
  function walk(list, fn) { for (const b of list) if (b) { fn(b); walk(kids(b), fn); } }
  const allBlocks = d => { const out = []; walk([...d.blocks, d.hand], b => out.push(b)); return out; };
  const findBlock = (d, id) => allBlocks(d).find(b => b.id === id);
  const isExpr = b => b && ['text', 'join', 'get'].includes(b.kind);
  const isStatement = b => b && (b.kind === 'set' || b.kind === 'speak');
  function detach(d, id) {
    if (d.hand?.id === id) { const b = d.hand; d.hand = null; return b; }
    const i = d.blocks.findIndex(b => b.id === id);
    if (i >= 0) return d.blocks.splice(i, 1)[0];
    let found = null;
    walk(d.blocks, b => {
      if (found) return;
      if (b.kind === 'event') { const j = b.body.findIndex(x => x.id === id); if (j >= 0) found = b.body.splice(j, 1)[0]; }
      else if (b.kind === 'join') { const j = b.items.findIndex(x => x && x.id === id); if (j >= 0) { found = b.items[j]; b.items[j] = null; } }
      else if ((b.kind === 'set' || b.kind === 'speak') && b.value?.id === id) { found = b.value; b.value = null; }
    });
    return found;
  }
  function clone(d, b) {
    if (!b) return null;
    const c = { ...b, id: 'b' + d.next++ };
    if (b.kind === 'event') c.body = b.body.map(x => clone(d, x));
    if (b.kind === 'join') c.items = b.items.map(x => clone(d, x));
    if (b.kind === 'set' || b.kind === 'speak') c.value = clone(d, b.value);
    return c;
  }
  function describe(d, b) {
    if (b.kind === 'event') return `when ${nameOf(d, b.comp)}.Click do`;
    if (b.kind === 'set') return `set ${nameOf(d, b.comp)}.Text to`;
    if (b.kind === 'speak') return `call ${nameOf(d, b.comp)}.Speak message`;
    if (b.kind === 'get') return `${nameOf(d, b.comp)}.Text`;
    if (b.kind === 'join') return 'join';
    return `text “${b.text}”`;
  }

  // ---- Running the app: the same rules for the phone and the checklist ----
  function value(b, typed, flag) {
    if (!b) { flag.empty = true; return ''; }
    if (b.kind === 'text') return b.text;
    if (b.kind === 'get') return typed[b.comp] ?? '';
    if (b.kind === 'join') return b.items.map(x => value(x, typed, flag)).join('');
    return '';
  }
  function run(d, buttonId, typed) {
    const out = { labels: {}, spoken: null, skipped: 0 };
    const ev = d.blocks.find(b => b.kind === 'event' && b.comp === buttonId);
    if (!ev) return out;
    for (const s of ev.body) {
      const flag = {};
      const v = value(s.value, typed, flag);
      if (flag.empty) { out.skipped++; continue; }
      if (s.kind === 'set') out.labels[s.comp] = v; else out.spoken = v;
    }
    return out;
  }

  // ---- The checklist ----
  function checks() {
    const b = brief(), d = draft();
    const btn = d.comps.find(c => c.name === b.button && c.type === 'Button');
    const where = `when ${b.button}.Click`;
    const ev = btn && d.blocks.find(x => x.kind === 'event' && x.comp === btn.id);
    const outside = kind => [...d.blocks, d.hand].some(x => x && x.kind === kind);
    const elsewhere = kind => d.blocks.find(x => x.kind === 'event' && x !== ev && x.body.some(s => s.kind === kind));
    const typedAs = name => Object.fromEntries(d.comps.filter(c => c.type === 'TextBox').map(c => [c.id, name]));
    const lblName = d.comps.find(c => c.type === 'Label')?.name || 'Label1';
    const ttsName = d.comps.find(c => c.type === 'TextToSpeech')?.name || 'TextToSpeech1';
    const sample = b.id === 'speak' ? ['Ravi', 'Asha'] : b.id === 'pet' ? ['Bruno', 'Asha'] : ['Asha', 'Ravi'];
    function blockRule(kind, label, result) {
      if (!btn) return { ok: false, note: `First you need a button called ${b.button}.` };
      if (d.comps.filter(c => c.type === 'TextBox').length > 1) return { ok: false, note: 'Use exactly one TextBox, so it is clear which name the app reads.' };
      if (!ev) return { ok: false, note: outside(kind) ? `Your ${label} block is on its own. It must sit inside ${where}, or it never runs. Add ${where} from ${b.button}’s blocks.` : `There is no ${where} block yet. Find it in ${b.button}’s blocks.` };
      const inside = ev.body.filter(s => s.kind === kind);
      if (!inside.length) {
        if (outside(kind)) return { ok: false, note: `Your ${label} block is outside ${where}, so it never runs. Move it into the do part.` };
        const other = elsewhere(kind);
        if (other) return { ok: false, note: `Your ${label} block is inside when ${nameOf(d, other.comp)}.Click, not ${where}.` };
        return { ok: false, note: kind === 'set' ? `Inside ${where}, add the set ${lblName}.Text to block from ${lblName}’s blocks.` : `Inside ${where}, add the call ${ttsName}.Speak block from ${ttsName}’s blocks.` };
      }
      if (inside.every(s => { const f = {}; value(s.value, {}, f); return f.empty; })) {
        return { ok: false, note: kind === 'speak' ? 'Speak was not given the message. Its message gap is empty. Fill every gap. App Inventor marks a block with an empty gap as a problem.' : `The ${label} block has an empty gap. Fill every gap. App Inventor marks a block with an empty gap as a problem.` };
      }
      const [n1, n2] = sample;
      const want = b.message(n1);
      const got1 = result(run(d, btn.id, typedAs(n1))), got2 = result(run(d, btn.id, typedAs(n2)));
      if (got1 === want && got2 === b.message(n2)) return { ok: true };
      const shown = got1 === null ? 'nothing' : `“${got1}”`;
      const verb = kind === 'speak' ? 'the phone says' : 'the label shows';
      if (got1 !== null && got1 === got2) return { ok: false, note: `If ${n1} is typed, ${verb} ${shown}. The name must come from the TextBox’s Text block, so it changes when a different name is typed.` };
      if (got1 !== null && got1.replace(/\s/g, '') === want.replace(/\s/g, '')) return { ok: false, note: `If ${n1} is typed, ${verb} ${shown}. join adds nothing between pieces, so each space must be typed inside a text block.` };
      return { ok: false, note: `If ${n1} is typed, ${verb} ${shown}, not “${want}”.` };
    }
    const rules = {
      comps() {
        const missing = b.needs.filter(t => !d.comps.some(c => c.type === t));
        if (missing.length) return { ok: false, note: `Still missing: ${listWords(missing)}.` };
        const boxes = d.comps.filter(c => c.type === 'TextBox').length;
        return boxes === 1 ? { ok: true } : { ok: false, note: `Use exactly one TextBox, so it is clear which name the app reads. You have ${boxes}.` };
      },
      button() {
        const c = d.comps.find(x => x.name === b.button);
        if (c && c.type === 'Button') return c.text === b.buttonText ? { ok: true } : { ok: false, note: `${b.button} shows “${c.text}”. Make its Text property exactly ${b.buttonText}.` };
        if (c) return { ok: false, note: `${b.button} is the name of your ${c.type}, not your Button. Rename the ${c.type} to something else, such as ${c.type}1, then rename the Button.` };
        const buttons = d.comps.filter(x => x.type === 'Button');
        if (!buttons.length) return { ok: false, note: 'Add a Button first.' };
        return { ok: false, note: `Your button is called ${listWords(buttons.map(x => x.name))}. Rename it ${b.button}.` };
      },
      message() {
        return blockRule('set', `set ${lblName}.Text to`, out => { const v = Object.values(out.labels); return v.length ? (v.find(x => x === b.message(sample[0])) ?? v.find(x => x === b.message(sample[1])) ?? v[0]) : null; });
      },
      speak() { return blockRule('speak', `call ${ttsName}.Speak`, out => out.spoken); },
      picture() {
        const img = d.comps.find(c => c.type === 'Image');
        if (!img) return { ok: false, note: 'Add an Image from the User Interface drawer.' };
        if (img.picture === b.picture) return { ok: true };
        if (img.picture) return { ok: false, note: `The Image shows ${img.picture}. Choose ${b.picture} in its Picture property.` };
        if (!d.media.includes(b.picture)) return { ok: false, note: `Upload ${b.picture} in the Media section, under Components, then choose it in the Image’s Picture property.` };
        return { ok: false, note: `Choose ${b.picture} in the Image’s Picture property.` };
      },
      test() {
        const t = d.test;
        if (!t || t.button !== b.button) return { ok: false, note: `Choose Connect, then AI Companion. Type a name on the practice phone and tap ${b.buttonText}.` };
        if (t.rev !== d.rev) return { ok: false, note: 'You changed the app after your last test. Test it again.' };
        if (!t.typed) return { ok: false, note: 'Type a name in the text box before you tap the button.' };
        return { ok: true };
      }
    };
    return b.checks.map(list => {
      const parts = list.map(r => rules[r]());
      return { ok: parts.every(p => p.ok), note: parts.find(p => !p.ok)?.note || '' };
    });
  }

  // ---- Drawing ----
  const btn = (label, act, v = '', cls = '', attrs = '', html) =>
    `<button type="button" class="${cls}" data-al="${act}" data-v="${esc(v)}" ${attrs}>${html ?? esc(label)}</button>`;
  function pictureArt(file) {
    if (file === 'welcome.png') return '<span class="ai-welcome-art" role="img" aria-label="welcome.png">' + 'WELCOME'.split('').map(ch => `<i>${ch}</i>`).join('') + '</span>';
    if (file === 'dog.png') return '<svg class="al-pic" role="img" aria-label="dog.png, a brown dog" viewBox="0 0 80 50"><rect width="80" height="50" rx="6" fill="#e9f3fb"/><ellipse cx="27" cy="24" rx="7" ry="13" fill="#7a4a26"/><ellipse cx="53" cy="24" rx="7" ry="13" fill="#7a4a26"/><circle cx="40" cy="27" r="15" fill="#c98a4f"/><circle cx="34" cy="24" r="2.2" fill="#2b1d12"/><circle cx="46" cy="24" r="2.2" fill="#2b1d12"/><ellipse cx="40" cy="31" rx="4" ry="3" fill="#2b1d12"/><path d="M36 35q4 4 8 0" stroke="#2b1d12" stroke-width="1.5" fill="none"/></svg>';
    return '<svg class="al-pic" role="img" aria-label="school.png, a school building" viewBox="0 0 80 50"><rect width="80" height="50" rx="6" fill="#eef6e8"/><path d="M14 44V22l26-12 26 12v22z" fill="#d9a066"/><rect x="34" y="30" width="12" height="14" fill="#6b4a2f"/><rect x="20" y="26" width="8" height="7" fill="#fff"/><rect x="52" y="26" width="8" height="7" fill="#fff"/><path d="M40 4v8" stroke="#555" stroke-width="1.5"/><path d="M40 4h9l-3 2.5 3 2.5h-9z" fill="#d2483f"/></svg>';
  }

  function topBar(b) {
    const views = [['designer', 'Designer'], ['blocks', 'Blocks']];
    return `<div class="ai-top"><span class="ai-brand"><i aria-hidden="true"></i>MIT App Inventor</span><div class="ai-menu">${btn('Connect', 'menu', '', `al-menu ai-menu-item ${ui.menu ? 'open' : ''}`, `aria-expanded="${ui.menu}"`)}</div></div>
      ${ui.menu ? `<div class="ai-dropdown">${btn('AI Companion', 'companion', '', 'al-drop')}</div>` : ''}
      <div class="ai-projbar"><b>${esc(b.app)}</b><span class="ai-screen-name">Screen1</span><span class="ai-tabs">${views.map(([v, t]) => btn(t, 'view', v, `al-tab ai-tab ${ui.view === v ? 'on' : ''}`, `aria-pressed="${ui.view === v}"`)).join('')}</span></div>`;
  }

  function designerScreen(d) {
    const parts = d.comps.filter(c => c.type !== 'TextToSpeech').map(c => {
      if (c.type === 'TextBox') return `<span class="ai-w ai-w-textbox">${esc(c.hint)}</span>`;
      if (c.type === 'Button') return `<span class="ai-w ai-w-button">${esc(c.text)}</span>`;
      if (c.type === 'Label') return `<span class="ai-w ai-w-label">${esc(c.text)}</span>`;
      return c.picture ? pictureArt(c.picture) : '<span class="ai-w ai-w-imgph">Image</span>';
    }).join('');
    const hidden = d.comps.filter(c => c.type === 'TextToSpeech');
    return `<div class="ai-phone"><div class="ai-phone-bar">Screen1</div><div class="ai-screen">${parts || '<span class="ai-empty">Empty screen</span>'}</div></div>
      ${hidden.length ? `<div class="ai-nonvisible"><small>Non-visible components</small>${hidden.map(c => `<span>${esc(c.name)}</span>`).join('')}</div>` : ''}`;
  }

  function designer(d) {
    const groups = Object.entries(PALETTE).map(([g, items]) => {
      const open = ui.group === g;
      return btn(g, 'group', g, `al-group ai-group ${open ? 'open' : ''}`, `aria-expanded="${open}"`) +
        (open ? `<div class="ai-pal-items">${items.map(t => btn(t, 'add', t, 'al-pal ai-pal-item', `aria-label="Add a ${t}"`)).join('')}</div>` : '');
    }).join('');
    const upload = ui.upload ? `<div class="ai-dialog"><b class="ai-dialog-title">Upload File</b><p>Choose a practice picture.</p><div class="ai-dialog-actions">${FILES.map(f => btn(f, 'upload', f, 'al-small')).join('')}${btn('Cancel', 'upload-cancel', '', 'al-small')}</div></div>` : '';
    const media = `<div class="ai-media-files"><small>Media</small>${d.media.map(f => `<span>${esc(f)}</span>`).join('')}${btn('Upload File ...', 'upload-open', '', 'al-small')}</div>${upload}`;
    const palette = `<section class="ai-area ai-palette" aria-label="Palette"><h4>Palette</h4><p class="al-tip">Only the parts from your lessons are here.</p>${groups}</section>`;
    const viewer = `<section class="ai-area ai-viewer" aria-label="Viewer"><h4>Viewer</h4>${designerScreen(d)}</section>`;
    const sel = ui.comp === 'screen' ? null : comp(d, ui.comp);
    const tree = btn('Screen1', 'pick-comp', 'screen', `al-tree ai-tree-item ${!sel ? 'sel' : ''}`, `aria-pressed="${!sel}"`) +
      d.comps.map(c => btn(c.name, 'pick-comp', c.id, `al-tree ai-tree-item child ${sel === c ? 'sel' : ''}`, `aria-pressed="${sel === c}"`)).join('');
    const rename = ui.rename && sel ? `<form class="ai-dialog al-form" data-al-form="rename"><b class="ai-dialog-title">Rename Component</b><small>Old name: ${esc(sel.name)}</small><label class="ai-field-label" for="al-name">New name</label><input id="al-name" name="name" value="${esc(sel.name)}" autocomplete="off" maxlength="40" required><div class="ai-dialog-actions"><button type="submit" class="al-small al-ok">OK</button>${btn('Cancel', 'rename-cancel', '', 'al-small')}</div></form>` : '';
    const comps = `<section class="ai-area ai-comps" aria-label="Components"><h4>Components</h4><div class="ai-tree">${tree}</div><div class="ai-comp-actions">${btn('Rename', 'rename-open', '', 'al-small', sel ? '' : 'disabled')}${btn('Delete', 'delete-comp', '', 'al-small', sel ? '' : 'disabled')}</div>${rename}${media}</section>`;
    let rows;
    if (!sel) rows = `<div class="ai-prop"><small>AppName</small><span>${esc(brief().app)}</span></div><div class="ai-prop"><small>Title</small><span>Screen1</span></div>`;
    else if (sel.type === 'Button') rows = `<form class="ai-prop ai-prop-edit al-form" data-al-form="text"><label for="al-text"><small>Text</small></label><input id="al-text" name="text" value="${esc(sel.text)}" autocomplete="off" maxlength="60"><button type="submit" class="al-small al-ok">Apply</button></form>`;
    else if (sel.type === 'Label') rows = `<div class="ai-prop"><small>Text</small><span>${esc(sel.text)}</span></div><p class="al-tip">Your blocks change what this label shows.</p>`;
    else if (sel.type === 'TextBox') rows = `<div class="ai-prop"><small>Hint</small><span>${esc(sel.hint)}</span></div>`;
    else if (sel.type === 'Image') rows = `<div class="ai-prop ai-prop-edit"><small>Picture</small><div class="ai-dialog-actions">${['', ...d.media].map(f => btn(f || 'None', 'picture', f, `al-small ${sel.picture === f ? 'al-on' : ''}`, `aria-pressed="${sel.picture === f}"`)).join('')}</div>${d.media.length ? '' : '<p class="al-tip">Upload a picture in the Media section, under Components, first.</p>'}</div>`;
    else rows = '<p class="al-tip">TextToSpeech needs no settings for these apps.</p>';
    const props = `<section class="ai-area ai-props" aria-label="Properties"><h4>Properties</h4><p class="ai-sel">${esc(sel ? sel.name : 'Screen1')}</p>${rows}</section>`;
    return `<div class="ai-designer">${palette}${viewer}${comps}${props}</div>`;
  }

  // Block drawing. A gap shows a "Put here" button when the block in hand fits it.
  function blocksView(d) {
    const hand = d.hand;
    const busy = Boolean(hand);
    const slot = target => btn('Put here', 'drop', target, 'al-put ai-snap');
    const empty = '<span class="ai-gap-empty" aria-hidden="true"></span>';
    const head = (b, html, cls = '') => busy ? `<span class="ai-b-head ${cls}">${html}</span>` : btn('', 'pick', b.id, `al-head ${cls} ${ui.sel === b.id ? 'al-chosen' : ''}`, `aria-pressed="${ui.sel === b.id}" aria-label="Choose block: ${esc(describe(d, b))}"`, html);
    function gap(child, target, live) {
      if (child) return draw(child, live);
      return live && isExpr(hand) ? slot(target) : empty;
    }
    const hasEmpty = b => (b.kind === 'set' || b.kind === 'speak') ? !b.value : b.kind === 'join' ? b.items.some(x => !x) : false;
    const warn = text => `<span class="al-warn" role="note"><span aria-hidden="true">⚠</span> ${esc(text)}</span>`;
    function draw(b, live) {
      const name = `<b>${esc(nameOf(d, b.comp))}</b>`;
      if (b.kind === 'text') {
        const grip = busy ? '<span aria-hidden="true">“</span>' : btn('', 'pick', b.id, `al-grip ${ui.sel === b.id ? 'al-chosen' : ''}`, `aria-pressed="${ui.sel === b.id}" aria-label="Choose this text block"`, '“');
        return `<span class="ai-b ai-text ai-str al-str">${grip}<input class="al-text-in" data-al-text="${b.id}" value="${esc(b.text)}" size="${Math.max(2, b.text.length + 1)}" aria-label="Words in this text block" autocomplete="off" spellcheck="false">”</span>`;
      }
      if (b.kind === 'get') return `<span class="ai-b ai-get">${head(b, `${name}.Text`)}</span>`;
      if (b.kind === 'join') {
        const gear = busy ? '<span class="ai-gear-icon" aria-hidden="true"></span>' : btn('', 'gear', b.id, 'al-gear', 'aria-label="Blue setting icon: add a gap to join"', '<span class="ai-gear-icon" aria-hidden="true"></span>');
        return `<div class="ai-b ai-text ai-join"><span class="ai-b-head">${gear}${head(b, 'join')}</span><span class="ai-gaps">${b.items.map((x, i) => `<span class="ai-gap">${gap(x, `${b.id}:items:${i}`, live)}</span>`).join('')}</span></div>`;
      }
      if (b.kind === 'set') return `<div class="ai-b ai-set">${head(b, `set ${name}.Text to`)}${gap(b.value, `${b.id}:value`, live)}</div>`;
      if (b.kind === 'speak') return `<div class="ai-b ai-call">${head(b, `call ${name}.Speak`)}<span class="ai-b-head">message</span>${gap(b.value, `${b.id}:value`, live)}</div>`;
      const inner = b.body.map(s => draw(s, live)).join('') + (live && isStatement(hand) ? slot(`${b.id}:body`) : b.body.length ? '' : empty);
      return `<div class="ai-b ai-event">${head(b, `when ${name}.Click`)}<div class="ai-do"><span class="ai-kw">do</span><div class="ai-stack">${inner}</div></div></div>`;
    }
    const drawers = [['Text', 'Text']].map(([v, t]) => btn(t, 'drawer', v, `al-list ai-list-item ${ui.drawer === v ? 'al-on' : ''}`, `aria-expanded="${ui.drawer === v}"`)).join('');
    const compDrawers = d.comps.map(c => btn(c.name, 'drawer', c.id, `al-list ai-list-item ${ui.drawer === c.id ? 'al-on' : ''}`, `aria-expanded="${ui.drawer === c.id}"`)).join('');
    const left = `<section class="ai-area ai-blocklist" aria-label="Blocks"><h4>Blocks</h4><span class="ai-list-head">Built-in</span><div class="ai-list">${drawers}</div><span class="ai-list-head">Screen1</span><div class="ai-list">${compDrawers || '<span class="ai-empty">Add components in the Designer first.</span>'}</div></section>`;
    let flyout = '';
    if (ui.drawer) {
      const c = ui.drawer === 'Text' ? null : comp(d, ui.drawer);
      let items = [];
      if (ui.drawer === 'Text') items = [btn('', 'make', 'text', 'al-make ai-b ai-text', 'aria-label="New text block"', '“ ”'), btn('', 'make', 'join', 'al-make ai-b ai-text', 'aria-label="New join block"', 'join')];
      else if (c?.type === 'Button') items = [btn('', 'make', 'event:' + c.id, 'al-make ai-b ai-event', '', `when <b>${esc(c.name)}.Click</b> do`)];
      else if (c?.type === 'Label') items = [btn('', 'make', 'set:' + c.id, 'al-make ai-b ai-set', '', `set <b>${esc(c.name)}.Text</b> to`)];
      else if (c?.type === 'TextBox') items = [btn('', 'make', 'get:' + c.id, 'al-make ai-b ai-get', '', `<b>${esc(c.name)}.Text</b>`)];
      else if (c?.type === 'TextToSpeech') items = [btn('', 'make', 'speak:' + c.id, 'al-make ai-b ai-call', '', `call <b>${esc(c.name)}.Speak</b> message`)];
      if (c || ui.drawer === 'Text') flyout = `<div class="ai-flyout"><small>${esc(c ? c.name : 'Text')} blocks</small>${items.join('') || '<span class="ai-empty">These apps use no blocks for an Image.</span>'}</div>`;
    }
    const holding = hand ? `<div class="ai-loose al-hand"><small>New block: choose a Put here gap, or leave it on its own</small>${draw(hand, false)}<div class="ai-dialog-actions">${btn('Leave it on its own', 'drop', 'ws', 'al-small')}${btn('Put it in the Trash', 'trash-hand', '', 'al-small')}</div></div>` : '';
    const chosen = !hand && ui.sel && findBlock(d, ui.sel);
    const actions = chosen ? `<div class="al-actions" role="group" aria-label="Chosen block"><small>Chosen: ${esc(describe(d, chosen))}</small><div class="ai-dialog-actions">${btn('Move', 'move', '', 'al-small')}${btn('Duplicate', 'duplicate', '', 'al-small')}${chosen.kind === 'join' && chosen.items.length > 2 && !chosen.items[chosen.items.length - 1] ? btn('Remove last gap', 'ungap', '', 'al-small') : ''}${btn('Delete', 'delete-block', '', 'al-small')}</div></div>` : '';
    const problems = b => {
      const out = [];
      if (b.kind !== 'event') out.push(`${describe(d, b)} is not inside a when block, so it never runs.`);
      walk([b], x => { if (hasEmpty(x)) out.push(`${describe(d, x)} has an empty gap.`); });
      return out.length ? `<div class="al-warns">${out.map(warn).join('')}</div>` : '';
    };
    const top = d.blocks.map(b => `<div class="al-top-block">${problems(b)}${draw(b, true)}</div>`).join('');
    const ws = `<section class="ai-area ai-workspace" aria-label="Block Viewer"><h4>Block Viewer</h4>${flyout}${holding}${actions}<div class="ai-canvas">${top || '<p class="ai-empty">No blocks yet.</p>'}</div></section>`;
    return `<div class="ai-blocks">${left}${ws}</div>`;
  }

  function phoneView(d) {
    const parts = d.comps.filter(c => c.type !== 'TextToSpeech').map(c => {
      if (c.type === 'TextBox') return `<input class="ai-w ai-w-textbox al-phone-in" data-al-type="${c.id}" value="${esc(ui.typed[c.id] || '')}" placeholder="${esc(c.hint)}" aria-label="${esc(c.name)} on the phone" autocomplete="off">`;
      if (c.type === 'Button') return btn(c.text, 'tap', c.id, 'al-phone-btn ai-w ai-w-button', `aria-label="Tap ${esc(c.name)} on the phone"`, esc(c.text));
      if (c.type === 'Label') return `<span class="ai-w ai-w-label ${c.id in ui.labels ? 'ai-message' : ''}" data-al-label="${c.id}">${esc(c.id in ui.labels ? ui.labels[c.id] : c.text)}</span>`;
      return c.picture ? pictureArt(c.picture) : '<span class="ai-w ai-w-imgph">Image</span>';
    }).join('');
    const bubble = ui.spoken ? `<div class="ai-speech" role="status"><span class="ai-speaker" aria-hidden="true"></span><span>The phone says: “${esc(ui.spoken)}”</span></div>` : '';
    const skipped = ui.skipped ? '<p class="al-phone-note" role="status">The practice phone skips a block that still has an empty gap.</p>' : '';
    return `<div class="ai-run"><div class="ai-computer"><b>Connected</b><p>The practice phone runs your app. On a real phone you scan the QR code or type the 6-character code in MIT AI2 Companion.</p>${btn('Restart the app', 'restart', '', 'al-small')}</div>
      <div class="ai-run-phone"><div class="ai-phone ai-phone-big"><div class="ai-phone-bar">${esc(brief().app)}</div><div class="ai-screen">${parts || '<span class="ai-empty">Empty screen</span>'}</div></div>${bubble}${skipped}</div></div>`;
  }

  function briefPanel() {
    const b = brief();
    const flags = ui.report ? checks() : [];
    return `<section class="lab-brief lab-${b.color}">
      <div class="lab-brief-head"><div><span class="lab-kicker">Your task</span><h2>${esc(b.title)}</h2></div><span class="lab-type">${esc(b.kind)}</span></div>
      <p>${esc(b.task)}</p><ul class="al-checklist">${b.requirements.map((r, i) => `<li>${ui.report ? `<b class="lab-status">${flags[i].ok ? 'Met' : 'Still to do'}</b> ` : ''}${esc(r)}${ui.report && !flags[i].ok && flags[i].note ? `<span class="al-note">${esc(flags[i].note)}</span>` : ''}</li>`).join('')}</ul>
    </section>`;
  }

  function paint() {
    if (!root) return;
    const b = brief(), d = draft();
    const title = ui.view === 'phone' ? 'Practice phone' : ui.view === 'blocks' ? 'Practice App Inventor · Blocks' : 'Practice App Inventor · Designer';
    const body = ui.view === 'phone' ? phoneView(d) : ui.view === 'blocks' ? blocksView(d) : designer(d);
    root.innerHTML = `<div class="lab-shell al-shell"><div class="lab-intro"><div><span class="lab-kicker">Build on your own</span><h1>Build lab</h1><p>Choose a task. Build the app, then test it on the practice phone.</p></div><span class="lab-counter">${count()} of 3 complete</span></div>
      <nav class="lab-picks" aria-label="App tasks">${briefs.map(x => btn((saved.drafts[x.id]?.completed ? '✓ ' : '') + x.title, 'select', x.id, `lab-button ${selected === x.id ? 'lab-picked' : ''}`, `aria-pressed="${selected === x.id}"`)).join('')}</nav>
      ${briefPanel()}
      <div class="ai-window al-window"><div class="ai-titlebar"><span class="ai-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(title)}</span></div><div class="ai-body">${topBar(b)}${body}</div></div>
      <div class="al-check">${btn('Check my app', 'check', '', 'lab-button lab-main')}${btn('Start this task again', 'reset', '', 'lab-button')}</div>
      <div class="lab-notice" role="status" aria-live="polite">${esc(ui.message)}${!storageWorks ? ' Progress is kept in this session only.' : ''}</div></div>`;
  }

  // ---- Actions ----
  function click(event) {
    const el = event.target.closest('button[data-al]');
    if (!el || !root.contains(el) || el.disabled) return;
    const act = el.dataset.al, v = el.dataset.v;
    const d = draft();
    ui.message = '';
    switch (act) {
      case 'select': selected = v; resetUI(); persist(); break;
      case 'menu': ui.menu = !ui.menu; break;
      case 'companion': ui.menu = false; ui.view = 'phone'; ui.typed = {}; ui.labels = {}; ui.spoken = ''; ui.skipped = 0; ui.message = 'The practice phone is connected. Type in the text box, then tap the button.'; break;
      case 'view': ui.view = v; ui.menu = false; break;
      case 'group': ui.group = ui.group === v ? null : v; break;
      case 'add': {
        let id;
        change(x => { let n = 1; while (x.comps.some(c => c.name === v + n)) n++; const c = { id: 'c' + x.next++, type: v, name: v + n };
          if (v === 'Button' || v === 'Label') c.text = 'Text for ' + c.name;
          if (v === 'TextBox') c.hint = 'Hint for ' + c.name;
          if (v === 'Image') c.picture = '';
          x.comps.push(c); id = c.id; });
        ui.comp = id; ui.rename = false;
        ui.message = v === 'TextToSpeech' ? `${nameOf(d, id)} is under Non-visible components. It does not show on the screen.` : `${nameOf(d, id)} is on the screen.`;
        break;
      }
      case 'upload-open': ui.upload = true; break;
      case 'upload-cancel': ui.upload = false; break;
      case 'upload': if (!d.media.includes(v)) change(x => { x.media.push(v); }); ui.upload = false; ui.message = `${v} is in Media.`; break;
      case 'pick-comp': ui.comp = v; ui.rename = false; break;
      case 'rename-open': ui.rename = true; break;
      case 'rename-cancel': ui.rename = false; break;
      case 'delete-comp': {
        const c = comp(d, ui.comp); if (!c) break;
        change(x => {
          x.comps = x.comps.filter(k => k.id !== c.id);
          const uses = b => b && b.comp === c.id;
          x.blocks = x.blocks.filter(b => !uses(b));
          if (uses(x.hand)) x.hand = null;
          walk([...x.blocks, x.hand], b => {
            if (b.kind === 'event') b.body = b.body.filter(s => !uses(s));
            if (b.kind === 'join') b.items = b.items.map(s => uses(s) ? null : s);
            if ((b.kind === 'set' || b.kind === 'speak') && uses(b.value)) b.value = null;
          });
        });
        ui.comp = 'screen'; ui.sel = null; if (ui.drawer === c.id) ui.drawer = null;
        ui.message = `${c.name} and its blocks are deleted.`;
        break;
      }
      case 'picture': { const c = comp(d, ui.comp); if (c && c.picture !== v) change(() => { c.picture = v; }); ui.message = v ? `The Image shows ${v}.` : 'The Image shows no picture.'; break; }
      case 'drawer': ui.drawer = ui.drawer === v ? null : v; break;
      case 'make': {
        if (d.hand) { ui.message = 'First put down the block you are holding.'; break; }
        const [kind, cid] = v.split(':');
        if (kind === 'event' && d.blocks.some(b => b.kind === 'event' && b.comp === cid)) { ui.message = `There is already a when ${nameOf(d, cid)}.Click block in the Block Viewer.`; break; }
        change(x => {
          const b = { id: 'b' + x.next++, kind };
          if (cid) b.comp = cid;
          if (kind === 'event') b.body = [];
          if (kind === 'set' || kind === 'speak') b.value = null;
          if (kind === 'join') b.items = [null, null];
          if (kind === 'text') b.text = '';
          if (kind === 'event') x.blocks.push(b); else x.hand = b;
        });
        ui.drawer = null; ui.sel = null;
        ui.message = kind === 'event' ? 'The event block is in the Block Viewer.' : 'Choose where the new block goes.';
        break;
      }
      case 'drop': {
        const b = d.hand; if (!b) break;
        let placed = false;
        change(x => {
          if (v === 'ws') { x.blocks.push(b); x.hand = null; placed = true; return; }
          const [id, field, i] = v.split(':');
          const p = findBlock({ blocks: x.blocks, hand: null }, id);
          if (!p) return;
          if (field === 'body' && p.kind === 'event' && isStatement(b)) { p.body.push(b); placed = true; }
          else if (field === 'value' && !p.value && isExpr(b)) { p.value = b; placed = true; }
          else if (field === 'items' && p.kind === 'join' && !p.items[Number(i)] && isExpr(b)) { p.items[Number(i)] = b; placed = true; }
          if (placed) x.hand = null;
        });
        ui.message = placed ? (v === 'ws' ? 'The block is on its own in the Block Viewer.' : 'The block snapped into place.') : '';
        break;
      }
      case 'trash-hand': change(x => { x.hand = null; }); ui.message = 'The block is in the Trash.'; break;
      case 'pick': ui.sel = ui.sel === v ? null : v; break;
      case 'gear': change(x => { const j = findBlock(x, v); if (j) j.items.push(null); }); ui.message = 'join has one more gap. In App Inventor the blue setting icon opens a balloon, and you drag a string block into it. This lab does that in one click.'; break;
      case 'ungap': change(x => { const j = findBlock(x, ui.sel); if (j && j.items.length > 2 && !j.items[j.items.length - 1]) j.items.pop(); }); break;
      case 'move': if (!d.hand && ui.sel) { change(x => { x.hand = detach(x, ui.sel); }); ui.sel = null; ui.message = 'Choose where the block goes.'; } break;
      case 'duplicate': if (!d.hand && ui.sel && findBlock(d, ui.sel)?.kind === 'event') { ui.message = `There is already a when ${nameOf(d, findBlock(d, ui.sel).comp)}.Click block in the Block Viewer.`; break; }
        if (!d.hand && ui.sel) { change(x => { x.hand = clone(x, findBlock(x, ui.sel)); }); ui.sel = null; ui.message = 'A copy is ready. Choose where it goes.'; } break;
      case 'delete-block': if (ui.sel) { change(x => { detach(x, ui.sel); }); ui.sel = null; ui.message = 'The block is in the Trash.'; } break;
      case 'tap': {
        const out = run(d, v, ui.typed);
        Object.assign(ui.labels, out.labels);
        ui.skipped = out.skipped;
        if (out.spoken !== null) {
          ui.spoken = out.spoken;
          try { if (window.speechSynthesis && window.SpeechSynthesisUtterance) { window.speechSynthesis.cancel(); window.speechSynthesis.speak(new SpeechSynthesisUtterance(out.spoken)); } } catch { /* speech is optional */ }
        }
        const typed = d.comps.some(c => c.type === 'TextBox' && (ui.typed[c.id] || '').length);
        d.test = { rev: d.rev, button: nameOf(d, v), typed };
        persist();
        break;
      }
      case 'restart': ui.typed = {}; ui.labels = {}; ui.spoken = ''; ui.skipped = 0; break;
      case 'check': {
        ui.report = true;
        const list = checks(), done = list.every(c => c.ok);
        const first = !d.completed && done;
        if (done) { d.completed = true; persist(); }
        ui.message = done ? (first ? 'Task complete. Your app does everything the task asks.' : 'Your app still meets every part of the task.') : `${list.filter(c => c.ok).length} of ${list.length} met. Read the notes in the task above.`;
        break;
      }
      case 'reset': saved.drafts[selected] = fresh(); persist(); resetUI(); ui.message = 'This task starts again from an empty project.'; break;
    }
    paint();
    const again = [...root.querySelectorAll('[data-al]')].find(x => x.dataset.al === act && x.dataset.v === v);
    if (act === 'rename-open') root.querySelector('#al-name')?.select();
    else if (act === 'check') { const n = root.querySelector('.lab-brief'); if (n) { n.tabIndex = -1; n.focus({ preventScroll: false }); } }
    else if (again) again.focus({ preventScroll: true });
    else (root.querySelector('.al-put, .al-hand button, .ai-tabs button'))?.focus({ preventScroll: true });
  }

  function submit(event) {
    const form = event.target.closest('form[data-al-form]');
    if (!form || !root.contains(form)) return;
    event.preventDefault();
    const d = draft(), c = comp(d, ui.comp);
    if (!c) return;
    if (form.dataset.alForm === 'rename') {
      const input = form.elements.namedItem('name'), v = input.value.trim();
      const reject = m => { input.setCustomValidity(m); input.reportValidity(); };
      if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(v)) return reject('A name starts with a letter and uses only letters, numbers and _ (no spaces).');
      if (v !== c.name && (v === 'Screen1' || d.comps.some(k => k.name === v))) return reject('Another component already has this name.');
      const old = c.name;
      if (v !== old) change(() => { c.name = v; });
      ui.rename = false; ui.message = v === old ? 'The name is unchanged.' : `${old} is now called ${v}.`;
    } else {
      const v = form.elements.namedItem('text').value; // typed exactly, spaces included
      if (v !== c.text) change(() => { c.text = v; });
      ui.message = `${c.name} shows “${v}”.`;
    }
    paint();
    const n = root.querySelector('.lab-notice'); if (n) { n.tabIndex = -1; n.focus({ preventScroll: true }); }
  }

  function input(event) {
    const t = event.target;
    if (typeof t.setCustomValidity === 'function') t.setCustomValidity('');
    if (t.dataset.alText) {
      const d = draft(), b = findBlock(d, t.dataset.alText);
      if (b) { b.text = t.value; d.rev++; ui.report = false; persist(); t.size = Math.max(2, t.value.length + 1); }
    } else if (t.dataset.alType) ui.typed[t.dataset.alType] = t.value;
  }

  window.appLab = {
    total: briefs.length, completedCount: count,
    render(element) {
      if (root) { root.removeEventListener('click', click); root.removeEventListener('submit', submit); root.removeEventListener('input', input); }
      root = element;
      resetUI(); paint();
      root.addEventListener('click', click);
      root.addEventListener('submit', submit);
      root.addEventListener('input', input);
    }
  };
})();
