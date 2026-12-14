/* projects.js — Project Library (/projects): search, category pills, Load More */
(function () {
  'use strict';
  var S = window.Site, D = S.data, ic = S.ic, esc = S.esc;

  var PAGE = 9;
  var FALLBACK = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800';
  /* Pill order. Only categories that have at least one project are shown. Edit freely. */
  var CATEGORY_ORDER = ['Websites', 'ERP', 'CRM', 'AI Automation', 'SaaS', 'Security'];

  function uniq(list) { return list.filter(function (v, i) { return v && list.indexOf(v) === i; }); }

  function render() {
    S.setMetadata(D.pagesMetadata.projects);
    var all = D.projectsData;

    var cats = uniq(all.map(function (p) { return p.category; }));
    cats.sort(function (a, b) {
      var i = CATEGORY_ORDER.indexOf(a), j = CATEGORY_ORDER.indexOf(b);
      return (i < 0 ? 99 : i) - (j < 0 ? 99 : j);
    });
    var st = { q: '', cat: 'All', shown: PAGE };
    /* the filter lives in the address (/projects?category=CRM&q=ai) so a refresh or a shared link keeps it */
    try {
      var sp = new URLSearchParams(window.location.search);
      var wantCat = (sp.get('category') || '').toLowerCase();
      cats.forEach(function (c) { if (c.toLowerCase() === wantCat) st.cat = c; });
      st.q = (sp.get('q') || '').toLowerCase().trim();
    } catch (e) {}
    function syncUrl() {
      try {
        var sp2 = new URLSearchParams();
        if (st.cat !== 'All') sp2.set('category', st.cat);
        if (st.q) sp2.set('q', st.q);
        var qs = sp2.toString();
        history.replaceState(history.state, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
      } catch (e) {}
    }

    function pill(label, value, count) {
      return '<button type="button" class="lib-pill" data-cat="' + esc(value) + '" aria-pressed="false">' +
        esc(label) + ' <span>(' + count + ')</span></button>';
    }
    function count(cat) { return cat === 'All' ? all.length : all.filter(function (p) { return p.category === cat; }).length; }

    document.getElementById('app').innerHTML =
      '<section class="section page-top lib"><div class="container">' +
        '<nav class="lib-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Projects</span></nav>' +
        '<h1 class="lib-title">Project Library</h1>' +
        '<p class="lib-sub">Explore my work across different domains, industries, and technologies.</p>' +
        '<label class="lib-search">' + ic('search', 22) +
          '<span class="visually-hidden">Search projects</span>' +
          '<input id="lib-q" type="search" autocomplete="off" placeholder="Search projects (e.g., ERP, CRM, Logistics...)">' +
          '<span class="lib-kbd" aria-hidden="true"><kbd>Ctrl</kbd><kbd>K</kbd></span>' +
        '</label>' +
        '<div class="lib-pills" id="lib-pills">' +
          pill('All Projects', 'All', count('All')) +
          cats.map(function (c) { return pill(c, c, count(c)); }).join('') +
        '</div>' +
        '<div class="lib-grid" id="lib-grid"></div>' +
        '<div class="lib-empty" id="lib-empty" hidden>No projects match your filters. Try a different search.</div>' +
        '<div class="lib-foot"><span id="lib-count"></span><button type="button" class="lib-more" id="lib-more">Load More</button></div>' +
      '</div></section>';

    function card(p, hid) {
      var tags = p.tags.slice(0, 3).map(function (t) { return '<span class="lib-tag">' + esc(t) + '</span>'; }).join('');
      var extra = p.tags.length > 3 ? '<span class="lib-tag more">+' + (p.tags.length - 3) + '</span>' : '';
      return '<a href="/project?slug=' + p.slug + '" class="lib-card"' + (hid ? ' hidden' : '') + '>' +
        '<div class="lib-thumb"><img src="' + p.image + '" alt="' + esc(p.title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + FALLBACK + '\'">' +
          '<span class="lib-badge">' + esc(p.category || 'Project') + '</span></div>' +
        '<div class="lib-body">' +
          '<div class="lib-card-top"><h2>' + esc(p.title) + '</h2><span class="lib-go" aria-hidden="true">' + ic('arrow-up-right', 18) + '</span></div>' +
          '<p>' + esc(p.description) + '</p>' +
          '<div class="lib-tags">' + tags + extra + '</div>' +
        '</div></a>';
    }

    function matches(p) {
      if (st.cat !== 'All' && p.category !== st.cat) return false;
      if (st.q) {
        var hay = [p.title, p.description, p.category, p.industry, p.tags.join(' ')].join(' ').toLowerCase();
        return st.q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
      }
      return true;
    }

    function paint() {
      var list = all.filter(matches);
      var vis = list.slice(0, st.shown);
      /* every match stays in the HTML (crawlers); cards past the page size are just hidden */
      document.getElementById('lib-grid').innerHTML = list.map(function (p, i) { return card(p, i >= st.shown); }).join('');
      document.getElementById('lib-empty').hidden = list.length > 0;
      document.getElementById('lib-count').textContent = list.length ? 'Showing ' + vis.length + ' of ' + list.length + ' projects' : '';
      document.getElementById('lib-more').hidden = vis.length >= list.length;
      document.querySelectorAll('#lib-pills .lib-pill').forEach(function (b) {
        var on = b.getAttribute('data-cat') === st.cat;
        b.classList.toggle('active', on); b.setAttribute('aria-pressed', on);
      });
      S.refreshIcons();
    }

    var q = document.getElementById('lib-q');
    q.value = st.q;
    q.addEventListener('input', function () { st.q = q.value.toLowerCase().trim(); st.shown = PAGE; syncUrl(); paint(); });
    document.getElementById('lib-pills').addEventListener('click', function (e) {
      var b = e.target.closest('.lib-pill'); if (!b) return;
      st.cat = b.getAttribute('data-cat'); st.shown = PAGE; syncUrl(); paint();
    });
    document.getElementById('lib-more').addEventListener('click', function () { st.shown += PAGE; paint(); });

    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'k') { e.preventDefault(); q.focus(); q.select(); }
    }
    window.addEventListener('keydown', onKey);
    S.cleanup(function () { window.removeEventListener('keydown', onKey); });

    paint();
  }

  S.page('projects', render);
})();
