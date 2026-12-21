/* Regional Product Hub — shared interactions. No dependencies. */
(function () {
  'use strict';

  var doc = document;
  var root = window.RPH_ROOT || '';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function termMatches(haystack, term) {
    if (!term) return true;
    if (term.length <= 2) {
      var escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      try {
        return new RegExp('(^|[^a-z0-9])' + escaped + '($|[^a-z0-9])', 'i').test(haystack);
      } catch (err) {
        return haystack.indexOf(term) !== -1;
      }
    }
    return haystack.indexOf(term) !== -1;
  }

  function listAttr(card, name) {
    return (card.getAttribute(name) || '').split(/\s+/).filter(Boolean);
  }

  /* ---------- header, mobile navigation, scroll state ---------- */
  var header = doc.querySelector('[data-header]');
  var navToggle = doc.querySelector('[data-nav-toggle]');
  var mobileNav = doc.getElementById('mobileNav');

  function closeMobileNav() {
    if (!header || !navToggle || !mobileNav || mobileNav.hidden) return;
    mobileNav.hidden = true;
    header.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    window.setTimeout(syncHeaderHeight, 0);
  }

  function syncHeaderHeight() {
    if (!header) return;
    var height = Math.ceil(header.getBoundingClientRect().height);
    if (height > 0) doc.documentElement.style.setProperty('--header-h', height + 'px');
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      var opening = mobileNav.hidden;
      if (opening) {
        mobileNav.hidden = false;
        header.classList.add('is-open');
        navToggle.setAttribute('aria-expanded', 'true');
        navToggle.setAttribute('aria-label', 'Close menu');
      } else {
        closeMobileNav();
      }
      window.setTimeout(syncHeaderHeight, 0);
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });
  }

  if (header) {
    var syncHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    syncHeader();
    syncHeaderHeight();
    window.addEventListener('scroll', syncHeader, { passive: true });
    window.addEventListener('resize', syncHeaderHeight);
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal]'));
  if (revealEls.length && 'IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 });

    revealEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight) {
        el.classList.add('is-in');
      } else {
        el.classList.add('reveal-init');
        revealObserver.observe(el);
      }
    });
  }

  /* ---------- stat count-up ---------- */
  var counters = Array.prototype.slice.call(doc.querySelectorAll('[data-count]'));
  if (counters.length && !reduceMotion) {
    var formatValue = function (el, value) {
      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      var text;
      try {
        text = new Intl.NumberFormat('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        }).format(value);
      } catch (err) {
        text = value.toFixed(decimals);
      }
      return prefix + text + suffix;
    };
    var runCount = function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      if (!isFinite(target)) return;
      var started = null;
      var duration = 1150;
      var step = function (now) {
        if (started === null) started = now;
        var progress = Math.min(1, (now - started) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatValue(el, target * eased);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = formatValue(el, target);
        }
      };
      window.requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      var countObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            runCount(entry.target);
          }
        });
      }, { threshold: 0.4 });

      counters.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.textContent = formatValue(el, 0);
          window.requestAnimationFrame(function () { runCount(el); });
        } else {
          el.textContent = formatValue(el, 0);
          countObserver.observe(el);
        }
      });
    }
  }

  /* ---------- capabilities catalog filters ---------- */
  var capGrid = doc.getElementById('capGrid');
  if (capGrid) {
    var capCards = Array.prototype.slice.call(capGrid.querySelectorAll('[data-capability]'));
    var capCount = doc.getElementById('capCount');
    var capEmpty = doc.getElementById('capEmpty');
    var capHelp = doc.getElementById('capHelp');
    var capSearch = doc.getElementById('capSearch');
    var capMarketNote = doc.getElementById('capMarketNote');
    var resetButton = doc.getElementById('capReset');
    var filterButtons = Array.prototype.slice.call(doc.querySelectorAll('[data-filter-group]'));

    var state = { stage: 'all', market: 'all', domain: 'all', q: '' };
    var params = new URLSearchParams(window.location.search);
    ['stage', 'market', 'domain'].forEach(function (key) {
      var value = params.get(key);
      if (value && filterButtons.some(function (btn) {
        return btn.getAttribute('data-filter-group') === key && btn.getAttribute('data-filter-value') === value;
      })) {
        state[key] = value;
      }
    });
    if (params.get('q')) state.q = params.get('q');

    function hasMarket(card, attr, market) {
      return listAttr(card, attr).indexOf(market) !== -1;
    }

    function setMarketStatus(card) {
      var globalChip = card.querySelector('[data-global-status]');
      var marketChip = card.querySelector('[data-market-status]');
      if (!marketChip) return;
      if (state.market === 'all') {
        if (globalChip) globalChip.hidden = false;
        marketChip.hidden = true;
        return;
      }
      var kind = 'scope';
      var label = 'Not in this market';
      if (hasMarket(card, 'data-live-markets', state.market)) { kind = 'live'; label = 'Live in ' + state.market; }
      else if (hasMarket(card, 'data-pilot-markets', state.market)) { kind = 'pilot'; label = 'Piloting in ' + state.market; }
      else if (hasMarket(card, 'data-build-markets', state.market)) { kind = 'building'; label = 'Building in ' + state.market; }
      else if (hasMarket(card, 'data-new-markets', state.market)) { kind = 'scope'; label = '2027 new market'; }
      if (globalChip) globalChip.hidden = true;
      marketChip.hidden = false;
      marketChip.className = 'status cap-market-status status--' + kind;
      marketChip.textContent = label;
    }

    function buildMarketNote() {
      if (!capMarketNote) return;
      if (state.market === 'all') {
        capMarketNote.hidden = true;
        capMarketNote.textContent = '';
        return;
      }
      var groups = { live: [], pilot: [], build: [], next: [] };
      capCards.forEach(function (card) {
        if (!hasMarket(card, 'data-markets', state.market)) return;
        var name = card.getAttribute('data-product-name') || 'Capability';
        if (hasMarket(card, 'data-live-markets', state.market)) groups.live.push(name);
        else if (hasMarket(card, 'data-pilot-markets', state.market)) groups.pilot.push(name);
        else if (hasMarket(card, 'data-build-markets', state.market)) groups.build.push(name);
        else if (hasMarket(card, 'data-new-markets', state.market)) groups.next.push(name);
      });
      var parts = [];
      if (groups.live.length) parts.push('live — ' + groups.live.join(', '));
      if (groups.pilot.length) parts.push('piloting — ' + groups.pilot.join(', '));
      if (groups.build.length) parts.push('in build — ' + groups.build.join(', '));
      if (groups.next.length) parts.push('2027 new markets — ' + groups.next.join(', '));
      capMarketNote.textContent = 'In ' + state.market + ': ' + (parts.length ? parts.join('; ') : 'no product is mapped in this snapshot') + '.';
      capMarketNote.hidden = false;
    }

    function applyFilters() {
      var query = state.q.trim().toLowerCase();
      var terms = query ? query.split(/\s+/) : [];
      var shown = 0;
      var matchesBase = function (card) {
        return state.domain === 'all' || card.getAttribute('data-domain') === state.domain;
      };
      var baseQuery = function (card) {
        if (!matchesBase(card)) return false;
        if (!terms.length) return true;
        var haystack = (card.getAttribute('data-search') || '').toLowerCase();
        return terms.every(function (term) { return termMatches(haystack, term); });
      };

      capCards.forEach(function (card) {
        var matchesMarket = state.market === 'all' || (card.getAttribute('data-markets') || '').split(' ').indexOf(state.market) !== -1;
        var matchesStage;
        if (state.stage === 'all') {
          matchesStage = true;
        } else if (state.market === 'all') {
          matchesStage = card.getAttribute('data-stage') === state.stage;
        } else if (state.stage === 'live') {
          matchesStage = hasMarket(card, 'data-live-markets', state.market) || hasMarket(card, 'data-pilot-markets', state.market);
        } else {
          matchesStage = hasMarket(card, 'data-build-markets', state.market);
        }
        var matchesDomain = matchesBase(card);
        var haystack = (card.getAttribute('data-search') || '').toLowerCase();
        var matchesQuery = terms.every(function (term) { return termMatches(haystack, term); });
        var visible = matchesStage && matchesMarket && matchesDomain && matchesQuery;
        card.hidden = !visible;
        if (visible) shown += 1;
        setMarketStatus(card);
      });

      buildMarketNote();

      if (capCount) {
        capCount.textContent = shown + ' of ' + capCards.length + ' products';
      }
      var filtersActive = state.stage !== 'all' || state.market !== 'all' || state.domain !== 'all' || state.q.trim() !== '';
      if (capEmpty) capEmpty.hidden = shown !== 0;
      if (capHelp) capHelp.hidden = filtersActive || shown === 0;
      if (capEmpty) {
        var emptyTitle = capEmpty.querySelector('h3');
        var emptyText = capEmpty.querySelector('p');
        var marketEmpty = state.market !== 'all' && (state.stage === 'live' || state.stage === 'building') && shown === 0;
        var activeDomainButton = filterButtons.filter(function (btn) {
          return btn.getAttribute('data-filter-group') === 'domain' && btn.getAttribute('aria-pressed') === 'true';
        })[0];
        var activeDomainLabel = activeDomainButton ? activeDomainButton.innerText.trim().replace(/\s+/g, ' ') : state.domain;
        var stageText = state.stage === 'live' ? 'live or piloting ' : (state.stage === 'building' ? 'building ' : '');
        var whereText = state.market !== 'all' ? ' in ' + state.market : '';
        if (emptyTitle) {
          if (query) {
            emptyTitle.textContent = 'No product matches that decision wording yet.';
          } else if (state.domain !== 'all') {
            emptyTitle.textContent = 'No ' + stageText + activeDomainLabel + ' product' + whereText + ' matches these filters yet.';
          } else if (marketEmpty && state.stage === 'live') {
            emptyTitle.textContent = 'No live or piloting product in ' + state.market + ' yet.';
          } else if (marketEmpty && state.stage === 'building') {
            emptyTitle.textContent = 'Nothing is in build for ' + state.market + ' in this snapshot.';
          } else {
            emptyTitle.textContent = 'No product matches those filters yet.';
          }
        }
        if (emptyText) {
          if (query) {
            emptyText.textContent = 'Try a broader phrase like “truck utilisation”, a market filter, or reset. If the decision is new, tell the portfolio team.';
          } else if (state.domain !== 'all') {
            var clearParts = ['the ' + activeDomainLabel + ' tab'];
            if (state.stage !== 'all') clearParts.push('Stage');
            emptyText.textContent = 'Clear ' + clearParts.join(' and ') + ' to see what is mapped' + (state.market !== 'all' ? ' to ' + state.market : '') + ', or reset the filters. If the decision is new, the portfolio team can scope it with you.';
          } else if (marketEmpty) {
            emptyText.textContent = 'Clear Stage to see every product mapped to ' + state.market + ', or reset the filters. The market note lists what is mapped. If the decision is new, the portfolio team can scope it with you.';
          } else {
            emptyText.textContent = 'Try another market or reset the filters. If the decision is new, the portfolio team can scope it with you.';
          }
        }
      }

      if (window.history && window.history.replaceState) {
        var next = new URLSearchParams();
        ['stage', 'market', 'domain'].forEach(function (key) {
          if (state[key] !== 'all') next.set(key, state[key]);
        });
        if (state.q.trim()) next.set('q', state.q.trim());
        var queryString = next.toString();
        var hash = window.location.hash || '';
        try {
          window.history.replaceState(null, '', window.location.pathname + (queryString ? '?' + queryString : '') + hash);
        } catch (err) { /* file:// preview can refuse state changes */ }
      }
    }

    filterButtons.forEach(function (btn) {
      var group = btn.getAttribute('data-filter-group');
      var value = btn.getAttribute('data-filter-value');
      btn.setAttribute('aria-pressed', String(state[group] === value));
      btn.addEventListener('click', function () {
        state[group] = value;
        filterButtons.forEach(function (other) {
          if (other.getAttribute('data-filter-group') === group) {
            other.setAttribute('aria-pressed', String(other === btn));
          }
        });
        applyFilters();
      });
    });

    if (capSearch) {
      capSearch.value = state.q;
      capSearch.addEventListener('input', function () {
        state.q = capSearch.value;
        applyFilters();
      });
    }

    if (resetButton) {
      resetButton.addEventListener('click', function () {
        state = { stage: 'all', market: 'all', domain: 'all', q: '' };
        if (capSearch) capSearch.value = '';
        filterButtons.forEach(function (btn) {
          btn.setAttribute('aria-pressed', String(btn.getAttribute('data-filter-value') === 'all'));
        });
        applyFilters();
      });
    }

    if (capSearch && capSearch.form && capSearch.form.hasAttribute('data-keep-filters')) {
      capSearch.form.addEventListener('submit', function (event) {
        event.preventDefault();
        state.q = capSearch.value;
        applyFilters();
        capSearch.focus();
      });
    }

    applyFilters();
  }

  /* ---------- global search overlay ---------- */
  var searchLayer = doc.getElementById('searchLayer');
  if (searchLayer) {
    var searchInput = doc.getElementById('searchInput');
    var searchResults = doc.getElementById('searchResults');
    var searchHint = doc.getElementById('searchHint');
    var searchDialog = searchLayer.querySelector('.search-dialog');
    var openers = Array.prototype.slice.call(doc.querySelectorAll('[data-search-open]'));
    var closers = Array.prototype.slice.call(searchLayer.querySelectorAll('[data-search-close]'));
    var quickChips = Array.prototype.slice.call(searchLayer.querySelectorAll('[data-search-q]'));
    var searchData = window.RPH_SEARCH || [];
    var lastFocused = null;
    var activeResult = -1;

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, function (character) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character];
      });
    }

    function highlight(value, terms) {
      var safe = escapeHtml(value);
      if (!terms.length) return safe;
      var escapedTerms = terms.map(function (term) {
        return term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }).filter(Boolean);
      if (!escapedTerms.length) return safe;
      try {
        return safe.replace(new RegExp('(' + escapedTerms.join('|') + ')', 'gi'), '<mark>$1</mark>');
      } catch (err) {
        return safe;
      }
    }

    function scoreItem(item, query, terms) {
      var title = (item.title || '').toLowerCase();
      var desc = (item.desc || '').toLowerCase();
      var tags = (item.tags || '').toLowerCase();
      var score = 0;
      if (title === query) score += 40;
      if (title.indexOf(query) === 0) score += 18;
      if (title.indexOf(query) !== -1) score += 22;
      if (desc.indexOf(query) !== -1) score += 7;
      if (tags.indexOf(query) !== -1) score += 10;
      terms.forEach(function (term) {
        if (termMatches(title, term)) score += 8;
        if (termMatches(desc, term)) score += 3;
        if (termMatches(tags, term)) score += 5;
      });
      return score;
    }

    function renderResults(query) {
      if (!searchInput || !searchResults) return;
      query = query.trim();
      activeResult = -1;

      if (!query) {
        searchHint.hidden = false;
        searchResults.innerHTML = '';
        return;
      }

      searchHint.hidden = true;
      var normalized = query.toLowerCase();
      var terms = normalized.split(/\s+/).filter(Boolean);
      var allMatches = searchData.map(function (item) {
        return { item: item, score: scoreItem(item, normalized, terms) };
      }).filter(function (entry) {
        return terms.every(function (term) {
          var haystack = (entry.item.title + ' ' + (entry.item.desc || '') + ' ' + (entry.item.tags || '')).toLowerCase();
          return termMatches(haystack, term);
        });
      }).sort(function (a, b) {
        return b.score - a.score || (a.item.type || '').localeCompare(b.item.type || '');
      });
      var matches = allMatches.slice(0, 10);

      if (!matches.length) {
        searchResults.innerHTML = '<p class="search-empty">No matches for <strong>' + escapeHtml(query) + '</strong>. Try a decision phrase like “trucks not full”, a market filter, or <a href="' + root + 'products.html">browse the products</a>. You can also <a href="' + root + 'team.html#owners">tell the portfolio team</a> the market, decision and constraint.</p>';
        return;
      }

      var countText = matches.length === allMatches.length
        ? allMatches.length + ' result' + (allMatches.length === 1 ? '' : 's')
        : matches.length + ' of ' + allMatches.length + ' results';
      var html = '<p class="search-results-count">' + countText + '</p>';
      matches.forEach(function (entry) {
        var item = entry.item;
        var href = root + item.url;
        html += '<a class="search-result" href="' + escapeHtml(href) + '">' +
          '<span class="search-result__icon" aria-hidden="true">' + escapeHtml(item.abbr || '·') + '</span>' +
          '<span class="search-result__main"><span class="search-result__type">' + escapeHtml(item.type || 'Page') + '</span>' +
          '<span class="search-result__title">' + highlight(item.title, terms) + '</span>' +
          (item.desc ? '<span class="search-result__desc">' + highlight(item.desc, terms) + '</span>' : '') +
          '</span><span class="search-result__arrow" aria-hidden="true">→</span></a>';
      });
      searchResults.innerHTML = html;
    }

    function setActiveResult(index) {
      var results = Array.prototype.slice.call(searchResults.querySelectorAll('.search-result'));
      if (!results.length) return;
      if (index < 0) index = results.length - 1;
      if (index >= results.length) index = 0;
      results.forEach(function (result, resultIndex) {
        result.classList.toggle('is-active', resultIndex === index);
      });
      activeResult = index;
      results[index].scrollIntoView({ block: 'nearest' });
    }

    function openSearch() {
      lastFocused = doc.activeElement;
      closeMobileNav();
      searchLayer.hidden = false;
      doc.body.classList.add('search-open');
      if (searchInput) {
        searchInput.value = '';
        renderResults('');
        window.setTimeout(function () { searchInput.focus(); }, 20);
      }
    }

    function closeSearch() {
      if (searchLayer.hidden) return;
      searchLayer.hidden = true;
      doc.body.classList.remove('search-open');
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    openers.forEach(function (opener) {
      opener.addEventListener('click', openSearch);
    });
    closers.forEach(function (closer) {
      closer.addEventListener('click', closeSearch);
    });

    quickChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        if (!searchInput) return;
        searchInput.value = chip.getAttribute('data-search-q') || '';
        renderResults(searchInput.value);
        searchInput.focus();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderResults(searchInput.value);
      });
      searchInput.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          setActiveResult(activeResult + 1);
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          setActiveResult(activeResult - 1);
        } else if (event.key === 'Enter') {
          var links = searchResults.querySelectorAll('.search-result');
          var target = activeResult > -1 ? links[activeResult] : links[0];
          if (target) {
            event.preventDefault();
            window.location.href = target.getAttribute('href');
          }
        }
      });
    }

    doc.addEventListener('keydown', function (event) {
      var target = event.target;
      var typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (searchLayer.hidden) openSearch(); else closeSearch();
        return;
      }
      if (event.key === '/' && !typing && searchLayer.hidden) {
        event.preventDefault();
        openSearch();
        return;
      }
      if (event.key === 'Escape') {
        if (!searchLayer.hidden) {
          closeSearch();
        } else {
          closeMobileNav();
        }
      }
      if (event.key === 'Tab' && !searchLayer.hidden && searchDialog) {
        var focusable = searchDialog.querySelectorAll('input, button, a[href]');
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && doc.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && doc.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }
})();
