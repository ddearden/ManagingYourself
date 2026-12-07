(() => {
  const lab = window.PracticeLab;
  const content = window.ReliabilityChallengeContent;
  const { element, button } = lab;
  let sequences;

  const shell = lab.createShell(document.querySelector('#practice-lab'), {
    name: content.title,
    time: content.time,
    stages: content.stages.length,
    instructions: () => content.instructions.map(copy => element('p', '', copy)),
    restart: reset,
    hasProgress: () => sequences.some(sequence => sequence.length > 0)
  });

  function sequenceOrder(sequence) {
    const has = id => sequence.includes(id);
    const before = (first, second) => has(first) && has(second)
      && sequence.indexOf(first) < sequence.indexOf(second);
    return { has, before };
  }

  function planObservations(sequence) {
    const { has, before } = sequenceOrder(sequence);
    const concerns = [];
    const strengths = [];

    if (!has('research') && !has('deliver')) concerns.push('missingWorkAndHandoff');
    else if (!has('research')) concerns.push('missingWork');
    else if (!has('deliver')) concerns.push('missingHandoff');
    else if (before('deliver', 'research')) concerns.push('earlyHandoff');

    if (before('review', 'research')) concerns.push('earlyCheck');
    else if (before('deliver', 'review')) concerns.push('lateCheck');
    else if (!has('review')) concerns.push('missingCheck');
    else if (before('research', 'review') && before('review', 'deliver')) strengths.push('qualityCheck');

    if (before('deliver', 'confirm')) concerns.push('lateConfirm');
    else if (before('research', 'confirm')) concerns.push('confirmAfterStart');
    else if (before('confirm', 'research')) strengths.push('earlyConfirm');

    if (before('deliver', 'update')) concerns.push('lateUpdate');
    else if (!has('update')) concerns.push('missingUpdate');
    else if (before('update', 'research')) strengths.push('earlyUpdate');
    else if (before('research', 'update')) strengths.push('usefulUpdate');

    if (!has('schedule') && has('memory')) concerns.push('memoryOnly');
    if (has('reminder')) concerns.push('waitForReminder');

    if (before('research', 'schedule')) concerns.push('scheduleAfterStart');
    else if (before('schedule', 'research')) strengths.push('earlySchedule');
    else if (has('schedule') && has('memory')) strengths.push('memoryAndSchedule');

    return [...concerns, ...strengths].slice(0, 4);
  }

  function responseObservations(sequence) {
    const { has, before } = sequenceOrder(sequence);
    const observations = [];

    if (before('wait', 'contact')) observations.push('missedWindow');
    else if (before('contact', 'wait')) observations.push('waitAfterContact');
    else if (has('wait')) observations.push('waitWithoutContact');
    else if (before('work', 'contact')) observations.push('workThenContact');
    else if (before('contact', 'work')) observations.push('workAfterContact');
    else if (before('contact', 'assess')) observations.push('earlyContact');
    else if (has('contact')) observations.push('timelyContact');
    else if (has('work')) observations.push('workWithoutContact');

    if (has('promise')) {
      observations.push(before('assess', 'promise') ? 'promiseAfterAssessment' : 'earlyPromise');
    }
    if (has('adjust')) {
      observations.push(before('assess', 'adjust') ? 'realisticAdjustment' : 'adjustTooSoon');
    }
    if (has('assess') && !before('assess', 'adjust')) observations.push('usefulAssessment');
    if (has('wait') && has('work')) observations.push('workDuringUncertainty');

    return observations.slice(0, 3);
  }

  function reset(moveFocus = true) {
    sequences = content.stages.map(() => []);
    shell.show(lab.welcome({
      title: content.title,
      topic: 'Practice Lab 05',
      tagline: content.tagline,
      paragraphs: content.welcome,
      time: content.time,
      art: document.querySelector('#reliability-art').content.cloneNode(true),
      begin: () => showBoard(0),
      beginLabel: 'Begin the Challenge'
    }), null, moveFocus);
  }

  function screen(title) {
    const node = element('section', 'surface reliability-screen');
    const heading = element('h2', 'game-title', title);
    heading.id = 'screen-title';
    node.setAttribute('aria-labelledby', heading.id);
    node.append(heading);
    return { node, heading };
  }

  function scenarioPanel(stage) {
    const section = element('section', 'reliability-scenario');
    section.append(element('h3', '', stage.scenarioTitle));
    section.append(...stage.scenario.map(copy => element('p', '', copy)));
    if (stage.commitment) {
      const commitment = element('div', 'commitment-summary');
      const list = element('ul');
      list.append(...stage.commitment.map(copy => element('li', '', copy)));
      commitment.append(element('strong', '', 'Your commitment'), list);
      section.append(commitment);
    }
    return section;
  }

  function sequencingBoard(stage, sequence, review) {
    const node = element('div', 'sequencing-board');
    const available = element('section', 'available-actions');
    const choices = element('div', 'action-cards');
    available.append(element('h3', '', 'Available Actions'), choices);

    const plan = element('section', 'sequence-plan');
    const count = element('p', 'support sequence-count');
    const empty = element('p', 'support sequence-empty', 'Add actions to build your sequence.');
    const list = element('ol', 'sequence-list');
    const nav = lab.navigation({ advance: () => {
      if (sequence.length === stage.limit) review();
    }, label: stage.reviewLabel });
    plan.append(element('h3', '', stage.listTitle), count, empty, list, nav.node);
    node.append(available, plan);

    const cards = new Map();
    for (const { id, title, description } of stage.actions) {
      const choice = lab.card('', () => {
        if (sequence.length >= stage.limit || sequence.includes(id)) return;
        sequence.push(id);
        update();
        shell.announce(`${title} added at position ${sequence.length}. ${count.textContent}`);
      });
      const details = element('span', 'support action-description', description);
      details.id = `action-${id}-description`;
      const state = element('span', 'action-state');
      state.id = `action-${id}-state`;
      choice.setAttribute('aria-labelledby', `action-${id}-title`);
      choice.setAttribute('aria-describedby', `${details.id} ${state.id}`);
      const name = element('strong', '', title);
      name.id = `action-${id}-title`;
      choice.append(name, details, state);
      cards.set(id, { choice, state, title });
      choices.append(choice);
    }

    function move(id, offset, control) {
      const from = sequence.indexOf(id);
      const to = from + offset;
      if (from < 0 || to < 0 || to >= sequence.length) return;
      [sequence[from], sequence[to]] = [sequence[to], sequence[from]];
      update();
      list.children[to].querySelector(`.${control}`).focus();
      shell.announce(`${cards.get(id).title} moved to position ${to + 1} of ${sequence.length}.`);
    }

    function remove(id) {
      const index = sequence.indexOf(id);
      if (index < 0) return;
      sequence.splice(index, 1);
      update();
      const nextRow = list.children[Math.min(index, sequence.length - 1)];
      (nextRow?.querySelector('.remove-action') || cards.get(id).choice).focus();
      shell.announce(`${cards.get(id).title} removed. ${count.textContent}`);
    }

    function row(id, index) {
      const { title } = cards.get(id);
      const item = element('li');
      const controls = element('div', 'sequence-controls');
      const earlier = button('Earlier', () => move(id, -1, 'move-earlier'));
      earlier.classList.add('move-earlier');
      earlier.setAttribute('aria-label', `Earlier: move ${title} one position earlier`);
      earlier.setAttribute('aria-disabled', String(index === 0));
      const later = button('Later', () => move(id, 1, 'move-later'));
      later.classList.add('move-later');
      later.setAttribute('aria-label', `Later: move ${title} one position later`);
      later.setAttribute('aria-disabled', String(index === sequence.length - 1));
      const discard = button('Remove', () => remove(id));
      discard.classList.add('remove-action');
      discard.setAttribute('aria-label', `Remove ${title}`);
      controls.append(earlier, later, discard);
      item.append(element('strong', '', title), controls);
      return item;
    }

    function update() {
      const full = sequence.length === stage.limit;
      count.textContent = `${sequence.length} of ${stage.limit} actions selected.`;
      empty.hidden = sequence.length > 0;
      nav.next.disabled = !full;
      list.replaceChildren(...sequence.map(row));
      for (const [id, { choice, state }] of cards) {
        const selected = sequence.includes(id);
        choice.setAttribute('aria-disabled', String(selected || full));
        choice.dataset.selected = String(selected);
        state.textContent = selected ? 'In your sequence' : full ? 'Sequence full' : 'Add to sequence';
      }
    }

    update();
    return node;
  }

  function showBoard(index) {
    const stage = content.stages[index];
    const view = screen(stage.title);
    view.node.append(scenarioPanel(stage), element('p', 'support', stage.directions),
      sequencingBoard(stage, sequences[index], () => showReview(index)));
    shell.show(view, index + 1);
  }

  function showReview(index) {
    const stage = content.stages[index];
    const sequence = sequences[index];
    const view = screen(stage.reviewLabel);
    const selected = element('section', 'review-sequence');
    const list = element('ol');
    list.append(...sequence.map(id => element('li', '', stage.actions.find(action => action.id === id).title)));
    selected.append(element('h3', '', stage.listTitle), list);

    const keys = index === 0 ? planObservations(sequence) : responseObservations(sequence);
    const feedback = lab.feedback('How your choices affect the team', keys.map(key => stage.feedback[key]));
    const takeaway = element('p', 'reflection reliability-takeaway');
    takeaway.append(element('strong', '', stage.takeaway));
    const actions = element('div', 'actions');
    const advance = index === 0 ? () => showBoard(1) : complete;
    actions.append(button(stage.reviseLabel, () => showBoard(index)),
      button(stage.continueLabel, advance, 'primary'));
    view.node.append(selected, feedback.node);
    if (stage.reviewNote) view.node.append(element('p', 'support', stage.reviewNote));
    view.node.append(takeaway, actions);
    shell.show(view, index + 1);
  }

  function complete() {
    const view = lab.completion({
      title: 'Practice Lab Complete',
      subtitle: content.title,
      practiced: content.practiced,
      reflection: content.reflection,
      message: content.completion,
      play: () => reset(),
      finish
    });
    view.node.querySelector('.stage-intro').append(element('p', '', content.tagline));
    const takeaway = element('p');
    takeaway.append(element('strong', '', content.takeaway));
    view.node.querySelector('.reflection').append(takeaway);
    shell.show(view);
  }

  function finish() {
    const view = screen('Practice Lab Finished');
    view.node.append(element('p', '', 'Return to your Canvas module to continue. No submission is required.'),
      button('Play Again', () => reset()));
    shell.show(view);
  }

  reset(false);
})();
