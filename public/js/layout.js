/* =========================================================
   Shared page layout.
   Every page includes this script at the end of <body>. It wraps the
   page's own content in the wiki frame (logo, sidebar, tabs, footer),
   so the menu only needs to be edited here.

   Page options (set on <body>):
     data-tab="Main Page"   label of the left tab (default: "Article")
   ========================================================= */
(function () {
  'use strict';

  var REPO = 'https://github.com/brickseverywherestudios/SSIWiki';
  var GAME_URL = 'https://www.roblox.com/games/4918537844';

  // ----- Sidebar menu: edit this to change the navigation on every page -----
  // Paths are relative to the site root.
  var SIDEBAR = [
    { title: null, links: [
      ['Main page', 'index.html'],
      ['All pages', 'pages/all-pages.html'],
      ['Article template', 'pages/_template.html']
    ]},
    { title: 'Navigation', links: [
      ['Modules', 'pages/modules.html'],
      ['Power', 'pages/power.html'],
      ['Materials', 'pages/materials.html'],
      ['Research', 'pages/research.html'],
      ['Crew', 'pages/crew.html'],
      ['Locations', 'pages/locations.html'],
      ['Missions', 'pages/missions.html'],
      ['Money', 'pages/money.html']
    ]},
    { title: 'Guides', links: [
      ['Getting started', 'pages/getting-started.html'],
      ['Station building', 'pages/station-building.html'],
      ['Power guide', 'pages/power-guide.html'],
      ['Making money', 'pages/making-money.html']
    ]},
    { title: 'Game', links: [
      ['Updates', 'pages/updates.html'],
      ['Events', 'pages/events.html'],
      ['Known bugs', 'pages/bugs.html'],
      ['Developers', 'pages/developers.html']
    ]},
    { title: 'How to help', links: [
      ['Contributing', 'pages/contributing.html'],
      ['Style guide', 'pages/style-guide.html'],
      ['To-do list', 'pages/todo.html']
    ]}
  ];

  // ----- Work out the site root from this script's own URL -----
  // (works on any domain or sub-path, e.g. /, /wiki/)
  var scriptSrc = (document.currentScript && document.currentScript.src) || '';
  var ROOT = scriptSrc.replace(/js\/layout\.js(\?.*)?$/, '');

  function url(path) { return ROOT + path; }

  // Path of this page relative to the site root, e.g. "pages/hyperdrive.html"
  function currentPath() {
    var rootPath = new URL(ROOT, location.href).pathname;
    var p = location.pathname;
    p = p.indexOf(rootPath) === 0 ? p.slice(rootPath.length) : p.replace(/^\//, '');
    if (p === '' || p.slice(-1) === '/') p += 'index.html';
    if (!/\.[a-z0-9]+$/i.test(p)) p += '.html'; // Cloudflare serves /x for /x.html
    return decodeURIComponent(p);
  }

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function buildSidebar(path) {
    var html = '';
    SIDEBAR.forEach(function (section, i) {
      html += '<div class="portal">';
      if (i === 0) {
        html += '<a class="btn-play" href="' + GAME_URL + '" target="_blank" rel="noopener">&#9654; Play on Roblox</a>';
      }
      if (section.title) html += '<h3>' + esc(section.title) + '</h3>';
      html += '<ul>';
      section.links.forEach(function (l) {
        var active = l[1] === path ? ' class="active"' : '';
        html += '<li><a href="' + url(l[1]) + '"' + active + '>' + esc(l[0]) + '</a></li>';
      });
      html += '</ul></div>';
    });
    return html;
  }

  // Numbered "Contents" box, built from the article's <h2>/<h3> headings
  function buildToc(container) {
    var heads = container.querySelectorAll('.article-body h2, .article-body h3');
    if (heads.length < 3 || container.querySelector('.no-toc')) return;
    var toc = el('div', { 'class': 'toc', role: 'navigation', 'aria-label': 'Contents' });
    var list = '<div class="toc-title">Contents</div><ol>';
    var n2 = 0, n3 = 0, open = false;
    heads.forEach(function (h) {
      if (!h.id) {
        h.id = h.textContent.trim().replace(/\s+/g, '_').replace(/[^\w\-]/g, '');
      }
      if (h.tagName === 'H2') {
        if (open) { list += '</ol></li>'; open = false; }
        n2++; n3 = 0;
        list += '<li><a href="#' + h.id + '"><span class="toc-num">' + n2 + '</span> ' + esc(h.textContent) + '</a>';
        list += '<ol>'; open = true;
      } else {
        n3++;
        list += '<li><a href="#' + h.id + '"><span class="toc-num">' + n2 + '.' + n3 + '</span> ' + esc(h.textContent) + '</a></li>';
      }
    });
    if (open) list += '</ol></li>';
    list += '</ol>';
    toc.innerHTML = list.replace(/<ol><\/ol>/g, '');
    heads[0].parentNode.insertBefore(toc, heads[0]);
  }

  function build() {
    var body = document.body;
    var path = currentPath();
    var tabLabel = body.getAttribute('data-tab') || 'Article';
    var githubFile = 'public/' + path;

    // Take the page's own content out of <body>
    var content = el('main', { 'class': 'content', id: 'content' });
    var scripts = [];
    while (body.firstChild) {
      var n = body.firstChild;
      if (n.tagName === 'SCRIPT') { scripts.push(body.removeChild(n)); continue; }
      content.appendChild(n);
    }

    var page = el('div', { 'class': 'page' });
    page.innerHTML =
      '<div class="left-column">' +
        '<a class="logo" href="' + url('index.html') + '" title="Visit the main page">' +
          '<img src="' + url('images/logo.svg') + '" alt="Space Station Infinity Wiki"></a>' +
        '<button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="sidebar">&#9776; Menu</button>' +
        '<nav class="sidebar" id="sidebar" aria-label="Wiki navigation">' + buildSidebar(path) + '</nav>' +
      '</div>' +
      '<div class="right-column">' +
        '<header class="topbar">' +
          '<a href="' + GAME_URL + '" target="_blank" rel="noopener">Play the game</a>' +
          '<a href="' + url('pages/contributing.html') + '">Help edit the wiki</a>' +
        '</header>' +
        '<div class="tabs-bar">' +
          '<div class="tabs tabs-left"><span class="tab selected">' + esc(tabLabel) + '</span></div>' +
          '<div class="tabs tabs-right">' +
            '<span class="tab selected">Read</span>' +
            '<a class="tab" href="' + REPO + '/blob/main/' + githubFile + '" target="_blank" rel="noopener">View source</a>' +
            '<a class="tab" href="' + REPO + '/commits/main/' + githubFile + '" target="_blank" rel="noopener">View history</a>' +
            '<form class="search" id="search-form" role="search">' +
              '<input type="search" id="search-input" placeholder="Search Space Station Infinity Wiki" aria-label="Search the wiki">' +
              '<button type="submit" aria-label="Search"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2"/><line x1="12.5" y1="12.5" x2="18" y2="18" stroke="currentColor" stroke-width="2"/></svg></button>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</div>';

    var footer = el('footer', { 'class': 'footer' },
      '<p>&copy; ' + new Date().getFullYear() + ' Bricks Everywhere Studios. Space Station Infinity is a game on Roblox.</p>' +
      '<p class="footer-links">' +
        '<a href="' + url('pages/about.html') + '">About this wiki</a>' +
        '<a href="' + url('pages/contributing.html') + '">Contributing</a>' +
        '<a href="' + url('pages/disclaimers.html') + '">Disclaimers</a>' +
      '</p>' +
      '<p class="footer-small">This wiki is not affiliated with Roblox Corporation.</p>');

    var right = page.querySelector('.right-column');
    right.appendChild(content);
    right.appendChild(footer);

    body.appendChild(el('a', { 'class': 'skip-link', href: '#content' }, 'Skip to content'));
    body.appendChild(page);
    scripts.forEach(function (s) { body.appendChild(s); });

    buildToc(content);

    // Mobile menu
    var toggle = document.getElementById('menu-toggle');
    var sidebar = document.getElementById('sidebar');
    toggle.addEventListener('click', function () {
      var open = sidebar.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Search placeholder (real search comes later)
    document.getElementById('search-form').addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Search is coming soon!');
    });

    body.classList.add('layout-ready');
  }

  build();
})();
