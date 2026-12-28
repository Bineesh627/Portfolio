/* projects.js — Project Library (/projects): multi-category dropdown filter, Load More */
(function () {
  'use strict';
  var S = window.Site, D = S.data, ic = S.ic, esc = S.esc;

  var PAGE = 9;
  var FALLBACK = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800';
  /* Order in the filter list. Only categories that have at least one project are shown. Edit freely. */
  var CATEGORY_ORDER = ['Websites', 'Company Website', 'Dynamic Website', 'Web Applications', 'Mobile Apps', 'AI Automation', 'SaaS', 'CRM', 'ERP', 'E-Commerce', 'Personal Portfolio', 'Security'];

  /* a project can be in several categories: `categories: [...]`; `category` is the main one (card badge) */
  function catsOf(p) { return p.categories || [p.category]; }

  function uniq(list) { return list.filter(function (v, i) { return v && list.indexOf(v) === i; }); }

  function render() {
    S.setMetadata(D.pagesMetadata.projects);
    var all = D.projectsData;

    var cats = uniq([].concat.apply([], all.map(catsOf)));
    cats.sort(function (a, b) {
      var i = CATEGORY_ORDER.indexOf(a), j = CATEGORY_ORDER.indexOf(b);
      return (i < 0 ? 99 : i) - (j < 0 ? 99 : j);
    });
    var st = { picked: [], shown: PAGE };
    /* the filter lives in the address (/projects?category=CRM,SaaS) so a refresh or a shared link keeps it */
    try {
      var want = (new URLSearchParams(window.location.search).get('category') || '').toLowerCase().split(',');
      st.picked = cats.filter(function (c) { return want.indexOf(c.toLowerCase()) >= 0; });
    } catch (e) {}
    function syncUrl() {
      try {
        var qs = st.picked.length ? '?category=' + st.picked.map(encodeURIComponent).join(',') : '';
        history.replaceState(history.state, '', window.location.pathname + qs + window.location.hash);
      } catch (e) {}
    }

    function option(c) {
      var n = all.filter(function (p) { return catsOf(p).indexOf(c) >= 0; }).length;
      return '<label class="lib-option"><input type="checkbox" value="' + esc(c) + '"' + (st.picked.indexOf(c) >= 0 ? ' checked' : '') + '>' +
        '<span>' + esc(c) + '</span><span class="n">' + n + '</span></label>';
    }

    document.getElementById('app').innerHTML =
      '<section class="section page-top lib"><div class="container">' +
        '<nav class="lib-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Projects</span></nav>' +
        '<h1 class="lib-title">Project Library</h1>' +
        '<p class="lib-sub">Explore my work across different domains, industries, and technologies.</p>' +
        '<div class="lib-filter">' +
          '<div class="lib-drop" id="lib-drop">' +
            '<button type="button" class="lib-toggle" id="lib-toggle" aria-expanded="false" aria-controls="lib-menu">' +
              ic('layers', 18) + ' Filter by category <span class="lib-num" id="lib-num" hidden></span>' + ic('chevron-down', 18) +
            '</button>' +
            '<div class="lib-menu" id="lib-menu" role="group" aria-label="Categories" hidden>' + cats.map(option).join('') + '</div>' +
          '</div>' +
          '<div class="lib-chips" id="lib-chips"></div>' +
        '</div>' +
        '<div class="lib-grid" id="lib-grid"></div>' +
        '<div class="lib-empty" id="lib-empty" hidden>No projects in these categories yet.</div>' +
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
      return !st.picked.length || catsOf(p).some(function (c) { return st.picked.indexOf(c) >= 0; });
    }

    function paint() {
      var list = all.filter(matches);
      var vis = list.slice(0, st.shown);
      /* every match stays in the HTML (crawlers); cards past the page size are just hidden */
      document.getElementById('lib-grid').innerHTML = list.map(function (p, i) { return card(p, i >= st.shown); }).join('');
      document.getElementById('lib-empty').hidden = list.length > 0;
      document.getElementById('lib-count').textContent = list.length ? 'Showing ' + vis.length + ' of ' + list.length + ' projects' : '';
      document.getElementById('lib-more').hidden = vis.length >= list.length;
      var num = document.getElementById('lib-num');
      num.textContent = st.picked.length;
      num.hidden = !st.picked.length;
      document.getElementById('lib-chips').innerHTML = st.picked.map(function (c) {
        return '<button type="button" class="lib-chip" data-cat="' + esc(c) + '" aria-label="Remove ' + esc(c) + ' filter">' + esc(c) + ' ' + ic('x', 14) + '</button>';
      }).join('') + (st.picked.length ? '<button type="button" class="lib-clear" data-clear>Clear all</button>' : '');
      S.refreshIcons();
    }

    var drop = document.getElementById('lib-drop'), menu = document.getElementById('lib-menu'), toggle = document.getElementById('lib-toggle');
    function openMenu(on) { menu.hidden = !on; toggle.setAttribute('aria-expanded', on); }
    function apply() { st.shown = PAGE; syncUrl(); paint(); }
    function boxes() { return [].slice.call(menu.querySelectorAll('input')); }
    toggle.addEventListener('click', function () { openMenu(menu.hidden); });
    menu.addEventListener('change', function () {
      st.picked = boxes().filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
      apply();
    });
    document.getElementById('lib-chips').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.picked = b.hasAttribute('data-clear') ? [] : st.picked.filter(function (c) { return c !== b.getAttribute('data-cat'); });
      boxes().forEach(function (x) { x.checked = st.picked.indexOf(x.value) >= 0; });
      apply();
      toggle.focus();
    });
    function onOutside(e) { if (!drop.contains(e.target)) openMenu(false); }
    function onEsc(e) { if (e.key === 'Escape' && !menu.hidden) { openMenu(false); toggle.focus(); } }
    document.addEventListener('click', onOutside);
    document.addEventListener('keydown', onEsc);
    S.cleanup(function () {
      document.removeEventListener('click', onOutside);
      document.removeEventListener('keydown', onEsc);
    });
    document.getElementById('lib-more').addEventListener('click', function () { st.shown += PAGE; paint(); });

    paint();
  }

  S.page('projects', render);
})();
