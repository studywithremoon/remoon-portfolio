/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* CodeWithRemoon — app */
(function () {
  'use strict';
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const main = $('#main');
  const C = Object.assign({
    id: 'main', data: 'course.json', ver: 'version.json', ls: 'cwr.v1', dk: 'cwr.data', prefix: 'CWR',
    name: 'منهج البرمجة الكامل', certTitle: 'شهادة إتمام المنهج',
    certSub: 'منهج البرمجة الكامل: من C++ والبرمجة الكائنية لحد الخوارزميات وقواعد البيانات والمقابلات',
    pageTitle: 'كورس البرمجة الكامل مجانًا', other: { href: 'security.html', title: 'كورس أمان المواقع', desc: 'كورس منفصل: ثغرات الويب الشائعة وإزاي تحمي موقعك (XSS, SQL Injection, الباسوردات, المفاتيح, الصلاحيات).' }
  }, window.CWR_COURSE || {});
  const LS = C.ls;
  const CERT_SALT = 'cwr-2026-remoon';
  let DB = null;
  const MODS = {};
  let state = load();

  function load() {
    try { return Object.assign({ lessons: {}, quiz: {}, exam: {}, cards: {}, name: '', cert: null, theme: '', last: null }, JSON.parse(localStorage.getItem(LS) || '{}')); }
    catch (e) {
      window.addEventListener('load', () => { try { toast('تقدّمك المحفوظ في المتصفح ده اتلف ومقدرناش نقراه — ابدأ من جديد أو ارجع لنسخة محفوظة عندك.'); } catch (_) {} });
      return { lessons: {}, quiz: {}, exam: {}, cards: {}, name: '', cert: null, theme: '', last: null };
    }
  }
  let saveWarned = false;
  function save() {
    try { localStorage.setItem(LS, JSON.stringify(state)); }
    catch (e) {
      if (saveWarned) return;
      saveWarned = true;
      try { toast('المتصفح مش قادر يحفظ تقدّمك — افتح الموقع في نافذة عادية أو اسمح بالتخزين، وإلا التقدّم هيضيع عند الإغلاق.'); } catch (_) {}
      return;
    }
    try { window.__cwrSync && window.__cwrSync.push(); } catch (_) {}
  }
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  /* Latin digits everywhere: Arabic-Indic digits are not used on this site. */
  const nf = (n) => new Intl.NumberFormat('en-US').format(n);

  function initTheme() {
    const t = state.theme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', t);
    $('#themeBtn').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      state.theme = next; save();
    });
  }

  async function loadData() {
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(C.dk) || 'null'); } catch (e) {}
    if (cached && cached.version) {
      try {
        const v = await fetch(C.ver, { cache: 'no-store' }).then((r) => r.json());
        if (v.version === cached.version) return cached;
      } catch (e) {}
    }
    const data = await fetch(C.data).then((r) => r.json());
    try { localStorage.setItem(C.dk, JSON.stringify(data)); } catch (e) {}
    return data;
  }

  function modDone(m) { return m.lessons.filter((l) => state.lessons[m.id + '/' + l.id]).length; }
  function modPct(m) { return m.lessons.length ? Math.round((modDone(m) / m.lessons.length) * 100) : 0; }
  function totals() {
    const ms = DB.modules;
    const lessons = ms.reduce((s, m) => s + m.lessons.length, 0);
    const done = ms.reduce((s, m) => s + modDone(m), 0);
    const qs = ms.reduce((s, m) => s + m.questions, 0);
    const mins = ms.reduce((s, m) => s + m.minutes, 0);
    const examsPassed = ms.filter((m) => (state.exam[m.id] || {}).pass).length;
    return { lessons, done, qs, mins, examsPassed, pct: lessons ? Math.round((done / lessons) * 100) : 0, modules: ms.length };
  }
  function certEligible() {
    const t = totals();
    const final = state.exam.__final || {};
    return t.done === t.lessons && !!final.pass;
  }

  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    const nav = parts[0] || 'home';
    $$('.nav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === (nav === 'm' ? 'path' : nav)));
    window.scrollTo(0, 0);
    if (!parts.length) return viewHome();
    if (parts[0] === 'path') return viewPath();
    if (parts[0] === 'progress') return viewProgress();
    if (parts[0] === 'about') return viewAbout();
    if (parts[0] === 'cert') return viewCert();
    if (parts[0] === 'verify') return viewVerify(parts.slice(1).join('/'));
    if (parts[0] === 'final') return viewFinal();
    if (parts[0] === 'm' && parts[1]) {
      const m = MODS[parts[1]];
      if (!m) return viewMissing();
      if (parts[2] === 'exam') return viewExam(m);
      if (parts[2] === 'cards') return viewCardsPage(m);
      if (parts[2]) {
        const l = m.lessons.find((x) => x.id === parts[2]);
        if (!l) return viewMissing();
        return viewLesson(m, l);
      }
      return viewModule(m);
    }
    viewMissing();
  }

  function setTitle(t) { document.title = t + ' — CodeWithRemoon'; }

  function modCard(m) {
    const pct = modPct(m);
    return `<a class="mod-card" href="#/m/${m.id}">
      <div class="top"><span class="mod-ico" aria-hidden="true">${m.icon}</span>
        <div><h3>${esc(m.title)}</h3><p class="sub">${esc(m.subtitle)}</p></div></div>
      <div class="mod-meta"><span class="pill">${m.lessons.length} دروس</span><span class="pill">~${nf(m.minutes)} دقيقة</span><span class="pill">${m.level}</span>${pct === 100 ? '<span class="pill done">خلصت ✓</span>' : ''}</div>
      <div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
    </a>`;
  }

  function viewHome() {
    setTitle(C.pageTitle);
    const t = totals();
    const hours = Math.floor(t.mins / 60);
    const remMin = t.mins % 60;
    const resume = state.last && MODS[state.last.m] ? MODS[state.last.m] : null;
    const cta = resume
      ? `<a class="btn btn-primary" href="#/m/${resume.id}/${state.last.l}">كمّل من حيث وقفت: ${esc(resume.title)}</a>`
      : `<a class="btn btn-primary" href="#/m/${DB.modules[0].id}">ابدأ من أول درس</a>`;
    main.innerHTML = `
    <section class="hero">
      <div>
        <span class="eyebrow">${C.id==='main'?'منهج':'كورس'} ${nf(DB.modules.length)} موديول · بالعربي · مجاني 100%</span>
        ${C.heroH1 || '<h1>اتعلم البرمجة <span class="grad-text">من الصفر</span><br>لحد ما تشتغل بيها</h1>'}
        ${C.heroLead ? '<p class="lead">' + C.heroLead + '</p>' : ''}${C.heroLead ? '' : ''}
        <p class="lead"${C.heroLead ? ' hidden' : ''}>منهج كامل مبني على نفس مواضيع دبلومة البرمجة (C++ · OOP · SOLID · الخوارزميات · هياكل البيانات · قواعد البيانات · STL · Testing · Design Patterns · AI · مقابلات). شرح أصلي، كود بيشتغل، اختبارات، فلاش كاردز، وشهادة إتمام برقم تحقق.</p>
        <div class="hero-cta">${cta}<a class="btn btn-ghost" href="#/path">شوف المسار كله</a></div>
        <div class="hero-stats">
          <div><b>${nf(t.lessons)}</b><span>درس</span></div>
          <div><b>${nf(t.qs)}</b><span>سؤال واختبار</span></div>
          <div><b>${hours >= 2 ? (remMin ? nf(hours) + ' ساعات' : nf(hours)) : nf(t.mins)}</b><span>${hours >= 2 ? (remMin ? 'و' + nf(remMin) + ' دقيقة محتوى' : 'ساعة محتوى') : 'دقيقة محتوى'}</span></div>
          <div><b>0</b><span>جنيه</span></div>
        </div>
      </div>
      <div class="hero-card">
        ${C.heroCode ? '<div class="hero-code" aria-hidden="true">' + C.heroCode + '</div>' : `<div class="hero-code" aria-hidden="true"><span class="c">// أول برنامج ليك</span>
<span class="k">#include</span> <span class="s">&lt;iostream&gt;</span>
<span class="k">using</span> <span class="k">namespace</span> std;

<span class="k">int</span> <span class="t">main</span>() {
  <span class="k">string</span> name;
  cout &lt;&lt; <span class="s">"اسمك؟ "</span>;
  cin &gt;&gt; name;
  cout &lt;&lt; <span class="s">"أهلاً "</span> &lt;&lt; name;
  <span class="k">return</span> <span class="n">0</span>;
}</div>`}
        <div class="ring-wrap">
          <div class="ring" style="--p:${t.pct}" data-label="${t.pct}%"></div>
          <div>
            <div style="font-weight:800">تقدمك</div>
            <div class="small muted">${nf(t.done)} من ${nf(t.lessons)} درس · ${nf(t.examsPassed)} اختبار موديول ناجح</div>
          </div>
        </div>
      </div>
    </section>

    <div class="section-head"><h2>ابدأ من هنا</h2><span class="muted small">اختار أي موديول، الترتيب مش إجباري لكنه أفضل</span></div>
    <div class="grid">${DB.modules.slice(0, 6).map(modCard).join('')}</div>
${DB.modules.length > 6 ? `    <div class="section-head"><h2>باقي المسار</h2><a href="#/path" class="btn btn-ghost btn-sm">المسار الكامل ←</a></div>
    <div class="grid">${DB.modules.slice(6).map(modCard).join('')}</div>` : ''}

    <div class="panel" style="margin:1.5rem 0"><h3 style="margin-top:0">📚 كورس تاني منفصل: ${esc(C.other.title)}</h3><p class="small muted">${esc(C.other.desc)}</p><a class="btn btn-ghost btn-sm" href="${C.other.href}">افتح الكورس ←</a></div>
    <div class="section-head"><h2>إيه اللي بيميّز الموقع ده؟</h2></div>
    <div class="grid">
      <div class="panel"><h3 style="margin-top:0">🎯 محتوى أصلي</h3><p class="small muted" style="margin:0">كل الشرح مكتوب من الصفر ومبني على مراجع معتمدة (cppreference، وثائق SQL، كتب مرجعية). مفيش نسخ من مواد أي كورس تاني.</p></div>
      <div class="panel"><h3 style="margin-top:0">🧪 تتحقق بنفسك</h3><p class="small muted" style="margin:0">${C.feat || 'كل أمثلة C++ مكمبّلة ومتشغّلة قبل النشر، وكل سؤال ليه إجابة وتفسير. الكود اللي مش هيشتغل مش هيبقى هنا.'}</p></div>
      <div class="panel"><h3 style="margin-top:0">🧠 مش فيديوهات وخلاص</h3><p class="small muted" style="margin:0">فلاش كاردز للمصطلحات، اختبار بعد كل درس، امتحان موديول بمؤقت، وامتحان نهائي بيقيس فهمك الحقيقي.</p></div>
      <div class="panel"><h3 style="margin-top:0">📄 شهادة برقم تحقق</h3><p class="small muted" style="margin:0">لما تخلص كل الدروس وتنجح في الامتحان النهائي، بتطلع شهادة إتمام برقم وQR، وأي حد يقدر يتأكد منها من صفحة التحقق.</p></div>
    </div>`;
  }

  function viewPath() {
    setTitle('المسار الكامل');
    const rows = DB.modules.map((m, i) => {
      const pct = modPct(m);
      return `<a class="path-item ${pct === 100 ? 'done' : ''}" href="#/m/${m.id}">
        <span class="path-num">${pct === 100 ? '✓' : nf(i + 1)}</span>
        <span><h3>${esc(m.title)}</h3><p>${esc(m.subtitle)}</p></span>
        <span class="muted small">${m.lessons.length} دروس · ~${nf(m.minutes)} د</span>
      </a>`;
    }).join('');
    main.innerHTML = `<h1>المسار الكامل</h1>
      <p class="muted" style="max-width:70ch">الترتيب ده مبني على إن كل موديول بيبني على اللي قبله. لو انت مبتدئ خالص، امشي بالترتيب. لو عندك خلفية، اقفز للموديول اللي محتاجه، بس متسيبش C++ وOOP قبل الخوارزميات وهياكل البيانات.</p>
      <div class="path" style="margin-top:1.4rem">${rows}</div>
      <div class="section-head"><h2>الامتحان النهائي</h2></div>
      <div class="panel"><p style="margin-top:0">الامتحان النهائي بيسحب أسئلة من كل الموديولات، ومدته ${nf(40)} دقيقة، والنجاح من ${nf(70)}%. بعد ما تخلص كل الدروس وتنجح فيه، تقدر تطلع شهادتك.</p>
      <a class="btn btn-primary" href="#/final">ابدأ الامتحان النهائي</a> <a class="btn btn-ghost" href="#/cert">حالة الشهادة</a></div>`;
  }

  function viewProgress() {
    setTitle('تقدمي');
    const t = totals();
    const final = state.exam.__final;
    const rows = DB.modules.map((m) => {
      const pct = modPct(m);
      const ex = state.exam[m.id];
      return `<div class="prog-row"><div class="t"><a href="#/m/${m.id}">${m.icon} ${esc(m.title)}</a>
        <div class="small muted">${modDone(m)}/${m.lessons.length} درس${ex ? ` · أفضل نتيجة امتحان ${nf(ex.best)}%` : ''}</div></div>
        <div class="bar"><i style="width:${pct}%"></i></div><span class="pc">${nf(pct)}%</span></div>`;
    }).join('');
    main.innerHTML = `<h1>تقدمي</h1>
      <div class="stat-grid">
        <div class="stat"><b>${nf(t.done)}/${nf(t.lessons)}</b><span>دروس خلصتها</span></div>
        <div class="stat"><b>${nf(t.pct)}%</b><span>من المنهج</span></div>
        <div class="stat"><b>${nf(t.examsPassed)}/${nf(t.modules)}</b><span>اختبارات موديول ناجحة</span></div>
        <div class="stat"><b>${final ? nf(final.best) + '%' : '—'}</b><span>الامتحان النهائي</span></div>
      </div>
      <div class="panel">${rows}</div>
      <div class="panel" style="margin-top:1rem"><h3 style="margin-top:0">الشهادة</h3>
        ${certEligible() ? `<p class="small muted">مبروك، انت مستحق للشهادة. <a href="#/cert">اطلعها من هنا</a>.</p>` : `<p class="small muted">الشهادة بتفتح لما تخلص ${nf(t.lessons)} درس وتنجح في الامتحان النهائي (70% أو أكتر). ناقصك ${nf(t.lessons - t.done)} درس${final && final.pass ? '' : ' + الامتحان النهائي'}.</p>`}
        <a class="btn btn-ghost btn-sm" href="#/cert">صفحة الشهادة</a></div>`;
  }

  function viewModule(m) {
    setTitle(m.title);
    const pct = modPct(m);
    const done = modDone(m);
    const ex = state.exam[m.id];
    const first = m.lessons.find((l) => !state.lessons[m.id + '/' + l.id]) || m.lessons[0];
    const lessons = m.lessons.map((l) => {
      const isDone = state.lessons[m.id + '/' + l.id];
      return `<li><a class="${isDone ? 'done' : ''}" href="#/m/${m.id}/${l.id}"><span>${esc(l.title)}</span></a></li>`;
    }).join('');
    main.innerHTML = `
      <div class="crumb"><a href="#/">الرئيسية</a> / <a href="#/path">المسار</a> / <span>${esc(m.title)}</span></div>
      <div class="mod-hero">
        <span class="mod-ico" aria-hidden="true">${m.icon}</span>
        <div style="flex:1;min-width:240px">
          <h1>${esc(m.title)}</h1>
          <p>${esc(m.subtitle)}</p>
          <div class="actions">
            <a class="btn btn-primary btn-sm" href="#/m/${m.id}/${first.id}">${done ? 'كمّل' : 'ابدأ'} الدرس</a>
            <a class="btn btn-ghost btn-sm" href="#/m/${m.id}/exam">امتحان الموديول</a>
            ${m.cards && m.cards.length ? `<a class="btn btn-ghost btn-sm" href="#/m/${m.id}/cards">فلاش كاردز (${nf(m.cards.length)})</a>` : ''}
          </div>
        </div>
        <div style="min-width:180px">
          <div class="small muted">${nf(done)}/${nf(m.lessons.length)} درس · ${nf(pct)}%</div>
          <div class="bar" style="margin-top:.4rem"><i style="width:${pct}%"></i></div>
          <div class="small muted" style="margin-top:.6rem">${ex ? (ex.pass ? `<span style="color:var(--ok)">نجحت في الامتحان: ${nf(ex.best)}%</span>` : `أفضل نتيجة: ${nf(ex.best)}%`) : 'الامتحان لسه متعملش'}</div>
        </div>
      </div>
      <div class="lesson-wrap">
        <aside class="side"><h4>دروس الموديول</h4><ol>${lessons}</ol>
          <div class="side-foot">${nf(m.minutes)} دقيقة قراءة · ${nf(m.questions)} سؤال</div></aside>
        <div class="article">
          ${m.project ? `<div class="callout task"><div class="callout-title">مشروع الموديول</div><div class="callout-body"><p>${esc(m.project)}</p></div></div>` : ''}
          <h2>نظرة سريعة</h2>
          <p class="muted">الموديول ده ${m.lessons.length} دروس، ومحتواه ${nf(m.words)} كلمة. اقرأ الدرس، جرّب الكود، حلّ الأسئلة، وبعدها امتحان الموديول.</p>
          <div class="grid" style="margin-top:1rem">
            ${m.lessons.map((l, i) => `<a class="panel" style="color:var(--text)" href="#/m/${m.id}/${l.id}"><div class="small muted">درس ${nf(i + 1)}</div><strong>${esc(l.title)}</strong><div class="small muted" style="margin-top:.3rem">${nf(l.minutes)} دقيقة${state.lessons[m.id + '/' + l.id] ? ' · ✓ خلصته' : ''}</div></a>`).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderQuiz(m, l) {
    if (!l.quiz || !l.quiz.length) return '';
    const key = m.id + '/' + l.id;
    const prev = state.quiz[key];
    return `<section class="quiz" data-key="${key}">
      <div class="quiz-head"><h3>اختبر نفسك</h3><span class="quiz-score">${nf(l.quiz.length)} أسئلة${prev ? ` · أفضل نتيجة ${nf(prev.s)}/${nf(prev.t)}` : ''}</span></div>
      <p class="small muted" style="margin:0 0 .4rem">اختار إجابة لكل سؤال، وبعدها اضغط "صحّح". كل سؤال ليه تفسير.</p>
      ${l.quiz.map((q, qi) => `<div class="q" data-qi="${qi}" data-answer="${q.answer}">
        <div class="q-text"><span class="q-num">${nf(qi + 1)}.</span><span>${esc(q.q)}</span></div>
        <div class="opts">${q.opts.map((o, oi) => `<label class="opt"><input type="radio" name="q-${key.replace(/[^a-z0-9]/gi, '')}-${qi}" value="${oi}"><span>${esc(o)}</span></label>`).join('')}</div>
        <div class="q-fb">${q.explain ? `<span class="fb-explain">${esc(q.explain)}</span>` : ''}</div>
      </div>`).join('')}
      <div class="quiz-actions"><button class="btn btn-primary btn-sm" type="button" data-act="grade">صحّح إجاباتي</button><button class="btn btn-ghost btn-sm" type="button" data-act="reset">أعد المحاولة</button><span class="small muted" data-role="score"></span></div>
    </section>`;
  }

  function wireQuiz(m, l) {
    const box = $('.quiz');
    if (!box) return;
    const key = m.id + '/' + l.id;
    box.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const qs = $$('.q', box);
      if (btn.dataset.act === 'reset') {
        qs.forEach((q) => {
          q.querySelectorAll('input').forEach((i) => { i.checked = false; i.disabled = false; });
          q.querySelectorAll('.opt').forEach((o) => o.classList.remove('correct', 'wrong', 'locked'));
          const fb = q.querySelector('.q-fb'); fb.classList.remove('show', 'ok', 'no');
          const ex = fb.querySelector('.fb-explain'); fb.innerHTML = ex ? ex.outerHTML : '';
        });
        $('[data-role=score]', box).textContent = '';
        return;
      }
      let s = 0;
      let unanswered = 0;
      qs.forEach((q) => {
        const ans = Number(q.dataset.answer);
        const picked = q.querySelector('input:checked');
        const opts = Array.from(q.querySelectorAll('.opt'));
        if (!picked) unanswered++;
        opts.forEach((o, i) => {
          o.classList.add('locked');
          o.querySelector('input').disabled = true;
          if (i === ans) o.classList.add('correct');
          else if (picked && Number(picked.value) === i) o.classList.add('wrong');
        });
        const fb = q.querySelector('.q-fb');
        fb.classList.add('show');
        const ex = fb.querySelector('.fb-explain');
        const exHtml = ex ? ex.outerHTML : '';
        if (picked && Number(picked.value) === ans) { s++; fb.classList.add('ok'); fb.innerHTML = '<strong>صح ✓</strong> ' + exHtml; }
        else { fb.classList.add('no'); fb.innerHTML = '<strong>غلط ✗</strong> الإجابة الصح: ' + esc(opts[ans].textContent.trim()) + '. ' + exHtml; }
      });
      const prev = state.quiz[key];
      if (!prev || s > prev.s) state.quiz[key] = { s, t: qs.length, at: Date.now() };
      save();
      $('[data-role=score]', box).textContent = `نتيجتك ${nf(s)} من ${nf(qs.length)}` + (unanswered ? ` · سبت ${nf(unanswered)} سؤال` : '');
    });
  }

  function renderCards(m) {
    if (!m.cards || !m.cards.length) return '';
    return `<section class="cards-wrap deck" data-mid="${m.id}">
      <div class="deck-controls"><div><h3 style="margin:0">فلاش كاردز</h3><div class="deck-count" data-role="count"></div></div>
      <div><button class="btn btn-ghost btn-sm" type="button" data-act="reset">راجع الكل من الأول</button></div></div>
      <div class="flash" data-role="card" tabindex="0" role="button" aria-label="كارت — اضغط لعرض التعريف"><div class="flash-inner">
        <div class="flash-face"><span class="tag">المصطلح</span><strong data-role="front"></strong><span class="small muted">اضغط لعرض التعريف</span></div>
        <div class="flash-face flash-back"><span class="tag">التعريف</span><p data-role="back"></p></div>
      </div></div>
      <div class="deck-controls"><button class="btn btn-ghost btn-sm" type="button" data-act="flip">اقلب الكارت</button>
      <div style="display:flex;gap:.5rem"><button class="btn btn-ghost btn-sm" type="button" data-act="again">لسه محتاج أراجعها</button><button class="btn btn-primary btn-sm" type="button" data-act="known">أعرفها ✓</button></div></div>
      <p class="small muted" style="margin:0">اللي بتعلّمه "أعرفها" بيتشال من الدورة الجاية، وبيتحفظ على جهازك. تقدر ترجعهم في أي وقت.</p>
    </section>`;
  }

  function wireCards(m) {
    const box = $('.cards-wrap');
    if (!box) return;
    const st = state.cards[m.id] || { known: [] };
    const known = new Set(st.known || []);
    let pool = m.cards.filter((c) => !known.has(c.t));
    let i = 0;
    const card = $('[data-role=card]', box);
    const front = $('[data-role=front]', box);
    const back = $('[data-role=back]', box);
    const count = $('[data-role=count]', box);
    function draw() {
      if (!pool.length) {
        front.textContent = 'خلصت كل الكروت 🎉';
        back.textContent = 'تقدر تراجعهم من الأول في أي وقت.';
        count.textContent = `${nf(m.cards.length)} كارت · خلصتهم كلهم`;
        return;
      }
      const c = pool[i % pool.length];
      front.textContent = c.t;
      back.textContent = c.d;
      count.textContent = `كارت ${nf((i % pool.length) + 1)} من ${nf(pool.length)} · اتعلمت ${nf(m.cards.length - pool.length)} من ${nf(m.cards.length)}`;
      card.classList.remove('flipped');
    }
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    card.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); card.classList.toggle('flipped'); } });
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      const act = b.dataset.act;
      if (act === 'flip') card.classList.toggle('flipped');
      if (act === 'again') { if (pool.length) { i = (i + 1) % pool.length; draw(); } }
      if (act === 'known') {
        if (!pool.length) return;
        const c = pool[i % pool.length];
        known.add(c.t);
        state.cards[m.id] = { known: Array.from(known) };
        save();
        pool = m.cards.filter((x) => !known.has(x.t));
        i = 0;
        draw();
      }
      if (act === 'reset') {
        known.clear();
        state.cards[m.id] = { known: [] };
        save();
        pool = m.cards.slice();
        i = 0;
        draw();
      }
    });
    draw();
  }

  function viewLesson(m, l) {
    setTitle(l.title);
    const idx = m.lessons.indexOf(l);
    const key = m.id + '/' + l.id;
    const isDone = !!state.lessons[key];
    const prev = m.lessons[idx - 1];
    const next = m.lessons[idx + 1];
    const side = m.lessons.map((x) => `<li><a class="${x.id === l.id ? 'active' : ''} ${state.lessons[m.id + '/' + x.id] ? 'done' : ''}" href="#/m/${m.id}/${x.id}"><span>${esc(x.title)}</span></a></li>`).join('');
    main.innerHTML = `
      <div class="crumb"><a href="#/">الرئيسية</a> / <a href="#/m/${m.id}">${esc(m.title)}</a> / <span>درس ${nf(idx + 1)}</span></div>
      <div class="lesson-wrap">
        <aside class="side"><h4>${esc(m.title)}</h4><ol>${side}</ol>
          <div class="side-foot"><a href="#/m/${m.id}/exam">امتحان الموديول</a> · <a href="#/m/${m.id}">نظرة عامة</a></div></aside>
        <div class="article">
          <div class="article-head"><h1>${esc(l.title)}</h1><div class="article-meta"><span class="pill">~${nf(l.minutes)} دقيقة</span>${isDone ? '<span class="pill done">خلصته ✓</span>' : ''}</div></div>
          <div class="prose" id="lessonBody">${l.html}</div>
          ${renderQuiz(m, l)}
          <div class="complete-row ${isDone ? 'done' : ''}" id="completeRow">
            <div><strong>${isDone ? 'الدرس ده متسجل كمكتمل' : 'خلصت الدرس؟'}</strong><div class="small muted">${isDone ? 'تقدر تكمل اللي بعده.' : 'علّمه كمكتمل عشان يتحسب في تقدمك.'}</div></div>
            <button class="btn ${isDone ? 'btn-ghost' : 'btn-primary'} btn-sm" type="button" id="doneBtn">${isDone ? 'إلغاء الإكمال' : 'علّمه كمكتمل ✓'}</button>
          </div>
          <nav class="lesson-nav">
            ${prev ? `<a href="#/m/${m.id}/${prev.id}"><span class="dir">الدرس السابق</span><span class="nm">${esc(prev.title)}</span></a>` : '<span></span>'}
            ${next ? `<a href="#/m/${m.id}/${next.id}"><span class="dir">الدرس التالي</span><span class="nm">${esc(next.title)}</span></a>` : `<a href="#/m/${m.id}/exam"><span class="dir">الخطوة الأخيرة</span><span class="nm">امتحان الموديول</span></a>`}
          </nav>
        </div>
      </div>`;
    state.last = { m: m.id, l: l.id }; save();
    wireQuiz(m, l);
    $('#doneBtn').addEventListener('click', () => {
      const now = !state.lessons[key];
      if (now) state.lessons[key] = true; else delete state.lessons[key];
      save();
      const row = $('#completeRow');
      row.classList.toggle('done', now);
      $('strong', row).textContent = now ? 'الدرس ده متسجل كمكتمل' : 'خلصت الدرس؟';
      $('.small', row).textContent = now ? 'تقدر تكمل اللي بعده.' : 'علّمه كمكتمل عشان يتحسب في تقدمك.';
      const b = $('#doneBtn');
      b.textContent = now ? 'إلغاء الإكمال' : 'علّمه كمكتمل ✓';
      b.className = 'btn ' + (now ? 'btn-ghost' : 'btn-primary') + ' btn-sm';
      toast(now ? 'تم تسجيل الدرس ✓' : 'تم إلغاء الإكمال');
    });
    $$('.copy-btn').forEach((b) => b.addEventListener('click', () => {
      const code = b.closest('.code').querySelector('code').innerText;
      navigator.clipboard.writeText(code).then(() => { b.textContent = 'تم النسخ ✓'; b.classList.add('copied'); setTimeout(() => { b.textContent = 'نسخ'; b.classList.remove('copied'); }, 1600); }).catch(() => toast('النسخ مش متاح في المتصفح ده'));
    }));
  }

  function viewCardsPage(m) {
    setTitle('فلاش كاردز — ' + m.title);
    main.innerHTML = `<div class="crumb"><a href="#/">الرئيسية</a> / <a href="#/m/${m.id}">${esc(m.title)}</a> / <span>فلاش كاردز</span></div>
      <h1>فلاش كاردز: ${esc(m.title)}</h1>
      <p class="muted">اقلب الكارت، اقرأ التعريف، وعلّم اللي انت عارفه. اللي مش عارفه هيفضل يرجعلك.</p>
      ${renderCards(m)}`;
    wireCards(m);
  }

  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    return arr;
  }

  function viewExam(m) {
    setTitle('امتحان ' + m.title);
    const pool = [];
    m.lessons.forEach((l) => l.quiz.forEach((q) => pool.push({ q, lesson: l.title, mid: m.id, lid: l.id })));
    if (!pool.length) { main.innerHTML = '<h1>الامتحان لسه مش جاهز</h1><p class="muted">الأسئلة بتتضاف مع الدروس.</p>'; return; }
    const best = state.exam[m.id];
    main.innerHTML = `<div class="crumb"><a href="#/">الرئيسية</a> / <a href="#/m/${m.id}">${esc(m.title)}</a> / <span>امتحان الموديول</span></div>
      <div class="mod-hero"><span class="mod-ico">📝</span><div style="flex:1;min-width:240px"><h1>امتحان ${esc(m.title)}</h1>
        <p>${nf(Math.min(12, pool.length))} سؤال من كل دروس الموديول · ${nf(12)} دقيقة · النجاح من ${nf(70)}%.</p>
        <div class="actions"><button class="btn btn-primary" id="startExam" type="button">ابدأ الامتحان</button><a class="btn btn-ghost" href="#/m/${m.id}">رجوع للموديول</a></div></div>
        <div style="min-width:160px" class="small muted">${best ? (best.pass ? `<span style="color:var(--ok)">نجحت: ${nf(best.best)}%</span>` : `أفضل نتيجة: ${nf(best.best)}%`) : 'لسه متعملش'}</div>
      </div>
      <div id="examBody"></div>`;
    $('#startExam').addEventListener('click', () => {
      const qs = shuffle(pool).slice(0, Math.min(12, pool.length));
      startExam(qs, 12, m.id, 'امتحان ' + m.title);
    });
  }

  function viewFinal() {
    setTitle('الامتحان النهائي');
    const pool = [];
    DB.modules.forEach((m) => m.lessons.forEach((l) => l.quiz.forEach((q) => pool.push({ q, lesson: l.title, mid: m.id }))));
    const best = state.exam.__final;
    const t = totals();
    main.innerHTML = `<div class="crumb"><a href="#/">الرئيسية</a> / <span>الامتحان النهائي</span></div>
      <div class="mod-hero"><span class="mod-ico">🏁</span><div style="flex:1;min-width:240px"><h1>الامتحان النهائي</h1>
        <p>${nf(Math.min(30, pool.length))} سؤال من كل الموديولات · ${nf(40)} دقيقة · النجاح من ${nf(70)}%. لازم تخلص كل الدروس الأول (${nf(t.done)}/${nf(t.lessons)}).</p>
        <div class="actions">${t.done === t.lessons ? '<button class="btn btn-primary" id="startExam" type="button">ابدأ الامتحان النهائي</button>' : '<span class="pill">لسه فيه دروس ناقصة</span>'}<a class="btn btn-ghost" href="#/progress">تقدمي</a></div></div>
        <div style="min-width:160px" class="small muted">${best ? (best.pass ? `<span style="color:var(--ok)">نجحت: ${nf(best.best)}%</span>` : `أفضل نتيجة: ${nf(best.best)}%`) : 'لسه متعملش'}</div>
      </div>
      <div id="examBody"></div>`;
    const b = $('#startExam');
    if (b) b.addEventListener('click', () => {
      const qs = shuffle(pool).slice(0, Math.min(30, pool.length));
      startExam(qs, 40, '__final', 'الامتحان النهائي');
    });
  }

  function startExam(items, minutes, key, title) {
    const body = $('#examBody');
    let left = minutes * 60;
    body.innerHTML = `<div class="exam-head"><div><strong>${esc(title)}</strong><div class="small muted">${nf(items.length)} سؤال · متسيبش الصفحة، الوقت بيمشي</div></div><div class="timer" id="timer"></div></div>
      <div class="quiz" id="examQuiz">${items.map((it, qi) => `<div class="q" data-qi="${qi}" data-answer="${it.q.answer}">
        <div class="q-text"><span class="q-num">${nf(qi + 1)}.</span><span>${esc(it.q.q)}<div class="small muted" style="font-weight:400;font-size:.75rem">${esc(it.lesson)}</div></span></div>
        <div class="opts">${it.q.opts.map((o, oi) => `<label class="opt"><input type="radio" name="ex-${qi}" value="${oi}"><span>${esc(o)}</span></label>`).join('')}</div>
      </div>`).join('')}</div>
      <div class="quiz-actions"><button class="btn btn-primary" id="submitExam" type="button">سلّم الامتحان</button><span class="small muted" id="progressCount"></span></div>`;
    const timerEl = $('#timer');
    const tick = () => {
      const mm = String(Math.floor(left / 60)).padStart(2, '0');
      const ss = String(left % 60).padStart(2, '0');
      timerEl.textContent = mm + ':' + ss;
      timerEl.classList.toggle('low', left <= 60);
      if (left <= 0) { clearInterval(iv); grade(); return; }
      left--;
    };
    tick();
    const iv = setInterval(tick, 1000);
    const countAnswered = () => { $('#progressCount').textContent = `${nf($$('#examQuiz input:checked').length)} من ${nf(items.length)} متجاوب`; };
    $('#examQuiz').addEventListener('change', countAnswered);
    countAnswered();
    function grade() {
      clearInterval(iv);
      let s = 0;
      const review = items.map((it, qi) => {
        const qEl = $(`.q[data-qi="${qi}"]`, body);
        const picked = qEl.querySelector('input:checked');
        const ans = it.q.answer;
        const ok = picked && Number(picked.value) === ans;
        if (ok) s++;
        return { it, ok, picked: picked ? Number(picked.value) : -1 };
      });
      const pct = Math.round((s / items.length) * 100);
      const prev = state.exam[key];
      const pass = pct >= 70;
      state.exam[key] = { best: Math.max(pct, prev ? prev.best : 0), pass: pass || (prev && prev.pass), at: Date.now() };
      save();
      const t = totals();
      body.innerHTML = `<div class="result-card">
        <div class="result-score">${nf(pct)}%</div>
        <h2 style="margin:.6rem 0 .2rem">${pass ? 'نجحت 🎉' : 'محتاج تحاول تاني'}</h2>
        <p class="muted">${nf(s)} إجابة صح من ${nf(items.length)} · ${pass ? 'النتيجة دي بتتحسبلك.' : 'النجاح من 70%. راجع الأسئلة اللي تحت وحاول تاني.'}</p>
        <div style="display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap;margin-top:1rem">
          <button class="btn btn-primary btn-sm" id="retry" type="button">جرّب تاني</button>
          ${key === '__final' && t.done === t.lessons && pass ? '<a class="btn btn-ghost btn-sm" href="#/cert">اطلع شهادتك</a>' : ''}
          <a class="btn btn-ghost btn-sm" href="${key === '__final' ? '#/path' : '#/m/' + key}">رجوع</a>
        </div>
        <div class="review">${review.map((r, i) => `<div class="review-item"><div style="margin-bottom:.3rem"><strong>${nf(i + 1)}.</strong> ${esc(r.it.q.q)}</div>
          <div class="${r.ok ? 'ok' : 'no'}">${r.ok ? '✓ صح' : '✗ غلط'}${!r.ok && r.picked >= 0 ? ' — اخترت: ' + esc(r.it.q.opts[r.picked]) : ''}${!r.ok ? ' — الصح: ' + esc(r.it.q.opts[r.it.q.answer]) : ''}</div>
          ${r.it.q.explain ? `<div class="small muted" style="margin-top:.3rem">${esc(r.it.q.explain)}</div>` : ''}</div>`).join('')}</div>
      </div>`;
      $('#retry').addEventListener('click', () => {
        if (key === '__final') viewFinal(); else viewExam(MODS[key]);
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    $('#submitExam').addEventListener('click', grade);
  }

  function b64u(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64u(s) {
    const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
  function fnhash(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h.toString(36).toUpperCase().padStart(7, '0');
  }
  function makeCertId(name, score, date, count) {
    const body = b64u(JSON.stringify({ n: name, s: score, d: date, m: count }));
    return C.prefix + '-' + body + '-' + fnhash(body + '|' + CERT_SALT);
  }
  function parseCertId(id) {
    const m = String(id || '').trim().match(/^(?:CWR|CWS)-([A-Za-z0-9_-]+)-([A-Z0-9]{4,8})$/);
    if (!m) return null;
    if (fnhash(m[1] + '|' + CERT_SALT) !== m[2]) return null;
    try { return JSON.parse(unb64u(m[1])); } catch (e) { return null; }
  }

  function viewCert() {
    setTitle('شهادتي');
    const t = totals();
    const final = state.exam.__final;
    if (!certEligible()) {
      main.innerHTML = `<h1>شهادتك</h1>
        <div class="panel"><h3 style="margin-top:0">الشهادة لسه مقفولة</h3>
        <p class="muted">الشهادة بتفتح لما تخلص كل دروس المنهج (${nf(t.lessons)} درس) وتنجح في الامتحان النهائي بـ70% أو أكتر.</p>
        <div class="prog-row"><div class="t">الدروس</div><div class="bar"><i style="width:${t.pct}%"></i></div><span class="pc">${nf(t.done)}/${nf(t.lessons)}</span></div>
        <div class="prog-row"><div class="t">الامتحان النهائي</div><div class="bar"><i style="width:${final ? final.best : 0}%"></i></div><span class="pc">${final ? nf(final.best) + '%' : '—'}</span></div>
        <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1rem"><a class="btn btn-primary btn-sm" href="#/progress">شوف تقدمي</a><a class="btn btn-ghost btn-sm" href="#/final">الامتحان النهائي</a></div></div>
        <div class="panel"><h3 style="margin-top:0">قبل ما تطلعها، اعرف إيه هي بالظبط</h3>
        <p class="muted small">الشهادة دي شهادة <strong>إتمام من CodeWithRemoon</strong>: بتقول إنك خلصت المنهج ونجحت في امتحانه. هي <strong>مش</strong> شهادة معتمدة من جامعة أو جهة خارجية، ومش بديل عن شهادة رسمية. التحقق منها بيتأكد إن رقمها صادر من الموقع ومطابق للبيانات اللي فيها.</p></div>`;
      return;
    }
    if (!state.cert) {
      const score = state.exam.__final.best;
      state.cert = { id: makeCertId(state.name || 'Remoon', score, new Date().toISOString().slice(0, 10), t.lessons), at: Date.now() };
      save();
    }
    const c = state.cert;
    const d = parseCertId(c.id) || {};
    const dateStr = new Date(d.d || Date.now()).toLocaleDateString('ar-EG-u-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' });
    const verifyUrl = location.origin + location.pathname + '#/verify/' + c.id;
    main.innerHTML = `<div class="cert-shell">
      <div class="cert-actions"><button class="btn btn-primary btn-sm" id="printCert" type="button">طباعة / حفظ PDF</button><button class="btn btn-ghost btn-sm" id="copyVerify" type="button">نسخ رابط التحقق</button><a class="btn btn-ghost btn-sm" href="#/verify/${c.id}">صفحة التحقق</a></div>
      <div class="cert" id="certEl">
        <div class="cert-top"><div class="cert-brand"><span class="brand-mark" aria-hidden="true">&lt;/&gt;</span> CodeWithRemoon</div><div class="small" style="color:#93a7c2">شهادة إتمام · Certificate of Completion</div></div>
        <h2 class="cert-title">${esc(C.certTitle)}</h2>
        <p class="cert-sub">${esc(C.certSub)}</p>
        <div class="cert-name">${esc(d.n || state.name || '')}</div>
        <p class="cert-line">أكمل بنجاح ${nf(t.lessons)} درس و${nf(t.modules)} موديول، ونجح في الامتحان النهائي بنسبة ${nf(d.s || 0)}%.</p>
        <div class="cert-grid">
          <div class="cert-meta">
            <div>التاريخ: <b>${dateStr}</b></div>
            <div>النتيجة النهائية: <b>${nf(d.s || 0)}%</b></div>
            <div>رقم الشهادة: <span class="cert-id">${esc(c.id)}</span></div>
            <div class="small" style="margin-top:.4rem">تحقق منها على: <span class="cert-id">${esc(location.host + '/#/verify')}</span></div>
          </div>
          <div class="cert-qr" id="qrBox"></div>
        </div>
        <div class="cert-note">شهادة إتمام صادرة من CodeWithRemoon (مشروع تعليمي مجاني). مش شهادة معتمدة من جهة خارجية. صحة الرقم بتتحقق على صفحة التحقق في الموقع.</div>
      </div>
      <div class="panel" style="margin-top:1rem"><h3 style="margin-top:0">الاسم على الشهادة</h3>
        <p class="small muted">اكتب اسمك زي ما تحب يظهر (عربي أو إنجليزي). لو غيرته، بيتعمل رقم شهادة جديد.</p>
        <div class="verify-form"><input class="input" id="certName" value="${esc(d.n || '')}" placeholder="اسمك" maxlength="60"><button class="btn btn-primary btn-sm" id="saveName" type="button">حفظ الاسم</button></div>
      </div>
      <div class="panel" style="margin-top:1rem"><h3 style="margin-top:0">التحقق للجهة اللي هتستلم الشهادة</h3>
        <p class="small muted">ابعت الرابط ده أو اطبع الشهادة بالـQR. صفحة التحقق بتوضح الاسم والتاريخ والنتيجة، وبتقول صريح إن الشهادة من CodeWithRemoon ومش معتمدة من جهة خارجية.</p>
        <div class="verify-form"><input class="input" readonly value="${esc(verifyUrl)}"><button class="btn btn-ghost btn-sm" id="copyVerify2" type="button">نسخ</button></div>
      </div>
    </div>`;
    if (window.QRCode) {
      window.QRCode.toDataURL(verifyUrl, { margin: 1, width: 260, color: { dark: '#0b1220', light: '#ffffff' } })
        .then((url) => { const box = $('#qrBox'); if (box) box.innerHTML = `<img alt="QR للتحقق من الشهادة" src="${url}">`; })
        .catch(() => {});
    }
    $('#printCert').addEventListener('click', () => window.print());
    const copy = (txt) => navigator.clipboard.writeText(txt).then(() => toast('اتنسخ ✓')).catch(() => toast('النسخ مش متاح'));
    $('#copyVerify').addEventListener('click', () => copy(verifyUrl));
    $('#copyVerify2').addEventListener('click', () => copy(verifyUrl));
    $('#saveName').addEventListener('click', () => {
      const nm = $('#certName').value.trim();
      if (!nm) return toast('اكتب اسمك الأول');
      state.name = nm;
      state.cert = { id: makeCertId(nm, state.exam.__final.best, new Date().toISOString().slice(0, 10), t.lessons), at: Date.now() };
      save(); viewCert(); toast('تم تحديث الاسم ورقم الشهادة');
    });
  }

  function viewVerify(id) {
    setTitle('التحقق من شهادة');
    const show = (val) => {
      const d = parseCertId(val);
      if (!d) return `<div class="badge-no">✗ الرقم غير صحيح أو مش صادر من الموقع</div>
        <p class="small muted" style="margin-top:.8rem">اتأكد إن الرقم منسوخ كامل، زي CWR-XXXX-XXXXXXX. لو الرقم كامل ومازال مرفوض، يبقى الشهادة مش صادرة من النسخة الحالية من الموقع.</p>`;
      const dateStr = new Date(d.d || Date.now()).toLocaleDateString('ar-EG-u-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' });
      return `<div class="badge-ok">✓ رقم شهادة صادر من CodeWithRemoon ${/^CWS-/.test(val.trim()) ? '(كورس أمان المواقع)' : '(منهج البرمجة الكامل)'}</div>
        <div class="stat-grid" style="margin-top:1rem">
          <div class="stat"><b style="font-size:1.15rem">${esc(d.n)}</b><span>الاسم</span></div>
          <div class="stat"><b>${nf(d.s)}%</b><span>نتيجة الامتحان النهائي</span></div>
          <div class="stat"><b style="font-size:1.15rem">${dateStr}</b><span>تاريخ الإصدار</span></div>
          <div class="stat"><b>${nf(d.m)}</b><span>درس مكتمل</span></div>
        </div>
        <p class="small muted">الشهادة دي شهادة إتمام من مشروع CodeWithRemoon التعليمي المجاني، مش شهادة معتمدة من جهة خارجية. التحقق بيأكد إن الرقم مطابق لبياناته ومتولّد من الموقع.</p>`;
    };
    main.innerHTML = `<h1>التحقق من شهادة</h1>
      <div class="panel"><p class="muted" style="margin-top:0">الصق رقم الشهادة اللي في الأسفل، أو افتح رابط التحقق اللي جاي مع الـQR.</p>
      <div class="verify-form"><input class="input" id="certInput" placeholder="CWR-..." value="${esc(id || '')}" aria-label="رقم الشهادة"><button class="btn btn-primary" id="verifyBtn" type="button">تحقق</button></div>
      <div class="verify-out" id="verifyOut">${id ? show(id) : ''}</div></div>`;
    $('#verifyBtn').addEventListener('click', () => { $('#verifyOut').innerHTML = show($('#certInput').value); });
    $('#certInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#verifyOut').innerHTML = show($('#certInput').value); });
  }

  function viewAbout() {
    setTitle('عن الموقع والاعتماد');
    const t = totals();
    main.innerHTML = `<h1>عن الموقع</h1>
      <div class="panel"><h2 style="margin-top:0">إيه ده؟</h2>
        <p class="muted">${C.aboutWhat || 'CodeWithRemoon موقع تعليمي مجاني بيقدّم منهج برمجة كامل بالعربي، مبني على نفس مواضيع دبلومات البرمجة (C++ · SDLC · حل المشكلات · OOP · SOLID · تحليل وتصميم الخوارزميات · هياكل البيانات · قواعد البيانات · STL · Exception Handling · File Handling · Design Patterns · Unit Testing · AI لمهندسي البرمجيات · أسئلة المقابلات · GitHub وLinkedIn · المسارات).'}</p>
        <p class="muted">المحتوى ${nf(t.lessons)} درس و${nf(t.qs)} سؤال، كل حاجة مكتوبة من الصفر ومبنية على مراجع موثوقة، ومفيش نسخ من مواد أي كورس أو كتاب.</p></div>

      <div class="panel"><h2 style="margin-top:0">الاعتماد والشهادات — بصراحة</h2>
        <p class="muted"><strong>الشهادة اللي بتطلع من هنا شهادة إتمام من CodeWithRemoon، مش شهادة معتمدة من جامعة أو جهة خارجية.</strong> مفيش أي جهة رسمية بتراجع المحتوى أو بتعتمده، ومش بنقول غير كده. اللي بنقدر نضمنه:</p>
        <ul class="muted">
          <li>إنك خلصت الدروس فعلاً ونجحت في امتحان بأسئلة عشوائية من المنهج.</li>
          <li>إن رقم الشهادة صادر من الموقع ومطابق لبياناته، وأي حد يقدر يتأكد من صفحة التحقق.</li>
          <li>إن المحتوى مبني على مراجع معيارية، وكل أمثلة الكود مكمبّلة ومتجرّبة قبل النشر.</li>
        </ul>
        <p class="muted">لو محتاج شهادة معتمدة من جهة معروفة، الطريق المجاني الحقيقي هو منصات تعليمية معروفة بتدي شهادات مجانية بمعاييرها هي (زي freeCodeCamp وCS50 من هارفارد ومسارات Cisco Networking Academy). تقدر تذاكر هنا وتاخد شهادتهم من عندهم، وإحنا مش بنقلد شهاداتهم ولا بنقول إننا تابعين لهم.</p></div>

      <div class="panel"><h2 style="margin-top:0">إزاي بنتأكد إن المحتوى صح؟</h2>
        <ul class="muted">
          <li><strong>الكود:</strong> كل برنامج C++ كامل في الدروس بيتكمبل بمترجم g++ بمعيار C++17 قبل ما ينشر، ونتايجه بتتقارن بالمكتوب.</li>
          <li><strong>المفاهيم:</strong> مبنية على مراجع زي cppreference ووثائق SQL القياسية والكتب المرجعية المعروفة.</li>
          <li><strong>الأسئلة:</strong> كل سؤال ليه إجابة واحدة صح وتفسير بيوضح ليه.</li>
          <li><strong>المراجعة:</strong> أي حاجة مش متأكدين منها بتتشال أو بتتكتب بشكل أوضح، مش بتتخمين.</li>
        </ul></div>

      <div class="panel"><h2 style="margin-top:0">الخصوصية والفلوس</h2>
        <p class="muted">مفيش حسابات ومفيش إعلانات. تقدمك ونتايجك واسمك على الشهادة بيتحفظوا في متصفحك انت بس (localStorage)، ومش بيتبعتوا لأي سيرفر. الموقع بيستخدم عدّاد زيارات داخلي على سيرفرنا بيحسب عدد الزيارات بس، من غير كوكيز ومن غير تتبع شخصي. الموقع مجاني 100% ومش بيطلب منك فلوس في أي خطوة.</p></div>

      <div class="panel"><h2 style="margin-top:0">إزاي تستخدمه صح</h2>
        <ol class="muted">
          <li>امشي بالترتيب من أول موديول، واقرأ الدرس كامل.</li>
          <li>افتح مترجم واكتب الكود بإيدك، متنسخش.</li>
          <li>حلّ أسئلة الدرس، وارجع للشرح في أي حاجة غلطت فيها.</li>
          <li>راجع الفلاش كاردز قبل ما تنام.</li>
          <li>خد امتحان الموديول، ولما تنجح كمّل.</li>
          <li>بعد آخر موديول، الامتحان النهائي، وبعدها شهادتك.</li>
        </ol></div>`;
  }

  function viewMissing() {
    setTitle('الصفحة مش موجودة');
    main.innerHTML = `<div class="panel" style="text-align:center;padding:3rem 1rem"><h1>الصفحة مش موجودة</h1><p class="muted">يمكن اللينك قديم أو فيه غلطة.</p><a class="btn btn-primary" href="#/">رجوع للرئيسية</a></div>`;
  }

  /* ---------- search ---------- */
  let INDEX = null;
  const stripHtml = (h) => h.replace(/<figure[\s\S]*?<\/figure>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  function buildIndex() {
    if (INDEX) return INDEX;
    INDEX = [];
    DB.modules.forEach((m) => m.lessons.forEach((l) => {
      INDEX.push({ m, l, text: stripHtml(l.html), title: l.title });
    }));
    return INDEX;
  }
  function runSearch(q) {
    const query = q.trim().toLowerCase();
    const box = $('#searchResults');
    if (query.length < 2) { box.innerHTML = '<div class="search-empty">اكتب حرفين على الأقل… جرّب: virtual, Big-O, JOIN, pointer</div>'; return; }
    const words = query.split(/\s+/).filter(Boolean);
    const hits = [];
    buildIndex().forEach((it) => {
      const lowT = it.title.toLowerCase();
      const lowX = it.text.toLowerCase();
      let score = 0;
      words.forEach((w) => {
        if (lowT.includes(w)) score += 8;
        const idx = lowX.indexOf(w);
        if (idx >= 0) { score += 2; if (idx < 400) score += 1; }
      });
      if (score > 0) hits.push(Object.assign({ score }, it));
    });
    hits.sort((a, b) => b.score - a.score);
    if (!hits.length) { box.innerHTML = '<div class="search-empty">مفيش نتايج. جرّب كلمة تانية أو بالإنجليزي.</div>'; return; }
    box.innerHTML = hits.slice(0, 12).map((h) => {
      let snippet = h.text;
      const i = snippet.toLowerCase().indexOf(words[0]);
      if (i > 60) snippet = '…' + snippet.slice(i - 60);
      snippet = snippet.slice(0, 170);
      const safe = esc(snippet).replace(new RegExp('(' + words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi'), '<mark>$1</mark>');
      return `<a class="sr" href="#/m/${h.m.id}/${h.l.id}" data-close><div class="m">${h.m.icon} ${esc(h.m.title)}</div><div class="t">${esc(h.l.title)}</div><div class="s">${safe}</div></a>`;
    }).join('');
  }
  function bindSearch() {
    const modal = $('#searchModal');
    const input = $('#searchInput');
    const open = () => { modal.hidden = false; input.value = ''; runSearch(''); setTimeout(() => input.focus(), 30); };
    const close = () => { modal.hidden = true; };
    $('#searchBtn').addEventListener('click', open);
    $('#searchClose').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    input.addEventListener('input', () => runSearch(input.value));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
      if (e.key === '/' && modal.hidden && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
    });
    $('#searchResults').addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
  }

  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function onScroll() {
    const bar = $('#readbar');
    const h = document.documentElement;
    const pct = h.scrollHeight > h.clientHeight ? (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 : 0;
    bar.style.width = pct + '%';
  }

  async function boot() {
    initTheme();
    bindSearch();
    window.addEventListener('scroll', onScroll, { passive: true });
    try {
      DB = await loadData();
    } catch (e) {
      main.innerHTML = '<div class="panel"><h1>مش قادر أحمّل المحتوى</h1><p class="muted">جرّب تحديث الصفحة.</p></div>';
      return;
    }
    DB.modules.forEach((m) => { MODS[m.id] = m; });
    window.addEventListener('hashchange', route);
    route();
    onScroll();
  }

  /* ---------- progress sync: code-based, no account, no personal data ---------- */
  (function () {
    const SB = 'https://gneyvisgmyjxslpcnflj.supabase.co';
    const AK = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImduZXl2aXNnbXlqeHNscGNuZmxqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxNTA0ODgsImV4cCI6MjExMTcyNjQ4OH0.WLDud8_SZSIkWovcB29Ow6uwGjN2JAdobSxvNrCC1P4';
    const CKEY = 'cwr.sync';
    const AB = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let timer = null, busy = false, panel = null;
    const code = () => { try { return localStorage.getItem(CKEY) || ''; } catch (e) { return ''; } };
    const setCode = (c) => { try { c ? localStorage.setItem(CKEY, c) : localStorage.removeItem(CKEY); } catch (e) {} };
    function rpc(name, body) {
      return fetch(SB + '/rest/v1/rpc/' + name, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: AK, Authorization: 'Bearer ' + AK },
        body: JSON.stringify(body || {})
      }).then((r) => { if (!r.ok) throw new Error('http-' + r.status); return r.json(); });
    }
    function gen() { let s = ''; for (let i = 0; i < 8; i++) s += AB[Math.floor(Math.random() * AB.length)]; return s; }
    function msg(t, bad) { if (!panel) return; const m = panel.querySelector('.cwrSyncMsg'); if (m) { m.textContent = t; m.style.color = bad ? '#fca5a5' : '#a7f3d0'; } }
    function push() {
      const c = code(); if (!c || busy) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        busy = true;
        rpc('xt_sync_put', { p_code: c, p_data: state })
          .then((r) => { if (r && r.ok) msg('محفوظ على السحابة · ' + new Date().toLocaleTimeString('ar-EG')); })
          .catch(() => msg('السحابة مش متاحة دلوقتي — تقدّمك محفوظ على الجهاز', true))
          .then(() => { busy = false; });
      }, 1500);
    }
    function restore(c) {
      msg('بجيب تقدّمك…');
      rpc('xt_sync_get', { p_code: c }).then((r) => {
        if (!r || !r.ok) {
          msg(r && r.err === 'nocode' ? 'مفيش تقدّم محفوظ بالكود ده — راجع الكود' : 'الكود غلط — لازم 6–8 حروف وأرقام', true);
          return;
        }
        state = Object.assign({ lessons: {}, quiz: {}, exam: {}, cards: {}, name: '', cert: null, theme: '', last: null }, r.data || {});
        try { localStorage.setItem(LS, JSON.stringify(state)); } catch (e) {}
        setCode(String(r.code || c).toUpperCase());
        msg('تم الاسترجاع — بنحدّث الصفحة…');
        setTimeout(() => location.reload(), 700);
      }).catch(() => msg('مش قادر أوصل للسحابة دلوقتي — جرّب تاني', true));
    }
    function build() {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = 'مزامنة التقدّم';
      b.setAttribute('aria-label', 'حفظ واسترجاع التقدّم بكود');
      b.style.cssText = 'position:fixed;inset-inline-start:14px;bottom:14px;z-index:9000;min-height:42px;padding:0 14px;border-radius:999px;border:1px solid rgba(201,169,97,.55);background:rgba(10,20,18,.92);color:#e8cf8f;font:700 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)';
      b.addEventListener('click', () => { panel ? (panel.remove(), panel = null) : open(); });
      document.body.appendChild(b);
    }
    function open() {
      panel = document.createElement('div');
      panel.style.cssText = 'position:fixed;inset-inline:12px;bottom:78px;z-index:9001;max-width:420px;margin:auto;padding:14px;border-radius:16px;background:#0d1a18;border:1px solid rgba(201,169,97,.4);color:#e8e3d5;font:14px/1.8 system-ui,sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.5)';
      const c = code();
      panel.innerHTML =
        '<div style="font-weight:800;margin-bottom:6px">تقدّمك على السحابة</div>' +
        '<div style="opacity:.8;margin-bottom:10px">كود قصير بس — من غير إيميل ولا تسجيل. أي حد يعرف الكود يفتح تقدّمك، فخليه لنفسك ومتكتبهوش في مكان عام. لو نسيته، ابدأ من جديد — مفيش استرجاع تاني.</div>' +
        (c ? '<div style="margin-bottom:8px">كودك: <b dir="ltr" style="letter-spacing:2px;font-size:1.1em">' + c + '</b></div>' : '') +
        '<button type="button" class="cwrSyncNew" style="all:unset;cursor:pointer;display:inline-block;padding:8px 12px;border-radius:10px;background:#c9a961;color:#0b2a26;font-weight:800;margin-bottom:12px">' + (c ? 'اعمل كود جديد' : 'اعمل كود واحفظ تقدّمك') + '</button>' +
        '<div style="border-top:1px solid rgba(255,255,255,.12);padding-top:10px">' +
        '<div style="margin-bottom:6px">عندك كود من جهاز تاني؟</div>' +
        '<input class="cwrSyncIn" dir="ltr" maxlength="8" placeholder="K7F3Q9M2" style="all:unset;box-sizing:border-box;width:100%;padding:9px 11px;border-radius:10px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);color:#fff;letter-spacing:2px;margin-bottom:8px">' +
        '<button type="button" class="cwrSyncGo" style="all:unset;cursor:pointer;display:inline-block;padding:8px 12px;border-radius:10px;background:#1f3b35;color:#e8cf8f;font-weight:800">استرجع تقدّمي</button>' +
        '</div><div class="cwrSyncMsg" style="margin-top:10px;min-height:1.2em;font-weight:700"></div>';
      document.body.appendChild(panel);
      panel.querySelector('.cwrSyncNew').addEventListener('click', () => {
        const nc = gen();
        msg('بنسجّل الكود…');
        rpc('xt_sync_put', { p_code: nc, p_data: state })
          .then((r) => { if (r && r.ok) { setCode(r.code || nc); panel.remove(); panel = null; open(); msg('الكود جاهز — اكتبه في أي جهاز تاني'); } else msg('مقدرتش أعمل كود — جرّب تاني', true); })
          .catch(() => msg('مش قادر أوصل للسحابة دلوقتي — جرّب تاني', true));
      });
      panel.querySelector('.cwrSyncGo').addEventListener('click', () => {
        const v = (panel.querySelector('.cwrSyncIn').value || '').trim().toUpperCase();
        if (!/^[A-Z0-9]{6,8}$/.test(v)) { msg('الكود لازم 6–8 حروف أو أرقام', true); return; }
        restore(v);
      });
    }
    window.__cwrSync = { push: push };
    document.addEventListener('DOMContentLoaded', () => { try { build(); } catch (e) {} });
  })();

  if ('serviceWorker' in navigator) { /* no SW: keeps content always fresh */ }
  document.addEventListener('DOMContentLoaded', boot);
})();
