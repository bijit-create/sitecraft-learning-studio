(() => {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));

  function schoolArt() {
    return '<div class="sim-art" aria-hidden="true"><i class="sim-sun"></i><i class="sim-cloud"></i><i class="sim-hill"></i><i class="sim-hill sim-hill-front"></i><i class="sim-tree"></i><i class="sim-tree sim-tree-small"></i><span class="sim-school"><i class="sim-wing"></i><i class="sim-tower"></i><i class="sim-clock"></i><i class="sim-door"></i></span></div>';
  }

  function mapArt(selected) {
    return `<div class="sim-map" role="img" aria-label="${selected ? 'Practice map with a school pin on Willow Road' : 'Practice street map'}"><i class="sim-road"></i><i class="sim-road sim-crossroad"></i><span class="sim-road-name">Willow Road</span>${selected ? '<i class="sim-pin"></i><span class="sim-pin-label">Fern School</span>' : ''}</div>`;
  }

  function panel(title, controls, extra = '') {
    return `<aside class="sim-panel"><div class="sim-panel-title">${escape(title)}</div>${extra}<div class="sim-controls">${controls}</div></aside>`;
  }

  function sectionModel(lesson, step, project, resolved, selected) {
    const { id } = lesson;
    const index = lesson.steps.indexOf(step);
    const fresh = id === 3;
    const sample = id === 1;
    let page = selected || project.sitePage || 'Home';
    if (sample) page = index > 1 || index === 1 && resolved ? 'Contact Us' : 'Home';
    else if (id === 3 || id === 4) page = 'Home';
    else if (id === 5 && !selected) {
      if (index > 7 && resolved) page = 'Contact Us';
      else if (index > 4 || index === 4 && resolved) page = 'About Us';
      else page = 'Home';
    } else if (id === 6 && (index > 0 || resolved)) page = 'Contact Us';
    else if (id === 7 && (index > 0 || resolved)) page = 'Home';
    const pages = ['Home'];
    if (sample || id > 5 || page === 'About Us' || page === 'Contact Us') pages.push('About Us');
    if (sample || id > 5 || page === 'Contact Us') pages.push('Contact Us');
    return {
      fresh, sample, page, pages, site: sample ? 'Fern School' : project.siteName || (fresh ? 'Untitled site' : 'Fern School'),
      headerImage: sample || project.headerImage || !fresh,
      theme: !sample && project.theme === 'Impression',
      heading: page === 'Contact Us' ? 'Contact Us' : page === 'About Us' ? 'Our mission'
        : (sample ? 'Welcome to Fern School' : project.heading || (fresh ? 'Your page title' : 'Welcome to Our School')),
      body: page === 'Contact Us' ? (sample ? 'School office · 12 Willow Road' : project.contactText || '')
        : page === 'About Us' ? project.aboutText || (id > 5 ? 'We learn by doing.' : '')
        : (sample ? 'Discover our school, our clubs and our campus.' : project.body || (fresh ? '' : 'We learn together in our classrooms, library and garden.')),
      map: page === 'Contact Us' && (sample || project.map), social: page === 'Contact Us' && project.social,
      image: page === 'Home' && project.image, video: page === 'Home' && project.video,
      footer: sample ? '' : project.footer
    };
  }

  function sitePage(model, { interactive = false, device, footerFocus = false } = {}) {
    const nav = model.pages.map(name => interactive
      ? `<button type="button" class="sim-nav-link" data-sim-page="${escape(name)}" aria-current="${model.page === name ? 'page' : 'false'}">${escape(name)}</button>`
      : `<span class="sim-nav-link" ${model.page === name ? 'aria-current="page"' : ''}>${escape(name)}</span>`).join('');
    return `<div class="sim-sheet-wrap ${device ? 'sim-device-wrap' : ''}"><article class="sim-sheet ${model.theme ? 'sim-impression' : ''} sim-device-${device === 'phone' || device === 'tablet' ? device : 'wide'}">
      <div class="sim-sitebar"><strong>${escape(model.site)}</strong><div class="sim-nav" aria-label="Practice site pages">${nav}</div></div>
      <div class="sim-banner ${model.headerImage ? '' : 'sim-banner-blank'}">${model.headerImage ? schoolArt() : ''}<strong class="sim-banner-title">${escape(model.heading)}</strong></div>
      <div class="sim-page-content">
      ${model.body ? `<p>${escape(model.body)}</p>` : '<div class="sim-empty-content">Page body</div>'}
      ${model.image ? `<div class="sim-media-strip"><div class="sim-courtyard" role="img" aria-label="Courtyard with a school garden">${schoolArt()}</div><span>${escape(model.image)}</span></div>` : ''}
      ${model.video ? `<div class="sim-video"><i aria-hidden="true">▶</i><span>${escape(model.video)}</span></div>` : ''}
      ${model.map ? mapArt(true) : ''}
      ${model.social ? `<span class="sim-profile"><b aria-hidden="true">↗</b> School club profile <small>${escape(model.social)}</small></span>` : ''}
      </div>
      ${model.footer || footerFocus ? `<footer class="sim-page-footer ${!model.footer ? 'sim-footer-empty' : ''}">${escape(model.footer || 'Footer')}</footer>` : ''}
      </article></div>`;
  }

  function editorPanelTitle(id, index, step) {
    if (step.scene === 'theme') return 'Themes';
    if (step.scene === 'pages') {
      if (step.input || step.correct === 'Done') return 'New page';
      return 'Pages';
    }
    if (step.scene === 'footer') return 'Site footer';
    if (step.scene === 'social') return 'Social links';
    if (step.scene === 'map') return 'Select a map';
    if (step.scene === 'preview') return 'Device preview';
    if (step.scene === 'live') return 'Navigation';
    if (step.scene === 'publish') return index === 4 ? 'Down arrow beside Publish' : 'Publish to the web';
    if (id === 3) return ['Start a new site', 'Site name', 'Header title', 'Insert', 'Body text box', 'Header image', 'Practice files'][index] || 'Insert';
    if (id === 4) return ['Editor panel', 'Insert', 'Practice files', 'Insert', 'Video search', 'Search results', 'Selected video', 'Editor panel'][index] || 'Insert';
    if (id === 5) return step.input ? 'Body text box' : 'Editor panel';
    if (id === 6) return index === 6 ? 'Address text box' : 'Insert';
    return id >= 7 ? 'Editor toolbar' : 'Editor panel';
  }

  function address(scene, project, visitor) {
    if (visitor) return `sites.google.com/view/${project.address || 'fern-school'}`;
    return ({ browser: '', signin: 'accounts.google.com', templates: 'sites.google.com', live: 'sites.google.com/view/fern-school' })[scene]
      ?? 'sites.google.com / editor';
  }

  function browserScene(lesson, step, resolved, controls, model) {
    if (lesson.id === 1 && resolved)
      return `<div class="sim-app-grid">${sitePage(model)}${panel('Bookmarks', controls)}</div>`;
    if (lesson.id === 2 && resolved)
      return `<div class="sim-entry"><div class="sim-account"><div class="sim-identity" aria-hidden="true">G</div><h3>Sign in</h3><div class="sim-account-field"><small>Email or phone</small><span>Practice account</span></div>${panel('Address bar', controls)}</div></div>`;
    return `<div class="sim-entry"><div class="sim-browser-symbol" aria-hidden="true"><i></i></div><h3>New tab</h3>${panel(lesson.id === 1 ? 'Bookmarks' : 'Address bar', controls)}</div>`;
  }

  function accountScene(index, resolved, controls) {
    if (index === 3 && resolved)
      return `<div class="sim-entry"><div class="sim-account"><span class="sim-sites-icon" aria-hidden="true"></span><h3>Google Sites</h3><div class="sim-summary">Start a new site</div>${panel('Practice sign-in', controls)}</div></div>`;
    const password = index === 3 || index === 2 && resolved;
    const entered = index >= 2 || index === 1 && resolved;
    const text = password ? 'Welcome' : 'Sign in';
    return `<div class="sim-entry"><div class="sim-account"><div class="sim-identity" aria-hidden="true">G</div><h3>${text}</h3>
      <div class="sim-account-field"><small>${password ? 'Practice account' : 'Email or phone'}</small><span>${entered ? 'class@example.test' : 'Practice account'}</span></div>
      ${password ? '<div class="sim-account-field"><small>Practice password</small><span aria-label="Pretend password filled">••••••••</span></div>' : ''}
      ${panel('Practice sign-in', controls)}</div></div>`;
  }

  function galleryScene(model, resolved, controls) {
    const back = resolved ? sitePage(model) : `<div class="sim-templates"><div class="sim-template sim-blank-tile"><b aria-hidden="true">＋</b><span>Blank</span></div><div class="sim-template"><div class="sim-template-art"><i></i><i></i><i></i></div><span>Project</span></div><div class="sim-template"><div class="sim-template-art sim-template-portfolio"><i></i><i></i><i></i></div><span>Portfolio</span></div></div>`;
    return `<div class="sim-app-grid">${back}${panel('Start a new site', controls)}</div>`;
  }

  function editingScene({lesson, step, index, project, resolved, controls, model}) {
    const visitor = step.scene === 'live' || lesson.id === 8 && index === 4 && resolved;
    const preview = step.scene === 'preview' && !(resolved && step.correct === 'close')
      || lesson.id === 7 && index === 3 && resolved;
    const device = preview ? (lesson.id === 1 ? resolved ? 'phone' : 'laptop' : project.device || 'laptop') : '';
    const focusFooter = step.scene === 'footer';
    const title = editorPanelTitle(lesson.id, index, step);
    let extra = '';
    if (step.scene === 'map' && !model.map) extra = mapArt(index >= 4 || index === 3 && resolved);
    if (step.scene === 'publish' && (project.address || index > 1)) extra = `<p class="sim-summary">${escape(project.address || 'garden-club-27')}</p>`;
    if (step.scene === 'social' && index === 9) extra = '<p class="sim-summary">https://example.org/fernclub</p>';
    if (lesson.id === 5 && step.correct === 'Done') extra = `<p class="sim-summary">${index === 4 ? 'About Us' : 'Contact Us'}</p>`;
    if (lesson.id === 4 && index === 6) extra = '<div class="sim-video sim-picked-video"><i aria-hidden="true">▶</i>Our school tour</div>';
    const opened = {
      '3:text': 'Body · Empty text box', '3:upload': 'Files · School pictures',
      '4:Insert': 'Insert · Text box · Images · Embed', '4:Images': 'Files · School pictures',
      '4:YouTube': 'YouTube · Video search', '4:Our school tour': 'Selected · Our school tour',
      '4:Themes': 'Simple · Impression · Vision', '5:Pages': 'Pages · Home',
      '5:+': 'New page · New link · New menu section', '5:New page': 'New page · Page name',
      '6:Map': 'Select a map · Search places', '6:Text box': 'Contact Us · Empty text box',
      '6:Social links': 'Social links · Profile address', '8:publish': 'Publish to the web · Web address',
      '8:options': 'Publish settings · View published site'
    };
    const newTool = resolved && !step.change && opened[`${lesson.id}:${step.correct}`];
    if (newTool) extra += `<div class="sim-summary">${escape(newTool)}</div>`;
    const label = visitor ? 'Visitor view' : preview ? 'Preview' : 'Google Sites';
    return `<div class="sim-toolbar"><span class="sim-sites-icon" aria-hidden="true"></span><b>${label}</b><span class="sim-toolbar-trail">${escape(visitor ? model.site : preview ? device + ' view' : model.page)}</span></div><div class="sim-app-grid">${sitePage(model,{ interactive: visitor && lesson.id === 8, device, footerFocus: focusFooter })}${panel(title, controls, extra)}</div>`;
  }

  function render(container, { lesson, step, project = {}, resolved = false, controlHtml = '' }) {
    const index = lesson.steps.indexOf(step);
    function draw() {
      const model = sectionModel(lesson, step, project, resolved);
      const scene = step.scene;
      const visitor = lesson.id === 8 && index === 4 && resolved;
      const completedEntry = resolved && scene === 'browser' ? (lesson.id === 1 ? 'live' : 'signin')
        : resolved && scene === 'signin' && index === 3 ? 'templates' : scene;
      const location = address(completedEntry,project,visitor);
      let content;
      if (scene === 'browser') content = browserScene(lesson,step,resolved,controlHtml,model);
      else if (scene === 'signin') content = accountScene(index,resolved,controlHtml);
      else if (scene === 'templates') content = galleryScene(model,resolved,controlHtml);
      else content = editingScene({ lesson, step, index, project, resolved, controls:controlHtml, model });
      container.innerHTML = `<div class="sim-window"><div class="sim-chrome"><span class="sim-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="sim-url">${escape(location || 'New tab')}</span></div>${content}</div>`;
      bindVisitor();
    }
    function bindVisitor() {
      const links = container.querySelectorAll('[data-sim-page]');
      links.forEach(link => link.onclick = () => {
        container.querySelector('.sim-sheet-wrap').outerHTML = sitePage(sectionModel(lesson,step,project,resolved,link.dataset.simPage),{interactive:true});
        bindVisitor();
        [...container.querySelectorAll('[data-sim-page]')].find(item => item.dataset.simPage === link.dataset.simPage)?.focus();
      });
    }
    draw();
  }

  window.studioSim = { render };
})();
