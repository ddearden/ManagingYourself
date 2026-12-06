(() => {
  const lab = window.PracticeLab;
  const content = window.CommitmentChallengeContent;
  const { element, button } = lab;
  const available = 20;
  let decisions;
  let initial;

  const shell = lab.createShell(document.querySelector('#practice-lab'), {
    name: content.title,
    time: content.time,
    stages: 2,
    instructions: () => content.instructions.map(copy => element('p', '', copy)),
    restart: reset,
    hasProgress: () => Object.keys(decisions).length > 0
  });

  function hours(value) {
    return `${value} ${value === 1 ? 'hour' : 'hours'}`;
  }

  function capacity(board, protectedItems) {
    const protectedHours = protectedItems.reduce((sum, item) => sum + item.hours, 0);
    const added = Object.values(board).reduce((sum, option) => sum + option.hours, 0);
    const committed = protectedHours + added;
    return { protectedHours, added, committed, remaining: available - committed };
  }

  function remainingText(remaining) {
    return remaining < 0 ? `${hours(-remaining)} overcommitted` : `${hours(remaining)} uncommitted`;
  }

  function capacityFeedback(remaining) {
    if (remaining < 0) return content.capacityFeedback[0];
    if (remaining === 0) return content.capacityFeedback[1];
    return content.capacityFeedback[remaining <= 2 ? 2 : 3];
  }

  function reset(moveFocus = true) {
    decisions = {};
    initial = null;
    shell.show(lab.welcome({
      title: content.title,
      topic: 'Practice Lab 04',
      tagline: content.tagline,
      paragraphs: content.welcome,
      time: content.time,
      art: document.querySelector('#commitment-art').content.cloneNode(true),
      begin: showBoard,
      beginLabel: 'Build My Commitment Board'
    }), null, moveFocus);
  }

  function screen(title, subtitle, paragraphs = []) {
    const node = element('section', 'surface commitment-screen');
    const intro = element('div', 'stage-intro');
    const heading = element('h2', 'game-title', title);
    heading.id = 'screen-title';
    node.setAttribute('aria-labelledby', heading.id);
    intro.append(heading);
    if (subtitle) intro.append(element('h3', '', subtitle));
    intro.append(...paragraphs.map(copy => element('p', '', copy)));
    node.append(intro);
    return { node, heading };
  }

  function dashboard() {
    const node = element('section', 'capacity-dashboard');
    const stats = element('dl', 'capacity-stats');
    const statValues = ['Available time', 'Committed time', 'Remaining time'].map(label => {
      const item = element('div');
      const value = element('dd');
      item.append(element('dt', 'support', label), value);
      stats.append(item);
      return value;
    });
    const bar = element('div', 'capacity-bar');
    bar.setAttribute('aria-hidden', 'true');
    const legend = element('ul', 'capacity-legend support');
    const segments = ['Existing commitments', 'New commitments', 'Uncommitted capacity'].map((label, index) => {
      const segment = element('span', `capacity-segment segment-${index}`);
      const item = element('li', `legend-${index}`);
      bar.append(segment);
      legend.append(item);
      return { segment, item, label };
    });
    const limit = element('span', 'capacity-limit');
    bar.append(limit);
    const feedback = lab.feedback('', []);
    node.append(element('h3', '', 'Weekly capacity'), stats, bar, legend, feedback.node);

    function update({ protectedHours, added, committed, remaining }) {
      statValues[0].textContent = hours(available);
      statValues[1].textContent = hours(committed);
      statValues[2].textContent = remaining < 0 ? remainingText(remaining) : hours(remaining);
      const scale = Math.max(available, committed);
      const amounts = [protectedHours, added, Math.max(0, remaining)];
      segments.forEach(({ segment, item, label }, index) => {
        segment.style.width = `${amounts[index] / scale * 100}%`;
        item.textContent = `${label} · ${hours(amounts[index])}`;
      });
      limit.hidden = remaining >= 0;
      limit.style.insetInlineStart = `${available / scale * 100}%`;
      const [title, copy, tone] = capacityFeedback(remaining);
      feedback.set(title, [copy], tone);
    }

    return { node, update };
  }

  function protectedList(items, total) {
    const section = element('section', 'protected-list');
    const list = element('ul', 'support');
    list.append(...items.map(item => element('li', '', `${item.title} · ${hours(item.hours)}`)));
    section.append(element('h3', '', `Protected commitments · ${hours(total)}`), list);
    return section;
  }

  function optionLabel(request, option, original) {
    if (!original || original.kind === 'decline') return option.label;
    if (option === original) return 'Confirm my commitment';
    if (option.kind === 'renegotiate') return 'Renegotiate my commitment';
    if (option.kind === 'accept') return 'Offer to take on the full commitment';
    return request.id === 'workshop'
      ? 'Contact the organizer to discuss withdrawing'
      : 'Tell them I need to withdraw';
  }

  function requestCard(request, updateBoard) {
    const card = element('fieldset', 'request-card');
    const description = element('p', 'support', request.description);
    description.id = `${request.id}-description`;
    card.setAttribute('aria-describedby', description.id);
    card.append(element('legend', '', request.title), description);
    const original = initial?.decisions[request.id];
    if (original) {
      card.append(element('p', 'support original-choice', `Before the change · ${content.outcomes[original.kind]} · ${hours(original.hours)}`));
    }
    const options = element('div', 'request-options');
    const guidance = element('p', 'support communication', content.communication);

    function updateGuidance() {
      guidance.hidden = !original || decisions[request.id].hours >= original.hours;
    }

    for (const option of request.options) {
      const label = element('label', 'request-option');
      const input = element('input');
      input.type = 'radio';
      input.name = request.id;
      input.value = option.kind;
      input.checked = decisions[request.id] === option;
      const choice = element('span', 'option-text');
      choice.append(element('span', 'option-label', optionLabel(request, option, original)),
        element('span', 'option-hours', hours(option.hours)));
      if (option.offer) choice.append(element('span', 'option-offer', option.offer));
      input.addEventListener('change', () => {
        decisions[request.id] = option;
        updateGuidance();
        updateBoard(`${request.title}. ${guidance.hidden ? '' : content.communication}`);
      });
      label.append(input, choice);
      options.append(label);
    }
    updateGuidance();
    card.append(options, guidance);
    return card;
  }

  function showBoard() {
    const revised = Boolean(initial);
    const items = revised ? [...content.protected, content.unexpected] : content.protected;
    const view = revised
      ? screen('Respond to the Unexpected', 'An Unexpected Responsibility', [content.surprise])
      : screen('Build Your Commitment Board', 'A Week That Is Filling Up', content.scenario);
    const display = dashboard();
    const navigation = lab.navigation({
      advance: revised ? showFinalReview : showInitialReview,
      label: revised ? 'Review My Final Commitments' : 'Review My Commitments'
    });

    function updateBoard(message) {
      const current = capacity(decisions, items);
      display.update(current);
      navigation.next.disabled = !content.requests.every(({ id }) => decisions[id]);
      if (message) {
        const [title, copy] = capacityFeedback(current.remaining);
        shell.announce(`${message} ${hours(current.committed)} committed. ${remainingText(current.remaining)}. ${title}. ${copy}`);
      }
    }

    const board = element('div', 'request-board');
    board.append(...content.requests.map(request => requestCard(request, updateBoard)));
    const overview = element('div', 'board-overview');
    overview.append(display.node, protectedList(items, capacity(decisions, items).protectedHours));
    view.node.append(overview);
    if (revised) {
      view.node.append(element('p', 'support board-note', content.agreement));
    } else {
      view.node.append(element('p', 'support board-note', 'Choose one response for each request before reviewing your commitments.'));
    }
    view.node.append(board, navigation.node);
    updateBoard();
    shell.show(view, revised ? 2 : 1);
  }

  function showInitialReview() {
    initial = { decisions: { ...decisions }, capacity: capacity(decisions, content.protected) };
    const view = screen('Review My Commitments');
    const totals = element('p', 'review-totals', `${hours(initial.capacity.committed)} committed · ${remainingText(initial.capacity.remaining)}`);
    const groups = element('dl', 'review-groups');
    for (const [kind, label] of Object.entries(content.outcomes)) {
      const names = content.requests.filter(({ id }) => decisions[id].kind === kind)
        .map(({ id, title }) => `${title} (${hours(decisions[id].hours)})`);
      const group = element('div');
      group.append(element('dt', '', label), element('dd', '', names.join(', ') || 'None'));
      groups.append(group);
    }
    view.node.append(totals, groups);
    if (Object.values(decisions).some(option => option.kind === 'renegotiate')) {
      view.node.append(element('p', '', 'Renegotiation lets you contribute without accepting the full responsibility.'));
    }
    const takeaway = element('p', 'reflection');
    takeaway.append(element('strong', '', 'A commitment is not simply an expression of willingness. It is a promise to follow through.'));
    const nav = lab.navigation({ advance: showBoard, ready: true });
    view.node.append(takeaway, nav.node);
    shell.show(view, 1);
  }

  function comparison(before, after) {
    const table = element('table', 'capacity-comparison');
    table.createCaption().textContent = 'Capacity before the unexpected responsibility and after adjustments';
    const header = table.createTHead().insertRow();
    for (const label of ['Outcome', 'Before', 'After']) {
      const cell = element('th', '', label);
      cell.scope = 'col';
      header.append(cell);
    }
    const body = table.createTBody();
    const balance = value => value < 0 ? `${hours(-value)} over capacity` : `${hours(value)} free`;
    for (const [label, first, last] of [
      ['Total committed time', hours(before.committed), hours(after.committed)],
      ['Capacity balance', balance(before.remaining), balance(after.remaining)]
    ]) {
      const row = body.insertRow();
      const cell = element('th', '', label);
      cell.scope = 'row';
      row.append(cell, element('td', '', first), element('td', '', last));
    }
    return table;
  }

  function showFinalReview() {
    const view = screen('Review My Final Commitments');
    const after = capacity(decisions, [...content.protected, content.unexpected]);
    const changes = content.requests.filter(({ id }) => decisions[id] !== initial.decisions[id]);
    view.node.append(comparison(initial.capacity, after), element('h3', '', 'Changes to your board'));
    if (changes.length) {
      const list = element('ul');
      list.append(...changes.map(({ id, title }) => {
        const before = initial.decisions[id];
        const current = decisions[id];
        return element('li', '', `${title} · ${content.outcomes[before.kind]} (${hours(before.hours)}) → ${content.outcomes[current.kind]} (${hours(current.hours)})`);
      }));
      view.node.append(list);
    } else {
      view.node.append(element('p', '', 'You kept all four original decisions.'));
    }

    const [title, capacityCopy, tone] = capacityFeedback(after.remaining);
    const feedback = [];
    if (after.remaining < 0) {
      feedback.push('Your commitments still exceed your available time. Consider how this may influence your ability to follow through.');
    } else if (!changes.length) {
      feedback.push('You preserved enough flexibility to accommodate the unexpected responsibility without changing your existing commitments.');
    }
    if (after.remaining >= 0) feedback.push(capacityCopy);
    if (changes.some(({ id }) => decisions[id].hours < initial.decisions[id].hours)) {
      feedback.push('Communicating reductions or withdrawals promptly helps protect trust.');
    }
    const controls = element('div', 'actions');
    controls.append(button('Revise My Final Board', showBoard), button('Complete Practice Lab', complete, 'primary'));
    view.node.append(lab.feedback(title, feedback, tone).node, controls);
    shell.show(view, 2);
  }

  function complete() {
    const view = lab.completion({
      title: 'Practice Lab Complete',
      subtitle: content.title,
      practiced: content.practiced,
      reflection: content.reflection,
      message: ['You have completed Practice Lab 04.', 'No submission is required. This activity is for practice only.'],
      play: () => reset(),
      finish
    });
    view.node.querySelector('.stage-intro').append(element('p', '', content.tagline));
    const takeaway = element('p');
    takeaway.append(element('strong', '', 'Being willing to do something and having the capacity to do it are two different things.'));
    view.node.querySelector('.reflection').append(takeaway);
    shell.show(view);
  }

  function finish() {
    const view = screen('Practice Lab Finished', '', ['Return to your Canvas module to continue. No submission is required.']);
    view.node.append(button('Play Again', () => reset()));
    shell.show(view);
  }

  reset(false);
})();
