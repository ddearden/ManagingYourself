/* The deterministic rules can also be loaded directly by Node for verification. */
const AttentionBudget = (() => {
  const rules = {
    blocks: 6,
    minutesPerBlock: 10,
    startingEnergy: 5,
    maxEnergy: 6,
    requiredWork: 8,
    focusEnergyCost: 2,
    messageEnergyCost: 1,
    breakRecovery: 3,
    switchingReduction: 1,
    interruptionReduction: 1,
    notificationBlocks: [2, 4],
    workByEnergy: [[3, 3], [1, 2], [0, 1]]
  };
  const actions = ['focus', 'message', 'break', 'prepare', 'browse'];
  const totalMinutes = rules.blocks * rules.minutesPerBlock;

  function start() {
    return {
      block: 0, time: totalMinutes, energy: rules.startingEnergy, work: 0,
      addressed: false, prepared: false, previous: null, interruptions: 0,
      switches: 0, history: []
    };
  }

  function notification(session) {
    const next = session.block + 1;
    return !session.prepared && rules.notificationBlocks.includes(next) ? next : null;
  }

  function available(session) {
    if (session.block >= rules.blocks) return [];
    return actions.filter(action =>
      (action !== 'prepare' || !session.prepared) &&
      (action !== 'focus' || session.work < rules.requiredWork)
    );
  }

  function takeAction(session, action) {
    if (!available(session).includes(action)) throw new RangeError('Unavailable work session action: ' + action);

    const next = { ...session, block: session.block + 1, time: session.time - rules.minutesPerBlock, previous: action };
    const incoming = notification(session);
    const event = {
      block: next.block, action, incoming, switched: false, interrupted: false, firstResponse: false,
      startMinute: totalMinutes - session.time, endMinute: totalMinutes - next.time
    };

    switch (action) {
      case 'focus': {
        const [, potential] = rules.workByEnergy.find(([minimum]) => session.energy >= minimum);
        event.switched = ['message', 'browse'].includes(session.previous);
        event.interrupted = incoming !== null;
        let progress = potential;
        if (event.switched) progress -= rules.switchingReduction;
        if (event.interrupted) progress -= rules.interruptionReduction;
        next.work = Math.min(rules.requiredWork, session.work + Math.max(0, progress));
        next.energy = Math.max(0, session.energy - rules.focusEnergyCost);
        next.switches += Number(event.switched);
        next.interruptions += Number(event.interrupted);
        break;
      }
      case 'message':
        next.energy = Math.max(0, session.energy - rules.messageEnergyCost);
        next.addressed = true;
        event.firstResponse = !session.addressed;
        break;
      case 'break':
        next.energy = Math.min(rules.maxEnergy, session.energy + rules.breakRecovery);
        break;
      case 'prepare':
        next.prepared = true;
        break;
    }

    next.history = [...session.history, {
      ...event, energy: next.energy, work: next.work, energyBefore: session.energy,
      energyChange: next.energy - session.energy, workChange: next.work - session.work
    }];
    return next;
  }

  return { rules, totalMinutes, start, available, notification, takeAction };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = AttentionBudget;

if (typeof window !== 'undefined') (() => {
  const lab = window.PracticeLab;
  const copy = window.AttentionBudgetContent;
  const { rules, totalMinutes, start, available, notification, takeAction } = AttentionBudget;
  const { element, button, card, icon, feedback, navigation } = lab;
  const time = '5–7 minutes';
  const resourceNote = 'Draft progress shows the remaining portion of the draft. Preliminary work is already done.';
  const takeaway = 'Your environment, timing, habits, and strategies can all influence your ability to sustain focus.';
  let state;

  const shell = lab.createShell(document.querySelector('#practice-lab'), {
    name: copy.title, time, stages: 4,
    hasProgress: () => state.started,
    restart: () => reset(),
    instructions: () => [
      'Survey the four parts of your workspace. Then choose an action for each of the six 10-minute blocks. Each choice advances simulated time immediately. You can take as long as you need to decide.',
      'Try a different approach under the same starting conditions and compare the results. In the final challenge, build a plan for a short reading session.',
      copy.note,
      'Use Tab to move between controls and Enter or Space to activate them. In the toolkit, select a strategy and then choose an area. You can move or remove a placed strategy.',
      'This activity is ungraded. You can restart or try again at any time.'
    ].map(text => element('p', '', text))
  });

  function reset(moveFocus = true) {
    state = { started: false, session: start(), completed: [], experiment: '', plan: new Map() };
    const art = document.querySelector('#attention-art').content.firstElementChild.cloneNode(true);
    shell.show(lab.welcome({
      title: copy.title, topic: 'Practice Lab 03', tagline: copy.tagline, paragraphs: copy.welcome, time, art,
      beginLabel: 'Begin Work Session',
      begin: () => {
        state.started = true;
        shell.show(survey(), 1);
      }
    }), null, moveFocus);
  }

  function stage(title, label, paragraphs = []) {
    const node = element('section', 'surface attention-stage');
    const heading = element('h2', 'game-title', title);
    const intro = element('div', 'stage-intro');
    heading.id = 'screen-title';
    node.setAttribute('aria-labelledby', heading.id);
    if (label) intro.append(element('p', 'eyebrow', label));
    intro.append(heading, ...paragraphs.map(text => element('p', '', text)));
    node.append(intro);
    return { node, heading };
  }

  function panel(title, className = 'attention-panel') {
    const node = element('section', className);
    node.append(element('h3', '', title));
    return node;
  }

  function controls(...buttons) {
    const row = element('div', 'actions');
    row.append(...buttons);
    return row;
  }

  function resources() {
    const grid = element('div', 'attention-resources');
    const fields = [
      ['time', 'Time Remaining', totalMinutes, 'simulated minutes', 'M12 7v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'],
      ['energy', 'Mental Energy', rules.maxEnergy, 'energy units', 'M3 6h16v12H3z M19 10h2v4h-2 M8 9v6 M13 9v6'],
      ['work', 'Draft Progress', rules.requiredWork, 'work units', copy.actions.focus.icon]
    ];
    const setters = fields.map(([key, label, max, unit, path]) => {
      const tile = element('div', 'attention-resource');
      const title = element('p', 'attention-label');
      title.append(icon(path), document.createTextNode(label));
      const value = element('p', 'attention-value');
      const bar = element('progress');
      bar.max = max;
      bar.setAttribute('aria-label', label);
      tile.append(title, value, bar);
      grid.append(tile);
      return session => {
        bar.value = session[key];
        const amount = session[key] + ' of ' + max + ' ' + unit;
        bar.setAttribute('aria-valuetext', amount);
        value.textContent = amount;
      };
    });
    return { grid, update: session => setters.forEach(set => set(session)) };
  }

  function survey() {
    const view = stage('One Hour, Competing Demands', 'Survey Your Environment', copy.survey);
    const workspace = panel('Examine Your Workspace');
    workspace.append(element('p', 'support', 'Open the four areas in any order.'));
    const areas = element('div', 'attention-workspace');
    const revealed = new Set();
    const nav = navigation({
      advance: () => shell.show(workSession(), 2), label: 'Begin Managing Your Attention'
    });
    const guidance = feedback('What can compete for attention?', [
      'Notifications, environmental conditions, fatigue, and thoughts about other responsibilities can all compete for attention.',
      'Recognizing these influences helps you make more intentional decisions about where to direct your effort.'
    ]);
    guidance.node.hidden = true;
    for (const [label, path, text] of copy.workspace) {
      const group = element('div', 'attention-disclosure');
      const detail = element('p', 'support', text);
      detail.id = 'workspace-' + areas.childElementCount;
      detail.hidden = true;
      const control = card('', () => {
        detail.hidden = !detail.hidden;
        control.setAttribute('aria-expanded', String(!detail.hidden));
        if (detail.hidden) return;
        revealed.add(label);
        control.querySelector('.workspace-state').textContent = 'Examined';
        let announcement = label + '. ' + text;
        if (revealed.size === copy.workspace.length && nav.next.disabled) {
          nav.next.disabled = false;
          guidance.node.hidden = false;
          announcement += ' All four workspace areas examined. Begin Managing Your Attention is available.';
        }
        shell.announce(announcement);
      });
      const name = element('span', 'attention-label');
      name.append(icon(path), document.createTextNode(label));
      control.append(name, element('span', 'support workspace-state', 'Examine'));
      control.setAttribute('aria-expanded', 'false');
      control.setAttribute('aria-controls', detail.id);
      group.append(control, detail);
      areas.append(group);
    }
    workspace.append(areas);
    const initial = panel('Starting Resources');
    const display = resources();
    display.update(state.session);
    initial.append(display.grid, element('p', 'support', resourceNote),
      element('p', '', 'Important message: Pending. Nonessential notifications: Enabled.'));
    view.node.append(workspace, initial, guidance.node, nav.node);
    return view;
  }

  const signed = value => value > 0 ? '+' + value : String(value);

  function consequences(event) {
    const text = [];
    if (event.switched) text.push('Returning to the assignment required some reorientation after your attention shifted to another activity.');
    if (event.interrupted) text.push('A nonessential notification competed for your attention during focused work.');
    switch (event.action) {
      case 'focus':
        if (event.energyBefore === 0) text.push('At zero energy, a block still offers some potential for draft progress.');
        else if (event.energyBefore < rules.workByEnergy[0][0]) text.push('Lower starting energy limited the amount of draft work possible in this block.');
        if (event.work === rules.requiredWork) text.push('You finished the remaining portion of the draft.');
        break;
      case 'message':
        if (event.firstResponse) {
          text.push('You responded to the important message.');
          if (event.block < rules.blocks) text.push('Returning immediately to the draft may require reorientation.');
        } else {
          text.push('No additional message needed an immediate response. Checking again used a block that could have gone to another activity.');
        }
        break;
      case 'break':
        text.push(event.energyChange ? 'This simulation assumes a restorative break. The block restored mental energy.' :
          'Your energy was already full. This restorative break used time while leaving your energy at its maximum.');
        break;
      case 'prepare':
        text.push(event.incoming ? 'You silenced the incoming notification and future nonessential alerts. You can still check for the important message.' :
          'You invested a block in reducing distractions. You can still check for messages intentionally.');
        break;
      case 'browse':
        text.push('Browsing gave you a change of activity. It used a block, and returning immediately to the draft may require reorientation.');
        break;
    }
    return text;
  }

  function timelineEntry(event) {
    const item = element('li');
    const title = element('p', 'attention-label');
    title.append(icon(copy.actions[event.action].icon),
      document.createTextNode(copy.actions[event.action].label));
    const details = [];
    if (event.interrupted) details.push('Notification affected work.');
    if (event.switched) details.push('Reorientation affected work.');
    if (event.firstResponse) details.push('Important message addressed.');
    else if (event.action === 'message') details.push('No urgent message remained.');
    if (event.action === 'prepare') details.push('Nonessential notifications silenced.');
    if (event.action === 'break') details.push(event.energyChange ? 'Energy restored.' : 'Energy was already full.');
    item.append(element('p', 'support attention-interval', 'Minutes ' + event.startMinute + '–' + event.endMinute),
      title, element('p', 'support', 'Draft ' + event.work + '/' + rules.requiredWork + ' (' + signed(event.workChange) +
        ') · Energy ' + event.energy + '/' + rules.maxEnergy + ' (' + signed(event.energyChange) + ')'));
    if (details.length) item.append(element('p', 'support attention-event', details.join(' ')));
    return item;
  }

  function timeline(session, title) {
    const node = panel(title);
    const list = element('ol', 'attention-timeline');
    list.setAttribute('role', 'list');
    const empty = element('p', 'support', 'Your actions will appear here as you complete each block.');
    list.append(...session.history.map(timelineEntry));
    empty.hidden = session.history.length > 0;
    list.hidden = !session.history.length;
    node.append(empty, list);
    return {
      node,
      add(event) {
        empty.hidden = true;
        list.hidden = false;
        list.append(timelineEntry(event));
      }
    };
  }

  function workSession() {
    const number = state.completed.length + 1;
    const stageNumber = number === 1 ? 2 : 3;
    const view = stage('Work Session ' + number, number === 1 ? 'Spend Your Attention' : 'Redesign Your Focus',
      ['Each action uses one ' + rules.minutesPerBlock + '-minute block. Choose how to spend the time you have.']);
    if (state.experiment) view.node.append(element('p', 'attention-plan', 'Strategy to explore: ' + state.experiment));
    const display = resources();
    const statusGrid = element('div', 'attention-pair');
    const responsibilities = panel('Responsibilities');
    const draft = element('p');
    const message = element('p');
    responsibilities.append(draft, message);
    const settings = panel('Environmental Conditions');
    const notices = element('p');
    const alert = element('p', 'attention-alert support');
    settings.append(notices, alert);
    statusGrid.append(responsibilities, settings);
    const options = panel('Choose an Action', 'attention-options');
    const block = element('p', 'support');
    const buttons = element('div', 'attention-action-grid');
    const response = feedback('Latest Action', ['Choose an action to begin.']);
    const history = timeline(state.session, 'Work Session History');
    const actionButtons = new Map();
    const statusLabels = new Map();

    for (const [key, action] of Object.entries(copy.actions)) {
      const control = card('', () => act(key));
      const title = element('span', 'attention-label');
      title.append(icon(action.icon), document.createTextNode(action.label));
      const detail = element('span', 'support attention-tradeoff', action.tradeoff);
      const status = element('span', 'support attention-unavailable');
      status.hidden = true;
      control.append(title, detail, status);
      buttons.append(control);
      actionButtons.set(key, control);
      statusLabels.set(key, status);
    }

    function update() {
      const session = state.session;
      const incoming = notification(session);
      display.update(session);
      block.textContent = 'Block ' + (session.block + 1) + ' of ' + rules.blocks;
      const draftStatus = session.work === rules.requiredWork ? 'Complete' : session.work ? 'In progress' : 'Pending';
      draft.textContent = 'Finish the remaining draft: ' + draftStatus;
      message.textContent = 'Respond to the important message: ' + (session.addressed ? 'Complete' : 'Pending');
      notices.textContent = 'Nonessential notifications: ' + (session.prepared ? 'Silenced' : 'Enabled');
      alert.textContent = incoming ? 'Incoming notification: ' + copy.notifications[incoming] : 'No incoming notification this block.';
      alert.classList.toggle('has-notification', Boolean(incoming));
      const allowed = available(session);
      for (const [key, control] of actionButtons) {
        control.disabled = !allowed.includes(key);
        const status = statusLabels.get(key);
        status.hidden = !control.disabled;
        status.textContent = key === 'focus' ? 'Draft complete' : 'Environment already prepared';
      }
    }

    function act(key) {
      state.session = takeAction(state.session, key);
      const event = state.session.history.at(-1);
      if (state.session.block === rules.blocks) {
        state.completed.push(state.session);
        shell.show(number === 1 ? firstOutcome() : comparison(), stageNumber);
        showLast(state.session);
        return;
      }
      update();
      const result = actionFeedback(event);
      response.set(copy.actions[key].label, result);
      history.add(event);
      const relevant = [
        event.switched ? 'Task switching affected progress.' : '',
        event.interrupted ? 'A notification affected progress.' : '',
        copy.notifications[notification(state.session)] || ''
      ].filter(Boolean);
      if (actionButtons.get(key).disabled) actionButtons.get(available(state.session)[0]).focus();
      shell.announce([copy.actions[key].label + '.', result[0],
        state.session.time + ' simulated minutes remain.', ...relevant].join(' '));
    }

    options.append(block, buttons);
    view.node.append(display.grid, element('p', 'support', resourceNote), statusGrid, response.node, options,
      history.node, element('p', 'support attention-model-note', copy.note));
    update();
    return view;
  }

  function actionFeedback(event) {
    return [
      rules.minutesPerBlock + ' simulated minutes used. Draft change ' + signed(event.workChange) +
      ' (' + event.work + '/' + rules.requiredWork + '). Energy change ' + signed(event.energyChange) +
      ' (' + event.energy + '/' + rules.maxEnergy + ').',
      ...consequences(event)
    ];
  }

  function count(session, action) {
    return session.history.filter(event => event.action === action).length;
  }

  const metrics = [
    ['Draft progress', session => session.work + ' of ' + rules.requiredWork + ' work units'],
    ['Important message addressed', session => session.addressed ? 'Complete' : 'Pending'],
    ['Mental energy remaining', session => session.energy + ' of ' + rules.maxEnergy + ' units'],
    ['Focused work blocks', session => count(session, 'focus')],
    ['Interruptions affecting work', session => session.interruptions],
    ['Task-switching costs', session => session.switches],
    ['Purposeful breaks', session => count(session, 'break')],
    ['Environment prepared', session => session.prepared ? 'Yes' : 'No']
  ];

  function summarize(session) {
    const focused = count(session, 'focus');
    const focusTimes = session.history.filter(event => event.action === 'focus').map(event => event.block);
    const response = session.history.find(event => event.firstResponse);
    const reorientation = session.history.filter(event => event.switched).map(event => event.block);
    const interrupts = session.history.filter(event => event.interrupted).map(event => event.block);
    const review = [
      focused ? 'You directed attention to the draft in ' + blocks(focusTimes) + ' and completed ' + session.work + ' of ' + rules.requiredWork + ' remaining work units.' :
        'You spent the session on activities other than focused work. The draft remained at ' + session.work + ' of ' + rules.requiredWork + ' work units.',
      response ? 'You responded to the important message in block ' + response.block + '.' :
        'The important message was still pending at the end of the hour.'
    ];
    if (interrupts.length) review.push('Nonessential notifications affected focused work in ' + blocks(interrupts) + '.');
    if (reorientation.length) review.push('Returning from messages or browsing required reorientation in ' + blocks(reorientation) + '.');
    const recovered = session.history.filter(event => event.energyChange > 0).map(event => event.block);
    const depleted = session.history.find(event => event.energyBefore > 0 && event.energy === 0);
    if (recovered.length) review.push('Purposeful breaks restored energy in ' + blocks(recovered) + '.');
    if (depleted) review.push('Mental energy first reached zero in block ' + depleted.block + '. Focused work still had some potential afterward.');
    return review;
  }

  function blocks(numbers) {
    return (numbers.length === 1 ? 'block ' : 'blocks ') + numbers.join(', ');
  }

  function showLast(session) {
    const last = session.history.at(-1);
    shell.announce('Session complete. ' + copy.actions[last.action].label + '. ' + actionFeedback(last).join(' '));
  }

  function firstOutcome() {
    const session = state.completed[0];
    const view = stage('Session 1 Outcome', 'Spend Your Attention', ['Your six-block work session is complete.']);
    const overview = panel('Where You Finished');
    const facts = element('dl', 'attention-facts');
    for (const [label, get] of metrics) {
      const row = element('div');
      row.append(element('dt', '', label), element('dd', '', String(get(session))));
      facts.append(row);
    }
    overview.append(facts);
    const last = session.history.at(-1);
    view.node.append(feedback('Last Block · ' + copy.actions[last.action].label, actionFeedback(last)).node, overview,
      feedback('How the Session Unfolded', summarize(session)).node, timeline(session, 'Session 1 Timeline').node,
      navigation({ ready: true, label: 'Redesign Your Focus', advance: () => shell.show(redesign(), 3) }).node);
    return view;
  }

  function redesign() {
    const first = state.completed[0];
    const additional = state.completed.length > 1;
    const view = stage(additional ? 'Explore Another Strategy' : 'Redesign Your Focus', additional ? 'Redesign Your Focus' : '', [
      'Work through the same situation again. Try one change you could learn from, or choose your own approach.'
    ]);
    const plan = panel('Plan Your Next Session');
    const picker = element('select', 'attention-select');
    picker.id = 'attention-strategy';
    for (const [index, text] of ['Use my own approach', ...copy.strategies].entries()) {
      const option = element('option', '', text);
      option.value = index ? text : '';
      picker.append(option);
    }
    const label = element('label', 'support', 'Strategy to test (optional)');
    label.htmlFor = picker.id;
    const next = button('Begin Work Session ' + (state.completed.length + 1), () => {
      state.session = start();
      state.experiment = picker.value;
      shell.show(workSession(), 3);
    }, 'primary');
    plan.append(label, picker, controls(next));
    if (additional) plan.append(button('Back to Comparison', () => shell.show(comparison(), 3)));
    view.node.append(plan, feedback('Patterns in Session 1', summarize(first)).node, timeline(first, 'Session 1 Timeline').node);
    return view;
  }

  function compareText(first, latest) {
    const observations = [];
    if (latest.work !== first.work) {
      const direction = latest.work > first.work ? 'more' : 'less';
      observations.push('You completed ' + direction + ' draft work in the later session. Compare how you divided the blocks among focus, messages, breaks, and other activities.');
    }
    if (latest.addressed !== first.addressed) {
      observations.push(latest.addressed ? 'You made time for the important message in the later session.' :
        'You left the important message pending in the later session. Consider how the time you spent elsewhere affected that responsibility.');
    }
    if (latest.interruptions !== first.interruptions) {
      const fewer = latest.interruptions < first.interruptions;
      observations.push(fewer && latest.prepared ?
        'Fewer notifications affected focused work in the later session. After you prepared the environment, nonessential notifications were silenced.' :
        'Notifications affected ' + (fewer ? 'fewer' : 'more') + ' focus blocks in the later session. Look at what you were doing in blocks ' + rules.notificationBlocks.join(' and ') + '.');
    }
    if (latest.switches !== first.switches) observations.push('You incurred ' + (latest.switches < first.switches ? 'fewer' : 'more') + ' task-switching costs in the later session. Look for focused work directly after messages or browsing.');
    if (latest.energy !== first.energy) observations.push('You ended the later session with ' + (latest.energy > first.energy ? 'more' : 'less') + ' mental energy. Compare the timing of focused work, messages, and breaks.');
    if (!observations.length) observations.push('The sessions ended with similar resource and responsibility outcomes. Compare the timelines to see how the blocks unfolded.');
    observations.push(takeaway);
    return observations;
  }

  function comparison() {
    const first = state.completed[0];
    const latest = state.completed.at(-1);
    const latestTitle = 'Session ' + state.completed.length;
    const view = stage('Compare Your Work Sessions', 'Redesign Your Focus', [
      'Both sessions began under the same conditions. Look at what your choices made possible and where you faced trade-offs.'
    ]);
    const table = element('table', 'attention-comparison');
    const head = element('thead');
    const heading = element('tr');
    for (const label of ['Outcome', 'Session 1', latestTitle]) {
      const column = element('th', '', label);
      column.scope = 'col';
      heading.append(column);
    }
    head.append(heading);
    const body = element('tbody');
    for (const [label, get] of metrics) {
      const row = element('tr');
      const rowLabel = element('th', '', label);
      rowLabel.scope = 'row';
      const initial = String(get(first));
      const later = String(get(latest));
      row.append(rowLabel, element('td', '', initial), element('td', initial !== later ? 'attention-changed' : '', later));
      body.append(row);
    }
    table.append(element('caption', '', 'Outcomes by Session'), head, body);
    const histories = element('div', 'attention-pair attention-histories');
    histories.append(timeline(first, 'Session 1 Timeline').node, timeline(latest, latestTitle + ' Timeline').node);
    const last = latest.history.at(-1);
    view.node.append(feedback('Last Block · ' + copy.actions[last.action].label, actionFeedback(last)).node, table,
      feedback('What Changed Across Sessions', compareText(first, latest)).node, histories,
      controls(button('Explore Another Strategy', () => shell.show(redesign(), 3)),
        button('Continue to the Transfer Challenge', () => shell.show(transfer(), 4), 'primary')));
    return view;
  }

  function transfer() {
    const data = copy.transfer;
    const view = stage('The Difficult Reading', 'Transfer Your Strategy', data.reading);
    const toolkit = panel('Attention Management Toolkit');
    const sources = element('div', 'attention-toolkit');
    const areas = element('div', 'attention-areas');
    const sourceControls = new Map();
    const destinations = new Map();
    const selection = element('p', 'support attention-selection', 'Select a strategy, then choose where to place it.');
    const instructions = element('p', 'support', 'Place at least one strategy in each area. To move a strategy, select it again and choose a new area. You can use the same area for several strategies.');
    const review = navigation({ label: 'Review My Strategy', advance: () => shell.show(transferReview(), 4) });
    let selected = null;

    const input = lab.selectAndPlace({
      select(key) {
        selected = key;
        selection.textContent = key ? data.cards[key][0] + ' selected. Choose an area.' : 'Select a strategy, then choose where to place it.';
        renderDestinations();
        if (key) shell.announce(selection.textContent);
      },
      place(key, area) {
        if (!key) {
          shell.announce('Select a strategy from the toolkit first.');
          return;
        }
        state.plan.set(key, area);
        renderPlan();
        shell.announce(data.cards[key][0] + ' placed in ' + data.areas.find(([id]) => id === area)[1] + '.');
      }
    });

    function renderDestinations() {
      for (const entry of destinations.values()) {
        entry.control.textContent = selected ? 'Place in ' + entry.label : 'Choose ' + entry.label;
        entry.control.setAttribute('aria-disabled', String(!selected));
      }
    }

    function renderPlan() {
      for (const [key, source] of sourceControls) {
        const area = data.areas.find(([id]) => id === state.plan.get(key));
        source.status.textContent = area ? 'Placed · ' + area[1] : 'Available';
      }
      for (const [area, { list }] of destinations) {
        const keys = [...state.plan.keys()].filter(key => state.plan.get(key) === area);
        list.replaceChildren(...keys.map(key => {
          const label = data.cards[key][0];
          const item = element('li');
          const remove = button('Remove', () => {
            state.plan.delete(key);
            renderPlan();
            sourceControls.get(key).control.focus();
            shell.announce(label + ' removed.');
          });
          remove.setAttribute('aria-label', 'Remove ' + label);
          item.append(element('span', '', label), remove);
          return item;
        }));
        if (!keys.length) list.append(element('li', 'support attention-empty', 'No strategies placed'));
      }
      review.next.disabled = !data.areas.every(([id]) => [...state.plan.values()].includes(id));
    }

    for (const [key, [label]] of Object.entries(data.cards)) {
      const control = input.source(key, label);
      const status = element('span', 'support attention-placement');
      control.append(status);
      sourceControls.set(key, { control, status });
      sources.append(control);
    }
    for (const [key, title, description] of data.areas) {
      const area = panel(title);
      const list = element('ul', 'attention-placed');
      list.setAttribute('role', 'list');
      const control = input.destination(key, '');
      destinations.set(key, { control, label: title, list });
      area.append(element('p', 'support', description), list, control);
      areas.append(area);
    }
    toolkit.append(instructions, sources, selection);
    view.node.append(toolkit, areas, review.node);
    renderDestinations();
    renderPlan();
    return view;
  }

  function transferReview() {
    const data = copy.transfer;
    const view = stage('Review Your Strategy', 'Transfer Your Strategy', [
      'Consider how each part of your plan fits the reading, the setting, and the 30 minutes you have.'
    ]);
    for (const [index, [area, title]] of data.areas.entries()) {
      const section = panel(title);
      const notes = element('ul', 'attention-review');
      notes.setAttribute('role', 'list');
      for (const [key, placement] of state.plan) {
        if (placement !== area) continue;
        const [label, ...guidance] = data.cards[key];
        const item = element('li');
        item.append(element('strong', '', label), element('p', 'support', guidance[index]));
        notes.append(item);
      }
      section.append(notes);
      view.node.append(section);
    }
    const considerations = [];
    const preparation = [...state.plan.values()].filter(area => area === 'before').length;
    if (preparation >= 3) considerations.push('You have several preparation steps. Consider how much time they leave for reading and which steps could be brief.');
    if (!state.plan.has('thoughts')) considerations.push('Think about how you could handle thoughts about unfinished responsibilities while you read.');
    const phone = state.plan.has('silence') || state.plan.has('messages');
    if (!phone) considerations.push('Consider how you could handle alerts or the urge to check your phone while making room for messages that need a reply.');
    if (!state.plan.has('move')) considerations.push('Background conversations may still pull attention away. Consider whether another seat or a shorter reading segment would help.');
    considerations.push('Choose steps that fit your energy, responsibilities, setting, and available time.');
    view.node.append(feedback('Consider the Situation', considerations).node,
      controls(button('Revise My Strategy', () => shell.show(transfer(), 4)),
        button('Complete Practice Lab', () => shell.show(completion()), 'primary')));
    return view;
  }

  function completion() {
    const view = lab.completion({
      title: 'Practice Lab Complete', subtitle: copy.title, practiced: copy.practiced, reflection: copy.reflection,
      message: ['You have completed Practice Lab 03.', 'No submission is required. This activity is for practice only.'],
      play: () => reset(), finish: () => shell.show(finished())
    });
    view.heading.parentElement.append(element('p', '', copy.tagline));
    return view;
  }

  function finished() {
    const view = stage('Practice Lab Finished', '', ['Return to your Canvas module to continue. No submission is required.']);
    view.node.append(button('Play Again', () => reset()));
    return view;
  }

  reset(false);
})();
