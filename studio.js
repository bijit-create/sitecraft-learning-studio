(() => {
  'use strict';
  const root = document.getElementById('main');
  const courses = [
    {id:'sites', name:'Google Sites', tag:'Google Sites course', icon:'layout', lessons:(window.lessons || []).sort((a,b) => a.id-b.id),
      key:'sitecraft-learning-v1', home:'#home', lessonRoute:'lesson', reviewRoute:'review', sim:() => window.studioSim, lab:true,
      tab:'Google Sites', labApi:() => window.studioLab, guideApi:() => window.studioGuide,
      heroTitle:'Build your first<br>school website.', heroText:'Learn one tool at a time, then try it out in your own practice site.',
      heroArt:'<div class="hero-art" role="img" aria-label="A purple desktop computer showing an illustrated school website"></div>',
      reviewNew:'Try five questions on website basics. You can come back after your first lesson.', reviewDone:'You practiced recalling tools and choosing what to do in a new situation.'},
    {id:'apps', name:'Apps and App Inventor', tag:'Apps and App Inventor course', icon:'phone', lessons:(window.appLessons || []).sort((a,b) => a.id-b.id),
      key:'sitecraft-apps-v1', home:'#apps', lessonRoute:'app', reviewRoute:'app-review', sim:() => window.appSim, lab:false,
      tab:'App Inventor', labApi:() => window.appLab, guideApi:() => window.appGuide,
      heroTitle:'Make your first<br>talking app.', heroText:'Learn what apps are, then build a HelloWorld app in a practice App Inventor.',
      heroArt:'<div class="hero-art hero-art-apps" role="img" aria-label="A phone showing a Welcome button and a message"><div class="apps-art-phone"><i></i><b>Welcome</b><span>Hello Asha, How are you!!</span><em></em></div><div class="apps-art-blocks"><i></i><i></i><i></i></div></div>',
      reviewNew:'Try five questions about apps. You can come back after your first lesson.', reviewDone:'You practiced recalling what apps are and how App Inventor works.'}
  ];
  let C = courses[0], lessons = C.lessons;
  const byId = id => lessons.find(lesson => lesson.id === Number(id));
  const lessonHash = id => `#${C.lessonRoute}/${id}`;
  const paths = {
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7.5h14M5 16.5h14"/>',
    compass:'<rect x="2.5" y="4" width="19" height="16" rx="2.3"/><path d="M3 8h18M6 6h.1M9 6h.1m2.2 4.8 6.2 2.8-2.8 1.2-1.2 3z"/>',
    layout:'<rect x="2.5" y="3.5" width="19" height="17" rx="2"/><path d="M3 8h18M6 6h.1M9 6h.1M5.5 11h13v3h-13zM6 17h6"/>',
    media:'<rect x="2.5" y="4" width="17" height="14" rx="2"/><path d="m3 15 6-6 4 4 2-2 4 4m3-6v11a1 1 0 0 1-1 1H7"/><circle cx="15" cy="8" r="1"/>',
    layers:'<path d="m12 3 10 5-10 5L2 8zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M3 14h18"/>',
    rocket:'<path d="M11 15c2 2 7-2 9-6 1-3 1-6 1-6s-4 0-6 1c-4 2-8 7-6 9zM9 10H5l-3 4 6-1m6 2v4l-4 3 1-6M7 17c-2 0-3 3-3 3s3-1 3-3z"/><circle cx="16" cy="8" r="1.6"/>',
    chart:'<path d="M4 19h16M6 15v-4m6 4V5m6 10V9"/>', book:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
    play:'<path fill="currentColor" stroke="none" d="M7 4.8a.8.8 0 0 1 1.2-.7l11 7.2a.8.8 0 0 1 0 1.4l-11 7.2A.8.8 0 0 1 7 19z"/>',
    right:'<path d="m9 5 7 7-7 7"/>', back:'<path d="m14 6-6 6 6 6"/>', check:'<path d="m4 12 5 5L20 6"/>',
    bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-8z"/>', grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    flag:'<path d="M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>', bulb:'<path d="M8 15a7 7 0 1 1 8 0l-1 3H9zM10 21h4"/>',
    phone:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10 5.5h4M11 18.5h2"/>',
    blocks:'<path d="M4 5h7v3h2V5h7v6h-7v-2h-2v2H4zM4 13h9v6H4z"/>'
  };
  function icon(name) {return `<svg class="i" aria-hidden="true" viewBox="0 0 24 24">${paths[name] || paths.grid}</svg>`}
  function esc(value) {return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function tile(lesson) {return `<span class="art-tile ${esc(lesson.color)}" aria-hidden="true">${icon(lesson.icon)}</span>`}
  function shuffle(list) {
    const output=[...list];
    for(let i=output.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[output[i],output[j]]=[output[j],output[i]]}
    return output;
  }
  let storageOK=true;
  courses.forEach(course=>{
    course.state={courses:{},project:{},records:{},last:1,review:null,reviewRounds:0};
    try{const saved=JSON.parse(localStorage.getItem(course.key));if(saved&&saved.courses&&saved.project&&saved.records)course.state={...course.state,...saved}}catch{storageOK=false}
  });
  let state=C.state;
  function use(course){C=course;lessons=course.lessons;state=course.state}
  const doneIn=course=>course.lessons.filter(l=>course.state.courses[l.id]?.completed).length;
  function save(){try{localStorage.setItem(C.key,JSON.stringify(state))}catch{storageOK=false}}
  const totalDone=()=>lessons.filter(l=>state.courses[l.id]?.completed).length;
  const labDone=()=>C.labApi()?.completedCount?.() || 0;
  const labTotal=()=>C.labApi()?.total || 3;
  function nextLesson(){const recent=byId(state.last);return recent&&state.courses[recent.id]&&!state.courses[recent.id].completed?recent:lessons.find(l=>!state.courses[l.id]?.completed)}
  function blankCourse(){return {phase:'intro',index:0,resolved:false,wrong:[],value:'',hint:false,demo:false,demoPlayed:false,completed:false}}
  function getCourse(lesson){return state.courses[lesson.id]||blankCourse()}
  function miniBack(label='Learning path'){return `<div class="subhead"><a class="back" href="${C.home}">${icon('back')}${label}</a></div>`}
  function courseSwitch(){return `<nav class="course-switch" aria-label="Courses">${courses.map(course=>`<a href="${course.home}" ${course===C?'aria-current="page"':''}><span class="course-switch-icon">${icon(course.icon)}</span><span><b>${esc(course.name)}</b><small>${doneIn(course)} of ${course.lessons.length} lessons done</small></span></a>`).join('')}</nav>`}
  function home(){
    const next=nextLesson(), done=totalDone(), started=next&&state.courses[next.id];
    const n=lessons.length;
    const link=next?lessonHash(next.id):C.lab?'#lab':lessonHash(lessons[0].id);
    root.innerHTML=`${courseSwitch()}<section class="hero"><div class="hero-copy"><span class="course-tag">${icon(C.icon)} ${esc(C.tag)}</span><h1>${C.heroTitle}</h1><p>${esc(C.heroText)}</p><div class="hero-action"><a class="primary" href="${link}">${icon('play')}${next?(started?'Continue lesson':'Start learning'):C.lab?'Open build lab':'Practice again'}</a><span class="hero-meta">${icon('book')} ${n} lessons</span></div></div>${C.heroArt}</section>
    <div class="home-lower"><section aria-labelledby="path-heading"><div class="section-head"><h2 id="path-heading">Your learning path</h2><span class="section-count">${n} lessons</span></div><div class="cards">${lessons.map(l=>{
      const c=state.courses[l.id];return `<a class="lesson-card" href="${lessonHash(l.id)}">${tile(l)}<div><span class="micro">Lesson ${String(l.id).padStart(2,'0')}${c?.completed?' · Complete':c&&c.phase!=='intro'?' · In progress':''}</span><h3>${esc(l.title)}</h3><p>${esc(l.desc)}</p></div><span class="card-go ${c?.completed?'done':''}">${icon(c?.completed?'check':'right')}</span></a>`}).join('')}</div></section>
    <aside class="rail"><section class="rail-card progress-card"><div class="progress-top"><h2>Studio progress</h2><span class="icon-ball">${icon('chart')}</span></div><div class="progress-item"><div class="progress-top"><span>Lessons completed</span><strong>${done} / ${n}</strong></div><div class="track"><i style="width:${done/n*100}%"></i></div></div><div class="statline"><span>Build challenges</span><strong>${labDone()} / ${labTotal()}</strong></div></section>
    <section class="rail-card review-card"><span class="micro">${icon('bolt')} Practice corner</span><h2>Quick review</h2><p>${done||Object.keys(state.records).length?'Revisit five questions from the lessons you’ve practiced.':esc(C.reviewNew)}</p><a class="outline-button" href="#${C.reviewRoute}">Start review</a></section></aside></div>`;
  }
  function showIntro(l,c){
    root.innerHTML=`${miniBack()}<section class="overview-card">${tile(l)}<div class="section-tag">Lesson ${l.id} of ${lessons.length} · ${esc(l.short)}</div><h1 class="page-title">${esc(l.title)}</h1><p class="lead">${esc(l.goal)}</p><h2 style="font-size:1.35rem;margin-top:24px">What to know</h2><ul class="knowledge-list">${l.know.map(k=>`<li>${esc(k)}</li>`).join('')}</ul><button class="primary" data-action="begin">${icon('play')} Learn and try</button></section>`;
  }
  function workTitle(l,c){return `${miniBack()}<div class="section-tag">Lesson ${l.id} · ${esc(l.short)}</div><div class="phase-head"><h1>${esc(l.title)}</h1><span class="phase-pill">${c.demo?icon('play'):'✎'} ${c.demo?'Worked example':'Your turn'}</span></div><div class="progress-top"><span class="section-count">Step ${c.index+1} of ${l.steps.length}</span></div><div class="work-progress"><i style="width:${(c.index+1)/l.steps.length*100}%"></i></div>`}
  function controls(step,c){
    const demo=c.demo, chosen=demo?c.demoPlayed:c.resolved;
    if(step.input){
      const value=demo?(c.demoPlayed?step.input.example:''):c.value;
      return `<form class="controls-form" data-form="step"><input aria-label="${esc(step.input.placeholder)}" maxlength="150" autocomplete="off" placeholder="${esc(step.input.placeholder)}" value="${esc(value)}" ${demo||chosen?'disabled':''}><button type="submit" ${demo||chosen?'disabled':''}>Apply</button></form>`;
    }
    return step.controls.map((o,i)=>`<button type="button" class="option ${chosen&&o.value===step.correct?'current':''} ${!demo&&c.wrong.includes(i)?'incorrect':''}" data-option="${i}" ${demo||chosen||c.wrong.includes(i)?'disabled':''}>${esc(o.label)}</button>`).join(' ');
  }
  function applyChange(project,step,value){if(step.change)project[step.change.key]=step.change.value==='$input'?value:step.change.value}
  function showWork(l,c){
    const step=l.steps[c.index], done=c.demo?c.demoPlayed:c.resolved;
    const nextText=c.index===l.steps.length-1?'Start skill check':'Next step';
    root.innerHTML=`${workTitle(l,c)}<section class="instruction"><h2 style="font-size:1.32rem">${esc(step.title)}</h2><p>${esc(step.body)}</p><p class="task">${c.demo?'Watch the example. ':''}${esc(step.action)}</p></section><div id="simulation"></div><div class="feedback ${!done&&(c.wrong.length||c.error)?'warn':!done?'hint':''}" aria-live="polite">${done?esc(step.result):c.demo?'':c.error?esc(c.error):c.hint||c.wrong.length?esc(step.hint):''}</div>
    <div class="work-actions">${c.demo?`<button class="primary" data-action="${c.demoPlayed?'try':'model'}">${icon('play')}${c.demoPlayed?'Try it myself':'Show example'}</button>${c.index>0&&!c.demoPlayed?'<button class="text-link" data-action="try">Back to practice</button>':''}`:c.resolved?`<button class="primary" data-action="next">${nextText}</button>`:'<button class="secondary" data-action="hint">Get a hint</button><button class="text-link" data-action="demo">See an example</button>'}</div>`;
    const proj={...state.project};
    if(c.demo&&c.demoPlayed)applyChange(proj,step,step.input?.example);
    C.sim().render(document.getElementById('simulation'),{lesson:l,step,project:proj,mode:c.demo?'demo':'practice',resolved:done,controlHtml:controls(step,c),wrong:c.demo?[]:c.wrong});
  }
  function buildRound(refs){
    return {items:refs.map(ref=>({...ref,order:shuffle(byId(ref.id).quiz[ref.q].options.map((_,i)=>i))})),index:0,first:0,wrong:[],resolved:false,finished:false};
  }
  function quizRound(l,c){
    const total=Math.min(3,l.quiz.length);
    c.round=buildRound(shuffle(l.quiz.map((_,q)=>({id:l.id,q}))).slice(0,total));c.phase='quiz';
  }
  function reviewRound(){
    const studied=lessons.filter(l=>state.courses[l.id]&&state.courses[l.id].phase!=='intro');
    const pool=(studied.length?studied:[lessons[0]]).flatMap(l=>l.quiz.map((_,q)=>({id:l.id,q})));
    const ranked=shuffle(pool).map(ref=>{const r=state.records[`${ref.id}/${ref.q}`];return {...ref,priority:!r?1:r.missedLast?0:2,seen:r?.seen||0}});
    ranked.sort((a,b)=>a.priority-b.priority||a.seen-b.seen);
    state.review=buildRound(ranked.slice(0,5));
  }
  function questionScreen(round,l){
    const item=round.items[round.index], question=byId(item.id).quiz[item.q];
    root.innerHTML=`${miniBack()}<section class="quiz-box"><div class="progress-top"><span class="course-tag">${icon(l?'flag':'bolt')}${l?'Lesson '+l.id+' skill check':'Quick review'}</span><span class="section-count">${round.index+1} / ${round.items.length}</span></div><div class="track"><i style="width:${round.index/round.items.length*100}%"></i></div><h2>${esc(question.q)}</h2><div class="answers">${item.order.map((i,n)=>`<button class="answer ${round.resolved&&i===question.answer?'right':''} ${round.wrong.includes(i)?'wrong':''}" data-answer="${i}" ${round.resolved||round.wrong.includes(i)?'disabled':''}><b>${String.fromCharCode(65+n)}</b>${esc(question.options[i])}</button>`).join('')}</div><div class="feedback ${round.resolved?'':'warn'}" aria-live="polite">${round.resolved?'Correct. '+esc(question.why):round.wrong.length?'Try again. '+esc(question.why):''}</div>${round.resolved?`<div class="work-actions"><button class="primary" data-action="quiznext">${round.index+1===round.items.length?'See results':'Next question'}</button></div>`:''}</section>`;
  }
  function summary(l,c){
    const round=l?c.round:state.review;
    const next=l&&lessons.find(x=>x.id>l.id&&!state.courses[x.id]?.completed);
    root.innerHTML=`${miniBack()}<section class="overview-card"><span class="course-tag">${icon('check')} ${l?'Lesson complete':'Review complete'}</span><h1 class="page-title">${l?esc(l.title):'Quick review'}</h1><p class="lead">${l?esc(l.goal):esc(C.reviewDone)}</p><div class="summary-stats">${l?`<div><strong>${l.steps.length}</strong><span>Actions practiced</span></div>`:''}<div><strong>${round?.first??0} / ${round?.items.length??3}</strong><span>Correct on your first try</span></div></div><div class="summary-actions"><a class="primary" href="${next?lessonHash(next.id):l&&C.lab?'#lab':C.home}">${next?'Continue to lesson '+next.id:l&&C.lab?'Try a build challenge':'Back to learning path'}</a><button class="secondary" data-action="${l?'restart':'newreview'}">${l?'Practice lesson again':'Another review'}</button></div></section>`;
  }
  function progress(){
    const back=C;
    const parts=courses.map(course=>{
      use(course);
      const rec=Object.values(state.records), attempts=rec.reduce((a,r)=>a+r.attempts,0), first=rec.reduce((a,r)=>a+r.correct,0);
      return `<section class="progress-course"><h2>${esc(course.name)}</h2><div class="summary-stats"><div><strong>${totalDone()} / ${lessons.length}</strong><span>Lessons completed</span></div><div><strong>${first} / ${attempts}</strong><span>Questions right on the first try</span></div><div><strong>${labDone()} / ${labTotal()}</strong><span>Build challenges completed</span></div></div><div class="progress-list">${lessons.map(l=>{const c=state.courses[l.id];const label=c?.completed?'Complete':c?.phase==='quiz'?'Skill check':c?.phase==='work'?`Step ${c.index+1} of ${l.steps.length}`:'Ready to start';return `<a class="progress-row" href="${lessonHash(l.id)}"><b>${l.id}. ${esc(l.title)}</b><span>${label}</span></a>`}).join('')}</div></section>`;
    }).join('');
    use(back);
    root.innerHTML=`${miniBack()}<div class="section-tag">Your studio</div><h1 class="page-title">My progress</h1><p class="lead">Your lessons, skill checks and build challenges are saved in this browser.</p>${parts}`;
  }
  const LAST_KEY='sitecraft-last-course-v1';
  let sessionCourse='sites';
  try{const last=localStorage.getItem(LAST_KEY);if(courses.some(c=>c.id===last))sessionCourse=last}catch{}
  function setSession(id){if(sessionCourse===id)return;sessionCourse=id;try{localStorage.setItem(LAST_KEY,id)}catch{}}
  function current(){
    let [screen='home',id]=location.hash.slice(1).split('/');screen=screen||'home';
    const course=courses.find(c=>c.lessonRoute===screen||c.reviewRoute===screen||c.home==='#'+screen)||courses.find(c=>c.id===sessionCourse)||courses[0];
    if(course.home==='#'+screen)screen='home';else if(course.reviewRoute===screen)screen='review';else if(course.lessonRoute===screen)screen='lesson';
    if(screen==='home'||screen==='review'||screen==='lesson')setSession(course.id);
    if(screen==='lab'||screen==='guide'){const tab=courses.find(c=>c.id===id)||courses.find(c=>c.id===sessionCourse)||courses[0];setSession(tab.id);use(tab);return {screen,lesson:null}}
    use(course);
    return {screen,lesson:screen==='lesson'?byId(id):null};
  }
  function render({top=false}={}){
    const {screen,lesson}=current();
    const pathLink=document.querySelector('[data-nav="home"]');if(pathLink)pathLink.setAttribute('href',C.home);
    document.querySelectorAll('[data-nav]').forEach(el=>{if(el.dataset.nav===(screen==='lesson'?'home':screen))el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
    if(lesson){const c=getCourse(lesson);if(c.phase==='intro')showIntro(lesson,c);else if(c.phase==='work')showWork(lesson,c);else if(c.phase==='quiz')questionScreen(c.round,lesson);else summary(lesson,c)}
    else if(screen==='review'){if(!state.review){reviewRound();save()}if(state.review.finished)summary(null,null);else questionScreen(state.review,null)}
    else if(screen==='lab'||screen==='guide'){root.innerHTML=`${miniBack()}<nav class="course-tabs" aria-label="Choose a course">${courses.map(course=>`<a href="#${screen}/${course.id}" ${course===C?'aria-current="page"':''}>${icon(course.icon)}${esc(course.tab)}</a>`).join('')}</nav><div id="activity"></div>`;(screen==='lab'?C.labApi():C.guideApi()).render(document.getElementById('activity'))}
    else if(screen==='progress')progress();else home();
    document.title=`${lesson?lesson.title:({lab:'Build lab',guide:'Field guide',progress:'My progress',review:'Quick review'}[screen]||C.name)} · Sitecraft`;
    if(!storageOK)root.insertAdjacentHTML('afterbegin','<p class="storage-warning">Browser storage is unavailable. Keep this tab open to keep your place.</p>');
    if(top){window.scrollTo(0,0);root.focus({preventScroll:true})}
  }
  function resetStep(c){
    Object.assign(c,{resolved:false,wrong:[],hint:false,error:'',value:'',demo:false,demoPlayed:false});
  }
  function answerStep(l,c,val,index){
    if(c.phase!=='work'||c.demo||c.resolved)return;
    const step=l.steps[c.index];
    const norm=s=>String(s).trim().replace(/\s+/g,' ').toLowerCase();
    const correct=step.input?(step.input.exact?step.input.accept.includes(String(val)):(norm(val).length>0&&(!step.input.accept||step.input.accept.some(v=>norm(v)===norm(val))))):val===step.correct;
    c.value=String(val).slice(0,150);
    if(correct){c.resolved=true;c.error='';applyChange(state.project,step,c.value.trim())}
    else if(step.input){c.error=step.hint}else if(!c.wrong.includes(index))c.wrong.push(index);
    save();render();
    if(correct)root.querySelector('[data-action="next"]')?.focus({preventScroll:true});
    else root.querySelector('input:not([disabled]),.option:not([disabled])')?.focus({preventScroll:true});
  }
  function answerQuiz(round,choice){
    if(!round||round.finished||round.resolved||round.wrong.includes(choice))return;
    const item=round.items[round.index], q=byId(item.id).quiz[item.q], ok=choice===q.answer;
    if(!round.wrong.length){const ref=`${item.id}/${item.q}`,r=state.records[ref]||{correct:0,attempts:0};r.attempts++;if(ok){r.correct++;round.first++}r.missedLast=!ok;r.seen=Date.now();state.records[ref]=r}
    if(ok)round.resolved=true;else round.wrong.push(choice);
  }
  root.addEventListener('submit',event=>{
    if(!event.target.matches('[data-form="step"]'))return;
    event.preventDefault();const {lesson}=current();if(lesson)answerStep(lesson,getCourse(lesson),event.target.querySelector('input').value,null);
  });
  root.addEventListener('click',event=>{
    const btn=event.target.closest('button[data-action],button[data-option],button[data-answer]');if(!btn||btn.disabled)return;
    const {lesson,screen}=current(), c=lesson?getCourse(lesson):null, action=btn.dataset.action;
    const round=screen==='review'?state.review:c?.round;
    if(btn.hasAttribute('data-option')&&lesson){const i=Number(btn.dataset.option);answerStep(lesson,c,lesson.steps[c.index].controls[i].value,i);return}
    let top=false;
    if(btn.hasAttribute('data-answer'))answerQuiz(round,Number(btn.dataset.answer));
    else if(action==='newreview'){reviewRound();top=true}
    else if(action==='quiznext'&&round?.resolved){
      if(round.index===round.items.length-1){round.finished=true;if(lesson){c.phase='summary';c.completed=true}else state.reviewRounds++}
      else{round.index++;round.resolved=false;round.wrong=[]}top=true;
    }
    else if(!c)return;
    else if(action==='begin'||action==='restart'){
      const completed=c.completed;Object.assign(c,blankCourse(),{completed,phase:'work',demo:true});state.courses[lesson.id]=c;state.last=lesson.id;top=true;
    }
    else if(action==='model')c.demoPlayed=true;
    else if(action==='try'){c.demo=false;c.demoPlayed=false}
    else if(action==='hint'){c.hint=true}
    else if(action==='demo'){c.demo=true;c.demoPlayed=false}
    else if(action==='next'&&c.resolved){if(c.index+1===lesson.steps.length)quizRound(lesson,c);else{c.index++;resetStep(c)}top=true}
    else return;
    save();render({top});
    if(!top){
      const next=action==='model'?'[data-action="try"]':btn.hasAttribute('data-answer')?(round.resolved?'[data-action="quiznext"]':'.answer:not([disabled])'):action==='try'?'#simulation input:not([disabled]),#simulation button:not([disabled])':null;
      if(next)root.querySelector(next)?.focus({preventScroll:true});
    }
  });
  document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();root.focus()});
  document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon)});
  window.addEventListener('hashchange',()=>{if(current().lesson)state.last=current().lesson.id;render({top:true})});
  render();
})();
