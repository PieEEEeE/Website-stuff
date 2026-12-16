/* ==========================================================================
   MekongRide — Minimalist Interactive Presentation Engine
   Full-viewport slide navigation (inspired by qwlp/present) +
   Live synchronized Tree, Queue, Stack, Twist & MekongRideDemo.java demos
   ========================================================================== */

(() => {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightJavaSyntax(rawLine) {
    const escaped = escapeHtml(rawLine);
    const tokenRegex =
      /(\/\/.*$)|(&quot;[^&]*?&quot;)|\b(static|class|void|if|else|for|while|return|new|boolean|double|int|try|catch)\b|\b(AreaNode|List|ArrayList|Queue|LinkedList|Stack|String|EmptyStackException|System)\b|\b(\d+(?:\.\d+)?)\b/g;

    return escaped.replace(tokenRegex, (match, cmt, str, kw, type, num) => {
      if (cmt) return `<span class="tok-cmt">${cmt}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (type) return `<span class="tok-type">${type}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return match;
    });
  }

  /* ==========================================================================
     Synchronized Java Snippets & Slide-Over Code Drawer
     ========================================================================== */

  const JAVA_SNIPPETS = {
    tree: {
      title: 'MekongRideDemo.java — Job A (Tree)',
      lines: [
        { ln: 19, text: 'static class AreaNode {' },
        { ln: 20, text: '    String name;' },
        { ln: 21, text: '    double fare;' },
        { ln: 22, text: '    List<AreaNode> children = new ArrayList<>();' },
        { ln: 33, text: '    void addChild(AreaNode c) {' },
        { ln: 34, text: '        if (c != null) children.add(c);' },
        { ln: 37, text: '    }' },
        { ln: 38, text: '}' },
        { ln: 104, text: 'static AreaNode findDistrictOfCommune(AreaNode city, String communeName) {' },
        { ln: 105, text: '    if (city == null || communeName == null || communeName.isBlank()) {' },
        { ln: 106, text: '        return null;' },
        { ln: 107, text: '    }' },
        { ln: 108, text: '    for (AreaNode district : city.children) {' },
        { ln: 109, text: '        for (AreaNode commune : district.children) {' },
        { ln: 110, text: '            if (commune.name.equalsIgnoreCase(communeName.trim())) {' },
        { ln: 111, text: '                return district;' },
        { ln: 112, text: '            }' },
        { ln: 113, text: '        }' },
        { ln: 114, text: '    }' },
        { ln: 115, text: '    return null;' },
        { ln: 116, text: '}' }
      ]
    },
    queue: {
      title: 'MekongRideDemo.java — Job B (Queue)',
      lines: [
        { ln: 131, text: 'static void demoJobB() {' },
        { ln: 134, text: '    Queue<String> requestQueue = new LinkedList<>();' },
        { ln: 137, text: '    String[] initialRequests = {"R1", "R2", "R3", "R4"};' },
        { ln: 138, text: '    for (String req : initialRequests) {' },
        { ln: 139, text: '        requestQueue.offer(req); // enqueue rear O(1)' },
        { ln: 140, text: '    }' },
        { ln: 144, text: '    String[] availableDrivers = {"D1", "D2"};' },
        { ln: 145, text: '    for (String driver : availableDrivers) {' },
        { ln: 146, text: '        if (!requestQueue.isEmpty()) {' },
        { ln: 147, text: '            String matchedRequest = requestQueue.poll(); // front O(1)' },
        { ln: 148, text: '            System.out.println("Matched " + matchedRequest + " to " + driver);' },
        { ln: 149, text: '        }' },
        { ln: 150, text: '    }' },
        { ln: 154, text: '    requestQueue.offer("R5"); // joins back (3rd)' },
        { ln: 156, text: '}' },
        { ln: 158, text: 'static boolean addRideRequest(Queue<String> queue, String request) {' },
        { ln: 159, text: '    if (queue == null || request == null || request.isBlank()) {' },
        { ln: 160, text: '        return false;' },
        { ln: 161, text: '    }' },
        { ln: 162, text: '    return queue.offer(request.trim());' },
        { ln: 163, text: '}' }
      ]
    },
    stack: {
      title: 'MekongRideDemo.java — Job C (Stack)',
      lines: [
        { ln: 166, text: 'static void demoJobC() {' },
        { ln: 169, text: '    Stack<String> refusedParcels = new Stack<>();' },
        { ln: 172, text: '    String[] stops = {"A", "B", "C", "D"};' },
        { ln: 173, text: '    boolean[] refused = {false, true, false, true};' },
        { ln: 176, text: '    for (int i = 0; i < stops.length; i++) {' },
        { ln: 177, text: '        if (refused[i]) {' },
        { ln: 178, text: '            refusedParcels.push(stops[i]); // push O(1)' },
        { ln: 180, text: '        } else {' },
        { ln: 181, text: '            System.out.println("  Stop " + stops[i] + ": delivered");' },
        { ln: 182, text: '        }' },
        { ln: 183, text: '    }' },
        { ln: 189, text: '    while (!refusedParcels.isEmpty()) {' },
        { ln: 190, text: '        String stop = refusedParcels.pop(); // LIFO O(1)' },
        { ln: 191, text: '        System.out.println("  Returning parcel to stop " + stop);' },
        { ln: 192, text: '    }' },
        { ln: 193, text: '}' },
        { ln: 236, text: 'try { emptyStack.pop(); }' },
        { ln: 238, text: 'catch (EmptyStackException e) { /* safe guard */ }' }
      ]
    },
    twist: {
      title: 'MekongRideDemo.java — The Twist',
      lines: [
        { ln: 196, text: 'static void demoTwist() {' },
        { ln: 199, text: '    // Waiting list after Job B is [R3, R4, R5]' },
        { ln: 200, text: '    List<String> arrayWaitingList = new ArrayList<>(List.of("R3", "R4", "R5"));' },
        { ln: 201, text: '    LinkedList<String> linkedWaitingList = new LinkedList<>(List.of("R3", "R4", "R5"));' },
        { ln: 203, text: '    // ArrayList: O(n) find + O(n) shift left' },
        { ln: 204, text: '    arrayWaitingList.remove("R4");' },
        { ln: 207, text: '    // LinkedList: O(n) find + O(1) unlink (0 shifts)' },
        { ln: 208, text: '    linkedWaitingList.remove("R4");' },
        { ln: 210, text: '}' },
        { ln: 243, text: '// Edge case: non-existent rider returns false' },
        { ln: 244, text: 'boolean removedMissing = waitingList.remove("R99"); // false' }
      ]
    }
  };

  const SLIDE_CODE_MAP = { 2: 'tree', 3: 'queue', 4: 'stack', 5: 'twist' };
  const drawerLogs = { tree: [], queue: [], stack: [], twist: [] };
  let activeDrawerKey = 'tree';

  const codeDrawer = $('#code-drawer');
  const drawerTitle = $('#drawer-title');
  const drawerCode = $('#drawer-code');
  const drawerLog = $('#drawer-log');

  function loadDrawerContext(key) {
    if (!JAVA_SNIPPETS[key]) return;
    activeDrawerKey = key;
    const spec = JAVA_SNIPPETS[key];
    drawerTitle.textContent = spec.title;
    drawerCode.innerHTML = spec.lines
      .map(
        ({ ln, text }) =>
          `<div class="code-line" data-ln="${ln}"><span class="ln">${ln}</span><span>${highlightJavaSyntax(text)}</span></div>`
      )
      .join('');
    drawerLog.textContent = drawerLogs[key].join('\n') + (drawerLogs[key].length ? '\n' : '');
    drawerLog.scrollTop = drawerLog.scrollHeight;
  }

  function toggleDrawer(force, key) {
    if (key) loadDrawerContext(key);
    const open = typeof force === 'boolean' ? force : !codeDrawer.classList.contains('open');
    codeDrawer.classList.toggle('open', open);
    codeDrawer.setAttribute('aria-hidden', String(!open));
    $$('[data-toggle-code]').forEach((b) => {
      b.classList.toggle('on', open && b.dataset.toggleCode === activeDrawerKey);
    });
  }

  function highlightLines(key, nums, variant = 'hl') {
    if (activeDrawerKey !== key) return;
    const set = new Set(nums);
    let first = null;
    drawerCode.querySelectorAll('.code-line').forEach((row) => {
      row.classList.remove('hl', 'hl-ok', 'hl-warn');
      if (set.has(Number(row.dataset.ln))) {
        row.classList.add(variant);
        if (!first) first = row;
      }
    });
    if (first) first.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function logTo(key, line) {
    if (!drawerLogs[key]) return;
    drawerLogs[key].push(line);
    if (drawerLogs[key].length > 80) drawerLogs[key].shift();
    if (activeDrawerKey === key) {
      drawerLog.textContent = drawerLogs[key].join('\n') + '\n';
      drawerLog.scrollTop = drawerLog.scrollHeight;
    }
  }

  $$('[data-toggle-code]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.toggleCode;
      if (codeDrawer.classList.contains('open') && activeDrawerKey === k) {
        toggleDrawer(false);
      } else {
        toggleDrawer(true, k);
      }
    });
  });

  $('#btn-drawer-close').addEventListener('click', () => toggleDrawer(false));
  $('#btn-drawer-clear').addEventListener('click', () => {
    drawerLogs[activeDrawerKey] = [];
    drawerLog.textContent = '';
  });

  /* ==========================================================================
     Slide Deck Navigation & Jump Menu (Exact qwlp/present UX)
     ========================================================================== */

  const slideEls = $$('.slide');
  const counterEl = $('#counter');
  const barEl = $('#bar');
  const hintEl = $('#hint');
  const menuBackdrop = $('#menu-backdrop');
  const menuList = $('#menu-list');

  function slideFromHash() {
    const m = location.hash.match(/^#slide-(\d+)$/);
    return m ? Math.max(0, Math.min(slideEls.length - 1, Number(m[1]) - 1)) : 0;
  }

  let currentSlide = slideFromHash();

  function buildJumpMenu() {
    menuList.innerHTML = slideEls
      .map((el, i) => {
        const title = el.dataset.title || `Slide ${i + 1}`;
        const tag = el.dataset.tag || '';
        return `<button type="button" class="menu-item" data-jump="${i}"><span class="menu-num">${i + 1}</span><span>${escapeHtml(title)}</span><span class="menu-tag">${escapeHtml(tag)}</span></button>`;
      })
      .join('');

    menuList.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu(false);
        goToSlide(Number(btn.dataset.jump));
      });
    });
  }

  function updateMenuCurrent() {
    menuList.querySelectorAll('.menu-item').forEach((btn, i) => {
      btn.classList.toggle('current', i === currentSlide);
    });
  }

  function toggleMenu(force) {
    const open = typeof force === 'boolean' ? force : !menuBackdrop.classList.contains('open');
    menuBackdrop.classList.toggle('open', open);
    menuBackdrop.setAttribute('aria-hidden', String(!open));
    if (open) updateMenuCurrent();
  }

  function goToSlide(idx) {
    if (idx < 0 || idx >= slideEls.length) return;
    currentSlide = idx;
    slideEls.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    counterEl.textContent = `${currentSlide + 1} / ${slideEls.length}`;
    barEl.style.width = `${((currentSlide + 1) / slideEls.length) * 100}%`;
    history.replaceState(null, '', `#slide-${currentSlide + 1}`);
    updateMenuCurrent();

    const codeKey = SLIDE_CODE_MAP[currentSlide];
    if (codeKey) {
      loadDrawerContext(codeKey);
      if (codeDrawer.classList.contains('open')) {
        $$('[data-toggle-code]').forEach((b) => b.classList.toggle('on', b.dataset.toggleCode === codeKey));
      }
    } else if (codeDrawer.classList.contains('open')) {
      toggleDrawer(false);
    }
  }

  $('#btn-prev').addEventListener('click', () => goToSlide(currentSlide - 1));
  $('#btn-next').addEventListener('click', () => goToSlide(currentSlide + 1));
  counterEl.addEventListener('click', () => toggleMenu());
  menuBackdrop.addEventListener('click', (e) => {
    if (e.target === menuBackdrop) toggleMenu(false);
  });

  $$('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => goToSlide(Number(btn.dataset.goto)));
  });

  window.addEventListener('hashchange', () => {
    const idx = slideFromHash();
    if (idx !== currentSlide) goToSlide(idx);
  });

  // Touch swipe navigation
  let touchX = 0;
  window.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  window.addEventListener('touchend', (e) => {
    if (menuBackdrop.classList.contains('open') || codeDrawer.classList.contains('open')) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 55) goToSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1);
  }, { passive: true });

  setTimeout(() => hintEl.classList.add('hidden'), 5000);

  /* ==========================================================================
     SLIDE 2: TASK 1 — STRUCTURE MATCH
     ========================================================================== */

  const MATCH_JOBS = [
    {
      id: 'A',
      kicker: 'Job A · Zone Fares',
      title: 'City → District → Commune',
      slide: 2,
      cta: 'Explore Tree →',
      opts: {
        tree: {
          ok: true,
          head: '✓ Tree — Hierarchical Fit',
          body: 'Models nested parent → child subdivisions so any commune maps cleanly to its parent district fare.',
          mini: 'City → District 2 ($3.00) → Commune 3 (2 steps)'
        },
        queue: {
          ok: false,
          head: '✕ Queue — Linear Only',
          body: 'Strictly linear FIFO line cannot represent multi-level geographic ownership.',
          mini: '[City ← D1 ← C1 ← C2...] — parent mapping lost'
        },
        stack: {
          ok: false,
          head: '✕ Stack — Linear Only',
          body: 'Top-only LIFO access cannot model nested districts and communes.',
          mini: 'Must pop unrelated items just to reach Commune 3'
        }
      }
    },
    {
      id: 'B',
      kicker: 'Job B · Heavy Rain Dispatch',
      title: 'Fair Ride Matching',
      slide: 3,
      cta: 'Explore Queue →',
      opts: {
        tree: {
          ok: false,
          head: '✕ Tree — Unneeded Overhead',
          body: 'A flat waiting line of passengers only needs arrival order, not branching hierarchy.',
          mini: 'Extra pointer complexity for simple arrival order'
        },
        queue: {
          ok: true,
          head: '✓ Queue (FIFO) — Fair Fit',
          body: 'First In, First Out gives the next free driver to the earliest waiting passenger in O(1).',
          mini: 'D1 ← R1, D2 ← R2 · Waiting: [R3, R4, R5]'
        },
        stack: {
          ok: false,
          head: '✕ Stack (LIFO) — Unfair',
          body: 'Serves newest riders first — R1 waited longest in heavy rain and gets served last!',
          mini: 'D1 ← R4, D2 ← R3 — early rider R1 stranded'
        }
      }
    },
    {
      id: 'C',
      kicker: 'Job C · Delivery Backtrack',
      title: 'Refused Parcel Returns',
      slide: 4,
      cta: 'Explore Stack →',
      opts: {
        tree: {
          ok: false,
          head: '✕ Tree — Unneeded Branching',
          body: 'Stops A → B → C → D follow a single route; branching adds no value.',
          mini: 'Route reversal is sequential, not hierarchical'
        },
        queue: {
          ok: false,
          head: '✕ Queue — Wrong Direction',
          body: 'Returns in forward order (B then D), forcing the driver to pass D and double back.',
          mini: 'From Stop D: going to B first wastes distance'
        },
        stack: {
          ok: true,
          head: '✓ Stack (LIFO) — Reverse Fit',
          body: 'Last In, First Out naturally reverses the outbound route: last refused is returned first.',
          mini: 'Push B, Push D → Pop D first, then Pop B'
        }
      }
    }
  ];

  const matchSel = { A: 'tree', B: 'queue', C: 'stack' };

  function renderMatch() {
    const grid = $('#match-grid');
    grid.innerHTML = MATCH_JOBS.map((job) => {
      const sel = matchSel[job.id];
      const info = job.opts[sel];
      const segs = ['tree', 'queue', 'stack']
        .map((k) => {
          const cls = sel === k ? (job.opts[k].ok ? 'sel-ok' : 'sel-bad') : '';
          return `<button type="button" class="${cls}" data-mj="${job.id}" data-ms="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`;
        })
        .join('');
      return `
        <article class="match-tile">
          <div>
            <div class="match-kicker">${job.kicker}</div>
            <h3 class="match-title">${job.title}</h3>
          </div>
          <div class="match-seg">${segs}</div>
          <div class="match-result ${info.ok ? '' : 'bad'}">
            <div class="match-result-head">${info.head}</div>
            <div>${info.body}</div>
            <div class="match-mini">${escapeHtml(info.mini)}</div>
          </div>
          <button type="button" class="match-open" data-goto-slide="${job.slide}">${job.cta}</button>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-mj]').forEach((b) => {
      b.addEventListener('click', () => {
        matchSel[b.dataset.mj] = b.dataset.ms;
        renderMatch();
      });
    });
    grid.querySelectorAll('[data-goto-slide]').forEach((b) => {
      b.addEventListener('click', () => goToSlide(Number(b.dataset.gotoSlide)));
    });
  }

  /* ==========================================================================
     SLIDE 3: JOB A — SERVICE AREA TREE (Borderless Flat Parchment SVG)
     ========================================================================== */

  let treeData = null;
  let treeBusy = false;
  const treeNodeState = new Map();
  const treeEdgeState = new Map();

  function defaultTree() {
    return {
      id: 'city',
      name: 'City',
      fare: 0,
      children: [
        {
          id: 'd1',
          name: 'District 1',
          fare: 2.0,
          children: [
            { id: 'c1', name: 'Commune 1' },
            { id: 'c2', name: 'Commune 2' }
          ]
        },
        {
          id: 'd2',
          name: 'District 2',
          fare: 3.0,
          children: [
            { id: 'c3', name: 'Commune 3' },
            { id: 'c4', name: 'Commune 4' }
          ]
        },
        {
          id: 'd3',
          name: 'District 3',
          fare: 4.0,
          children: [
            { id: 'c5', name: 'Commune 5' },
            { id: 'c6', name: 'Commune 6' }
          ]
        }
      ]
    };
  }

  function syncDistrictSelect() {
    $('#tree-parent-select').innerHTML = treeData.children
      .map((d) => `<option value="${d.id}">${escapeHtml(d.name)} ($${d.fare.toFixed(2)})</option>`)
      .join('');
  }

  function setCaption(barId, textId, msg, tone = '') {
    const bar = $(`#${barId}`);
    bar.className = 'caption-bar' + (tone ? ` ${tone}` : '');
    $(`#${textId}`).textContent = msg;
  }

  function renderTreeSvg() {
    const svg = $('#tree-svg');
    const districts = treeData.children;
    const totalLeaves = Math.max(1, districts.reduce((a, d) => a + Math.max(1, d.children.length), 0));

    const padX = 36;
    const W = Math.max(820, padX * 2 + totalLeaves * 124);
    const H = 310;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const usableW = W - padX * 2;
    const cityPos = { x: W / 2, y: 40 };
    const districtY = 148;
    const communeY = 262;

    const coords = new Map();
    coords.set('city', cityPos);

    let cursor = 0;
    const slotW = usableW / totalLeaves;

    districts.forEach((d) => {
      const cnt = Math.max(1, d.children.length);
      const sx = padX + cursor * slotW;
      coords.set(d.id, { x: sx + (cnt * slotW) / 2, y: districtY });
      d.children.forEach((c, idx) => {
        coords.set(c.id, { x: sx + (idx + 0.5) * slotW, y: communeY });
      });
      cursor += cnt;
    });

    const edges = [];
    const nodes = [];

    const addEdge = (aId, bId, oy1, oy2) => {
      const a = coords.get(aId);
      const b = coords.get(bId);
      const st = treeEdgeState.get(`${aId}->${bId}`) || '';
      const midY = (a.y + oy1 + (b.y - oy2)) / 2;
      edges.push(`<path class="tree-edge ${st}" d="M ${a.x} ${a.y + oy1} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y - oy2}" />`);
    };

    districts.forEach((d) => {
      addEdge('city', d.id, 22, 26);
      d.children.forEach((c) => addEdge(d.id, c.id, 26, 21));
    });

    // City Root (Flat borderless tile)
    const rootFill = treeNodeState.get('city') === 'path' ? '#076678' : '#3C3836';
    nodes.push(`
      <g class="tree-node">
        <rect x="${cityPos.x - 66}" y="${cityPos.y - 22}" width="132" height="44" rx="5" fill="${rootFill}" />
        <text x="${cityPos.x}" y="${cityPos.y + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="#FBF1C7" font-family="EB Garamond, Georgia, serif">City</text>
      </g>
    `);

    // Districts & Communes (Flat borderless Gruvbox tiles)
    districts.forEach((d) => {
      const p = coords.get(d.id);
      const st = treeNodeState.get(d.id) || '';
      const fill = st === 'found' ? '#076678' : st === 'visiting' ? '#D5C4A1' : '#EBDBB2';
      const titleCol = st === 'found' ? '#FBF1C7' : '#3C3836';
      const fareCol = st === 'found' ? '#D5E2DE' : '#076678';

      nodes.push(`
        <g class="tree-node ${st === 'miss' ? 'miss' : ''}">
          <rect x="${p.x - 82}" y="${p.y - 26}" width="164" height="52" rx="5" fill="${fill}" />
          <text x="${p.x}" y="${p.y - 4}" text-anchor="middle" font-size="16" font-weight="700" fill="${titleCol}" font-family="EB Garamond, Georgia, serif">${escapeHtml(d.name)}</text>
          <text x="${p.x}" y="${p.y + 15}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${fareCol}" font-family="JetBrains Mono, monospace">Zone Fare: $${d.fare.toFixed(2)}</text>
        </g>
      `);

      d.children.forEach((c) => {
        const cp = coords.get(c.id);
        const cst = treeNodeState.get(c.id) || '';
        const bw = Math.min(112, Math.max(92, slotW - 14));
        const cf = cst === 'found' ? '#076678' : cst === 'visiting' ? '#D5C4A1' : '#EBDBB2';
        const ct = cst === 'found' ? '#FBF1C7' : '#3C3836';

        nodes.push(`
          <g class="tree-node ${cst === 'miss' ? 'miss' : ''}" data-commune="${escapeHtml(c.name)}">
            <rect x="${cp.x - bw / 2}" y="${cp.y - 21}" width="${bw}" height="42" rx="5" fill="${cf}" />
            <text x="${cp.x}" y="${cp.y + 5}" text-anchor="middle" font-size="14.5" font-weight="600" fill="${ct}" font-family="EB Garamond, Georgia, serif">${escapeHtml(c.name)}</text>
          </g>
        `);
      });
    });

    svg.innerHTML = edges.join('') + nodes.join('');

    svg.querySelectorAll('[data-commune]').forEach((g) => {
      g.addEventListener('click', () => {
        const name = g.getAttribute('data-commune');
        $('#tree-search-input').value = name;
        runTreeLookup(name);
      });
    });
  }

  async function runTreeLookup(raw) {
    if (treeBusy) return;
    treeBusy = true;
    treeNodeState.clear();
    treeEdgeState.clear();
    renderTreeSvg();

    const isNull = raw === null || raw === '__NULL__';
    logTo('tree', `Looking up: ${isNull ? 'null' : `"${raw}"`}`);
    highlightLines('tree', [104, 105], 'hl');
    await sleep(240);

    if (isNull || String(raw).trim() === '') {
      highlightLines('tree', [105, 106], 'hl-warn');
      logTo('tree', 'Result: Rejected safely (null returned)');
      setCaption('tree-caption', 'tree-status-text', `Rejected ${isNull ? 'null' : 'blank'} input safely via isBlank() guard → returns null.`, 'alert');
      $('#tree-metrics').textContent = 'scanned 0 · guard triggered';
      treeBusy = false;
      return;
    }

    const q = String(raw).trim();
    let scanned = 0;
    let foundD = null;
    let foundC = null;

    treeNodeState.set('city', 'path');
    renderTreeSvg();

    outer: for (const d of treeData.children) {
      highlightLines('tree', [108], 'hl');
      treeNodeState.set(d.id, 'visiting');
      treeEdgeState.set(`city->${d.id}`, 'visiting');
      renderTreeSvg();
      setCaption('tree-caption', 'tree-status-text', `Scanning ${d.name} ($${d.fare.toFixed(2)})...`);
      await sleep(320);

      for (const c of d.children) {
        scanned++;
        highlightLines('tree', [109, 110], 'hl');
        treeNodeState.set(c.id, 'visiting');
        treeEdgeState.set(`${d.id}->${c.id}`, 'visiting');
        renderTreeSvg();
        $('#tree-metrics').textContent = `h = 2 · scanned ${scanned}`;
        await sleep(280);

        if (c.name.toLowerCase() === q.toLowerCase()) {
          foundD = d;
          foundC = c;
          treeNodeState.set(d.id, 'found');
          treeNodeState.set(c.id, 'found');
          treeEdgeState.set(`city->${d.id}`, 'found');
          treeEdgeState.set(`${d.id}->${c.id}`, 'found');
          renderTreeSvg();
          highlightLines('tree', [110, 111], 'hl-ok');
          break outer;
        } else {
          treeNodeState.set(c.id, 'miss');
          treeEdgeState.delete(`${d.id}->${c.id}`);
          renderTreeSvg();
        }
      }

      if (!foundD) {
        treeNodeState.set(d.id, 'miss');
        treeEdgeState.delete(`city->${d.id}`);
        renderTreeSvg();
      }
    }

    if (foundD && foundC) {
      logTo('tree', `Path: City -> ${foundD.name} -> ${foundC.name} (2 steps)`);
      logTo('tree', `Result: ${foundC.name} belongs to ${foundD.name} (Zone Fare: $${foundD.fare.toFixed(2)})`);
      setCaption(
        'tree-caption',
        'tree-status-text',
        `Path: City → ${foundD.name} → ${foundC.name} (2 steps) · Zone Fare: $${foundD.fare.toFixed(2)}`,
        'accent'
      );
      $('#tree-metrics').textContent = `h = 2 · scanned ${scanned}`;
    } else {
      highlightLines('tree', [115], 'hl-warn');
      logTo('tree', `Result: ${q} was not found (null returned safely).`);
      setCaption(
        'tree-caption',
        'tree-status-text',
        `"${q}" not found after scanning all ${scanned} communes (O(n) worst case) → null returned safely.`,
        'alert'
      );
      $('#tree-metrics').textContent = `O(n) full scan · ${scanned} checked`;
    }

    treeBusy = false;
  }

  function resetTree() {
    if (treeBusy) return;
    treeData = defaultTree();
    treeNodeState.clear();
    treeEdgeState.clear();
    syncDistrictSelect();
    renderTreeSvg();
    $('#tree-search-input').value = 'Commune 3';
    setCaption('tree-caption', 'tree-status-text', '2 steps from City to any commune — press Run Test 3 or click a commune node.');
    $('#tree-metrics').textContent = 'h = 2 · scanned 0';
  }

  function initTree() {
    treeData = defaultTree();
    syncDistrictSelect();
    renderTreeSvg();
    logTo('tree', '=== JOB A: Service Area Tree ===');

    $('#btn-tree-lookup').addEventListener('click', () => runTreeLookup($('#tree-search-input').value));
    $('#tree-search-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runTreeLookup($('#tree-search-input').value);
    });
    $('#btn-tree-test3').addEventListener('click', () => {
      $('#tree-search-input').value = 'Commune 3';
      runTreeLookup('Commune 3');
    });
    $('#btn-tree-reset').addEventListener('click', resetTree);

    $$('[data-tree-query]').forEach((b) => {
      b.addEventListener('click', () => {
        const q = b.dataset.treeQuery;
        $('#tree-search-input').value = q === '__NULL__' ? '' : q;
        runTreeLookup(q === '__NULL__' ? null : q);
      });
    });

    $('#btn-tree-add-child').addEventListener('click', () => {
      if (treeBusy) return;
      const name = $('#tree-new-commune').value.trim();
      if (!name) return;
      const dist = treeData.children.find((d) => d.id === $('#tree-parent-select').value);
      if (!dist || dist.children.length >= 4) return;
      const node = { id: 'c_' + Date.now(), name };
      dist.children.push(node);
      treeNodeState.clear();
      treeEdgeState.clear();
      treeNodeState.set(node.id, 'found');
      renderTreeSvg();
      highlightLines('tree', [33, 34], 'hl-ok');
      logTo('tree', `${dist.name}.addChild("${name}") -> O(1)`);
      setCaption('tree-caption', 'tree-status-text', `Added "${name}" to ${dist.name} ($${dist.fare.toFixed(2)}) via addChild() in O(1).`, 'accent');
      $('#tree-new-commune').value = '';
    });
  }

  /* ==========================================================================
     SLIDE 4: JOB B — RIDE REQUEST QUEUE (FIFO)
     ========================================================================== */

  let qItems = ['R1', 'R2', 'R3', 'R4'];
  let qMatched = [];
  let qStep = 1;
  let nextRider = 6;
  let nextDriver = 1;
  let qBusy = false;

  function renderQueue(peek = false) {
    $('#queue-size-badge').textContent = `size: ${qItems.length}`;
    const track = $('#queue-track');
    if (qItems.length === 0) {
      track.innerHTML = `<span style="font-family: var(--font-mono); font-size: 13px; color: var(--dim); margin: 0 auto;">[ ] empty queue — poll() returns null safely</span>`;
    } else {
      track.innerHTML = qItems
        .map((id, i) => {
          const pos = i === 0 ? '1st · front' : i === 1 ? '2nd' : i === 2 ? '3rd' : `${i + 1}th`;
          const cls = `q-tile ${i === 0 ? 'front' : ''} ${i === 0 && peek ? 'peeking' : ''}`;
          const arrow = i < qItems.length - 1 ? `<span class="q-arrow">&larr;</span>` : '';
          return `<div class="${cls}"><div class="q-tile-id">${escapeHtml(id)}</div><div class="q-tile-pos">${pos}</div></div>${arrow}`;
        })
        .join('');
    }

    const matchedEl = $('#queue-matched');
    if (qMatched.length === 0) {
      matchedEl.innerHTML = `<span class="matched-label">Matched drivers: none yet</span>`;
    } else {
      matchedEl.innerHTML =
        `<span class="matched-label">Matched:</span>` +
        qMatched.map((m) => `<span class="matched-pill">${escapeHtml(m.d)} &larr; ${escapeHtml(m.r)}</span>`).join('');
    }

    $$('#queue-stepper .step-btn').forEach((b) => {
      const s = Number(b.dataset.qstep);
      b.classList.toggle('active', s === qStep);
      b.classList.toggle('done', s < qStep);
    });
  }

  async function runQueueStep(step) {
    if (qBusy) return;
    qBusy = true;

    if (step === 1) {
      qItems = [];
      qMatched = [];
      nextDriver = 1;
      qStep = 1;
      highlightLines('queue', [137, 138, 139], 'hl');
      for (const r of ['R1', 'R2', 'R3', 'R4']) {
        qItems.push(r);
        renderQueue();
        await sleep(220);
      }
      logTo('queue', 'Initial requests arrive -> Queue: [R1, R2, R3, R4]');
      setCaption('queue-caption', 'queue-status-text', 'Step 1: R1, R2, R3, R4 enqueued at rear via offer() in O(1).', 'accent');
    } else if (step === 2) {
      if (qStep < 1) {
        qItems = ['R1', 'R2', 'R3', 'R4'];
        qMatched = [];
        nextDriver = 1;
      }
      highlightLines('queue', [144, 145, 146, 147, 148], 'hl-ok');
      for (const d of ['D1', 'D2']) {
        if (qItems.length) {
          const r = qItems.shift();
          qMatched.push({ d, r });
          nextDriver = d === 'D1' ? 2 : 3;
          qStep = 2;
          renderQueue();
          logTo('queue', `Matched ${r} to driver ${d}`);
          await sleep(320);
        }
      }
      logTo('queue', `Remaining queue: [${qItems.join(', ')}]`);
      setCaption('queue-caption', 'queue-status-text', 'Step 2: D1 & D2 dequeued R1 & R2 from front via poll() — earliest riders served first.', 'accent');
    } else {
      if (qStep < 2) {
        qItems = ['R3', 'R4'];
        qMatched = [{ d: 'D1', r: 'R1' }, { d: 'D2', r: 'R2' }];
        nextDriver = 3;
      }
      highlightLines('queue', [154], 'hl-ok');
      qItems.push('R5');
      qStep = 3;
      renderQueue();
      logTo('queue', `R5 arrives -> Queue: [${qItems.join(', ')}] (R5 is 3rd)`);
      setCaption('queue-caption', 'queue-status-text', 'Answer (Test 1): Matched R1 (D1) & R2 (D2) · Waiting: R3 (1st), R4 (2nd), R5 (3rd).', 'accent');
    }

    qBusy = false;
  }

  async function playTest1() {
    if (qBusy) return;
    drawerLogs.queue = ['=== JOB B: Ride Request Queue (FIFO) ==='];
    await runQueueStep(1);
    await sleep(360);
    await runQueueStep(2);
    await sleep(360);
    await runQueueStep(3);
  }

  function resetQueue() {
    if (qBusy) return;
    qItems = [];
    qMatched = [];
    qStep = 0;
    nextRider = 6;
    nextDriver = 1;
    renderQueue();
    setCaption('queue-caption', 'queue-status-text', 'Queue cleared. Press Play Test 1 or click steps 1 → 2 → 3.');
  }

  function initQueue() {
    logTo('queue', '=== JOB B: Ride Request Queue (FIFO) ===');
    renderQueue();

    $('#btn-queue-play-test1').addEventListener('click', playTest1);
    $('#btn-queue-reset').addEventListener('click', resetQueue);
    $$('#queue-stepper .step-btn').forEach((b) => {
      b.addEventListener('click', () => runQueueStep(Number(b.dataset.qstep)));
    });

    $('#btn-queue-offer').addEventListener('click', () => {
      if (qBusy) return;
      const input = $('#queue-custom-input');
      const val = input.value === '' ? `R${nextRider++}` : input.value;
      if (!val.trim()) {
        highlightLines('queue', [158, 159, 160], 'hl-warn');
        logTo('queue', '[Job B] Add blank request -> accepted? false');
        setCaption('queue-caption', 'queue-status-text', 'Blank request rejected safely by addRideRequest() (isBlank() check).', 'alert');
        return;
      }
      qItems.push(val.trim());
      renderQueue();
      highlightLines('queue', [162], 'hl-ok');
      logTo('queue', `offer("${val.trim()}") -> [${qItems.join(', ')}]`);
      setCaption('queue-caption', 'queue-status-text', `Enqueued "${val.trim()}" at rear in O(1) — #${qItems.length} in line.`, 'accent');
      input.value = '';
    });

    $('#btn-queue-poll').addEventListener('click', () => {
      if (qBusy) return;
      const d = `D${nextDriver++}`;
      if (!qItems.length) {
        highlightLines('queue', [146], 'hl-warn');
        logTo('queue', `[Job B] Driver ${d} free on empty queue -> poll() returned null (no crash)`);
        setCaption('queue-caption', 'queue-status-text', `Driver ${d} called poll() on empty queue → returned null safely (no crash).`, 'alert');
        return;
      }
      const r = qItems.shift();
      qMatched.push({ d, r });
      renderQueue();
      highlightLines('queue', [147, 148], 'hl-ok');
      logTo('queue', `Matched ${r} to driver ${d}`);
      setCaption('queue-caption', 'queue-status-text', `Matched front passenger ${r} to driver ${d} via poll() in O(1).`, 'accent');
    });

    $('#btn-queue-peek').addEventListener('click', async () => {
      if (qBusy || !qItems.length) return;
      renderQueue(true);
      logTo('queue', `peek() -> "${qItems[0]}"`);
      setCaption('queue-caption', 'queue-status-text', `peek() inspected front passenger "${qItems[0]}" in O(1) without removing.`);
      await sleep(650);
      renderQueue(false);
    });

    $('#btn-queue-empty-poll').addEventListener('click', () => {
      if (qBusy) return;
      qItems = [];
      qStep = 0;
      renderQueue();
      highlightLines('queue', [146, 147], 'hl-warn');
      logTo('queue', '[Job B] Driver D3 free on empty queue -> No waiting requests (no crash)');
      setCaption('queue-caption', 'queue-status-text', 'Edge case: emptyQueue.poll() returns null safely instead of throwing an exception.', 'alert');
    });

    $('#btn-queue-blank').addEventListener('click', () => {
      if (qBusy) return;
      highlightLines('queue', [158, 159, 160], 'hl-warn');
      logTo('queue', `[Job B] Add null/blank request -> accepted? false | Queue: [${qItems.join(', ')}]`);
      setCaption('queue-caption', 'queue-status-text', 'Edge case: addRideRequest(queue, "  ") rejected via isBlank() — queue untouched.', 'alert');
    });
  }

  /* ==========================================================================
     SLIDE 5: JOB C — REFUSED PARCEL STACK (LIFO)
     ========================================================================== */

  let sStops = [];
  let sCursor = 0;
  let sStack = [];
  let sReturned = [];
  let sPhase = 'ready';
  let sActive = null;
  let sBusy = false;

  const defaultStops = () => [
    { stop: 'A', refused: false, visited: false, returned: false },
    { stop: 'B', refused: true, visited: false, returned: false },
    { stop: 'C', refused: false, visited: false, returned: false },
    { stop: 'D', refused: true, visited: false, returned: false }
  ];

  function renderStack(peek = false) {
    const phaseLabel = { ready: 'Ready', out: 'Outbound', ret: 'Returning', done: 'Complete' };
    $('#stack-phase-badge').textContent = phaseLabel[sPhase] || 'Ready';

    const stopsEl = $('#stack-stops');
    stopsEl.innerHTML = sStops
      .map((item, idx) => {
        let cls = 'stop-tile';
        if (sPhase === 'out' && sActive === item.stop) cls += ' active-out';
        if (sPhase === 'ret' && sActive === item.stop) cls += ' active-ret';
        if (item.returned) cls += ' done-ret';

        let note = item.refused ? 'will push()' : 'will deliver';
        if (item.returned) note = 'returned via pop() ✓';
        else if (item.visited) note = item.refused ? 'pushed to stack' : 'delivered ✓';

        return `
          <div class="${cls}">
            <div>
              <span class="stop-id">Stop ${escapeHtml(item.stop)}</span>
              <span class="stop-note">${note}</span>
            </div>
            <button type="button" class="stop-state-btn ${item.refused ? 'refused' : ''}" data-sidx="${idx}" ${sPhase !== 'ready' ? 'disabled' : ''}>
              ${item.refused ? 'Refused' : 'Delivered'}
            </button>
          </div>
        `;
      })
      .join('');

    stopsEl.querySelectorAll('[data-sidx]').forEach((b) => {
      b.addEventListener('click', () => {
        const i = Number(b.dataset.sidx);
        sStops[i].refused = !sStops[i].refused;
        renderStack();
      });
    });

    const well = $('#stack-well');
    if (sStack.length === 0) {
      well.innerHTML = `<span style="margin: auto; font-family: var(--font-mono); font-size: 12.5px; color: var(--dim);">[ empty ]</span>`;
    } else {
      well.innerHTML = sStack
        .map((val, i) => {
          const isTop = i === sStack.length - 1;
          const style = isTop && peek ? 'transform: translateY(-4px);' : '';
          return `<div class="stack-item ${isTop ? 'top' : ''}" style="${style}"><span>Parcel ${escapeHtml(val)}</span><span>${isTop ? 'TOP' : i === 0 ? 'BOTTOM' : ''}</span></div>`;
        })
        .join('');
    }

    $('#stack-return-trail').textContent = sReturned.length
      ? `Return order: ${sReturned.map((x) => `Stop ${x}`).join(' → ')}`
      : 'Return order: —';
    $('#stack-metrics').textContent = `size ${sStack.length} · returned ${sReturned.length}`;
  }

  function resetStack(stops = defaultStops(), quiet = false) {
    sStops = stops;
    sCursor = 0;
    sStack = [];
    sReturned = [];
    sPhase = 'ready';
    sActive = null;
    renderStack();
    if (!quiet) {
      setCaption('stack-caption', 'stack-status-text', 'Test Data 2: Stops B and D refused → LIFO pops D first, then B.');
    }
  }

  function stepOutbound() {
    if (sCursor >= sStops.length) return false;
    sPhase = 'out';
    const cur = sStops[sCursor++];
    cur.visited = true;
    sActive = cur.stop;

    if (cur.refused) {
      sStack.push(cur.stop);
      highlightLines('stack', [176, 177, 178], 'hl-warn');
      logTo('stack', `  Stop ${cur.stop}: Parcel REFUSED -> pushed to stack`);
      setCaption('stack-caption', 'stack-status-text', `Stop ${cur.stop} refused → push("${cur.stop}") onto top of stack in O(1).`, 'alert');
    } else {
      highlightLines('stack', [176, 180, 181], 'hl-ok');
      logTo('stack', `  Stop ${cur.stop}: Parcel delivered`);
      setCaption('stack-caption', 'stack-status-text', `Stop ${cur.stop} delivered cleanly — stack unchanged.`);
    }

    if (sCursor === sStops.length) {
      logTo('stack', `Stack (bottom -> top): [${sStack.join(', ')}]`);
      if (sStack.length === 0) {
        sPhase = 'done';
        logTo('stack', '[Job C] All parcels delivered (stack empty) -> No return stops needed');
        setCaption('stack-caption', 'stack-status-text', 'All parcels delivered! Stack is empty → 0 return stops needed.', 'accent');
      }
    }
    renderStack();
    return true;
  }

  function stepReturnPop() {
    if (sStack.length === 0) {
      sPhase = 'done';
      sActive = null;
      highlightLines('stack', [189], 'hl-warn');
      setCaption('stack-caption', 'stack-status-text', 'Stack is empty — !isEmpty() stops safely without EmptyStackException.');
      renderStack();
      return false;
    }
    sPhase = 'ret';
    const stop = sStack.pop();
    sReturned.push(stop);
    sActive = stop;
    const match = sStops.find((x) => x.stop === stop);
    if (match) match.returned = true;

    highlightLines('stack', [189, 190, 191], 'hl-ok');
    logTo('stack', `  Returning refused parcel to stop ${stop}`);

    if (sStack.length === 0) {
      sPhase = 'done';
      setCaption('stack-caption', 'stack-status-text', `Answer (Test 2): Return order is ${sReturned.join(', then ')} — LIFO reversed the route.`, 'accent');
    } else {
      setCaption('stack-caption', 'stack-status-text', `pop() returned Stop ${stop} in O(1). Next on top: Stop ${sStack[sStack.length - 1]}.`, 'accent');
    }
    renderStack();
    return true;
  }

  async function playTest2() {
    if (sBusy) return;
    sBusy = true;
    drawerLogs.stack = ['=== JOB C: Refused Parcel Stack (LIFO) ===', 'Outbound delivery route:'];

    const cfg = sPhase === 'ready'
      ? sStops.map((x) => ({ ...x, visited: false, returned: false }))
      : defaultStops();
    resetStack(cfg, true);

    while (sCursor < sStops.length) {
      stepOutbound();
      await sleep(460);
    }

    if (sStack.length > 0) {
      logTo('stack', 'Return route (reverse order):');
      await sleep(360);
      while (sStack.length > 0) {
        stepReturnPop();
        await sleep(500);
      }
    }

    sBusy = false;
  }

  function initStack() {
    logTo('stack', '=== JOB C: Refused Parcel Stack (LIFO) ===');
    resetStack(defaultStops(), true);

    $('#btn-stack-play-test2').addEventListener('click', playTest2);
    $('#btn-stack-step-out').addEventListener('click', () => { if (!sBusy) stepOutbound(); });
    $('#btn-stack-pop').addEventListener('click', () => { if (!sBusy) stepReturnPop(); });
    $('#btn-stack-peek').addEventListener('click', async () => {
      if (sBusy || !sStack.length) return;
      renderStack(true);
      logTo('stack', `peek() -> "${sStack[sStack.length - 1]}"`);
      setCaption('stack-caption', 'stack-status-text', `peek() shows top parcel "${sStack[sStack.length - 1]}" in O(1) without popping.`);
      await sleep(650);
      renderStack(false);
    });
    $('#btn-stack-reset').addEventListener('click', () => { if (!sBusy) resetStack(); });
    $('#btn-stack-all-delivered').addEventListener('click', () => {
      if (sBusy) return;
      resetStack(defaultStops().map((x) => ({ ...x, refused: false })), true);
      playTest2();
    });
    $('#btn-stack-unsafe-pop').addEventListener('click', () => {
      if (sBusy) return;
      sStack = [];
      sPhase = 'done';
      renderStack();
      highlightLines('stack', [236, 238], 'hl-warn');
      logTo('stack', '[Job C] Unsafe pop() on empty stack caught -> EmptyStackException prevented crash');
      setCaption('stack-caption', 'stack-status-text', 'Caught EmptyStackException safely with try/catch — always check !isEmpty() first.', 'alert');
    });
  }

  /* ==========================================================================
     SLIDE 6: THE TWIST — MIDDLE CANCELLATION
     ========================================================================== */

  let twList = ['R3', 'R4', 'R5'];
  let twBusy = false;

  function syncTwistSelect() {
    const sel = $('#twist-target-select');
    sel.innerHTML = twList
      .map((r) => `<option value="${escapeHtml(r)}" ${r === 'R4' ? 'selected' : ''}>Cancel ${escapeHtml(r)}</option>`)
      .join('');
    $('#btn-twist-run').textContent = twList.length ? `▶ Cancel ${sel.value}` : '▶ Cancel';
  }

  function renderTwistArray(slots, states = {}) {
    const el = $('#twist-array-slots');
    if (!slots.length) {
      el.innerHTML = `<span style="font-family: var(--font-mono); font-size: 13px; color: var(--dim);">[ ] empty list</span>`;
      return;
    }
    el.innerHTML = slots
      .map((v, i) => {
        const st = states[i] || '';
        const tag = st === 'gap' ? 'gap' : st === 'shift' ? '← shift' : st === 'cancel' ? 'cancel' : '';
        return `<div class="arr-slot ${st}"><div class="arr-idx">[${i}]</div><div class="arr-val">${v === null ? '—' : escapeHtml(v)}</div><div class="arr-tag">${tag}</div></div>`;
      })
      .join('');
  }

  function renderTwistLinked(nodes, states = {}, rewiredIdx = -1) {
    const el = $('#twist-linked-nodes');
    if (!nodes.length) {
      el.innerHTML = `<span style="font-family: var(--font-mono); font-size: 13px; color: var(--dim);">HEAD → NULL</span>`;
      return;
    }
    const out = [`<span class="ll-link">HEAD &rarr;</span>`];
    nodes.forEach((v, i) => {
      const st = states[i] || '';
      out.push(`<div class="ll-box ${st}"><span class="ll-val">${escapeHtml(v)}</span><span class="ll-ptr">${i < nodes.length - 1 ? 'next' : 'null'}</span></div>`);
      if (i < nodes.length - 1) {
        out.push(i === rewiredIdx ? `<span class="ll-link rewired">rewired O(1) &rarr;</span>` : `<span class="ll-link">&#8644;</span>`);
      }
    });
    out.push(`<span class="ll-link">&rarr; NULL</span>`);
    el.innerHTML = out.join('');
  }

  function resetTwist(list = ['R3', 'R4', 'R5']) {
    twList = [...list];
    syncTwistSelect();
    renderTwistArray(twList);
    renderTwistLinked(twList);
    $('#metric-arr-find').textContent = '0';
    $('#metric-arr-shift').textContent = '0';
    $('#metric-ll-find').textContent = '0';
    $('#metric-ll-shift').textContent = '0';
    $('#metric-ll-rewire').textContent = '0';
    setCaption('twist-caption', 'twist-status-text', 'Both search in O(n), but Linked List unlinks in O(1) with zero shifting — and with a HashMap of nodes, cancellation is O(1) total.');
  }

  async function animateTwist(target) {
    if (twBusy) return;
    twBusy = true;

    const mapOn = $('#twist-hashmap-toggle').checked;
    const arr = [...twList];
    const ll = [...twList];
    const idx = arr.indexOf(target);

    if (idx === -1) {
      highlightLines('twist', [243, 244], 'hl-warn');
      logTo('twist', `[Twist] Cancel '${target}' (not in list) -> removed? false | List unchanged: [${arr.join(', ')}]`);
      setCaption('twist-caption', 'twist-status-text', `Edge case: "${target}" not in waiting list → remove() returned false safely.`, 'alert');
      twBusy = false;
      return;
    }

    for (let i = 0; i <= idx; i++) {
      $('#metric-arr-find').textContent = String(i + 1);
      $('#metric-ll-find').textContent = mapOn ? '1' : String(i + 1);
      renderTwistArray(arr, { [i]: i === idx ? 'cancel' : 'scan' });
      renderTwistLinked(ll, mapOn ? { [idx]: 'hit' } : { [i]: i === idx ? 'unlink' : 'scan' });
      await sleep(340);
    }

    // LinkedList O(1) unlink
    highlightLines('twist', [207, 208], 'hl-ok');
    renderTwistLinked(ll, { [idx]: 'unlink' });
    await sleep(320);
    const llAfter = ll.filter((_, i) => i !== idx);
    const rewires = idx > 0 && idx < ll.length - 1 ? 2 : 1;
    $('#metric-ll-rewire').textContent = String(rewires);
    $('#metric-ll-shift').textContent = '0';
    renderTwistLinked(llAfter, {}, idx > 0 && idx < ll.length - 1 ? idx - 1 : -1);

    // ArrayList gap + shift left
    highlightLines('twist', [203, 204], 'hl-warn');
    const g = [...arr];
    g[idx] = null;
    renderTwistArray(g, { [idx]: 'gap' });
    await sleep(400);

    let shifts = 0;
    for (let j = idx + 1; j < g.length; j++) {
      renderTwistArray(g, { [j - 1]: 'gap', [j]: 'shift' });
      await sleep(320);
      g[j - 1] = g[j];
      g[j] = null;
      shifts++;
      $('#metric-arr-shift').textContent = String(shifts);
      renderTwistArray(g, { [j - 1]: 'shift', [j]: 'gap' });
      await sleep(240);
    }

    twList = arr.filter((_, i) => i !== idx);
    renderTwistArray(twList);
    syncTwistSelect();

    logTo('twist', `ArrayList after removing ${target}  (find O(n) + shift ${shifts} item(s) O(n)): [${twList.join(', ')}]`);
    logTo('twist', `LinkedList after removing ${target} (${mapOn ? 'HashMap O(1)' : 'find O(n)'} + unlink O(1), 0 shifts): [${llAfter.join(', ')}]`);

    setCaption(
      'twist-caption',
      'twist-status-text',
      mapOn
        ? `Removed ${target}: Array shifted ${shifts} item(s) left (O(n)); Linked List + HashMap jumped directly in 1 step and unlinked in O(1) — O(1) total.`
        : `Removed ${target}: Array shifted ${shifts} item(s) left (O(n)); Linked List rewired ${rewires} pointer(s) with 0 shifts (O(1) unlink).`,
      'accent'
    );

    twBusy = false;
  }

  function initTwist() {
    logTo('twist', '=== THE TWIST: Middle Cancellation (R4 Cancels) ===');
    resetTwist(['R3', 'R4', 'R5']);

    $('#twist-target-select').addEventListener('change', (e) => {
      $('#btn-twist-run').textContent = `▶ Cancel ${e.target.value}`;
    });
    $('#twist-hashmap-toggle').addEventListener('change', (e) => {
      const on = e.target.checked;
      $('#ll-lane-title').textContent = on ? 'Linked List + HashMap<ID, Node>' : 'Linked List';
      $('#ll-complexity-text').innerHTML = on
        ? 'Total: <strong class="good">O(1)</strong>'
        : 'Unlink: <strong class="good">O(1)</strong>';
    });
    $('#btn-twist-run').addEventListener('click', () => {
      const t = $('#twist-target-select').value;
      if (t) animateTwist(t);
    });
    $('#btn-twist-reset').addEventListener('click', () => { if (!twBusy) resetTwist(['R3', 'R4', 'R5']); });
    $('#btn-twist-rush').addEventListener('click', () => { if (!twBusy) resetTwist(['R3', 'R4', 'R5', 'R6', 'R7', 'R8']); });
    $('#btn-twist-missing').addEventListener('click', () => { if (!twBusy) animateTwist('R99'); });
  }

  /* ==========================================================================
     SLIDE 7 & 8: BIG O SCALE, NEGATIVE TESTS & FULL JAVA CONSOLE
     ========================================================================== */

  function renderScale(n) {
    $('#scale-readout').textContent = n.toLocaleString();
    const rows = [
      { label: 'Queue offer/poll & Stack push/pop', ops: 1, tag: 'O(1)', color: '#076678' },
      { label: 'Tree known path (City → Dist → Comm)', ops: 2, tag: 'O(h) = 2', color: '#7C6F64' },
      { label: 'Linked List + HashMap cancellation', ops: 1, tag: 'O(1)', color: '#076678' },
      { label: 'Tree unindexed scan / Array cancel', ops: n, tag: `O(n) = ${n.toLocaleString()}`, color: '#9D0006' }
    ];
    $('#scale-bars').innerHTML = rows
      .map((r) => {
        const w = Math.max(1.5, Math.min(100, (r.ops / n) * 100));
        return `
          <div class="scale-row">
            <span style="color: var(--fg);">${r.label}</span>
            <div class="scale-bar-bg"><div class="scale-bar-fill" style="width:${w}%; background:${r.color};"></div></div>
            <span style="font-family: var(--font-mono); font-size: 12px; font-weight: 600; text-align: right; color: ${r.color};">${r.tag}</span>
          </div>
        `;
      })
      .join('');
  }

  const NEGATIVE_TESTS = [
    { id: 1, tag: 'Job A', title: "Lookup 'Commune 99' (unknown)", out: "[Job A] Lookup 'Commune 99' -> Not found (handled safely)" },
    { id: 2, tag: 'Job A', title: 'Lookup null / blank "   "', out: '[Job A] Lookup null / blank -> Rejected safely (null returned)' },
    { id: 3, tag: 'Job B', title: 'Driver D3 free on empty queue', out: '[Job B] Driver D3 free on empty queue -> No waiting requests (no crash)' },
    { id: 4, tag: 'Job B', title: 'Add null / blank ride request', out: '[Job B] Add null/blank request -> accepted? false | Queue: []' },
    { id: 5, tag: 'Job C', title: 'All parcels delivered (stack empty)', out: '[Job C] All parcels delivered (stack empty) -> No return stops needed' },
    { id: 6, tag: 'Job C', title: 'Unsafe pop() caught safely', out: '[Job C] Unsafe pop() on empty stack caught -> EmptyStackException prevented crash' },
    { id: 7, tag: 'Twist', title: "Cancel 'R99' or 'R1' (not in list)", out: "[Twist] Cancel 'R99' or 'R1' (not in list) -> removed? false | List unchanged: [R3, R5]" },
    { id: 8, tag: 'Twist', title: 'Cancel from empty waiting list', out: '[Twist] Cancel from empty waiting list -> removed? false' }
  ];

  const MAIN_LINES = [
    '==========================================',
    '          MekongRide Java Demo            ',
    '==========================================',
    '',
    '=== JOB A: Service Area Tree (Zone Fare Lookup) ===',
    '- City',
    '  - District 1 (Fare: $2.00) -> Commune 1, Commune 2',
    '  - District 2 (Fare: $3.00) -> Commune 3, Commune 4',
    '  - District 3 (Fare: $4.00) -> Commune 5, Commune 6',
    'Looking up: Commune 3',
    'Path: City -> District 2 -> Commune 3 (2 steps)',
    'Result: Commune 3 belongs to District 2 (Zone Fare: $3.00)',
    '',
    '=== JOB B: Ride Request Queue (FIFO) ===',
    'Initial requests arrive -> Queue: [R1, R2, R3, R4]',
    'Matched R1 to driver D1',
    'Matched R2 to driver D2',
    'Remaining queue after matching: [R3, R4]',
    'R5 arrives -> Queue: [R3, R4, R5] (R5 is 3rd in the queue)',
    '',
    '=== JOB C: Refused Parcel Stack (LIFO) ===',
    'Outbound: Stop A delivered | Stop B REFUSED | Stop C delivered | Stop D REFUSED',
    'Stack of refused parcels (bottom -> top): [B, D]',
    'Return route: Returning refused parcel to stop D -> stop B',
    '',
    '=== THE TWIST: Middle Cancellation (R4 Cancels) ===',
    'ArrayList after removing R4  (find O(n) + shift O(n)): [R3, R5]',
    'LinkedList after removing R4 (find O(n) + unlink O(1)): [R3, R5]',
    '',
    '=== NEGATIVE TESTS (Edge Cases & Invalid Inputs) ===',
    ...NEGATIVE_TESTS.map((x) => x.out)
  ];

  const negPassed = new Set();

  function renderNegs() {
    const el = $('#neg-grid');
    el.innerHTML = NEGATIVE_TESTS.map((t) => {
      const ok = negPassed.has(t.id);
      return `
        <button type="button" class="neg-row ${ok ? 'pass' : ''}" data-neg="${t.id}">
          <span><span class="neg-tag">${t.tag}</span>${escapeHtml(t.title)}</span>
          <span class="neg-status">${ok ? '✓ pass' : 'run'}</span>
        </button>
      `;
    }).join('');

    el.querySelectorAll('[data-neg]').forEach((b) => {
      b.addEventListener('click', () => {
        const item = NEGATIVE_TESTS.find((x) => x.id === Number(b.dataset.neg));
        negPassed.add(item.id);
        renderNegs();
        const out = $('#log-main');
        out.textContent += item.out + '\n';
        out.scrollTop = out.scrollHeight;
      });
    });
  }

  let mainRunning = false;
  async function replayMain() {
    if (mainRunning) return;
    mainRunning = true;
    const out = $('#log-main');
    out.textContent = '';
    negPassed.clear();
    renderNegs();
    for (const line of MAIN_LINES) {
      out.textContent += line + '\n';
      out.scrollTop = out.scrollHeight;
      const m = NEGATIVE_TESTS.find((x) => x.out === line);
      if (m) {
        negPassed.add(m.id);
        renderNegs();
      }
      await sleep(30);
    }
    mainRunning = false;
  }

  function initFinalSlides() {
    renderScale(500);
    $('#scale-slider').addEventListener('input', (e) => renderScale(Number(e.target.value)));

    renderNegs();
    $('#log-main').textContent = MAIN_LINES.join('\n') + '\n';

    $('#btn-run-neg-all').addEventListener('click', async () => {
      const out = $('#log-main');
      out.textContent = '=== NEGATIVE TESTS (Edge Cases & Invalid Inputs) ===\n';
      negPassed.clear();
      renderNegs();
      for (const item of NEGATIVE_TESTS) {
        negPassed.add(item.id);
        renderNegs();
        out.textContent += item.out + '\n';
        out.scrollTop = out.scrollHeight;
        await sleep(120);
      }
    });

    $('#btn-console-run-main').addEventListener('click', replayMain);

    $('#btn-console-copy').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText($('#log-main').textContent || '');
        $('#btn-console-copy').textContent = 'Copied';
        setTimeout(() => ($('#btn-console-copy').textContent = 'Copy'), 1200);
      } catch {
        // ignore clipboard denial
      }
    });
  }

  /* ==========================================================================
     Keyboard Controls (Inspired by qwlp/present)
     ========================================================================== */

  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

    if (e.code === 'KeyG') {
      e.preventDefault();
      toggleMenu();
      return;
    }
    if (e.code === 'Escape') {
      if (menuBackdrop.classList.contains('open')) toggleMenu(false);
      else if (codeDrawer.classList.contains('open')) toggleDrawer(false);
      return;
    }
    if (menuBackdrop.classList.contains('open')) return;

    if (e.code === 'ArrowRight' || e.code === 'PageDown') {
      e.preventDefault();
      goToSlide(currentSlide + 1);
    } else if (e.code === 'ArrowLeft' || e.code === 'PageUp') {
      e.preventDefault();
      goToSlide(currentSlide - 1);
    } else if (e.code === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.code === 'End') {
      e.preventDefault();
      goToSlide(slideEls.length - 1);
    } else if (e.code === 'KeyC') {
      const key = SLIDE_CODE_MAP[currentSlide];
      if (key) {
        e.preventDefault();
        toggleDrawer(undefined, key);
      }
    } else if (e.code === 'KeyF') {
      e.preventDefault();
      if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
      else document.exitFullscreen().catch(() => {});
    } else if (e.code === 'Space') {
      e.preventDefault();
      if (currentSlide === 2) { $('#tree-search-input').value = 'Commune 3'; runTreeLookup('Commune 3'); }
      else if (currentSlide === 3) playTest1();
      else if (currentSlide === 4) playTest2();
      else if (currentSlide === 5) animateTwist($('#twist-target-select').value || 'R4');
      else if (currentSlide === 7) replayMain();
      else goToSlide(currentSlide + 1);
    } else if (e.code === 'KeyR') {
      if (currentSlide === 2) resetTree();
      else if (currentSlide === 3) resetQueue();
      else if (currentSlide === 4) resetStack();
      else if (currentSlide === 5) resetTwist(['R3', 'R4', 'R5']);
    }
  });

  /* ==========================================================================
     Bootstrap
     ========================================================================== */

  buildJumpMenu();
  renderMatch();
  initTree();
  initQueue();
  initStack();
  initTwist();
  initFinalSlides();
  loadDrawerContext('tree');
  goToSlide(currentSlide);
})();
