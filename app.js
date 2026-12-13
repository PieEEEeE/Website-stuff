/* ==========================================================================
   MekongRide — Interactive Data Structures Visualizer
   Faithfully demonstrates MekongRideDemo.java & MekongRide_Presentation.pptx
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Utilities ---------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function getSpeedMultiplier() {
    const el = $('#sim-speed');
    return el ? parseFloat(el.value) || 1 : 1;
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, Math.round(ms * getSpeedMultiplier())));
  }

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

  function renderCodeBlock(containerId, lines) {
    const el = $(`#${containerId}`);
    if (!el) return;
    el.innerHTML = lines
      .map(
        ({ ln, text }) =>
          `<div class="code-line" data-ln="${ln}"><span class="ln">${ln}</span><span class="code-text">${highlightJavaSyntax(text)}</span></div>`
      )
      .join('');
  }

  function setActiveCodeLines(containerId, lineNumbers, variant = 'hl') {
    const container = $(`#${containerId}`);
    if (!container) return;
    container.querySelectorAll('.code-line').forEach((row) => {
      row.classList.remove('hl', 'hl-warn', 'hl-ok');
    });
    const set = new Set(lineNumbers);
    let firstEl = null;
    container.querySelectorAll('.code-line').forEach((row) => {
      if (set.has(Number(row.dataset.ln))) {
        row.classList.add(variant);
        if (!firstEl) firstEl = row;
      }
    });
    if (firstEl) {
      firstEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  function appendLog(logId, text, cls = '') {
    const el = $(`#log-${logId}`);
    if (!el) return;
    const span = document.createElement('span');
    if (cls) span.className = cls;
    span.textContent = text + '\n';
    el.appendChild(span);
    el.scrollTop = el.scrollHeight;
  }

  function clearLog(logId) {
    const el = $(`#log-${logId}`);
    if (el) el.innerHTML = '';
  }

  function setStatus(id, mainText, metaText = '', tone = '') {
    const box = $(`#${id}`);
    if (!box) return;
    box.className = 'status-callout' + (tone ? ` ${tone}` : '');
    const main = box.querySelector('.status-main');
    const meta = box.querySelector('.status-meta');
    if (main) main.textContent = mainText;
    if (meta && metaText !== null) meta.textContent = metaText;
  }

  /* ==========================================================================
     Synchronized Java Snippets (Exact line numbers from MekongRideDemo.java)
     ========================================================================== */

  const JAVA_SNIPPETS = {
    tree: [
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
    ],
    queue: [
      { ln: 131, text: 'static void demoJobB() {' },
      { ln: 134, text: '    Queue<String> requestQueue = new LinkedList<>();' },
      { ln: 137, text: '    String[] initialRequests = {"R1", "R2", "R3", "R4"};' },
      { ln: 138, text: '    for (String req : initialRequests) {' },
      { ln: 139, text: '        requestQueue.offer(req); // enqueue at rear O(1)' },
      { ln: 140, text: '    }' },
      { ln: 144, text: '    String[] availableDrivers = {"D1", "D2"};' },
      { ln: 145, text: '    for (String driver : availableDrivers) {' },
      { ln: 146, text: '        if (!requestQueue.isEmpty()) {' },
      { ln: 147, text: '            String matchedRequest = requestQueue.poll(); // front O(1)' },
      { ln: 148, text: '            System.out.println("Matched " + matchedRequest + " to " + driver);' },
      { ln: 149, text: '        }' },
      { ln: 150, text: '    }' },
      { ln: 154, text: '    requestQueue.offer("R5"); // joins back (3rd in queue)' },
      { ln: 156, text: '}' },
      { ln: 158, text: 'static boolean addRideRequest(Queue<String> queue, String request) {' },
      { ln: 159, text: '    if (queue == null || request == null || request.isBlank()) {' },
      { ln: 160, text: '        return false;' },
      { ln: 161, text: '    }' },
      { ln: 162, text: '    return queue.offer(request.trim());' },
      { ln: 163, text: '}' }
    ],
    stack: [
      { ln: 166, text: 'static void demoJobC() {' },
      { ln: 169, text: '    Stack<String> refusedParcels = new Stack<>();' },
      { ln: 172, text: '    String[] stops = {"A", "B", "C", "D"};' },
      { ln: 173, text: '    boolean[] refused = {false, true, false, true};' },
      { ln: 176, text: '    for (int i = 0; i < stops.length; i++) {' },
      { ln: 177, text: '        if (refused[i]) {' },
      { ln: 178, text: '            refusedParcels.push(stops[i]); // push to top O(1)' },
      { ln: 180, text: '        } else {' },
      { ln: 181, text: '            System.out.println("  Stop " + stops[i] + ": Parcel delivered");' },
      { ln: 182, text: '        }' },
      { ln: 183, text: '    }' },
      { ln: 189, text: '    while (!refusedParcels.isEmpty()) {' },
      { ln: 190, text: '        String stop = refusedParcels.pop(); // LIFO reverse order O(1)' },
      { ln: 191, text: '        System.out.println("  Returning refused parcel to stop " + stop);' },
      { ln: 192, text: '    }' },
      { ln: 193, text: '}' },
      { ln: 236, text: 'try { emptyStack.pop(); }' },
      { ln: 238, text: 'catch (EmptyStackException e) { /* prevented crash */ }' }
    ],
    twist: [
      { ln: 196, text: 'static void demoTwist() {' },
      { ln: 199, text: '    // Waiting list after Job B is [R3, R4, R5]' },
      { ln: 200, text: '    List<String> arrayWaitingList = new ArrayList<>(List.of("R3", "R4", "R5"));' },
      { ln: 201, text: '    LinkedList<String> linkedWaitingList = new LinkedList<>(List.of("R3", "R4", "R5"));' },
      { ln: 203, text: '    // ArrayList: O(n) to find R4 + O(n) to shift R5 left' },
      { ln: 204, text: '    arrayWaitingList.remove("R4");' },
      { ln: 207, text: '    // LinkedList: O(n) to find R4 + O(1) to unlink node (no shifting)' },
      { ln: 208, text: '    linkedWaitingList.remove("R4");' },
      { ln: 210, text: '}' },
      { ln: 243, text: '// Edge case: cancelling non-existent passenger returns false' },
      { ln: 244, text: 'boolean removedMissing = waitingList.remove("R99"); // false' }
    ]
  };

  /* ==========================================================================
     Tab Switching
     ========================================================================== */

  function switchTab(tabKey) {
    $$('.tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === tabKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    $$('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tabKey}`);
    });
  }

  $$('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  $$('[data-clear-log]').forEach((btn) => {
    btn.addEventListener('click', () => clearLog(btn.dataset.clearLog));
  });

  /* ==========================================================================
     TAB 1: TASK 1 — INTERACTIVE STRUCTURE MATCHER
     ========================================================================== */

  const MATCH_JOBS = [
    {
      id: 'jobA',
      label: 'Job A',
      title: 'City → District → Commune',
      subtitle: 'Zone-based fare lookup from any commune',
      best: 'tree',
      tab: 'tree',
      cta: 'Open Tree Visualizer',
      options: {
        tree: {
          good: true,
          headline: 'Best Fit — Tree (Hierarchical)',
          reason: 'Models nested parent → child subdivisions so any commune maps cleanly to its parent district fare.',
          mini: 'City → District 2 ($3.00) → Commune 3  (2 steps!)'
        },
        queue: {
          good: false,
          headline: 'Poor Fit — Queue (Strictly Linear)',
          reason: 'A queue is a flat FIFO line; it cannot express multi-level parent → child geographic ownership.',
          mini: '[City ← D1 ← C1 ← C2 ← D2 ← C3]  ✕ Hierarchy lost!'
        },
        stack: {
          good: false,
          headline: 'Poor Fit — Stack (Strictly Linear)',
          reason: 'A stack only accesses the top element and cannot model nested branches across districts and communes.',
          mini: 'TOP [C6, C5, D3, ...]  ✕ Must pop everything to find C3!'
        }
      }
    },
    {
      id: 'jobB',
      label: 'Job B',
      title: 'Fair Ride Matching',
      subtitle: 'Assign free tuk-tuk drivers in heavy rain',
      best: 'queue',
      tab: 'queue',
      cta: 'Open Queue Visualizer',
      options: {
        tree: {
          good: false,
          headline: 'Poor Fit — Tree (Unnecessary Overhead)',
          reason: 'Passengers waiting for the next driver form a simple arrival order; tree branching adds unnecessary complexity.',
          mini: 'No parent-child relationship needed for a flat waiting line.'
        },
        queue: {
          good: true,
          headline: 'Best Fit — Queue (FIFO)',
          reason: 'First In, First Out gives the next free driver to the earliest waiting passenger in O(1) time.',
          mini: 'Arrivals: [R1, R2, R3, R4] → D1 gets R1, D2 gets R2 ✓ Fair!'
        },
        stack: {
          good: false,
          headline: 'Poor Fit — Stack (LIFO — Unfair!)',
          reason: 'Stack serves the newest passenger first. R1 waited longest in the rain and gets served last!',
          mini: 'Arrivals: [R1..R4] → D1 gets R4, D2 gets R3  ✕ R1 stranded!'
        }
      }
    },
    {
      id: 'jobC',
      label: 'Job C',
      title: 'Refused Parcel Returns',
      subtitle: 'Return refused stops on the way back',
      best: 'stack',
      tab: 'stack',
      cta: 'Open Stack Visualizer',
      options: {
        tree: {
          good: false,
          headline: 'Poor Fit — Tree (Unneeded Branching)',
          reason: 'A single delivery route is sequential; branching tree pointers are unnecessary for reversing stops.',
          mini: 'Route A → B → C → D is linear, not hierarchical.'
        },
        queue: {
          good: false,
          headline: 'Poor Fit — Queue (Wrong Direction!)',
          reason: 'Queue returns refused parcels in forward order (B then D), forcing the driver to backtrack all the way past D first.',
          mini: 'At Stop D → Queue returns B first, then back to D ✕ Wasted trip!'
        },
        stack: {
          good: true,
          headline: 'Best Fit — Stack (LIFO)',
          reason: 'Last In, First Out naturally reverses the outbound route: the last refused stop (D) is returned first, then B.',
          mini: 'Push B, Push D → Pop D first, then Pop B  ✓ Exact reverse route!'
        }
      }
    }
  ];

  const matchSelection = { jobA: 'tree', jobB: 'queue', jobC: 'stack' };

  function renderMatchCards() {
    const grid = $('#match-grid');
    if (!grid) return;
    grid.innerHTML = MATCH_JOBS.map((job) => {
      const sel = matchSelection[job.id];
      const info = job.options[sel];
      const pills = ['tree', 'queue', 'stack']
        .map((struct) => {
          const isSel = sel === struct;
          const cls = isSel ? (job.options[struct].good ? 'selected-good' : 'selected-bad') : '';
          const label = struct.charAt(0).toUpperCase() + struct.slice(1);
          return `<button type="button" class="struct-pill ${cls}" data-match-job="${job.id}" data-match-struct="${struct}">${label}</button>`;
        })
        .join('');

      return `
        <article class="card match-card">
          <div class="match-card-top">
            <div class="match-job-label">${job.label}</div>
            <h3 class="match-job-title">${job.title}</h3>
            <p class="match-job-sub">${job.subtitle}</p>
          </div>
          <div class="match-tester">
            <div class="struct-switcher" role="group" aria-label="Test data structure for ${job.label}">
              ${pills}
            </div>
            <div class="match-verdict ${info.good ? 'good' : 'bad'}">
              <div class="verdict-title">${info.good ? '&#10003;' : '&#10007;'} ${info.headline}</div>
              <div>${info.reason}</div>
              <div class="verdict-mini">${escapeHtml(info.mini)}</div>
            </div>
            <button type="button" class="btn btn-soft" data-jump-tab="${job.tab}">
              ${job.cta} &rarr;
            </button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-match-job]').forEach((btn) => {
      btn.addEventListener('click', () => {
        matchSelection[btn.dataset.matchJob] = btn.dataset.matchStruct;
        renderMatchCards();
      });
    });

    grid.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab));
    });
  }

  /* ==========================================================================
     TAB 2: JOB A — SERVICE AREA TREE
     ========================================================================== */

  let treeData = null;
  let treeBusy = false;
  let treeNodeStates = new Map(); // id -> 'visiting' | 'miss' | 'found' | 'path'
  let treeEdgeStates = new Map(); // "parentId->childId" -> 'visiting' | 'found'

  function createDefaultCityTree() {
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
            { id: 'c1', name: 'Commune 1', fare: 0, children: [] },
            { id: 'c2', name: 'Commune 2', fare: 0, children: [] }
          ]
        },
        {
          id: 'd2',
          name: 'District 2',
          fare: 3.0,
          children: [
            { id: 'c3', name: 'Commune 3', fare: 0, children: [] },
            { id: 'c4', name: 'Commune 4', fare: 0, children: [] }
          ]
        },
        {
          id: 'd3',
          name: 'District 3',
          fare: 4.0,
          children: [
            { id: 'c5', name: 'Commune 5', fare: 0, children: [] },
            { id: 'c6', name: 'Commune 6', fare: 0, children: [] }
          ]
        }
      ]
    };
  }

  function populateDistrictSelect() {
    const sel = $('#tree-parent-select');
    if (!sel || !treeData) return;
    sel.innerHTML = treeData.children
      .map((d) => `<option value="${d.id}">${escapeHtml(d.name)} ($${d.fare.toFixed(2)})</option>`)
      .join('');
  }

  function renderTreeSvg() {
    const svg = $('#tree-svg');
    if (!svg || !treeData) return;

    const districts = treeData.children;
    const totalLeaves = Math.max(
      1,
      districts.reduce((acc, d) => acc + Math.max(1, d.children.length), 0)
    );
    const leftPad = 68;
    const rightPad = 20;
    const width = Math.max(760, leftPad + rightPad + totalLeaves * 112);
    const height = 340;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const usableW = width - leftPad - rightPad;
    const cityPos = { x: leftPad + usableW / 2, y: 46 };
    const districtY = 158;
    const communeY = 278;

    const coords = new Map();
    coords.set(treeData.id, cityPos);

    let leafCursor = 0;
    const leafSlotW = usableW / totalLeaves;

    districts.forEach((d) => {
      const count = Math.max(1, d.children.length);
      const startX = leftPad + leafCursor * leafSlotW;
      const centerX = startX + (count * leafSlotW) / 2;
      coords.set(d.id, { x: centerX, y: districtY });

      d.children.forEach((c, idx) => {
        const cx = startX + (idx + 0.5) * leafSlotW;
        coords.set(c.id, { x: cx, y: communeY });
      });

      leafCursor += count;
    });

    const edgesMarkup = [];
    const nodesMarkup = [];

    // Helper for smooth curve
    const makeEdge = (fromId, toId, yOffFrom, yOffTo) => {
      const a = coords.get(fromId);
      const b = coords.get(toId);
      const state = treeEdgeStates.get(`${fromId}->${toId}`) || '';
      const midY = (a.y + yOffFrom + (b.y - yOffTo)) / 2;
      const dPath = `M ${a.x} ${a.y + yOffFrom} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y - yOffTo}`;
      edgesMarkup.push(`<path class="tree-edge ${state}" d="${dPath}" />`);
    };

    districts.forEach((d) => {
      makeEdge(treeData.id, d.id, 22, 26);
      d.children.forEach((c) => {
        makeEdge(d.id, c.id, 26, 22);
      });
    });

    // Level labels
    const levelGuides = `
      <text x="14" y="${cityPos.y + 4}" font-size="11" font-weight="700" fill="#94A3B8" font-family="JetBrains Mono, monospace">LVL 0</text>
      <text x="14" y="${districtY + 4}" font-size="11" font-weight="700" fill="#94A3B8" font-family="JetBrains Mono, monospace">LVL 1</text>
      <text x="14" y="${communeY + 4}" font-size="11" font-weight="700" fill="#94A3B8" font-family="JetBrains Mono, monospace">LVL 2</text>
    `;

    // Root node
    const rootState = treeNodeStates.get(treeData.id) || '';
    nodesMarkup.push(`
      <g class="tree-node ${rootState ? 'state-' + rootState : ''}" data-node-id="${treeData.id}">
        <rect class="tree-node-rect" x="${cityPos.x - 68}" y="${cityPos.y - 22}" width="136" height="44" rx="10" fill="#0F4C81" stroke="#0B3A63" stroke-width="2" />
        <text x="${cityPos.x}" y="${cityPos.y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF">${escapeHtml(treeData.name)}</text>
      </g>
    `);

    // Districts
    districts.forEach((d) => {
      const pos = coords.get(d.id);
      const st = treeNodeStates.get(d.id) || '';
      const fill = st === 'found' ? '#0F4C81' : '#E8F1FA';
      const stroke = '#0F4C81';
      nodesMarkup.push(`
        <g class="tree-node ${st ? 'state-' + st : ''}" data-node-id="${d.id}">
          <rect class="tree-node-rect" x="${pos.x - 76}" y="${pos.y - 26}" width="152" height="52" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.8" />
          <text x="${pos.x}" y="${pos.y - 4}" text-anchor="middle" font-size="13" font-weight="800" fill="${st === 'found' ? '#FFFFFF' : '#0F172A'}">${escapeHtml(d.name)}</text>
          <text x="${pos.x}" y="${pos.y + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="${st === 'found' ? '#BAE6FD' : '#0F4C81'}" font-family="JetBrains Mono, monospace">Zone Fare: $${d.fare.toFixed(2)}</text>
        </g>
      `);

      // Communes
      d.children.forEach((c) => {
        const cpos = coords.get(c.id);
        const cst = treeNodeStates.get(c.id) || '';
        const boxW = Math.min(104, Math.max(88, leafSlotW - 14));
        nodesMarkup.push(`
          <g class="tree-node ${cst ? 'state-' + cst : ''}" data-commune-name="${escapeHtml(c.name)}" data-node-id="${c.id}">
            <rect class="tree-node-rect" x="${cpos.x - boxW / 2}" y="${cpos.y - 22}" width="${boxW}" height="44" rx="9" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.6" />
            <text x="${cpos.x}" y="${cpos.y + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#1E293B">${escapeHtml(c.name)}</text>
          </g>
        `);
      });
    });

    svg.innerHTML = levelGuides + edgesMarkup.join('') + nodesMarkup.join('');

    svg.querySelectorAll('[data-commune-name]').forEach((node) => {
      node.addEventListener('click', () => {
        const name = node.getAttribute('data-commune-name');
        $('#tree-search-input').value = name;
        runTreeLookup(name);
      });
    });
  }

  async function runTreeLookup(rawQuery) {
    if (treeBusy) return;
    treeBusy = true;
    treeNodeStates.clear();
    treeEdgeStates.clear();
    renderTreeSvg();

    const isNull = rawQuery === null || rawQuery === '__NULL__';
    const displayQuery = isNull ? 'null' : `"${rawQuery}"`;
    appendLog('tree', `Looking up: ${displayQuery}`, 'log-info');

    setActiveCodeLines('code-tree', [104, 105], 'hl');
    setStatus('tree-status', `Validating input ${displayQuery} in findDistrictOfCommune()...`, 'Step 0: Guard check');
    await sleep(340);

    if (isNull || String(rawQuery).trim() === '') {
      setActiveCodeLines('code-tree', [105, 106], 'hl-warn');
      appendLog('tree', `Result: Rejected safely (null returned — empty/null commune name).`, 'log-warn');
      setStatus(
        'tree-status',
        `Input ${displayQuery} rejected by defensive check (communeName == null || communeName.isBlank()) → returns null safely.`,
        'Nodes scanned: 0 | Safe guard',
        'warn'
      );
      treeBusy = false;
      return;
    }

    const normalized = String(rawQuery).trim();
    let scanned = 0;
    let foundDistrict = null;
    let foundCommune = null;

    treeNodeStates.set(treeData.id, 'path');
    renderTreeSvg();

    outer: for (const district of treeData.children) {
      setActiveCodeLines('code-tree', [108], 'hl');
      treeNodeStates.set(district.id, 'visiting');
      treeEdgeStates.set(`${treeData.id}->${district.id}`, 'visiting');
      renderTreeSvg();
      setStatus(
        'tree-status',
        `Scanning ${district.name} ($${district.fare.toFixed(2)}) for "${normalized}"...`,
        `Nodes scanned: ${scanned}`
      );
      await sleep(360);

      for (const commune of district.children) {
        scanned++;
        setActiveCodeLines('code-tree', [109, 110], 'hl');
        treeNodeStates.set(commune.id, 'visiting');
        treeEdgeStates.set(`${district.id}->${commune.id}`, 'visiting');
        renderTreeSvg();
        await sleep(340);

        if (commune.name.toLowerCase() === normalized.toLowerCase()) {
          foundDistrict = district;
          foundCommune = commune;
          treeNodeStates.set(district.id, 'found');
          treeNodeStates.set(commune.id, 'found');
          treeEdgeStates.set(`${treeData.id}->${district.id}`, 'found');
          treeEdgeStates.set(`${district.id}->${commune.id}`, 'found');
          renderTreeSvg();
          setActiveCodeLines('code-tree', [110, 111], 'hl-ok');
          break outer;
        } else {
          treeNodeStates.set(commune.id, 'miss');
          treeEdgeStates.delete(`${district.id}->${commune.id}`);
          renderTreeSvg();
        }
      }

      if (!foundDistrict) {
        treeNodeStates.set(district.id, 'miss');
        treeEdgeStates.delete(`${treeData.id}->${district.id}`);
        renderTreeSvg();
      }
    }

    if (foundDistrict && foundCommune) {
      appendLog(
        'tree',
        `Path: ${treeData.name} -> ${foundDistrict.name} -> ${foundCommune.name} (2 steps)`,
        'log-ok'
      );
      appendLog(
        'tree',
        `Result: ${foundCommune.name} belongs to ${foundDistrict.name} (Zone Fare: $${foundDistrict.fare.toFixed(2)})`,
        'log-ok'
      );
      setStatus(
        'tree-status',
        `Found! Path: City → ${foundDistrict.name} → ${foundCommune.name} (2 steps) | Zone Fare: $${foundDistrict.fare.toFixed(2)}`,
        `Nodes scanned: ${scanned} | Depth h = 2`,
        'success'
      );
    } else {
      setActiveCodeLines('code-tree', [115], 'hl-warn');
      appendLog('tree', `Result: ${normalized} was not found (null returned safely).`, 'log-warn');
      setStatus(
        'tree-status',
        `"${normalized}" was not found after scanning all ${scanned} communes (O(n) worst case) — returned null safely.`,
        `Nodes scanned: ${scanned} (O(n) full scan)`,
        'warn'
      );
    }

    treeBusy = false;
  }

  function initTreeModule() {
    treeData = createDefaultCityTree();
    renderCodeBlock('code-tree', JAVA_SNIPPETS.tree);
    populateDistrictSelect();
    renderTreeSvg();
    appendLog('tree', '=== JOB A: Service Area Tree (Zone Fare Lookup) ===', 'log-head');
    appendLog('tree', 'Loaded Test Data 3: City -> 3 Districts ($2, $3, $4) -> 6 Communes.');

    $('#btn-tree-lookup').addEventListener('click', () => {
      runTreeLookup($('#tree-search-input').value);
    });

    $('#tree-search-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runTreeLookup($('#tree-search-input').value);
    });

    $('#btn-tree-test3').addEventListener('click', () => {
      $('#tree-search-input').value = 'Commune 3';
      runTreeLookup('Commune 3');
    });

    $('#btn-tree-reset').addEventListener('click', () => {
      if (treeBusy) return;
      treeData = createDefaultCityTree();
      treeNodeStates.clear();
      treeEdgeStates.clear();
      populateDistrictSelect();
      renderTreeSvg();
      setActiveCodeLines('code-tree', []);
      $('#tree-search-input').value = 'Commune 3';
      setStatus('tree-status', 'Tree reset to Test Data 3 (1 City, 3 Districts, 2 Communes each).', 'Depth h = 2 | Nodes scanned: 0');
      appendLog('tree', 'Reset city tree to Test Data 3.', 'log-info');
    });

    $$('[data-tree-query]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const q = chip.dataset.treeQuery;
        $('#tree-search-input').value = q === '__NULL__' ? '' : q;
        runTreeLookup(q === '__NULL__' ? null : q);
      });
    });

    $('#btn-tree-add-child').addEventListener('click', () => {
      if (treeBusy) return;
      const parentId = $('#tree-parent-select').value;
      const input = $('#tree-new-commune');
      const name = input.value.trim();
      if (!name) {
        setStatus('tree-status', 'Enter a commune name (e.g., "Commune 7") to call addChild().', 'O(1) append', 'warn');
        return;
      }
      const district = treeData.children.find((d) => d.id === parentId);
      if (!district) return;
      if (district.children.length >= 4) {
        setStatus('tree-status', `${district.name} already has 4 communes — pick another district or reset.`, 'Display limit', 'warn');
        return;
      }
      const newNode = { id: 'c_' + Date.now(), name, fare: 0, children: [] };
      district.children.push(newNode);
      treeNodeStates.clear();
      treeEdgeStates.clear();
      treeNodeStates.set(newNode.id, 'found');
      renderTreeSvg();
      setActiveCodeLines('code-tree', [33, 34], 'hl-ok');
      appendLog('tree', `${district.name}.addChild(new AreaNode("${name}")) -> O(1) added!`, 'log-ok');
      setStatus(
        'tree-status',
        `Added "${name}" under ${district.name} ($${district.fare.toFixed(2)}) via addChild() in O(1). Click it to test lookup!`,
        'addChild() = O(1)',
        'success'
      );
      input.value = '';
    });
  }

  /* ==========================================================================
     TAB 3: JOB B — RIDE REQUEST QUEUE (FIFO)
     ========================================================================== */

  let queueItems = [];
  let queueMatched = [];
  let queueStep = 0; // 0: empty, 1: R1-R4, 2: D1/D2 matched, 3: R5 added
  let nextRiderNum = 6;
  let nextDriverNum = 1;
  let queueBusy = false;

  function renderQueue(peekHighlight = false) {
    const track = $('#queue-track');
    const matchedEl = $('#queue-matched');
    const sizeBadge = $('#queue-size-badge');
    if (!track || !matchedEl) return;

    sizeBadge.textContent = `Size: ${queueItems.length}`;

    if (queueItems.length === 0) {
      track.innerHTML = `<span class="queue-empty">[ ] Queue is empty &mdash; poll() safely returns null</span>`;
    } else {
      track.innerHTML = queueItems
        .map((item, idx) => {
          const isFront = idx === 0;
          const posLabel = idx === 0 ? '1st (FRONT)' : idx === 1 ? '2nd' : idx === 2 ? '3rd' : `${idx + 1}th`;
          const cls = `queue-item ${isFront ? 'is-front' : ''} ${isFront && peekHighlight ? 'is-peeking' : ''}`;
          const arrow = idx < queueItems.length - 1 ? `<span class="queue-arrow" aria-hidden="true">&larr;</span>` : '';
          return `<div class="${cls}"><span>${escapeHtml(item)}</span><span class="queue-item-pos">${posLabel}</span></div>${arrow}`;
        })
        .join('');
    }

    if (queueMatched.length === 0) {
      matchedEl.innerHTML = `<span style="font-size: 0.8rem; color: var(--ink-muted);">No drivers matched yet.</span>`;
    } else {
      matchedEl.innerHTML = queueMatched
        .map((m) => `<div class="matched-chip"><span>${escapeHtml(m.driver)} &larr; ${escapeHtml(m.rider)}</span><span>Matched</span></div>`)
        .join('');
    }

    $$('#queue-stepper .step-card').forEach((card) => {
      const s = Number(card.dataset.qstep);
      card.classList.toggle('active', s === queueStep);
      card.classList.toggle('done', s < queueStep);
    });
  }

  function resetQueueState(silent = false) {
    queueItems = [];
    queueMatched = [];
    queueStep = 0;
    nextRiderNum = 6;
    nextDriverNum = 1;
    renderQueue();
    setActiveCodeLines('code-queue', [134], 'hl');
    if (!silent) {
      setStatus('queue-status', 'Queue cleared. Press "Play Test 1 Trace" or click Step 1 → 2 → 3.', 'Size: 0');
      appendLog('queue', 'Queue reset -> []', 'log-info');
    }
  }

  async function runQueueStep(targetStep) {
    if (queueBusy) return;
    queueBusy = true;

    if (targetStep === 1) {
      resetQueueState(true);
      setActiveCodeLines('code-queue', [137, 138, 139], 'hl');
      for (const req of ['R1', 'R2', 'R3', 'R4']) {
        queueItems.push(req);
        queueStep = 1;
        renderQueue();
        await sleep(260);
      }
      appendLog('queue', `Initial requests arrive -> Queue: [${queueItems.join(', ')}]`, 'log-info');
      setStatus(
        'queue-status',
        'Step 1 complete: R1, R2, R3, R4 enqueued at REAR via offer() in O(1) each.',
        'FRONT: R1 | REAR: R4',
        'success'
      );
    } else if (targetStep === 2) {
      if (queueStep < 1) {
        queueItems = ['R1', 'R2', 'R3', 'R4'];
        queueMatched = [];
        nextDriverNum = 1;
      }
      setActiveCodeLines('code-queue', [144, 145, 146, 147, 148], 'hl-ok');
      for (const drv of ['D1', 'D2']) {
        if (queueItems.length > 0) {
          const matched = queueItems.shift();
          queueMatched.push({ driver: drv, rider: matched });
          nextDriverNum = Math.max(nextDriverNum, drv === 'D1' ? 2 : 3);
          queueStep = 2;
          renderQueue();
          appendLog('queue', `Matched ${matched} to driver ${drv}`, 'log-ok');
          await sleep(360);
        }
      }
      appendLog('queue', `Remaining queue after matching: [${queueItems.join(', ')}]`);
      setStatus(
        'queue-status',
        'Step 2 complete: Drivers D1 & D2 dequeued R1 & R2 from FRONT via poll() — earliest riders served first!',
        `Remaining: [${queueItems.join(', ')}]`,
        'success'
      );
    } else if (targetStep === 3) {
      if (queueStep < 2) {
        queueItems = ['R3', 'R4'];
        queueMatched = [
          { driver: 'D1', rider: 'R1' },
          { driver: 'D2', rider: 'R2' }
        ];
        nextDriverNum = 3;
      }
      setActiveCodeLines('code-queue', [154], 'hl-ok');
      queueItems.push('R5');
      queueStep = 3;
      renderQueue();
      appendLog('queue', `R5 arrives -> Queue: [${queueItems.join(', ')}] (R5 is 3rd in the queue)`, 'log-ok');
      setStatus(
        'queue-status',
        'Answer (Test 1): Matched → R1 (D1) & R2 (D2) | Waiting in order → R3 (1st), R4 (2nd), R5 (3rd).',
        'R5 is 3rd in queue',
        'success'
      );
    }

    queueBusy = false;
  }

  async function playFullTest1() {
    if (queueBusy) return;
    clearLog('queue');
    appendLog('queue', '=== JOB B: Ride Request Queue (FIFO) ===', 'log-head');
    await runQueueStep(1);
    await sleep(420);
    await runQueueStep(2);
    await sleep(420);
    await runQueueStep(3);
  }

  function initQueueModule() {
    renderCodeBlock('code-queue', JAVA_SNIPPETS.queue);
    appendLog('queue', '=== JOB B: Ride Request Queue (FIFO) ===', 'log-head');
    // Start pre-populated with Step 1 so visual is immediately informative
    queueItems = ['R1', 'R2', 'R3', 'R4'];
    queueStep = 1;
    renderQueue();
    appendLog('queue', 'Initial requests arrive -> Queue: [R1, R2, R3, R4]', 'log-info');

    $('#btn-queue-play-test1').addEventListener('click', playFullTest1);

    $('#btn-queue-next-step').addEventListener('click', () => {
      const next = queueStep < 3 ? queueStep + 1 : 1;
      runQueueStep(next);
    });

    $$('#queue-stepper .step-card').forEach((card) => {
      card.addEventListener('click', () => runQueueStep(Number(card.dataset.qstep)));
    });

    $('#btn-queue-reset').addEventListener('click', () => {
      if (!queueBusy) resetQueueState();
    });

    $('#btn-queue-offer').addEventListener('click', () => {
      if (queueBusy) return;
      const input = $('#queue-custom-input');
      const raw = input.value;
      const candidate = raw === '' ? `R${nextRiderNum++}` : raw;
      if (candidate.trim() === '') {
        setActiveCodeLines('code-queue', [158, 159, 160], 'hl-warn');
        appendLog('queue', `[Job B] Add blank request -> accepted? false | Queue: [${queueItems.join(', ')}]`, 'log-warn');
        setStatus('queue-status', 'addRideRequest() rejected blank input (request.isBlank() == true) -> returns false!', 'Defensive guard', 'warn');
        return;
      }
      const trimmed = candidate.trim();
      queueItems.push(trimmed);
      renderQueue();
      setActiveCodeLines('code-queue', [158, 162], 'hl-ok');
      appendLog('queue', `offer("${trimmed}") -> Queue: [${queueItems.join(', ')}]`, 'log-ok');
      setStatus('queue-status', `Enqueued "${trimmed}" at REAR in O(1). Position in line: #${queueItems.length}.`, `Size: ${queueItems.length}`, 'success');
      input.value = '';
    });

    $('#btn-queue-poll').addEventListener('click', () => {
      if (queueBusy) return;
      const drv = `D${nextDriverNum++}`;
      if (queueItems.length === 0) {
        setActiveCodeLines('code-queue', [146], 'hl-warn');
        appendLog('queue', `[Job B] Driver ${drv} free on empty queue -> poll() returned null (No waiting requests, no crash)`, 'log-warn');
        setStatus('queue-status', `Driver ${drv} called poll() on empty queue → returned null safely (unlike remove() which throws NoSuchElementException).`, 'Safe empty poll()', 'warn');
        return;
      }
      const rider = queueItems.shift();
      queueMatched.push({ driver: drv, rider });
      renderQueue();
      setActiveCodeLines('code-queue', [146, 147, 148], 'hl-ok');
      appendLog('queue', `Matched ${rider} to driver ${drv} -> Remaining: [${queueItems.join(', ')}]`, 'log-ok');
      setStatus('queue-status', `Matched front passenger ${rider} to driver ${drv} via poll() in O(1).`, `Remaining: ${queueItems.length}`, 'success');
    });

    $('#btn-queue-peek').addEventListener('click', async () => {
      if (queueBusy) return;
      if (queueItems.length === 0) {
        setStatus('queue-status', 'peek() returned null — Queue is currently empty.', 'O(1) peek', 'warn');
        appendLog('queue', 'peek() -> null (queue empty)', 'log-warn');
        return;
      }
      renderQueue(true);
      appendLog('queue', `peek() -> "${queueItems[0]}" (inspected FRONT without removing)`, 'log-info');
      setStatus('queue-status', `peek() inspected FRONT passenger "${queueItems[0]}" in O(1) without removing them.`, 'Non-destructive O(1)');
      await sleep(750);
      renderQueue(false);
    });

    $('#btn-queue-empty-poll').addEventListener('click', () => {
      if (queueBusy) return;
      queueItems = [];
      queueStep = 0;
      renderQueue();
      setActiveCodeLines('code-queue', [146, 147], 'hl-warn');
      appendLog('queue', '[Job B] Driver D3 free on empty queue -> No waiting requests (no crash)', 'log-warn');
      setStatus('queue-status', 'Edge Case Verified: emptyQueue.poll() returned null safely instead of crashing!', 'Why poll() > remove()', 'warn');
    });

    $('#btn-queue-blank').addEventListener('click', () => {
      if (queueBusy) return;
      setActiveCodeLines('code-queue', [158, 159, 160], 'hl-warn');
      appendLog('queue', `[Job B] Add null/blank request -> accepted? false | Queue: [${queueItems.join(', ')}]`, 'log-warn');
      setStatus('queue-status', 'Edge Case Verified: addRideRequest(queue, "  ") rejected blank input via isBlank() — queue untouched.', 'Input sanitization', 'warn');
    });
  }

  /* ==========================================================================
     TAB 4: JOB C — REFUSED PARCEL STACK (LIFO)
     ========================================================================== */

  let stackStops = [];
  let stackCursor = 0; // outbound index
  let parcelStack = [];
  let returnedStops = [];
  let stackPhase = 'ready'; // ready | outbound | returning | done
  let stackActiveStop = null;
  let stackBusy = false;

  function createDefaultStops() {
    return [
      { stop: 'A', refused: false, visited: false, returned: false },
      { stop: 'B', refused: true, visited: false, returned: false },
      { stop: 'C', refused: false, visited: false, returned: false },
      { stop: 'D', refused: true, visited: false, returned: false }
    ];
  }

  function renderStackView(peekTop = false) {
    const stopsEl = $('#stack-stops');
    const wellEl = $('#stack-well');
    const phaseBadge = $('#stack-phase-badge');
    const trailEl = $('#stack-return-trail');
    if (!stopsEl || !wellEl) return;

    const phaseMap = {
      ready: { txt: 'Ready (Outbound)', cls: 'badge-blue' },
      outbound: { txt: 'Outbound Delivery', cls: 'badge-blue' },
      returning: { txt: 'Reverse Return Route', cls: 'badge-amber' },
      done: { txt: 'Route Complete', cls: 'badge-emerald' }
    };
    const p = phaseMap[stackPhase] || phaseMap.ready;
    phaseBadge.textContent = p.txt;
    phaseBadge.className = `badge ${p.cls}`;

    stopsEl.innerHTML = stackStops
      .map((item, idx) => {
        const isOutActive = stackPhase === 'outbound' && stackActiveStop === item.stop;
        const isRetActive = stackPhase === 'returning' && stackActiveStop === item.stop;
        let rowCls = 'stop-row ';
        rowCls += item.refused ? 'refused-stop ' : 'delivered-stop ';
        if (isOutActive) rowCls += 'current-out ';
        if (isRetActive) rowCls += 'current-return ';
        if (item.returned) rowCls += 'returned ';

        let stateDesc = item.refused ? 'Will push() to stack' : 'Will deliver';
        if (item.returned) stateDesc = 'Returned via pop() ✓';
        else if (item.visited) stateDesc = item.refused ? 'Refused → in stack' : 'Delivered ✓';

        const disabled = stackPhase !== 'ready' ? 'disabled' : '';
        return `
          <div class="${rowCls}">
            <div class="stop-left">
              <span class="stop-letter">${escapeHtml(item.stop)}</span>
              <div>
                <div style="font-size: 0.85rem; font-weight: 700;">Stop ${escapeHtml(item.stop)} ${isOutActive ? '&#128666;' : isRetActive ? '&#8617;' : ''}</div>
                <div style="font-size: 0.74rem; color: var(--ink-muted);">${stateDesc}</div>
              </div>
            </div>
            <button type="button" class="stop-toggle ${item.refused ? 'refused' : 'delivered'}" data-toggle-stop="${idx}" ${disabled} title="Toggle Delivered / Refused before running">
              ${item.refused ? 'Refused' : 'Delivered'}
            </button>
          </div>
        `;
      })
      .join('');

    stopsEl.querySelectorAll('[data-toggle-stop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.toggleStop);
        stackStops[i].refused = !stackStops[i].refused;
        renderStackView();
      });
    });

    if (parcelStack.length === 0) {
      wellEl.innerHTML = `<div style="margin: auto; text-align: center; font-family: var(--font-mono); font-size: 0.8rem; color: var(--ink-muted);">[ Empty Stack ]<br/>isEmpty() == true</div>`;
    } else {
      wellEl.innerHTML = parcelStack
        .map((item, idx) => {
          const isTop = idx === parcelStack.length - 1;
          const isBottom = idx === 0;
          const tag = isTop ? 'TOP' : isBottom ? 'BOTTOM' : `#${idx + 1}`;
          return `
            <div class="stack-parcel ${isTop ? 'is-top' : ''} ${isTop && peekTop ? 'is-peeking' : ''}">
              <span>Parcel ${escapeHtml(item)}</span>
              <span class="stack-tag">${tag}</span>
            </div>
          `;
        })
        .join('');
    }

    trailEl.textContent =
      returnedStops.length === 0
        ? 'Return order: (none yet)'
        : `Return order: ${returnedStops.map((s) => 'Stop ' + s).join(' → ')}`;

    $('#stack-metrics').textContent = `Stack size: ${parcelStack.length} | Returned: ${returnedStops.length}`;
  }

  function resetStackState(stops = createDefaultStops(), quiet = false) {
    stackStops = stops;
    stackCursor = 0;
    parcelStack = [];
    returnedStops = [];
    stackPhase = 'ready';
    stackActiveStop = null;
    renderStackView();
    setActiveCodeLines('code-stack', [169, 172, 173], 'hl');
    if (!quiet) {
      setStatus('stack-status', 'Ready for outbound route. Click any stop pill to toggle Delivered/Refused, or press "Play Test 2 Route".', 'Stack size: 0');
      appendLog('stack', 'Stack & outbound route reset.', 'log-info');
    }
  }

  function stepStackOutbound() {
    if (stackCursor >= stackStops.length) {
      setStatus('stack-status', 'Outbound route finished! Now press "Return Next pop()" to unwind refused parcels in LIFO order.', `Stack: [${parcelStack.join(', ')}]`);
      return false;
    }
    stackPhase = 'outbound';
    const cur = stackStops[stackCursor];
    cur.visited = true;
    stackActiveStop = cur.stop;

    if (cur.refused) {
      parcelStack.push(cur.stop);
      setActiveCodeLines('code-stack', [176, 177, 178], 'hl-warn');
      appendLog('stack', `  Stop ${cur.stop}: Parcel REFUSED -> pushed to stack`, 'log-warn');
      setStatus('stack-status', `Stop ${cur.stop} refused! push("${cur.stop}") places it on TOP of the stack in O(1).`, `Stack: [${parcelStack.join(', ')}]`, 'warn');
    } else {
      setActiveCodeLines('code-stack', [176, 180, 181], 'hl-ok');
      appendLog('stack', `  Stop ${cur.stop}: Parcel delivered`, 'log-ok');
      setStatus('stack-status', `Stop ${cur.stop} delivered cleanly — stack unchanged.`, `Stack: [${parcelStack.join(', ')}]`, 'success');
    }

    stackCursor++;
    if (stackCursor === stackStops.length) {
      appendLog('stack', `Stack of refused parcels (bottom -> top): [${parcelStack.join(', ')}]`, 'log-info');
      if (parcelStack.length === 0) {
        stackPhase = 'done';
        appendLog('stack', '[Job C] All parcels delivered (stack empty) -> No return stops needed', 'log-ok');
        setStatus('stack-status', 'All parcels delivered! Stack is empty — !refusedParcels.isEmpty() is false, so 0 return stops needed.', 'No returns needed', 'success');
      }
    }
    renderStackView();
    return true;
  }

  function popStackReturn() {
    if (parcelStack.length === 0) {
      setActiveCodeLines('code-stack', [189], 'hl-warn');
      appendLog('stack', 'while (!refusedParcels.isEmpty()) is false -> Return route complete.', 'log-info');
      setStatus('stack-status', 'Stack is empty! Guard !isEmpty() stops safely without throwing EmptyStackException.', 'Stack empty', 'warn');
      stackPhase = 'done';
      stackActiveStop = null;
      renderStackView();
      return false;
    }
    stackPhase = 'returning';
    const stop = parcelStack.pop();
    returnedStops.push(stop);
    stackActiveStop = stop;
    const found = stackStops.find((s) => s.stop === stop);
    if (found) found.returned = true;

    setActiveCodeLines('code-stack', [189, 190, 191], 'hl-ok');
    appendLog('stack', `  Returning refused parcel to stop ${stop}`, 'log-ok');

    if (parcelStack.length === 0) {
      stackPhase = 'done';
      setStatus(
        'stack-status',
        `Answer (Test 2): Return order is ${returnedStops.join(', then ')}. LIFO automatically reversed the outbound route!`,
        `Returned: ${returnedStops.join(' → ')}`,
        'success'
      );
    } else {
      setStatus(
        'stack-status',
        `pop() returned Stop ${stop} from TOP in O(1). Next on top: Stop ${parcelStack[parcelStack.length - 1]}.`,
        `Remaining in stack: ${parcelStack.length}`,
        'success'
      );
    }
    renderStackView();
    return true;
  }

  async function playFullTest2() {
    if (stackBusy) return;
    stackBusy = true;
    clearLog('stack');
    appendLog('stack', '=== JOB C: Refused Parcel Stack (LIFO) ===', 'log-head');
    appendLog('stack', 'Outbound delivery route:');

    // Keep user's custom refused configuration if still in ready state, otherwise reset to Test 2
    const config = stackPhase === 'ready'
      ? stackStops.map((s) => ({ ...s, visited: false, returned: false }))
      : createDefaultStops();
    resetStackState(config, true);

    while (stackCursor < stackStops.length) {
      stepStackOutbound();
      await sleep(520);
    }

    if (parcelStack.length > 0) {
      appendLog('stack', 'Return route (reverse order):', 'log-info');
      await sleep(420);
      while (parcelStack.length > 0) {
        popStackReturn();
        await sleep(560);
      }
    }

    stackBusy = false;
  }

  function initStackModule() {
    renderCodeBlock('code-stack', JAVA_SNIPPETS.stack);
    resetStackState(createDefaultStops(), true);
    appendLog('stack', '=== JOB C: Refused Parcel Stack (LIFO) ===', 'log-head');
    appendLog('stack', 'Loaded Test Data 2: Stops A (Delivered), B (Refused), C (Delivered), D (Refused).');

    $('#btn-stack-play-test2').addEventListener('click', playFullTest2);
    $('#btn-stack-step-out').addEventListener('click', () => {
      if (!stackBusy) stepStackOutbound();
    });
    $('#btn-stack-pop').addEventListener('click', () => {
      if (!stackBusy) popStackReturn();
    });
    $('#btn-stack-peek').addEventListener('click', async () => {
      if (stackBusy) return;
      if (parcelStack.length === 0) {
        setStatus('stack-status', 'Cannot peek(): stack is empty (would throw EmptyStackException without !isEmpty() check).', 'Empty stack', 'warn');
        return;
      }
      renderStackView(true);
      appendLog('stack', `peek() -> "${parcelStack[parcelStack.length - 1]}" (TOP element, O(1))`, 'log-info');
      setStatus('stack-status', `peek() shows TOP parcel "${parcelStack[parcelStack.length - 1]}" without removing it.`, 'O(1) peek');
      await sleep(700);
      renderStackView(false);
    });

    $('#btn-stack-reset').addEventListener('click', () => {
      if (!stackBusy) resetStackState(createDefaultStops());
    });

    $('#btn-stack-all-delivered').addEventListener('click', () => {
      if (stackBusy) return;
      const allOk = ['A', 'B', 'C', 'D'].map((s) => ({ stop: s, refused: false, visited: false, returned: false }));
      resetStackState(allOk, true);
      playFullTest2();
    });

    $('#btn-stack-unsafe-pop').addEventListener('click', () => {
      if (stackBusy) return;
      parcelStack = [];
      stackPhase = 'done';
      renderStackView();
      setActiveCodeLines('code-stack', [236, 238], 'hl-warn');
      appendLog('stack', '[Job C] Unsafe pop() on empty stack caught -> EmptyStackException prevented crash', 'log-err');
      setStatus(
        'stack-status',
        'Caught EmptyStackException! Calling pop() on an empty Stack throws an exception — always guard with !isEmpty().',
        'try / catch verified',
        'error'
      );
    });

    $('#btn-stack-manual-push').addEventListener('click', () => {
      if (stackBusy) return;
      const input = $('#stack-manual-input');
      const val = input.value.trim().toUpperCase() || String.fromCharCode(65 + stackStops.length);
      parcelStack.push(val);
      renderStackView();
      setActiveCodeLines('code-stack', [178], 'hl-ok');
      appendLog('stack', `Manual push("${val}") -> Stack (bottom -> top): [${parcelStack.join(', ')}]`, 'log-ok');
      setStatus('stack-status', `Pushed parcel "${val}" directly onto TOP of stack in O(1).`, `Stack size: ${parcelStack.length}`, 'success');
      input.value = '';
    });
  }

  /* ==========================================================================
     TAB 5: THE TWIST — MIDDLE CANCELLATION (ARRAYLIST VS LINKEDLIST)
     ========================================================================== */

  let twistList = ['R3', 'R4', 'R5'];
  let twistBusy = false;

  function populateTwistTargets() {
    const sel = $('#twist-target-select');
    if (!sel) return;
    sel.innerHTML = twistList
      .map((r) => `<option value="${escapeHtml(r)}" ${r === 'R4' ? 'selected' : ''}>Cancel ${escapeHtml(r)}</option>`)
      .join('');
    $('#btn-twist-run').textContent = twistList.length ? `▶ Animate ${sel.value} Cancels` : '▶ Animate Cancel';
  }

  function renderTwistArray(slots, states = {}) {
    const el = $('#twist-array-slots');
    if (!el) return;
    if (slots.length === 0) {
      el.innerHTML = `<span class="queue-empty">[ ] Empty ArrayList</span>`;
      return;
    }
    el.innerHTML = slots
      .map((val, idx) => {
        const st = states[idx] || '';
        const label =
          st === 'gap'
            ? 'EMPTY GAP'
            : st === 'shifting'
            ? '← shift left'
            : st === 'target-cancel'
            ? 'CANCEL!'
            : st === 'scanning'
            ? 'checking'
            : '';
        return `
          <div class="array-cell ${st}">
            <div class="cell-idx">[${idx}]</div>
            <div class="cell-val">${val === null ? '—' : escapeHtml(val)}</div>
            <div class="cell-note">${label}</div>
          </div>
        `;
      })
      .join('');
  }

  function renderTwistLinked(nodes, states = {}, rewiredAfterIdx = -1) {
    const el = $('#twist-linked-nodes');
    if (!el) return;
    if (nodes.length === 0) {
      el.innerHTML = `<span class="queue-empty">HEAD &rarr; NULL (Empty LinkedList)</span>`;
      return;
    }
    const parts = [`<span class="badge badge-slate">HEAD</span>`, `<span class="ll-arrow">&rarr;</span>`];
    nodes.forEach((val, idx) => {
      const st = states[idx] || '';
      parts.push(`
        <div class="ll-node ${st}">
          <span class="ll-val">${escapeHtml(val)}</span>
          <span class="ll-ptr">${idx < nodes.length - 1 ? 'next' : 'null'}</span>
        </div>
      `);
      if (idx < nodes.length - 1) {
        if (idx === rewiredAfterIdx) {
          parts.push(`<span class="ll-arrow rewired">rewired O(1) &rarr;</span>`);
        } else {
          parts.push(`<span class="ll-arrow">&#8644;</span>`);
        }
      }
    });
    parts.push(`<span class="ll-arrow">&rarr;</span><span class="badge badge-slate">NULL</span>`);
    el.innerHTML = parts.join('');
  }

  function updateTwistHeaderForHashMap() {
    const useMap = $('#twist-hashmap-toggle').checked;
    const badge = $('#ll-find-badge');
    const title = $('#ll-lane-title');
    if (useMap) {
      badge.textContent = 'HashMap Find: O(1)';
      badge.className = 'badge badge-emerald';
      title.textContent = '2. LinkedList + HashMap<ID, Node> — O(1) Total!';
    } else {
      badge.textContent = 'Find: O(n)';
      badge.className = 'badge badge-amber';
      title.textContent = '2. LinkedList — Node Pointer Rewiring';
    }
  }

  function resetTwist(list = ['R3', 'R4', 'R5']) {
    twistList = [...list];
    populateTwistTargets();
    renderTwistArray(twistList);
    renderTwistLinked(twistList);
    $('#metric-arr-find').textContent = '0';
    $('#metric-arr-shift').textContent = '0';
    $('#metric-ll-find').textContent = '0';
    $('#metric-ll-shift').textContent = '0';
    $('#metric-ll-rewire').textContent = '0';
    setActiveCodeLines('code-twist', [200, 201], 'hl');
    setStatus(
      'twist-status',
      `Waiting list ready: [${twistList.join(', ')}]. Press "Animate" to compare ArrayList shifting vs LinkedList pointer rewiring.`
    );
  }

  async function animateTwistCancellation(target) {
    if (twistBusy) return;
    twistBusy = true;

    const useHashMap = $('#twist-hashmap-toggle').checked;
    const arr = [...twistList];
    const ll = [...twistList];

    appendLog('twist', `--- Middle Cancellation: removing "${target}" from [${arr.join(', ')}] ---`, 'log-info');

    const targetIdx = arr.indexOf(target);

    if (arr.length === 0) {
      setActiveCodeLines('code-twist', [244], 'hl-warn');
      appendLog('twist', `[Twist] Cancel "${target}" from empty waiting list -> removed? false`, 'log-warn');
      setStatus('twist-status', `Edge Case Verified: remove("${target}") on empty list returned false safely.`, '', 'warn');
      twistBusy = false;
      return;
    }

    // Phase 1: Search
    let arrSteps = 0;
    let llSteps = 0;
    setActiveCodeLines('code-twist', [203, 204, 207, 208], 'hl');

    if (targetIdx === -1) {
      for (let i = 0; i < arr.length; i++) {
        arrSteps++;
        llSteps = useHashMap ? 1 : arrSteps;
        $('#metric-arr-find').textContent = String(arrSteps);
        $('#metric-ll-find').textContent = String(llSteps);
        renderTwistArray(arr, { [i]: 'scanning' });
        renderTwistLinked(ll, useHashMap ? {} : { [i]: 'scanning' });
        await sleep(300);
      }
      renderTwistArray(arr);
      renderTwistLinked(ll);
      setActiveCodeLines('code-twist', [243, 244], 'hl-warn');
      appendLog('twist', `[Twist] Cancel '${target}' (not in list) -> removed? false | List unchanged: [${arr.join(', ')}]`, 'log-warn');
      setStatus('twist-status', `Edge Case Verified: "${target}" not in waiting list -> removed? false. List stays [${arr.join(', ')}].`, '', 'warn');
      twistBusy = false;
      return;
    }

    for (let i = 0; i <= targetIdx; i++) {
      arrSteps++;
      llSteps = useHashMap ? 1 : arrSteps;
      $('#metric-arr-find').textContent = String(arrSteps);
      $('#metric-ll-find').textContent = String(llSteps);
      const arrState = { [i]: i === targetIdx ? 'target-cancel' : 'scanning' };
      const llState = useHashMap
        ? { [targetIdx]: 'hashmap-hit' }
        : { [i]: i === targetIdx ? 'unlinking' : 'scanning' };
      renderTwistArray(arr, arrState);
      renderTwistLinked(ll, llState);
      await sleep(380);
    }

    // Phase 2: Removal — Array gap + shifts vs LinkedList O(1) unlink
    // Show LinkedList unlinking immediately in O(1)
    setActiveCodeLines('code-twist', [207, 208], 'hl-ok');
    renderTwistLinked(ll, { [targetIdx]: 'unlinking' });
    await sleep(360);

    const llAfter = ll.filter((_, i) => i !== targetIdx);
    const rewireIdx = Math.max(0, targetIdx - 1);
    const pointerUpdates = llAfter.length === 0 ? 1 : targetIdx === 0 || targetIdx === ll.length - 1 ? 1 : 2;
    $('#metric-ll-rewire').textContent = String(pointerUpdates);
    $('#metric-ll-shift').textContent = '0';
    renderTwistLinked(llAfter, {}, targetIdx > 0 && targetIdx < ll.length - 1 ? rewireIdx : -1);

    // Now animate ArrayList gap + shift left cascade
    setActiveCodeLines('code-twist', [203, 204], 'hl-warn');
    const arrWithGap = [...arr];
    arrWithGap[targetIdx] = null;
    renderTwistArray(arrWithGap, { [targetIdx]: 'gap' });
    await sleep(460);

    let shifts = 0;
    for (let j = targetIdx + 1; j < arrWithGap.length; j++) {
      renderTwistArray(arrWithGap, { [j - 1]: 'gap', [j]: 'shifting' });
      await sleep(380);
      arrWithGap[j - 1] = arrWithGap[j];
      arrWithGap[j] = null;
      shifts++;
      $('#metric-arr-shift').textContent = String(shifts);
      renderTwistArray(arrWithGap, { [j - 1]: 'shifting', [j]: 'gap' });
      await sleep(280);
    }

    const arrFinal = arr.filter((_, i) => i !== targetIdx);
    renderTwistArray(arrFinal);
    twistList = arrFinal;
    populateTwistTargets();

    appendLog('twist', `ArrayList after removing ${target}  (find O(n) + shift ${shifts} item(s) O(n)): [${arrFinal.join(', ')}]`, 'log-warn');
    appendLog(
      'twist',
      `LinkedList after removing ${target} (${useHashMap ? 'HashMap find O(1)' : 'find O(n)'} + unlink O(1), 0 shifts): [${llAfter.join(', ')}]`,
      'log-ok'
    );

    setStatus(
      'twist-status',
      useHashMap
        ? `Removed ${target}: ArrayList scanned ${arrSteps} & shifted ${shifts} element(s). LinkedList + HashMap found in 1 step (O(1)) & unlinked with ${pointerUpdates} pointer update(s) — O(1) total!`
        : `Removed ${target}: ArrayList scanned ${arrSteps} & shifted ${shifts} element(s) left (O(n)). LinkedList unlinked in O(1) with 0 shifts! Toggle "+ HashMap" for O(1) total.`,
      '',
      'success'
    );

    twistBusy = false;
  }

  function initTwistModule() {
    renderCodeBlock('code-twist', JAVA_SNIPPETS.twist);
    appendLog('twist', '=== THE TWIST: Middle Cancellation (R4 Cancels) ===', 'log-head');
    resetTwist(['R3', 'R4', 'R5']);

    $('#twist-target-select').addEventListener('change', (e) => {
      $('#btn-twist-run').textContent = `▶ Animate ${e.target.value} Cancels`;
    });

    $('#twist-hashmap-toggle').addEventListener('change', updateTwistHeaderForHashMap);

    $('#btn-twist-run').addEventListener('click', () => {
      const target = $('#twist-target-select').value;
      if (target) animateTwistCancellation(target);
    });

    $('#btn-twist-reset').addEventListener('click', () => {
      if (!twistBusy) resetTwist(['R3', 'R4', 'R5']);
    });

    $('#btn-twist-rush').addEventListener('click', () => {
      if (!twistBusy) resetTwist(['R3', 'R4', 'R5', 'R6', 'R7', 'R8']);
    });

    $('#btn-twist-missing').addEventListener('click', () => {
      if (!twistBusy) animateTwistCancellation('R99');
    });

    $('#btn-twist-empty').addEventListener('click', () => {
      if (twistBusy) return;
      twistList = [];
      renderTwistArray([]);
      renderTwistLinked([]);
      populateTwistTargets();
      animateTwistCancellation('R3');
    });
  }

  /* ==========================================================================
     TAB 6: BIG O SCALE SIMULATOR, NEGATIVE TESTS & FULL main() CONSOLE
     ========================================================================== */

  function renderScaleBars(n) {
    $('#scale-readout').textContent = `n = ${n.toLocaleString()}`;
    const rows = [
      { label: 'Queue offer() / poll() / Stack push() / pop()', ops: 1, tag: 'O(1)', color: '#047857' },
      { label: 'Tree known path (City → District → Commune)', ops: 2, tag: 'O(h) = 2', color: '#0F4C81' },
      { label: 'LinkedList + HashMap middle cancel', ops: 1, tag: 'O(1)', color: '#047857' },
      { label: 'Tree unindexed scan / ArrayList middle cancel', ops: n, tag: `O(n) ≈ ${n.toLocaleString()}`, color: '#B45309' }
    ];
    $('#scale-bars').innerHTML = rows
      .map((r) => {
        const pct = Math.max(2, Math.min(100, (r.ops / n) * 100));
        return `
          <div class="scale-bar-row">
            <span style="font-weight: 600; color: var(--ink-secondary);">${r.label}</span>
            <div class="bar-track"><div class="bar-fill" style="width: ${pct}%; background: ${r.color};"></div></div>
            <span style="font-family: var(--font-mono); font-weight: 700; text-align: right; color: ${r.color};">${r.tag}</span>
          </div>
        `;
      })
      .join('');
  }

  const NEGATIVE_TESTS = [
    {
      id: 'neg1',
      tag: 'Job A • Tree',
      title: "Lookup unknown 'Commune 99'",
      guard: 'returns null safely',
      output: "[Job A] Lookup 'Commune 99' -> Not found (handled safely)"
    },
    {
      id: 'neg2',
      tag: 'Job A • Tree',
      title: 'Lookup null / blank "   "',
      guard: 'communeName == null || isBlank()',
      output: '[Job A] Lookup null / blank -> Rejected safely (null returned)'
    },
    {
      id: 'neg3',
      tag: 'Job B • Queue',
      title: 'Driver D3 free on empty queue',
      guard: 'poll() returns null (no crash)',
      output: '[Job B] Driver D3 free on empty queue -> No waiting requests (no crash)'
    },
    {
      id: 'neg4',
      tag: 'Job B • Queue',
      title: 'Add null / blank ride request',
      guard: 'addRideRequest() returns false',
      output: '[Job B] Add null/blank request -> accepted? false | Queue: []'
    },
    {
      id: 'neg5',
      tag: 'Job C • Stack',
      title: 'All parcels delivered (empty stack)',
      guard: '!refusedParcels.isEmpty() guard',
      output: '[Job C] All parcels delivered (stack empty) -> No return stops needed'
    },
    {
      id: 'neg6',
      tag: 'Job C • Stack',
      title: 'Unsafe pop() on empty stack',
      guard: 'catch (EmptyStackException e)',
      output: '[Job C] Unsafe pop() on empty stack caught -> EmptyStackException prevented crash'
    },
    {
      id: 'neg7',
      tag: 'Twist • List',
      title: "Cancel 'R99' or 'R1' (not in list)",
      guard: 'remove() returns false',
      output: "[Twist] Cancel 'R99' or 'R1' (not in list) -> removed? false | List unchanged: [R3, R5]"
    },
    {
      id: 'neg8',
      tag: 'Twist • List',
      title: 'Cancel from empty waiting list',
      guard: 'emptyList.remove("R3") -> false',
      output: '[Twist] Cancel from empty waiting list -> removed? false'
    }
  ];

  const negPassed = new Set();

  function renderNegativeTests() {
    const grid = $('#neg-grid');
    if (!grid) return;
    grid.innerHTML = NEGATIVE_TESTS.map((t) => {
      const done = negPassed.has(t.id);
      return `
        <div class="neg-card ${done ? 'passed' : ''}" data-neg-id="${t.id}">
          <div class="neg-card-top">
            <span class="badge ${done ? 'badge-emerald' : 'badge-slate'}">${done ? '✓ PASS' : t.tag}</span>
            <button type="button" class="btn btn-sm" data-run-neg="${t.id}" style="padding: 3px 9px; font-size: 0.72rem;">Run</button>
          </div>
          <div class="neg-title">${t.title}</div>
          <div class="neg-detail">${t.guard}</div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-run-neg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const test = NEGATIVE_TESTS.find((x) => x.id === btn.dataset.runNeg);
        if (!test) return;
        negPassed.add(test.id);
        renderNegativeTests();
        appendLog('main', test.output, 'log-ok');
      });
    });
  }

  const FULL_MAIN_OUTPUT = [
    { t: '==========================================', c: 'log-head' },
    { t: '          MekongRide Java Demo            ', c: 'log-head' },
    { t: '==========================================\n', c: 'log-head' },
    { t: '=== JOB A: Service Area Tree (Zone Fare Lookup) ===', c: 'log-info' },
    { t: '- City', c: '' },
    { t: '  - District 1 (Fare: $2.00)', c: '' },
    { t: '    - Commune 1', c: '' },
    { t: '    - Commune 2', c: '' },
    { t: '  - District 2 (Fare: $3.00)', c: '' },
    { t: '    - Commune 3', c: '' },
    { t: '    - Commune 4', c: '' },
    { t: '  - District 3 (Fare: $4.00)', c: '' },
    { t: '    - Commune 5', c: '' },
    { t: '    - Commune 6\n', c: '' },
    { t: 'Looking up: Commune 3', c: '' },
    { t: 'Path: City -> District 2 -> Commune 3 (2 steps)', c: 'log-ok' },
    { t: 'Result: Commune 3 belongs to District 2 (Zone Fare: $3.00)\n', c: 'log-ok' },
    { t: '=== JOB B: Ride Request Queue (FIFO) ===', c: 'log-info' },
    { t: 'Initial requests arrive -> Queue: [R1, R2, R3, R4]', c: '' },
    { t: 'Matched R1 to driver D1', c: 'log-ok' },
    { t: 'Matched R2 to driver D2', c: 'log-ok' },
    { t: 'Remaining queue after matching: [R3, R4]', c: '' },
    { t: 'R5 arrives -> Queue: [R3, R4, R5] (R5 is 3rd in the queue)\n', c: 'log-ok' },
    { t: '=== JOB C: Refused Parcel Stack (LIFO) ===', c: 'log-info' },
    { t: 'Outbound delivery route:', c: '' },
    { t: '  Stop A: Parcel delivered', c: '' },
    { t: '  Stop B: Parcel REFUSED -> pushed to stack', c: 'log-warn' },
    { t: '  Stop C: Parcel delivered', c: '' },
    { t: '  Stop D: Parcel REFUSED -> pushed to stack', c: 'log-warn' },
    { t: 'Stack of refused parcels (bottom -> top): [B, D]', c: '' },
    { t: 'Return route (reverse order):', c: '' },
    { t: '  Returning refused parcel to stop D', c: 'log-ok' },
    { t: '  Returning refused parcel to stop B\n', c: 'log-ok' },
    { t: '=== THE TWIST: Middle Cancellation (R4 Cancels) ===', c: 'log-info' },
    { t: 'ArrayList after removing R4  (find O(n) + shift O(n)): [R3, R5]', c: 'log-warn' },
    { t: 'LinkedList after removing R4 (find O(n) + unlink O(1)): [R3, R5]\n', c: 'log-ok' },
    { t: '=== NEGATIVE TESTS (Edge Cases & Invalid Inputs) ===', c: 'log-info' },
    ...NEGATIVE_TESTS.map((x) => ({ t: x.output, c: 'log-ok' }))
  ];

  let mainRunning = false;

  async function runFullMainDemo() {
    if (mainRunning) return;
    mainRunning = true;
    switchTab('analysis');
    clearLog('main');
    negPassed.clear();
    renderNegativeTests();

    for (const line of FULL_MAIN_OUTPUT) {
      appendLog('main', line.t, line.c);
      const negMatch = NEGATIVE_TESTS.find((x) => x.output === line.t);
      if (negMatch) {
        negPassed.add(negMatch.id);
        renderNegativeTests();
      }
      await sleep(35);
    }
    mainRunning = false;
  }

  function initAnalysisModule() {
    renderScaleBars(500);
    renderNegativeTests();

    $('#scale-slider').addEventListener('input', (e) => {
      renderScaleBars(Number(e.target.value));
    });

    $('#btn-run-neg-all').addEventListener('click', async () => {
      clearLog('main');
      appendLog('main', '=== NEGATIVE TESTS (Edge Cases & Invalid Inputs) ===', 'log-info');
      negPassed.clear();
      renderNegativeTests();
      for (const test of NEGATIVE_TESTS) {
        negPassed.add(test.id);
        renderNegativeTests();
        appendLog('main', test.output, 'log-ok');
        await sleep(140);
      }
    });

    $('#btn-console-run-main').addEventListener('click', runFullMainDemo);
    $('#btn-run-full-main').addEventListener('click', runFullMainDemo);

    $('#btn-console-copy').addEventListener('click', async () => {
      const text = $('#log-main').textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        $('#btn-console-copy').textContent = 'Copied!';
        setTimeout(() => ($('#btn-console-copy').textContent = 'Copy'), 1400);
      } catch {
        $('#btn-console-copy').textContent = 'Done';
      }
    });

    // Populate initial console preview
    FULL_MAIN_OUTPUT.forEach((line) => appendLog('main', line.t, line.c));
  }

  /* ==========================================================================
     Bootstrap All Modules
     ========================================================================== */

  renderMatchCards();
  initTreeModule();
  initQueueModule();
  initStackModule();
  initTwistModule();
  initAnalysisModule();
})();
