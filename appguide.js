// Field guide, App Inventor part: a tour of the practice App Inventor screen.
// Each part has one or two plain sentences and one small task (IT PLANET-8, pp. 102-113).
(() => {
  'use strict';
  const tours = {
    palette: { view: 'designer', name: 'Palette',
      explanation: 'The Palette holds the components you can add to your app. They sit in drawers, such as User Interface and Media.',
      task: 'Which drawer holds TextToSpeech?', choices: ['User Interface', 'Media'], correct: 'Media',
      help: 'User Interface holds Button, Image, Label and TextBox, among others. TextToSpeech is not one of them.',
      done: 'TextToSpeech is in the Media drawer.' },
    viewer: { view: 'designer', name: 'Viewer',
      explanation: 'The Viewer shows your app’s phone screen, called Screen1. A component you place appears on it.',
      task: 'You add a Button. In which area do you see it on the phone screen?', choices: ['Viewer', 'Properties'], correct: 'Viewer',
      help: 'Properties shows settings. The phone screen is in the other area.',
      done: 'The Button shows on Screen1 in the Viewer.' },
    components: { view: 'designer', name: 'Components list',
      explanation: 'The Components list names every component in your app. Choose one there to rename it or delete it.',
      task: 'Rename Button1 to WelcomeButton.', field: 'New name', answer: 'WelcomeButton', button: 'Rename',
      help: 'Type WelcomeButton as one word, with no space.',
      done: 'The button is now called WelcomeButton. Its name changed, but the words on it did not.' },
    properties: { view: 'designer', name: 'Properties',
      explanation: 'Properties shows the settings of the component you chose. A button’s Text property is the word on the button.',
      task: 'Make the button show Welcome.', field: 'Text', answer: 'Welcome', button: 'Apply',
      help: 'Type Welcome in the Text box, with a capital W.',
      done: 'The button on the phone screen now shows Welcome.' },
    nonvisible: { view: 'designer', name: 'Non-visible components',
      explanation: 'Some components do not show on the screen, such as TextToSpeech. They are listed under Non-visible components, below the phone screen.',
      task: 'You add TextToSpeech1. Where is it listed?', choices: ['On the phone screen', 'Under Non-visible components'], correct: 'Under Non-visible components',
      help: 'TextToSpeech is a tool the app uses. You cannot see it on the screen.',
      done: 'TextToSpeech1 is listed under Non-visible components.' },
    drawers: { view: 'blocks', name: 'Block drawers',
      explanation: 'In the Blocks editor, block drawers are on the left. Built-in Blocks, such as Text, are there for any app; Component Blocks belong to the components you added.',
      task: 'Which drawer has the block set Label1.Text to?', choices: ['Text (Built-in)', 'Label1 (component)'], correct: 'Label1 (component)',
      help: 'The block changes Label1, a component you added.',
      done: 'Label1’s drawer has set Label1.Text to.' },
    workspace: { view: 'blocks', name: 'Block Viewer',
      explanation: 'The Block Viewer is the big space where you put blocks together. The blocks there say how your app works.',
      task: 'Where do you snap blocks together?', choices: ['Block Viewer', 'Palette'], correct: 'Block Viewer',
      help: 'The Palette is in the Designer and holds components, not blocks.',
      done: 'Blocks are put together in the Block Viewer.' },
    trash: { view: 'blocks', name: 'Trash',
      explanation: 'Trash deletes blocks you do not want.',
      task: 'You have a text block you do not need. Where should it go?', choices: ['Trash', 'Backpack'], correct: 'Trash',
      help: 'The Backpack keeps blocks. You want to get rid of this one.',
      done: 'The text block is deleted.' },
    backpack: { view: 'blocks', name: 'Backpack',
      explanation: 'The Backpack keeps copies of blocks so you can use them later, even in another app. It keeps them after you leave App Inventor.',
      task: 'You want your join block again in your next app. Where do you put a copy?', choices: ['Trash', 'Backpack'], correct: 'Backpack',
      help: 'The Trash deletes blocks. You want to keep this one.',
      done: 'A copy of join is in the Backpack, ready for another app.' },
    event: { view: 'blocks', name: 'Event handler',
      explanation: 'A block that starts with when runs when something happens, such as a button click. It is called an event handler, and the blocks in its do part run at that moment.',
      task: 'Where must set Label1.Text to go so that it runs when WelcomeButton is clicked?', choices: ['On its own, next to it', 'Inside the do part'], correct: 'Inside the do part',
      help: 'A set or call block on its own in the Block Viewer never runs.',
      done: 'Inside the do part, set Label1.Text to runs each time WelcomeButton is clicked.' },
    join: { view: 'blocks', name: 'join',
      explanation: 'join sticks pieces of text together into one piece. It adds nothing between the pieces, not even a space.',
      task: 'join has two pieces: Hi and Sam. Type exactly what it makes.', field: 'join makes', answer: 'HiSam', button: 'Check',
      help: 'Put the two pieces right next to each other, with no space between them.',
      done: 'join makes HiSam. To get Hi Sam, type a space inside a text block, after Hi.' },
    gear: { view: 'blocks', name: 'Blue setting icon',
      explanation: 'join starts with two gaps. Its blue setting icon opens a balloon where you can add another gap.',
      task: 'Your message has three pieces. What do you click to give join a third gap?', choices: ['Blue setting icon', 'Trash'], correct: 'Blue setting icon',
      help: 'The Trash would delete join. You want to change it.',
      done: 'join now has three gaps.' },
    connect: { view: 'top', name: 'Connect, then AI Companion',
      explanation: 'To test your app on an Android phone, put MIT AI2 Companion on the phone. In App Inventor choose Connect, then AI Companion, and the phone scans the QR code or takes the 6-character code.',
      task: 'Your phone has MIT AI2 Companion and connects over Wi-Fi, with no cable. Which Connect choice do you use?', choices: ['AI Companion', 'Emulator', 'USB'], correct: 'AI Companion',
      help: 'The Emulator is for when you have no Android phone.',
      done: 'A QR code and a 6-character code appear. The phone uses one of them to connect.' }
  };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function render(root) {
    let current = 'palette';
    let view = 'designer';
    const model = { name: 'Button1', text: 'Text for Button1', gaps: 2, effect: '' };
        const sel = (key, html, cls = '') => `<button type="button" class="ag-sel ${cls}" data-guide-tool="${key}" aria-pressed="${key === current}">${html}</button>`;
    function diagram() {
      const tab = (v, label) => `<button type="button" class="ag-tab ai-tab ${view === v ? 'on' : ''}" data-guide-view="${v}" aria-pressed="${view === v}">${label}</button>`;
      const top = `<div class="ai-top"><span class="ai-brand"><i aria-hidden="true"></i>MIT App Inventor</span>${sel('connect', 'Connect', 'ag-connect')}<span class="ai-tabs">${tab('designer', 'Designer')}${tab('blocks', 'Blocks')}</span></div>`;
      if (view === 'blocks') {
        const gaps = Array.from({ length: model.gaps }, () => `<span class="ai-gap"><span class="ai-gap-empty" aria-hidden="true"></span></span>`).join('');
        return `${top}<div class="ai-blocks"><section class="ai-area ai-blocklist">${sel('drawers', 'Block drawers', 'ag-head')}<span class="ai-list-head">Built-in</span><div class="ai-list"><span class="ai-list-item">Text</span></div><span class="ai-list-head">Screen1</span><div class="ai-list">${['TextBox1', model.name, 'Label1', 'TextToSpeech1'].map(n => `<span class="ai-list-item">${esc(n)}</span>`).join('')}</div></section>
          <section class="ai-area ai-workspace">${sel('workspace', 'Block Viewer', 'ag-head')}<div class="ai-canvas"><div class="ai-b ai-event">${sel('event', `when <b>${esc(model.name)}.Click</b>`, 'ag-inblock')}<div class="ai-do"><span class="ai-kw">do</span><div class="ai-stack"><div class="ai-b ai-set"><span class="ai-b-head">set <b>Label1.Text</b> to</span><div class="ai-b ai-text ai-join"><span class="ai-b-head">${sel('gear', '<span class="ai-gear-icon" aria-hidden="true"></span><span class="ai-sr">Blue setting icon</span>', 'ag-gear')}${sel('join', 'join', 'ag-inblock')}</span><span class="ai-gaps">${gaps}</span></div></div></div></div></div></div>
          <div class="ai-tools">${sel('backpack', 'Backpack', 'ag-tool')}${sel('trash', 'Trash', 'ag-tool')}</div></section></div>`;
      }
      const screen = `<div class="ai-phone"><div class="ai-phone-bar">Screen1</div><div class="ai-screen"><span class="ai-w ai-w-textbox">Hint for TextBox1</span><span class="ai-w ai-w-button">${esc(model.text)}</span><span class="ai-w ai-w-label">Text for Label1</span></div></div>`;
      return `${top}<div class="ai-designer"><section class="ai-area ai-palette">${sel('palette', 'Palette', 'ag-head')}<span class="ai-group open">User Interface</span><div class="ai-pal-items">${['Button', 'Image', 'Label', 'TextBox'].map(n => `<span class="ai-pal-item">${n}</span>`).join('')}</div><span class="ai-group">Media</span></section>
        <section class="ai-area ai-viewer">${sel('viewer', 'Viewer', 'ag-head')}${screen}${sel('nonvisible', '<small>Non-visible components</small> TextToSpeech1', 'ag-nonvisible')}</section>
        <section class="ai-area ai-comps">${sel('components', 'Components', 'ag-head')}<div class="ai-tree"><span class="ai-tree-item">Screen1</span>${['TextBox1', model.name, 'Label1', 'TextToSpeech1'].map(n => `<span class="ai-tree-item child">${esc(n)}</span>`).join('')}</div></section>
        <section class="ai-area ai-props">${sel('properties', 'Properties', 'ag-head')}<p class="ai-sel">${esc(model.name)}</p><div class="ai-prop"><small>Text</small><span>${esc(model.text)}</span></div></section></div>`;
    }
    function paint(feedback = '', success = false) {
      const t = tours[current];
      const response = t.field
        ? `<label class="guide-field">${esc(t.field)}<input name="entry" type="text" autocomplete="off" required maxlength="80"></label><button class="guide-action" type="submit">${esc(t.button)}</button>`
        : t.choices.map(c => `<button class="guide-action" data-guide-choice="${esc(c)}" type="button">${esc(c)}</button>`).join('');
      const lessons = [...(window.appLessons || [])].sort((a, b) => a.id - b.id);
      root.innerHTML = `<section class="guide-page ag-page" aria-labelledby="guide-heading">
        <header class="guide-intro"><h1 id="guide-heading">The App Inventor guide</h1><p>Pick a part of the practice App Inventor to see what it does. Then try its task. Use Designer and Blocks to see both screens.</p></header>
        <div class="guide-workbench">
          <section class="guide-model ag-model" aria-label="Practice App Inventor diagram"><div class="ai-window"><div class="ai-body">${diagram()}</div></div>${model.effect ? `<p class="guide-effect">${esc(model.effect)}</p>` : ''}</section>
          <section class="guide-instruction" aria-labelledby="guide-tool-name"><h2 id="guide-tool-name">${esc(t.name)}</h2><p>${esc(t.explanation)}</p><p class="guide-prompt">${esc(t.task)}</p>
            <form class="guide-response" data-guide-response>${response}</form>
            <p class="guide-feedback ${success ? 'guide-success' : ''}" data-guide-feedback tabindex="-1" role="status" aria-live="polite">${esc(feedback)}</p></section>
        </div>
        <section class="guide-index" aria-labelledby="guide-index-title"><h2 id="guide-index-title">Find a lesson</h2><ol>${lessons.map(l => `<li><a href="#app/${l.id}"><span class="guide-lesson-number">${l.id}</span><span><strong>${esc(l.title)}</strong><small>${esc(l.desc)}</small></span></a></li>`).join('')}</ol></section>
      </section>`;
    }
    function check(value) {
      const t = tours[current];
      const ok = t.field ? value.trim() === t.answer : value === t.correct;
      if (!ok) { paint(t.help, false); return; }
      if (current === 'components') model.name = t.answer;
      if (current === 'properties') model.text = t.answer;
      if (current === 'gear') model.gaps = 3;
      model.effect = { trash: 'Trash · 1 block deleted', backpack: 'Backpack · join', connect: 'Connect to Companion · QR code and code bxqmle', join: 'join → “HiSam”' }[current] || '';
      paint(t.done, true);
    }
    root.addEventListener('click', event => {
      const switcher = event.target.closest('[data-guide-view]');
      if (switcher && root.contains(switcher)) {
        view = switcher.dataset.guideView;
        const keep = document.activeElement === switcher;
        paint();
        if (keep) root.querySelector(`[data-guide-view="${view}"]`)?.focus({ preventScroll: true });
        return;
      }
      const tool = event.target.closest('[data-guide-tool]');
      if (tool && root.contains(tool)) {
        current = tool.dataset.guideTool; model.effect = '';
        paint();
        root.querySelector(`[data-guide-tool="${current}"]`)?.focus({ preventScroll: true });
        return;
      }
      const choice = event.target.closest('[data-guide-choice]');
      if (choice) { check(choice.dataset.guideChoice); root.querySelector('[data-guide-feedback]')?.focus({ preventScroll: true }); }
    });
    root.addEventListener('submit', event => {
      if (!event.target.matches('[data-guide-response]')) return;
      event.preventDefault();
      const field = event.target.elements.namedItem('entry');
      if (field) { check(field.value); root.querySelector('[data-guide-feedback]')?.focus({ preventScroll: true }); }
    });
    paint();
  }
  window.appGuide = { render, tours };
})();
