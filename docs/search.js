// Prebuilt full-text search plugin for Docsify.
// Loads docs/search-index.json once on demand (1 request instead of crawling 240 pages)
// and stays completely dormant when the sidebar is hidden (framed help or ?sidebar=0).
(function () {
  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function escRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlight(text, terms) {
    if (!text || !terms.length) return esc(text || '');
    var pattern = new RegExp('(' + terms.map(escRegex).join('|') + ')', 'gi');
    return text.split(pattern).map(function (part, i) {
      return i % 2 ? '<em class="search-keyword">' + esc(part) + '</em>' : esc(part);
    }).join('');
  }

  function makeSnippet(body, terms) {
    if (!body) return '';
    var lower = body.toLowerCase();
    var pos = -1;
    for (var i = 0; i < terms.length; i++) {
      var idx = lower.indexOf(terms[i]);
      if (idx >= 0 && (pos < 0 || idx < pos)) pos = idx;
    }
    var maxLen = 140;
    if (body.length <= maxLen) return highlight(body, terms);
    var start = Math.max(0, (pos >= 0 ? pos : 0) - 45);
    if (start > 0) {
      var space = body.indexOf(' ', start);
      if (space > 0 && space - start < 20) start = space + 1;
    }
    var end = Math.min(body.length, start + maxLen);
    if (end < body.length) {
      var lastSpace = body.lastIndexOf(' ', end);
      if (lastSpace > start + 60) end = lastSpace;
    }
    var slice = body.slice(start, end).trim();
    return (start > 0 ? '&hellip;' : '') + highlight(slice, terms) + (end < body.length ? '&hellip;' : '');
  }

  var SECTION_BOOST = {
    'Instructions': 4,
    'Screens': 3,
    'Mobile': 2,
    'Reports': 1,
    'Release Notes': 0,
    'Home': 2,
    'Screen Help': 1
  };

  function scoreEntry(entry, query, terms) {
    var tl = entry._t;
    var pl = entry._p;
    var bl = entry._b;
    for (var i = 0; i < terms.length; i++) {
      var term = terms[i];
      if (tl.indexOf(term) < 0 && pl.indexOf(term) < 0 && bl.indexOf(term) < 0) {
        return -1;
      }
    }
    var score = SECTION_BOOST[entry.s] || 0;
    if (entry.u.indexOf('/release-notes/archive') === 0) score -= 2;
    if (tl === 'related') score -= 10;
    if (tl === query) score += 100;
    else if (tl.indexOf(query) === 0) score += 60;
    else if (tl.indexOf(query) >= 0) score += 40;
    if (pl && pl.indexOf(query) >= 0) score += 20;
    for (var j = 0; j < terms.length; j++) {
      var t = terms[j];
      if (tl.indexOf(t) >= 0) score += 15;
      if (pl && pl.indexOf(t) >= 0) score += 8;
    }
    if (bl.indexOf(query) >= 0) score += 10;
    return score;
  }

  window.shipperSearchPlugin = function (hook) {
    var indexPromise = null;
    var entries = null;

    function loadIndex() {
      if (entries) return Promise.resolve(entries);
      if (!indexPromise) {
        var url = 'search-index.json' + (window.SEARCH_VERSION ? '?v=' + encodeURIComponent(window.SEARCH_VERSION) : '');
        indexPromise = fetch(url).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        }).then(function (data) {
          entries = data.map(function (e) {
            e._t = (e.t || '').toLowerCase();
            e._p = (e.p || '').toLowerCase();
            e._b = (e.b || '').toLowerCase();
            return e;
          });
          return entries;
        }).catch(function (err) {
          indexPromise = null;
          throw err;
        });
      }
      return indexPromise;
    }

    function renderResults(panel, query, list) {
      if (!list.length) {
        panel.innerHTML = '<p class="empty">No results for &ldquo;' + esc(query) + '&rdquo;</p>';
        panel.classList.add('show');
        return;
      }
      var terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
      var html = list.map(function (entry) {
        var meta = entry.p && entry.p !== entry.s ? esc(entry.p) + ' &middot; ' + esc(entry.s) : esc(entry.s);
        var snippet = makeSnippet(entry.b, terms);
        return (
          '<div class="matching-post">' +
            '<a href="#' + esc(entry.u) + '">' +
              '<h2>' + highlight(entry.t, terms) + '</h2>' +
              (meta ? '<div class="search-meta">' + meta + '</div>' : '') +
              (snippet ? '<p>' + snippet + '</p>' : '') +
            '</a>' +
          '</div>'
        );
      }).join('');
      panel.innerHTML = html;
      panel.classList.add('show');
    }

    hook.mounted(function () {
      if (document.body.classList.contains('no-sidebar')) return;
      var sidebar = document.querySelector('.sidebar');
      if (!sidebar || sidebar.querySelector('.search')) return;

      var wrap = document.createElement('div');
      wrap.className = 'search';
      wrap.innerHTML =
        '<div class="input-wrap">' +
          '<input type="search" value="" aria-label="Search" placeholder="Type to search" autocomplete="off" />' +
          '<div class="clear-button" title="Clear search">' +
            '<svg width="26" height="24"><circle cx="12" cy="12" r="11" fill="#ccc" />' +
            '<path stroke="white" stroke-width="2" d="M8.25,8.25,15.75,15.75" />' +
            '<path stroke="white" stroke-width="2" d="M8.25,15.75,15.75,8.25" /></svg>' +
          '</div>' +
        '</div>' +
        '<div class="results-panel"></div>';
      sidebar.insertBefore(wrap, sidebar.firstChild);

      var input = wrap.querySelector('input');
      var clearBtn = wrap.querySelector('.clear-button');
      var panel = wrap.querySelector('.results-panel');
      var timer = null;

      function doSearch() {
        var raw = input.value.trim();
        clearBtn.classList.toggle('show', raw.length > 0);
        if (!raw) {
          panel.classList.remove('show');
          panel.innerHTML = '';
          return;
        }
        var q = raw.toLowerCase();
        var terms = q.split(/\s+/).filter(Boolean);
        var run = function (data) {
          if (input.value.trim().toLowerCase() !== q) return;
          var scored = [];
          for (var i = 0; i < data.length; i++) {
            var s = scoreEntry(data[i], q, terms);
            if (s >= 0) scored.push([s, i, data[i]]);
          }
          scored.sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; });
          renderResults(panel, raw, scored.slice(0, 30).map(function (x) { return x[2]; }));
        };
        if (entries) {
          run(entries);
        } else {
          panel.innerHTML = '<p class="empty">Loading search index&hellip;</p>';
          panel.classList.add('show');
          loadIndex().then(run, function () {
            panel.innerHTML = '<p class="empty">Search index unavailable.</p>';
            panel.classList.add('show');
          });
        }
      }

      input.addEventListener('focus', function () {
        loadIndex().catch(function () {});
      });
      input.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(doSearch, 60);
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          input.value = '';
          doSearch();
          input.blur();
        }
      });
      clearBtn.addEventListener('click', function () {
        input.value = '';
        doSearch();
        input.focus();
      });
    });
  };
})();
