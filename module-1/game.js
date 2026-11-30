(() => {
  const lab = window.PracticeLab;
  const content = window.patternDetectiveContent;
  const { element, button, card, icon } = lab;

  // Each run lives in memory. Back preserves progress; restart creates a fresh run.
  let state;
  function freshRun() {
    return {
      screen: 0,
      examined: new Set(),
      sam: { order: null, placed: new Set() },
      compared: false,
      alex: { order: null, placed: new Set() }
    };
  }

  const shell = lab.createShell(document.querySelector('#practice-lab'), {
    name: 'Practice Lab 01 · ' + content.title,
    time: content.time,
    stages: 4,
    instructions: () => content.instructions.map(text => element('p', '', text)),
    restart: () => reset(),
    hasProgress: () => state.screen > 0
  });

  function reset(moveFocus = true) {
    state = freshRun();
    go(0, moveFocus);
  }

  function go(screen, moveFocus = true) {
    state.screen = screen;
    const screens = [
      welcome, investigate, () => reconstruct(content.sam, state.sam, true),
      compare, () => reconstruct(content.alex, state.alex, false), completion, finished
    ];
    shell.show(screens[screen](), screen >= 1 && screen <= 4 ? screen : null, moveFocus);
  }

  function welcome() {
    const art = element('div', 'welcome-art detective-art');
    art.innerHTML = `
      <svg viewBox="0 0 420 334" aria-hidden="true" focusable="false">
        <rect width="420" height="334" fill="var(--linen)"/>
        <path d="M34 63h54m-27-27v54m281 176h43m-21-22v44" stroke="var(--taupe)" stroke-width="2" fill="none"/>
        <path d="M33 283h118m119-232h117m-6 139h18M37 134h23" stroke="var(--taupe)" stroke-width="2" stroke-dasharray="3 6"/>
        <rect x="90" y="63" width="185" height="145" rx="12" fill="var(--denim)" stroke="var(--steel-strong)" stroke-width="2" transform="rotate(-12 182 136)"/>
        <rect x="113" y="104" width="190" height="151" rx="13" fill="var(--white)" stroke="var(--steel-strong)" stroke-width="2" transform="rotate(8 208 179)"/>
        <g transform="rotate(8 208 179)" fill="none" stroke-linecap="round">
          <path d="M133 124h76" stroke="var(--steel-strong)" stroke-width="3"/>
          <path d="M144 152v70" stroke="var(--taupe)" stroke-width="2"/>
          <path d="M162 153h105m-105 23h91m-91 23h101m-101 23h68" stroke="var(--denim)" stroke-width="3"/>
          <g fill="var(--white)" stroke="var(--steel-strong)" stroke-width="2">
            <circle cx="144" cy="153" r="4"/><circle cx="144" cy="176" r="4"/>
            <circle cx="144" cy="199" r="4"/><circle cx="144" cy="222" r="4"/>
          </g>
        </g>
        <path d="m295 183 61 74" stroke="var(--ink)" stroke-width="22" stroke-linecap="round"/>
        <path d="m295 183 61 74" stroke="var(--steel)" stroke-width="14" stroke-linecap="round"/>
        <circle cx="260" cy="139" r="58" fill="var(--blue-soft)" fill-opacity=".88" stroke="var(--ink)" stroke-width="7"/>
        <circle cx="260" cy="139" r="48" fill="none" stroke="var(--denim)" stroke-width="2"/>
        <path d="M224 135a36 36 0 0 1 30-31m-17 41 14 14 30-33" fill="none" stroke="var(--steel-strong)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    return lab.welcome({
      title: content.title, topic: content.topic, tagline: 'Investigate. Reconstruct. Understand.',
      paragraphs: content.welcome, time: content.time, art,
      begin: () => go(1), beginLabel: 'Begin Investigation'
    });
  }

  function stage(title, instructions) {
    const node = element('section', 'surface');
    const intro = element('div', 'stage-intro');
    const heading = element('h2', '', title);
    heading.id = 'screen-title';
    node.setAttribute('aria-labelledby', heading.id);
    intro.append(heading, element('p', '', instructions));
    node.append(intro);
    return { node, heading };
  }

  function buildCaseFile(data) {
    const node = element('section', 'case-file');
    node.setAttribute('aria-label', data.file);
    node.append(
      element('p', 'eyebrow', data.file),
      element('h3', '', data.title),
      element('p', '', data.scenario)
    );
    return node;
  }

  function sectionWithList(title, style, listStyle) {
    const node = element('section', style);
    const list = element('ol', listStyle);
    // Keep list semantics when visual markers are replaced by the connected layout.
    list.setAttribute('role', 'list');
    node.append(element('h3', '', title), list);
    return { node, list };
  }

  function investigate() {
    const view = stage('Investigate the Evidence', 'Open the five evidence cards in any order to examine what happened.');
    const layout = element('div', 'investigation');
    const timeline = sectionWithList('Evidence Timeline', 'evidence-area', 'evidence-list timeline');
    const count = element('p', 'support evidence-summary');
    timeline.list.before(count);
    const nav = lab.navigation({ back: () => go(0), advance: () => go(2) });

    function updateCount() {
      const total = content.sam.evidence.length;
      count.textContent = state.examined.size + ' of ' + total + ' pieces of evidence examined';
      nav.next.disabled = state.examined.size !== total;
    }

    content.sam.evidence.forEach((evidence, index) => {
      const entry = element('li');
      const detail = element('p', 'evidence-detail', evidence.text);
      detail.id = evidence.id + '-detail';
      const status = element('span', 'support reveal-state');
      status.setAttribute('aria-hidden', 'true');
      const label = 'Evidence ' + (index + 1);
      const toggle = card('', () => {
        const opening = detail.hidden;
        updateCard(opening);
        if (opening && !state.examined.has(evidence.id)) {
          state.examined.add(evidence.id);
          updateCount();
          shell.announce(label + '. ' + evidence.text + ' ' + count.textContent + '.');
        } else if (opening) {
          shell.announce(label + '. ' + evidence.text);
        }
      });
      toggle.classList.add('evidence-toggle');
      toggle.setAttribute('aria-controls', detail.id);
      toggle.append(
        icon('M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6'),
        element('span', '', label),
        status
      );

      function updateCard(open) {
        detail.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        status.textContent = open ? 'Examined' : state.examined.has(evidence.id) ? 'Reopen' : 'Unopened';
      }

      updateCard(state.examined.has(evidence.id));
      entry.append(toggle, detail);
      timeline.list.append(entry);
    });

    updateCount();
    layout.append(buildCaseFile(content.sam), timeline.node);
    view.node.append(layout, nav.node);
    return view;
  }

  function slotContent(slot, status, detail) {
    const fragment = document.createDocumentFragment();
    fragment.append(element('span', 'slot-label', slot.label));
    if (status) fragment.append(element('span', 'support slot-state', status));
    if (detail) fragment.append(element('span', 'slot-detail support', detail));
    return fragment;
  }

  function reconstruct(data, run, guided) {
    const view = stage(
      guided ? 'Reconstruct the Pattern' : 'Investigate a New Case',
      guided
        ? 'Select an evidence card and then a board position, or drag the card to its position. Use the five elements to reconstruct Sam’s evening.'
        : 'Read the new case, then reconstruct Alex’s pattern. Select and place the evidence, or drag each card into position.'
    );
    if (!run.order) run.order = lab.shuffle(data.evidence);
    const complete = () => run.placed.size === data.evidence.length;
    const layout = element('div', 'placement-layout');
    const collection = sectionWithList('Evidence Collection', 'evidence-area', 'evidence-list');
    const board = sectionWithList('Behavioral Pattern Board', 'pattern-area', 'pattern-list');
    const status = element('p', 'support evidence-summary');
    collection.list.before(status);
    const left = element('div', 'collection');
    const panel = lab.feedback('Placement guidance', ['Choose an evidence card to begin.']);
    panel.node.tabIndex = -1;
    const nav = lab.navigation({
      back: () => go(guided ? 1 : 3), advance: () => go(guided ? 3 : 5), ready: complete(),
      label: guided ? 'Continue' : 'Continue to Debrief'
    });
    let active = null;
    let lastAttempt = null;
    const sources = new Map();
    const slots = new Map();

    function report(title, messages, tone) {
      panel.set(title, messages, tone);
      shell.announce([title, ...messages].join(' '));
    }

    function showHint() {
      const evidence = active || lastAttempt;
      report('Hint', [evidence
        ? evidence.hint
        : 'Select an evidence card to get guidance about where it fits. As you read, consider what happened before, what Alex did, and what followed.'
      ], 'hint');
    }

    const hint = guided ? null : lab.hint(showHint);
    if (hint) panel.node.append(hint);
    const interaction = lab.selectAndPlace({
      select(key) {
        active = data.evidence.find(item => item.id === key) || null;
        if (active) report('Evidence selected', [active.text, 'Choose a position on the board.'], 'guide');
        else report('Placement guidance', ['Choose an evidence card to place.'], 'guide');
      },
      place(key, slotId) {
        const slot = content.elements.find(item => item.id === slotId);
        const evidence = data.evidence.find(item => item.id === key);
        if (!evidence) {
          report('Choose evidence first', ['Select a card from the evidence collection, then choose a board position.'], 'guide');
          sources.values().next().value?.firstElementChild.focus();
          return;
        }
        if (evidence.slot !== slotId) {
          lastAttempt = evidence;
          report('Evidence returned to the collection', [
            guided ? evidence.hint : 'This evidence does not fit ' + slot.label + '. Select Hint for guidance, or try a different position.'
          ], 'retry');
          panel.node.focus();
          return;
        }
        lastAttempt = null;
        run.placed.add(slotId);
        fillSlot(slot, evidence);
        sources.get(key).remove();
        sources.delete(key);
        updateStatus();
        const confirmation = evidence.confirm || 'Correct. This evidence fits ' + slot.label + '.';
        if (complete()) {
          showSummary(confirmation);
        } else {
          report('Evidence placed', [confirmation], 'success');
        }
        panel.node.focus();
      }
    });

    function fillSlot(slot, evidence) {
      const filled = element('div', 'slot-card slot-filled');
      filled.append(slotContent(slot, 'Placed', evidence.text));
      slots.get(slot.id).replaceChildren(filled);
    }

    function updateStatus() {
      status.textContent = complete()
        ? 'All evidence is on the board.'
        : 'Evidence remaining: ' + (data.evidence.length - run.placed.size);
      nav.next.disabled = !complete();
      if (hint) hint.hidden = complete();
    }

    function showSummary(confirmation) {
      const messages = confirmation ? [confirmation, data.summary] : [data.summary];
      report('Pattern Reconstructed', messages, 'success');
    }

    for (const evidence of run.order) {
      if (run.placed.has(evidence.slot)) continue;
      const entry = element('li');
      const source = interaction.source(evidence.id, '');
      source.classList.add('source-card');
      const selected = element('span', 'support source-selected', 'Selected');
      selected.setAttribute('aria-hidden', 'true');
      source.append(element('span', 'source-text', evidence.text), selected);
      entry.append(source);
      sources.set(evidence.id, entry);
      collection.list.append(entry);
    }

    for (const slot of content.elements) {
      const entry = element('li');
      slots.set(slot.id, entry);
      board.list.append(entry);
      if (run.placed.has(slot.id)) {
        fillSlot(slot, data.evidence.find(item => item.slot === slot.id));
      } else {
        const target = interaction.destination(slot.id, '');
        target.classList.add('slot-empty');
        target.append(slotContent(slot, '', guided ? slot.definition : ''));
        entry.append(target);
      }
    }

    updateStatus();
    left.append(panel.node, collection.node);
    layout.append(left, board.node);
    view.node.append(data === content.alex ? buildCaseFile(data) : caseReminder(data), layout, nav.node);

    if (complete()) {
      // Revisiting a completed board retains its instructional summary.
      panel.set('Pattern Reconstructed', [data.summary], 'success');
    }
    return view;
  }

  function caseReminder(data) {
    const reminder = element('p', 'eyebrow', data.file + ' · ' + data.title);
    return reminder;
  }

  function compare() {
    const view = stage('Examine What Changes', 'Read the alternative account. Select the evidence on Evening B that the new evidence should replace.');
    const scenario = buildCaseFile({
      file: 'Alternative Account',
      title: 'Another evening at Sam’s',
      scenario: content.alternative.scenario
    });
    const newEvidence = element('div', 'new-evidence');
    newEvidence.append(element('strong', '', 'New evidence'), element('p', '', content.alternative.evidence));
    const boards = element('div', 'comparison');
    const original = sectionWithList('Evening A · Original', 'pattern-area', 'pattern-list');
    const alternative = sectionWithList('Evening B · Alternative', 'pattern-area', 'pattern-list');
    boards.append(original.node, alternative.node);
    const panel = lab.feedback('Compare the accounts', ['Which part of the pattern does the new evidence change?']);
    panel.node.classList.add('comparison-feedback');
    const nav = lab.navigation({ back: () => go(2), advance: () => go(4), ready: state.compared });

    function report(title, messages, tone) {
      panel.set(title, messages, tone);
      shell.announce([title, ...messages].join(' '));
    }

    function change(slot, item) {
      if (slot !== content.alternative.slot) {
        const label = content.elements.find(item => item.id === slot).label;
        report(label + ' stays the same', [content.alternative.unchanged[slot], 'Compare the new evidence with the events on Evening B.'], 'hint');
        item.append(panel.node);
        return;
      }
      state.compared = true;
      boards.after(panel.node);
      renderBoards();
      report('Trigger replaced', content.alternative.summary, 'success');
      nav.next.disabled = false;
      const heading = alternative.node.querySelector('h3');
      heading.tabIndex = -1;
      heading.focus();
    }

    function renderBoards() {
      original.list.replaceChildren();
      alternative.list.replaceChildren();
      for (const slot of content.elements) {
        const evidence = content.sam.evidence.find(item => item.slot === slot.id);
        const originalCard = element('li', 'slot-card');
        originalCard.append(slotContent(slot, '', evidence.text));
        original.list.append(originalCard);

        if (state.compared) {
          const changed = slot.id === content.alternative.slot;
          const item = element('li', 'slot-card ' + (changed ? 'slot-changed' : 'slot-unchanged'));
          item.append(slotContent(slot, changed ? 'Changed' : 'Same as Evening A', changed ? content.alternative.evidence : evidence.text));
          alternative.list.append(item);
        } else {
          const item = element('li');
          const target = card('', () => change(slot.id, item));
          target.classList.add('compare-option');
          target.append(slotContent(slot, '', evidence.text), element('span', 'support slot-state', 'Replace ' + slot.label.toLowerCase()));
          item.append(target);
          alternative.list.append(item);
        }
      }
    }

    renderBoards();
    if (state.compared) panel.set('Trigger replaced', content.alternative.summary, 'success');
    view.node.append(scenario, newEvidence, boards, panel.node, nav.node);
    return view;
  }

  function completion() {
    return lab.completion({
      ...content.completion, subtitle: content.title, play: () => reset(), finish: () => go(6)
    });
  }

  function finished() {
    const view = stage('Practice Lab Finished', 'Return to your Canvas module to continue. Your investigation is complete, and no submission is required.');
    view.node.append(button('Play Again', () => reset()));
    return view;
  }

  reset(false);
})();
