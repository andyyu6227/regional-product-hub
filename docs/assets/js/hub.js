/* Regional Product hub — v7 interactions.
   Two small things only:
   1. Home search: typeahead; click a product, or press Enter to open a single
      match / see all matches on Products.
   2. Products search: filter the product cards in place and keep ?q= in the URL.
*/
(function () {
  'use strict';

  var PRODUCTS = Array.isArray(window.RPH_PRODUCTS) ? window.RPH_PRODUCTS : [];

  var ARROW_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M5 12h14M13 6l6 6-6 6"></path></svg>';

  // ---- Matching -----------------------------------------------------------

  function normalize(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function wordsOf(text) {
    return normalize(text).split(/[^a-z0-9]+/).filter(Boolean);
  }

  function queryTokens(query) {
    return normalize(query).split(/[^a-z0-9]+/).filter(Boolean);
  }

  function canonical(text) {
    return normalize(text).replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  }

  var REGION_CODES = ['br', 'id', 'th', 'ph', 'my'];

  function productMatches(product, query) {
    var q = canonical(query);

    // A query that is exactly a saving claim, a phase or a module acts as a
    // precise filter. "Pilot" finds the Pilot product; "Line Haul" finds the
    // Line Haul module; "savings" finds products with a reported saving — not
    // the products that say "no savings claim yet".
    if (q === 'saving' || q === 'savings') return Boolean(product.savings);
    if (q.length >= 3) {
      var phaseHits = PHASE_LABELS.filter(function (label) {
        return label.indexOf(q) === 0;
      });
      if (phaseHits.length === 1) return canonical(product.phase) === phaseHits[0];
      var moduleHits = MODULE_LABELS.filter(function (label) {
        return label.indexOf(q) === 0;
      });
      if (moduleHits.length === 1) return canonical(product.module) === moduleHits[0];
    }

    // Otherwise every query token must match. Region codes (BR, ID, TH, PH, MY)
    // match the product's markets line; numeric tokens may be prefixes so
    // "6.35" finds "US$6.35M" and "0.32" finds "$0.32M"; other one- and
    // two-letter tokens must match a whole word; longer tokens may be prefixes.
    var tokens = queryTokens(query);
    if (!tokens.length) return true;
    var words = product._words;
    return tokens.every(function (token) {
      if (REGION_CODES.indexOf(token) !== -1) {
        return (product.regions || []).indexOf(token) !== -1;
      }
      if (/^[0-9]+$/.test(token)) {
        return words.some(function (word) {
          return word.indexOf(token) === 0;
        });
      }
      if (token.length <= 2) return words.indexOf(token) !== -1;
      return words.some(function (word) {
        return word.indexOf(token) === 0;
      });
    });
  }

  var PREPARED = PRODUCTS.map(function (product) {
    var copy = {};
    Object.keys(product).forEach(function (key) {
      copy[key] = product[key];
    });
    copy._words = wordsOf(product.text || '');
    return copy;
  });

  var PHASE_LABELS = [];
  var MODULE_LABELS = [];
  PREPARED.forEach(function (product) {
    var phase = canonical(product.phase);
    var module = canonical(product.module);
    if (PHASE_LABELS.indexOf(phase) === -1) PHASE_LABELS.push(phase);
    if (MODULE_LABELS.indexOf(module) === -1) MODULE_LABELS.push(module);
  });

  // ---- Home typeahead -----------------------------------------------------

  function initHomeSearch() {
    var wrap = document.querySelector('[data-search="home"]');
    if (!wrap) return;

    var form = wrap.querySelector('[data-search-form]');
    var input = wrap.querySelector('[data-search-input]');
    var drop = wrap.querySelector('[data-search-drop]');
    var results = [];
    var active = -1;

    function optionLinks() {
      return Array.prototype.slice.call(drop.querySelectorAll('a.suggest'));
    }

    function closeDrop() {
      drop.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      active = -1;
    }

    // Keep the dropdown inside the visible viewport, especially on phones
    // where the search sits low on the hero and a five-result list would run past
    // the bottom edge. The list scrolls inside the remaining space.
    function fitDrop() {
      if (drop.hidden) return;
      var rect = input.closest('.search').getBoundingClientRect();
      var room = window.innerHeight - rect.bottom - 16;
      drop.style.maxHeight = Math.max(140, Math.min(420, room)) + 'px';
    }

    function setActive(index) {
      var links = optionLinks();
      active = index;
      links.forEach(function (link, i) {
        var on = i === index;
        link.classList.toggle('is-active', on);
        link.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (index >= 0 && links[index]) {
        input.setAttribute('aria-activedescendant', links[index].id);
        links[index].scrollIntoView({ block: 'nearest' });
      } else {
        input.removeAttribute('aria-activedescendant');
      }
    }

    function render() {
      var query = input.value.trim();
      results = query ? PREPARED.filter(function (product) {
        return productMatches(product, query);
      }) : [];
      active = -1;
      drop.textContent = '';

      if (!query) {
        closeDrop();
        return;
      }

      if (!results.length) {
        var empty = document.createElement('div');
        empty.className = 'suggest suggest--empty';
        empty.textContent = 'No products match “' + query + '”. Try a product name or a problem.';
        drop.appendChild(empty);
      } else {
        results.forEach(function (product, index) {
          var link = document.createElement('a');
          link.className = 'suggest';
          link.id = 'home-suggest-' + index;
          link.href = product.url;
          link.setAttribute('role', 'option');
          link.setAttribute('aria-selected', 'false');

          var body = document.createElement('span');
          body.className = 'suggest__body';

          var name = document.createElement('span');
          name.className = 'suggest__name';
          name.textContent = product.name;

          var meta = document.createElement('span');
          meta.className = 'suggest__meta';
          meta.textContent = product.module + ' · ' + product.phase;

          body.appendChild(name);
          body.appendChild(meta);

          var arrow = document.createElement('span');
          arrow.className = 'suggest__arrow';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.innerHTML = ARROW_SVG;

          link.appendChild(body);
          link.appendChild(arrow);
          drop.appendChild(link);
        });
      }

      drop.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      fitDrop();
    }

    input.addEventListener('input', render);

    input.addEventListener('focus', function () {
      if (input.value.trim() && results.length) render();
    });

    input.addEventListener('keydown', function (event) {
      var links = optionLinks();

      if (event.key === 'ArrowDown') {
        if (drop.hidden) render();
        links = optionLinks();
        if (!links.length) return;
        event.preventDefault();
        setActive(active >= links.length - 1 ? 0 : active + 1);
        return;
      }

      if (event.key === 'ArrowUp') {
        if (drop.hidden) render();
        links = optionLinks();
        if (!links.length) return;
        event.preventDefault();
        setActive(active <= 0 ? links.length - 1 : active - 1);
        return;
      }

      if (event.key === 'Escape') {
        if (!drop.hidden) {
          event.preventDefault();
          closeDrop();
        }
        return;
      }

      if (event.key === 'Enter') {
        if (!drop.hidden && active >= 0 && links[active]) {
          event.preventDefault();
          window.location.href = links[active].href;
          return;
        }
        // Enter and the Search button do the same thing: open Products with the
        // query applied. A suggestion clicked or selected with the arrow keys
        // opens that product directly.
        if (!input.value.trim()) return;
        event.preventDefault();
        form.submit();
      }
    });

    wrap.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !drop.hidden) {
        event.preventDefault();
        input.focus();
        closeDrop(); // focus() re-renders; close after returning focus so Esc stays closed
      }
    });

    window.addEventListener('resize', fitDrop);
    window.addEventListener('scroll', fitDrop, { passive: true });

    // Keep focus in the input while a suggestion is clicked (the link still
    // navigates), so a focusout close cannot race the click.
    drop.addEventListener('mousedown', function (event) {
      if (event.target.closest('a.suggest')) event.preventDefault();
    });

    // Close when Tab moves focus out of the search area (including to browser chrome).
    wrap.addEventListener('focusout', function () {
      window.setTimeout(function () {
        if (!wrap.contains(document.activeElement)) closeDrop();
      }, 0);
    });

    document.addEventListener('click', function (event) {
      if (!wrap.contains(event.target)) closeDrop();
    });
  }

  // ---- Products filter (search + module tabs) -----------------------------

  function initProductFilter() {
    var wrap = document.querySelector('[data-search="products"]');
    if (!wrap) return;

    var form = wrap.querySelector('[data-search-form]');
    var input = wrap.querySelector('[data-search-input]');
    var clearButton = wrap.querySelector('[data-search-clear]');
    var root = document.querySelector('[data-products-root]');
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-product-id]'));
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-module-tab]'));
    var empty = document.querySelector('[data-empty]');
    var emptyText = document.querySelector('[data-empty-text]');
    var emptyClear = document.querySelector('[data-empty-clear]');
    var status = document.querySelector('[data-search-status]');

    var byId = {};
    PREPARED.forEach(function (product) {
      byId[product.id] = product;
    });

    var moduleNames = {};
    var moduleIds = tabs.map(function (tab) {
      var id = tab.getAttribute('data-module-tab');
      moduleNames[id] = (tab.querySelector('.catalogue-tab__label') || tab).textContent.trim();
      return id;
    });

    var params = new URLSearchParams(window.location.search);
    var currentModule = params.get('module') || 'all';
    if (moduleIds.indexOf(currentModule) === -1) currentModule = 'all';
    input.value = params.get('q') || '';

    function updateUrl(query, module) {
      var next = new URLSearchParams(window.location.search);
      if (query) next.set('q', query);
      else next.delete('q');
      if (module && module !== 'all') next.set('module', module);
      else next.delete('module');
      var qs = next.toString();
      var url = window.location.pathname + (qs ? '?' + qs : '') + window.location.hash;
      window.history.replaceState(null, '', url);
    }

    function apply(rawQuery, syncUrl) {
      var query = rawQuery.trim();
      var total = 0;

      cards.forEach(function (card) {
        var product = byId[card.getAttribute('data-product-id')];
        var inModule = currentModule === 'all' || card.getAttribute('data-module-id') === currentModule;
        var queryOk = !query || (product ? productMatches(product, query) : false);
        var show = inModule && queryOk;
        card.hidden = !show;
        if (show) total += 1;
      });

      tabs.forEach(function (tab) {
        var on = tab.getAttribute('data-module-tab') === currentModule;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      var noMatch = total === 0;
      if (empty) empty.hidden = !noMatch;
      if (emptyText) {
        emptyText.textContent = query
          ? 'No products match “' + query + '”.'
          : 'No products in this module yet.';
      }
      if (emptyClear) {
        emptyClear.textContent = query ? 'Clear search' : 'Show all products';
      }
      if (clearButton) clearButton.hidden = query.length === 0;

      if (status) {
        if (noMatch) {
          status.textContent = query
            ? 'No products match ' + query + '.'
            : 'No products in this module.';
        } else if (query) {
          status.textContent = total + (total === 1 ? ' product matches ' : ' products match ') + query + '.';
        } else if (currentModule !== 'all') {
          status.textContent = 'Showing ' + total + (total === 1 ? ' product' : ' products') + ' in ' + moduleNames[currentModule] + '.';
        } else {
          status.textContent = 'Showing all ' + total + ' products.';
        }
      }

      if (syncUrl) updateUrl(query, currentModule);
    }

    function clearSearch() {
      input.value = '';
      apply('', true);
      input.focus();
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        currentModule = tab.getAttribute('data-module-tab');
        apply(input.value, true);
      });
    });

    input.addEventListener('input', function () {
      apply(input.value, true);
    });

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && input.value) {
        event.preventDefault();
        clearSearch();
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      apply(input.value, true);
    });

    if (clearButton) clearButton.addEventListener('click', clearSearch);
    if (emptyClear) {
      emptyClear.addEventListener('click', function () {
        if (input.value.trim()) {
          clearSearch();
        } else {
          currentModule = 'all';
          input.value = '';
          apply('', true);
        }
      });
    }

    apply(input.value, false);

    // If the page opened on a module tab that is off-screen on a phone, bring
    // it into view inside the tab strip without scrolling the page.
    var active = tabs.filter(function (tab) {
      return tab.getAttribute('data-module-tab') === currentModule;
    })[0];
    if (active && active.scrollIntoView) {
      active.scrollIntoView({ block: 'nearest', inline: 'center' });
      window.scrollTo(0, 0);
    }
  }

  function init() {
    initHomeSearch();
    initProductFilter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
