// Practice MIT App Inventor for course 2. studio.js calls appSim.render() with the
// current step. What has been built so far is worked out by replaying the `build`
// words of every earlier step in window.appLessons, so each step shows the app as
// the book has it at that point. Choices are ordinary buttons with data-option,
// placed where they belong on screen (a palette item, a gap in a block, ...).
(() => {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const UI_ITEMS = ['Button', 'CheckBox', 'DatePicker', 'Image', 'Label', 'ListPicker', 'PasswordTextBox', 'Slider', 'TextBox'];
  const MEDIA_ITEMS = ['Camcorder', 'Camera', 'ImagePicker', 'Player', 'Sound', 'SpeechRecognizer', 'TextToSpeech', 'VideoPlayer'];
  const GROUPS = ['User Interface', 'Layout', 'Media'];
  const MENUS = { Projects: ['Start new project', 'Move To Trash', 'Save project'], Connect: ['AI Companion', 'Emulator', 'USB'] };
  const CODE = 'bxqmle';
  let spoken = '';

  function apply(st, word) {
    const b = st.b;
    switch (word) {
      case 'home': case 'signin': case 'welcome': st.page = word; break;
      case 'started': st.page = 'app'; break;
      case 'projmenu': st.menu = 'Projects'; break;
      case 'newbox': st.menu = null; st.dialog = 'new'; break;
      case 'named': st.projectName = 'HelloWorld'; break;
      case 'project': st.dialog = null; st.project = true; st.projectName = 'HelloWorld'; break;
      case 'ui': case 'ui2': st.drawer = 'User Interface'; break;
      case 'media': st.drawer = 'Media'; break;
      case 'textbox': st.comps.push('TextBox1'); break;
      case 'button': st.comps.push('BUTTON'); break;
      case 'label': st.comps.push('Label1'); break;
      case 'tts': st.comps.push('TextToSpeech1'); break;
      case 'image': st.comps.push('Image1'); break;
      case 'selbtn': st.selected = 'BUTTON'; break;
      case 'btnname': st.btnName = 'WelcomeButton'; break;
      case 'btntext': st.btnText = 'Welcome'; break;
      case 'upload': st.uploaded = true; break;
      case 'selimg': st.selected = 'Image1'; break;
      case 'picture': st.picture = true; break;
      case 'blocks': st.view = 'blocks'; break;
      case 'setloose': st.loose = 'set'; break;
      case 'joinloose': st.loose = 'join'; break;
      case 'duploose': st.loose = 'string'; break;
      case 'tbloose': st.loose = 'tbtext'; break;
      case 'speakloose': st.loose = 'speak'; break;
      case 'joincopy': st.loose = 'join'; break;
      case 'when': case 'join3': case 'str1': case 'str3': case 'hello': case 'howru': b[word] = true; break;
      case 'set': case 'join': case 'tbtext': case 'speak': case 'join2': b[word] = true; st.loose = null; break;
      case 'connmenu': st.menu = 'Connect'; break;
      case 'companion': st.menu = null; st.dialog = 'companion'; break;
      case 'connected': st.connected = true; st.dialog = null; break;
      case 'typed': st.typed = true; break;
      case 'tapped': st.tapped = true; break;
    }
  }

  function replay(step, resolved) {
    const st = { page: 'blank', menu: null, dialog: null, projectName: '', project: false, drawer: null, comps: [], selected: 'Screen1',
      btnName: 'Button1', btnText: 'Text for Button1', uploaded: false, picture: false, view: 'designer', b: {}, loose: null,
      connected: false, typed: false, tapped: false };
    const all = [...(window.appLessons || [])].sort((x, y) => x.id - y.id);
    outer: for (const lesson of all) for (const s of lesson.steps) {
      if (s === step) { if (resolved) apply(st, s.build); break outer; }
      apply(st, s.build);
    }
    return st;
  }

  function welcomeArt() {
    return '<span class="ai-welcome-art" aria-hidden="true">' + 'WELCOME'.split('').map(ch => `<i>${ch}</i>`).join('') + '</span>';
  }

  function render(container, { lesson, step, project = {}, mode, resolved = false, controlHtml = '', wrong = [] }) {
    const st = replay(step, resolved);
    const demo = mode === 'demo';
    const where = step.where || '';
    const controls = step.controls || [];
    const used = new Set();
    const name = n => n === 'BUTTON' ? st.btnName : n;

    function btn(i, cls = '', inner) {
      used.add(i);
      const o = controls[i];
      const off = demo || resolved || wrong.includes(i);
      return `<button type="button" class="option ai-opt ${cls} ${resolved && o.value === step.correct ? 'current' : ''} ${!demo && wrong.includes(i) ? 'incorrect' : ''}" data-option="${i}" ${off ? 'disabled' : ''}>${inner ?? esc(o.label)}</button>`;
    }
    // A label on screen becomes a choice button when the step offers it.
    function item(label, cls = '', plain) {
      const i = controls.findIndex(o => o.label === label);
      if (i >= 0 && !used.has(i)) return btn(i, cls);
      return plain ?? `<span class="${cls}">${esc(label)}</span>`;
    }
    function slot(value) {
      if (where !== 'slots') return '';
      const i = controls.findIndex(o => o.value === value);
      return i >= 0 && !used.has(i) ? btn(i, 'ai-snap') : '';
    }
    function rest(title, cls = '') {
      const left = controls.map((_, i) => i).filter(i => !used.has(i));
      if (!left.length) return '';
      return `<div class="ai-dialog ${cls}">${title ? `<b class="ai-dialog-title">${esc(title)}</b>` : ''}<div class="ai-dialog-actions">${left.map(i => btn(i)).join('')}</div></div>`;
    }
    const target = (...names) => names.includes(where) ? ' ai-target' : '';

    function topBar() {
      const menu = Object.keys({ Projects: 1, Connect: 1, Build: 1, Settings: 1 }).map(m => where === 'menu'
        ? item(m, 'ai-menu-item') : `<span class="ai-menu-item ${st.menu === m ? 'open' : ''}">${m}</span>`).join('');
      const open = st.menu && MENUS[st.menu];
      const drop = open ? `<div class="ai-dropdown${target('dropdown')}">${open.map(x => where === 'dropdown' ? item(x, 'ai-drop-item') : `<span class="ai-drop-item">${esc(x)}</span>`).join('')}</div>` : '';
      const tabs = st.project ? `<div class="ai-projbar"><b>${esc(st.projectName)}</b><span class="ai-screen-name">Screen1</span><span class="ai-tabs${target('tabs')}">${['Designer', 'Blocks'].map(t => where === 'tabs' ? item(t, 'ai-tab') : `<span class="ai-tab ${(st.view === 'blocks') === (t === 'Blocks') ? 'on' : ''}">${t}</span>`).join('')}</span></div>` : '';
      return `<div class="ai-top"><span class="ai-brand"><i aria-hidden="true"></i>MIT App Inventor</span><div class="ai-menu${target('menu')}">${menu}</div></div>${drop}${tabs}`;
    }

    function viewerScreen() {
      const parts = st.comps.filter(c => c !== 'TextToSpeech1').map(c => {
        if (c === 'TextBox1') return '<span class="ai-w ai-w-textbox">Hint for TextBox1</span>';
        if (c === 'BUTTON') return `<span class="ai-w ai-w-button">${esc(st.btnText)}</span>`;
        if (c === 'Label1') return '<span class="ai-w ai-w-label">Text for Label1</span>';
        if (c === 'Image1') return st.picture ? welcomeArt() : '<span class="ai-w ai-w-imgph">Image</span>';
        return '';
      }).join('');
      return `<div class="ai-phone"><div class="ai-phone-bar">Screen1</div><div class="ai-screen">${parts || '<span class="ai-empty">Empty screen</span>'}</div></div>`;
    }

    function properties() {
      const sel = st.selected;
      let rows;
      const field = (label, value) => where === 'properties' && step.field === label
        ? `<div class="ai-prop ai-prop-edit"><small>${esc(label)}</small>${step.input ? controlHtml : controls.map((_, i) => btn(i, 'ai-prop-choice')).join('')}</div>`
        : `<div class="ai-prop"><small>${esc(label)}</small><span>${esc(value)}</span></div>`;
      if (sel === 'BUTTON') rows = field('Text', st.btnText) + field('Width', 'Automatic');
      else if (sel === 'Image1') rows = field('Picture', st.picture ? 'welcome.png' : 'None') + field('Width', 'Automatic');
      else rows = field('AppName', st.projectName || 'HelloWorld') + field('Title', 'Screen1');
      return `<section class="ai-area ai-props${target('properties')}"><h4>${where === 'areas' ? item('Properties', 'ai-area-btn') : 'Properties'}</h4><p class="ai-sel">${esc(name(sel))}</p>${rows}</section>`;
    }

    function designer() {
      if (!st.project) {
        const dialog = st.dialog === 'new' ? `<div class="ai-dialog ai-modal${target('dialog')}"><b class="ai-dialog-title">Create new App Inventor project</b><label class="ai-field-label">Project name</label>${step.input && where === 'dialog' ? controlHtml : `<span class="ai-field-val">${esc(st.projectName)}</span>`}<div class="ai-dialog-actions">${item('Cancel', 'ai-btn')}${item('OK', 'ai-btn ai-btn-main')}</div></div>` : '';
        return `${topBar()}<div class="ai-projects"><h4>My Projects</h4><p>No projects yet.</p>${dialog}</div>`;
      }
      const groups = GROUPS.map(g => {
        const open = st.drawer === g;
        const head = where === 'palette-groups' ? item(g, 'ai-group') : `<span class="ai-group ${open ? 'open' : ''}">${g}</span>`;
        const list = open ? (g === 'User Interface' ? UI_ITEMS : g === 'Media' ? MEDIA_ITEMS : []) : [];
        const items = list.length ? `<div class="ai-pal-items">${list.map(n => where === 'palette' ? item(n, 'ai-pal-item') : `<span class="ai-pal-item">${n}</span>`).join('')}</div>` : '';
        return head + items;
      }).join('');
      const media = st.uploaded ? '<div class="ai-media-files"><small>Media</small><span>welcome.png</span></div>' : '<div class="ai-media-files"><small>Media</small><span class="ai-btn">Upload File ...</span></div>';
      const upload = where === 'upload' ? rest(step.panel || 'Upload File', 'ai-modal') : '';
      const palette = `<section class="ai-area ai-palette${target('palette-groups', 'palette', 'upload')}"><h4>${where === 'areas' ? item('Palette', 'ai-area-btn') : 'Palette'}</h4>${groups}${media}${upload}</section>`;
      const hidden = st.comps.includes('TextToSpeech1') ? '<div class="ai-nonvisible"><small>Non-visible components</small><span>TextToSpeech1</span></div>' : '';
      const viewer = `<section class="ai-area ai-viewer"><h4>${where === 'areas' ? item('Viewer', 'ai-area-btn') : 'Viewer'}</h4>${viewerScreen()}${hidden}</section>`;
      const tree = ['Screen1', ...st.comps].map((c, n) => {
        const label = name(c);
        return where === 'components' ? item(label, `ai-tree-item ${n ? 'child' : ''}`) : `<span class="ai-tree-item ${n ? 'child' : ''} ${st.selected === c ? 'sel' : ''}">${esc(label)}</span>`;
      }).join('');
      const rename = where === 'rename' ? `<div class="ai-dialog ai-modal ai-target"><b class="ai-dialog-title">Rename Component</b><small>Old name: Button1</small><label class="ai-field-label">New name</label>${controlHtml}</div>` : '';
      const comps = `<section class="ai-area ai-comps${target('components', 'rename')}"><h4>${where === 'areas' ? item('Components', 'ai-area-btn') : 'Components'}</h4><div class="ai-tree">${tree}</div><div class="ai-comp-actions"><span class="ai-btn">Rename</span><span class="ai-btn">Delete</span></div>${rename}</section>`;
      return `${topBar()}<div class="ai-designer${where === 'areas' ? ' ai-target-all' : ''}">${palette}${viewer}${comps}${properties()}</div>`;
    }

    // ---- Blocks ----
    const blk = (cls, inner) => `<div class="ai-b ${cls}">${inner}</div>`;
    const gapEmpty = '<span class="ai-gap-empty" aria-hidden="true"></span>';
    function strBlock(text, spot) {
      const inner = step.input && where === spot ? controlHtml : `<span class="ai-str-text">${esc(text)}</span>`;
      return `<span class="ai-b ai-text ai-str">“${inner}”</span>`;
    }
    function joinBlock(live) {
      const b = st.b;
      const gap = n => {
        let content = '';
        if (n === 1 && b.str1) content = strBlock(b.hello ? 'Hello ' : '', 'str1');
        if (n === 2 && b.tbtext) content = '<span class="ai-b ai-get">TextBox1.Text</span>';
        if (n === 3 && b.str3) content = strBlock(b.howru ? ', How are you!!' : '', 'str3');
        const s = live ? slot('gap' + n) : '';
        return `<span class="ai-gap">${content || (s ? '' : gapEmpty)}${s}</span>`;
      };
      const gear = live && where === 'mutator' ? item('Blue setting icon', 'ai-gear') : '<span class="ai-gear-icon" aria-hidden="true"></span>';
      return `<div class="ai-b ai-text ai-join"><span class="ai-b-head">${gear}join</span><span class="ai-gaps">${gap(1)}${gap(2)}${b.join3 || !live && b.str3 ? gap(3) : ''}</span></div>`;
    }
    function looseBlock() {
      const kind = st.loose;
      if (!kind) return '';
      const html = kind === 'set' ? blk('ai-set', 'set <b>Label1.Text</b> to')
        : kind === 'join' ? joinBlock(false)
        : kind === 'string' ? '<span class="ai-b ai-text ai-str">“ ”</span>'
        : kind === 'tbtext' ? '<span class="ai-b ai-get">TextBox1.Text</span>'
        : blk('ai-call', 'call <b>TextToSpeech1.Speak</b> message');
      return `<div class="ai-loose"><small>New block</small>${html}</div>`;
    }
    function eventBlock() {
      const b = st.b;
      if (!b.when) return '<p class="ai-empty">No blocks yet.</p>';
      const setPart = b.set ? blk('ai-set', `<span class="ai-b-head">set <b>Label1.Text</b> to</span>${b.join ? joinBlock(true) : ''}${slot('to') || (b.join ? '' : gapEmpty)}`) : '';
      const speakPart = b.speak ? blk('ai-call', `<span class="ai-b-head">call <b>TextToSpeech1.Speak</b></span><span class="ai-b-head">message</span>${b.join2 ? joinBlock(false) : ''}${slot('msg') || (b.join2 ? '' : gapEmpty)}`) : '';
      const inside = b.set ? setPart + speakPart + slot('under') : slot('do') || gapEmpty;
      return `${slot('above')}${blk('ai-event', `<span class="ai-b-head">when <b>${esc(st.btnName)}.Click</b></span><div class="ai-do"><span class="ai-kw">do</span><div class="ai-stack">${inside}</div></div>`)}${slot('outside')}`;
    }
    function blocks() {
      const comps = st.comps.map(name);
      const list = n => where === 'list' ? item(n, 'ai-list-item') : `<span class="ai-list-item">${esc(n)}</span>`;
      const head = (label, plain) => where === 'parts' ? item(label, 'ai-part') : `<span class="ai-list-head">${plain}</span>`;
      const left = `<section class="ai-area ai-blocklist${target('list', 'parts')}"><h4>Blocks</h4>${head('Built-in Blocks', 'Built-in')}<div class="ai-list">${['Control', 'Logic', 'Math', 'Text'].map(list).join('')}</div>${head('Component Blocks', 'Screen1')}<div class="ai-list">${comps.map(list).join('')}</div></section>`;
      const flyout = where === 'drawer' ? `<div class="ai-flyout ai-target"><small>${esc(step.drawer)} blocks</small>${controls.map((o, i) => btn(i, `ai-b ai-${o.kind || 'text'}`)).join('')}</div>` : '';
      const tools = `<div class="ai-tools">${item('Backpack', 'ai-tool')}${item('Trash', 'ai-tool')}</div>`;
      const context = where === 'context' ? rest(step.panel || 'Right-click menu', 'ai-context ai-target') : '';
      const ws = `<section class="ai-area ai-workspace${target('slots', 'mutator', 'context', 'str1', 'str3', 'drawer')}"><h4>${where === 'parts' ? item('Block Viewer', 'ai-part') : 'Block Viewer'}</h4>${flyout}${context}${looseBlock()}<div class="ai-canvas">${eventBlock()}</div>${tools}</section>`;
      const companion = st.dialog === 'companion' ? `<div class="ai-dialog ai-modal"><b class="ai-dialog-title">Connect to Companion</b><div class="ai-qr" role="img" aria-label="QR code"></div><p>Your code is: <strong>${CODE}</strong></p></div>` : '';
      return `${topBar()}${companion}<div class="ai-blocks">${left}${ws}</div>`;
    }

    // ---- Browser before App Inventor opens ----
    function browser() {
      const url = st.page === 'blank' ? '' : st.page === 'home' ? 'appinventor.mit.edu' : st.page === 'signin' ? 'Sign in · Google Accounts' : 'ai2.appinventor.mit.edu';
      const bar = where === 'address' ? `<div class="ai-address ai-target">${controlHtml}</div>` : `<div class="ai-address"><span>${esc(url || 'New tab')}</span></div>`;
      const chrome = `<div class="ai-chrome">${item('Back', 'ai-chrome-btn', '')}${item('New tab', 'ai-chrome-btn', '')}</div>`;
      let page = '<div class="ai-page ai-blank-page"><p>New tab</p></div>';
      if (st.page === 'home') page = `<div class="ai-page ai-home"><div class="ai-logo"><i aria-hidden="true"></i>MIT App Inventor</div>${item('Create Apps!', 'ai-cta', '<span class="ai-cta">Create Apps!</span>')}</div>`;
      if (st.page === 'signin') page = `<div class="ai-page ai-signin"><div class="ai-g" aria-hidden="true">G</div><h4>Sign in</h4><div class="ai-field"><small>Practice account</small><span>class@example.test</span></div>${rest('')}</div>`;
      if (st.page === 'welcome') page = `<div class="ai-page ai-welcome"><h4>Welcome to MIT App Inventor</h4>${rest('')}</div>`;
      return `${chrome}${bar}${page}`;
    }

    // ---- Phone running the app ----
    function phone() {
      const runName = project.runName || 'students';
      const message = `Hello ${runName}, How are you!!`;
      const computer = st.connected
        ? '<div class="ai-computer"><b>App Inventor</b><p>Connected to the phone.</p></div>'
        : `<div class="ai-computer"><b>Connect to Companion</b><div class="ai-qr" role="img" aria-label="QR code"></div><p>Your code is: <strong>${CODE}</strong></p></div>`;
      let screen;
      if (!st.connected) {
        screen = `<div class="ai-phone-bar">MIT App Inventor 2</div><div class="ai-companion"><p>type in the 6-character code<br>-or-<br>scan the QR code</p>${where === 'code' ? `<div class="ai-target">${controlHtml}</div>` : '<span class="ai-field-val">6-character code</span>'}<span class="ai-btn ai-amber">connect with code</span><span class="ai-btn ai-blue">scan QR code</span></div>`;
      } else {
        const typedText = st.typed ? esc(runName) : '';
        const textbox = where === 'textbox' ? `<div class="ai-target">${controlHtml}</div>`
          : where === 'phone' && controls.some(o => o.label === 'Text box') ? btn(controls.findIndex(o => o.label === 'Text box'), 'ai-w ai-w-textbox', `<span class="ai-sr">Text box: </span>${typedText}`)
          : `<span class="ai-w ai-w-textbox">${typedText || 'Hint for TextBox1'}</span>`;
        const button = item('Welcome', 'ai-w ai-w-button', '<span class="ai-w ai-w-button">Welcome</span>');
        const label = st.tapped ? `<span class="ai-w ai-w-label ai-message">${esc(message)}</span>` : '<span class="ai-w ai-w-label">Text for Label1</span>';
        const pi = where === 'phone' ? controls.findIndex(o => o.label === 'Picture') : -1;
        const picture = pi >= 0 ? btn(pi, 'ai-w ai-w-picture', `${welcomeArt()}<span class="ai-sr">Picture</span>`) : welcomeArt();
        screen = `<div class="ai-phone-bar">Screen1</div><div class="ai-screen${target('phone')}">${textbox}${button}${label}${picture}</div>`;
      }
      const bubble = st.tapped ? `<div class="ai-speech" role="status"><span class="ai-speaker" aria-hidden="true"></span><span>The phone says: “${esc(message)}”</span></div>` : '';
      if (st.tapped && step.speak) {
        const key = `${lesson.id}/${message}/${mode}`;
        if (key !== spoken) {
          spoken = key;
          try { if (window.speechSynthesis && window.SpeechSynthesisUtterance) { window.speechSynthesis.cancel(); window.speechSynthesis.speak(new SpeechSynthesisUtterance(message)); } } catch (e) { /* speech is optional */ }
        }
      } else if (!step.speak) spoken = '';
      return `<div class="ai-run">${computer}<div class="ai-run-phone"><div class="ai-phone ai-phone-big">${screen}</div>${bubble}</div></div>`;
    }

    // ---- Sorting cards (fact lessons) ----
    function sort() {
      const bins = controls.map((o, i) => btn(i, 'ai-bin', `<span>${esc(o.label)}</span>${resolved && o.value === step.correct ? `<small>${esc(step.card)}</small>` : ''}`)).join('');
      return `<div class="ai-sort"><div class="ai-sort-card ${resolved ? 'placed' : ''}">${esc(step.card)}</div><p class="ai-sort-label">${resolved ? 'Sorted into:' : 'Put the card in:'}</p><div class="ai-bins ai-bins-${controls.length}">${bins}</div></div>`;
    }

    let body, title;
    if (step.scene === 'sort') { body = sort(); title = 'Sorting cards'; }
    else if (step.scene === 'browser') { body = browser(); title = 'Practice browser'; }
    else if (step.scene === 'phone') { body = phone(); title = 'Practice phone'; }
    else if (step.scene === 'blocks' && st.view === 'blocks' || step.scene === 'blocks' && where !== 'tabs') { body = blocks(); title = 'Practice App Inventor · Blocks'; }
    else { body = designer(); title = 'Practice App Inventor · Designer'; }
    body += rest(step.panel || '');
    container.innerHTML = `<div class="ai-window"><div class="ai-titlebar"><span class="ai-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(title)}</span></div><div class="ai-body">${body}</div></div>`;
  }

  window.appSim = { render };
})();
