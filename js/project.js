/* project.js — single project case study (/project?slug=name) */
(function () {
  'use strict';
  var S = window.Site, D = S.data, ic = S.ic, esc = S.esc;

  var FALLBACK = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600';
  var project, id;

  var active = null, zoomed = false;


  function notFound() {
    S.setMetadata({
      title: 'Error 404: Project Not Found',
      description: 'The requested project case study could not be located in the explorer shell archive.'
    });
    document.getElementById('app').innerHTML = S.notFoundWindow({
      backHref: '/projects', heading: 'Project not found',
      message: 'The requested project case study could not be located.', btnLabel: 'Back to projects'
    });
    S.refreshIcons();
  }

  function lightboxHtml() {
    var multi = project.gallery.length > 1;
    return '<div class="lb" id="cs-lb" style="display:none">' +
      '<button class="lb-close" id="cs-close" aria-label="Close">' + ic('x', 20) + '</button>' +
      (multi ? '<button class="lb-nav prev" id="cs-prev" aria-label="Previous image">' + ic('chevron-left', 22) + '</button>' +
               '<button class="lb-nav next" id="cs-next" aria-label="Next image">' + ic('chevron-right', 22) + '</button>' : '') +
      '<div class="lb-stage" id="cs-stage"><img id="cs-lb-img" src="" alt="Screenshot preview"></div>' +
      '<div class="lb-counter" id="cs-counter"></div>' +
    '</div>';
  }

  function paintLightbox() {
    var g = project.gallery;
    var lb = document.getElementById('cs-lb');
    if (!lb) return;
    if (active === null) { lb.style.display = 'none'; return; }
    lb.style.display = 'flex';
    var img = document.getElementById('cs-lb-img');
    img.src = g[active];
    img.classList.toggle('zoomed', zoomed);
    img.style.transformOrigin = 'center center';
    document.body.style.overflow = 'hidden';
    var c = document.getElementById('cs-counter');
    if (c) c.textContent = (active + 1) + ' / ' + g.length;
  }

  function closeLb() { active = null; zoomed = false; paintLightbox(); document.body.style.overflow = ''; }
  function openLb(i) { active = i; zoomed = false; paintLightbox(); }
  function next() { active = (active + 1) % project.gallery.length; zoomed = false; paintLightbox(); }
  function prev() { active = (active - 1 + project.gallery.length) % project.gallery.length; zoomed = false; paintLightbox(); }

  function render() {
    var params = new URLSearchParams(location.search);
    var slug = params.get('slug');
    var legacyId = params.get('id');          // old links: /project?id=N -> redirect to the slug URL
    project = D.projectsData.filter(function (p) {
      return slug ? p.slug === slug : (legacyId && p.id === parseInt(legacyId, 10));
    })[0];
    if (project && !slug && window.history && history.replaceState) {
      history.replaceState(null, '', '/project?slug=' + project.slug);
    }
    id = project ? project.id : null;         // metadata is keyed by numeric id
    active = null; zoomed = false;

    if (!project) { notFound(); return; }

    var meta = D.projectsMetadata[id] || {};
    S.setMetadata({
      title: meta.title || project.title,
      description: meta.description || project.description,
      keywords: meta.keywords || (project.tags ? project.tags.join(', ') : ''),
      image: meta.image || project.image
    });


    /* technologies only: drop features/practices that are not tools (edit project.stack to override) */
    var NOT_TECH = /^(mobileapp|webcrm|multitenant|rolebasedaccess|seo|responsivedesign|cmsadminpanel|federatedlearning|explainableai|bilingualui|llmstxt|serviceworker)$/;
    var stackTags = project.stack || project.tags.filter(function (t) { return !NOT_TECH.test(String(t).toLowerCase().replace(/[^a-z0-9]/g, '')); });
    var shots = (project.gallery && project.gallery.length) ? project.gallery : [project.image];
    var multi = shots.length > 1;
    var status = project.status || (project.liveUrl ? 'Live' : (project.githubUrl ? 'Open Source' : 'Completed'));

    function metaCard(icon, k, v, cls) {
      return '<div class="cs-meta-card' + (cls ? ' ' + cls : '') + '"><span class="cs-meta-ic">' + ic(icon, 22) + '</span><div><div class="k">' + k + '</div><div class="v ' + (cls || '') + '">' + esc(v) + '</div></div></div>';
    }
    var metaCards = '<div class="cs-meta">' +
      metaCard('building-2', 'Industry', project.industry || 'General') +
      metaCard('layers', 'Type', (project.categories || [project.category || 'Project']).join(', ')) +
      (project.duration ? metaCard('clock', 'Duration', project.duration) : metaCard('code', 'Technologies', stackTags.length + ' used')) +
      metaCard('activity', 'Status', status, status === 'Live' ? 'live' : '') +
    '</div>';

    var challenge = esc(project.challenge || ''), solution = esc(project.solution || ''), features = project.features || [];

    function tile(icon, title, html) {
      return '<section class="cs-tile"><span class="cs-tile-ic">' + ic(icon, 22) + '</span>' +
        '<div><h2>' + title + '</h2><div class="cs-tile-body">' + html + '</div></div></section>';
    }
    function sectionHead(title) { return '<h2 class="cs-sec">' + ic('sparkles', 18) + ' ' + title + '</h2>'; }

    var tiles = (challenge || solution)
      ? '<div class="cs-tiles">' + (challenge ? tile('target', 'The Challenge', '<p>' + challenge + '</p>') : '') + (solution ? tile('lightbulb', 'The Solution', '<p>' + solution + '</p>') : '') + '</div>' : '';
    var featuresHtml = features.length
      ? sectionHead('Key Features') + '<ul class="cs-features">' + features.map(function (f) { return '<li>' + ic('check', 18) + '<span>' + f + '</span></li>'; }).join('') + '</ul>' : '';
    var TI = window.SITE_TECH || {}, ALIAS = window.SITE_TECH_ALIAS || {};
    function techIcon(t) {
      var key = String(t).toLowerCase().replace(/[^a-z0-9]/g, ''), slug = ALIAS[key] || key, i = TI[slug];
      if (!i) return '<i class="mono">' + esc(String(t).replace(/[^A-Za-z0-9]/g, '').slice(0, 2)) + '</i>';
      return '<i class="logo" style="--c:#' + i.c + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + i.p + '"/></svg></i>';
    }
    var stackHtml = sectionHead('Technology Stack') + '<div class="cs-stack">' + stackTags.map(function (t) {
      return '<span class="cs-stack-item">' + techIcon(t) + esc(t) + '</span>';
    }).join('') + '</div>';
    var results = (project.results && project.results.length)
      ? sectionHead(esc(project.resultsTitle || 'Results & Impact')) + '<div class="cs-results">' + project.results.map(function (r) {
          return '<div class="cs-result"><div><strong>' + esc(r.value) + '</strong><span>' + esc(r.label) + '</span></div>' + ic('trending-up', 22) + '</div>';
        }).join('') + '</div>' : '';
    var achievement = project.coreAchievement
      ? sectionHead('Core Achievement') + '<p class="cs-achievement">' + esc(project.coreAchievement) + '</p>' : '';
    var details = (project.liveUrl || project.githubUrl)
      ? '<div class="cs-actions cs-actions-end">' +
          (project.liveUrl ? '<a href="' + project.liveUrl + '" target="_blank" rel="noopener noreferrer" class="btn-brand justify-content-center">' + ic('globe', 18) + ' Visit live website</a>' : '') +
          (project.githubUrl ? '<a href="' + project.githubUrl + '" target="_blank" rel="noopener noreferrer" class="' + (project.liveUrl ? 'btn-ghost' : 'btn-brand') + ' justify-content-center">' + ic('github', 18) + ' View repository</a>' : '') +
        '</div>' : '';

    var showcase = '<div class="cs-showcase"><div class="cs-glow" aria-hidden="true"></div>' +
      '<div class="cs-bezel"><div class="cs-frame">' +
        '<img id="cs-main" class="cs-shot" src="' + shots[0] + '" alt="' + esc(project.title) + ' screenshot 1" onerror="this.onerror=null;this.src=\'' + FALLBACK + '\'">' +
      '</div></div>' +
      (multi ? '<button type="button" class="cs-arrow prev" id="cs-gprev" aria-label="Previous image">' + ic('chevron-left', 22) + '</button>' +
               '<button type="button" class="cs-arrow next" id="cs-gnext" aria-label="Next image">' + ic('chevron-right', 22) + '</button>' +
               '<div class="cs-dots" id="cs-dots">' + shots.map(function (u, i) {
        return '<button type="button" data-i="' + i + '" aria-label="Show image ' + (i + 1) + '"></button>';
      }).join('') + '</div>' : '') +
    '</div>';

    document.getElementById('app').innerHTML =
      '<section class="section page-top cs"><div class="container cs-wrap">' +
        '<nav class="lib-crumbs" aria-label="Breadcrumb">' + ic('house', 15) + '<a href="/projects">Projects</a><span aria-hidden="true">›</span><span>' + esc(project.title) + '</span></nav>' +
        '<header class="cs-head"><span class="cs-badge">Case Study</span>' +
          '<h1 class="cs-title">' + esc(project.title) + '</h1>' +
          '<p class="cs-lead">' + esc(project.description) + '</p></header>' +
        showcase + metaCards + tiles + featuresHtml + stackHtml + results + achievement + details +
      '</div>' + (project.gallery && project.gallery.length ? lightboxHtml() : '') + '</section>';

    /* showcase carousel */
    var gi = 0;
    function showShot(i) {
      gi = (i + shots.length) % shots.length;
      var m = document.getElementById('cs-main');
      m.src = shots[gi]; m.alt = project.title + ' screenshot ' + (gi + 1);
      document.querySelectorAll('#cs-dots button').forEach(function (b, n) { b.classList.toggle('active', n === gi); });
    }
    if (multi) {
      document.getElementById('cs-gprev').addEventListener('click', function () { showShot(gi - 1); });
      document.getElementById('cs-gnext').addEventListener('click', function () { showShot(gi + 1); });
      document.getElementById('cs-dots').addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (b) showShot(parseInt(b.getAttribute('data-i'), 10));
      });
      showShot(0);
    }
    if (project.gallery && project.gallery.length) {
      document.getElementById('cs-main').addEventListener('click', function () { openLb(gi); });
      document.getElementById('cs-main').style.cursor = 'zoom-in';
    }

    S.refreshIcons();

    if (!(project.gallery && project.gallery.length)) return;

    var lb = document.getElementById('cs-lb');
    lb.style.display = 'none';
        lb.addEventListener('click', closeLb);
    document.getElementById('cs-stage').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('cs-close').addEventListener('click', closeLb);
    var nx = document.getElementById('cs-next'), pv = document.getElementById('cs-prev');
    if (nx) nx.addEventListener('click', function (e) { e.stopPropagation(); next(); });
    if (pv) pv.addEventListener('click', function (e) { e.stopPropagation(); prev(); });

    var img = document.getElementById('cs-lb-img');
    img.addEventListener('click', function (e) { e.stopPropagation(); zoomed = !zoomed; img.classList.toggle('zoomed', zoomed); if (!zoomed) img.style.transformOrigin = 'center center'; });
    img.addEventListener('mousemove', function (e) {
      if (!zoomed) return;
      var r = img.getBoundingClientRect();
      img.style.transformOrigin = (((e.clientX - r.left) / r.width) * 100) + '% ' + (((e.clientY - r.top) / r.height) * 100) + '%';
    });
    img.addEventListener('error', function () { img.src = FALLBACK; });

    function onKey(e) {
      if (active === null) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    }
    window.addEventListener('keydown', onKey);
    S.cleanup(function () { window.removeEventListener('keydown', onKey); });
  }

  S.page('project', render);
})();
