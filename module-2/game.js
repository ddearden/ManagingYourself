(() => {
  const lab = window.PracticeLab;
  const copy = window.momentBetweenContent;
  const { element, button, card } = lab;
  const root = document.querySelector('#practice-lab');
  const conditionLabels = {
    activation: 'Emotional activation', clarity: 'Situational clarity',
    tension: 'Interpersonal tension', resolution: 'Problem resolution'
  };
  let state;

  function freshDecision() {
    return {
      initial: null, pause: 0,
      assessment: { assumptions: false, requirements: false, redirected: false },
      selections: {},
      messages: []
    };
  }

  function reset(moveFocus = true) {
    state = { screen: null, examined: new Set(), decision: freshDecision(), history: [], sequence: [] };
    go('welcome', moveFocus);
  }

  const shell = lab.createShell(root, {
    name: 'Practice Lab 02 · ' + copy.title,
    time: copy.time,
    stages: 5,
    instructions: () => copy.instructions.map(text => element('p', '', text)),
    restart: () => reset(),
    hasProgress: () => state.screen !== 'welcome'
  });

  function go(screen, moveFocus = true) {
    state.screen = screen;
    const screens = {
      welcome: [welcome], recognize: [recognize, 1], pause: [pause, 2], initialOutcome: [initialOutcome, 2],
      assess: [assess, 3], respond: [respond, 4], outcome: [outcome, 4],
      transfer: [transfer, 5], transferReview: [transferReview, 5],
      completion: [completion], finished: [finished]
    };
    const [render, progress] = screens[screen];
    shell.show(render(), progress, moveFocus);
  }

  function stage(title, description, label) {
    const node = element('section', 'surface moment-stage');
    const intro = element('div', 'stage-intro');
    const heading = element('h2', '', title);
    heading.id = 'screen-title';
    node.setAttribute('aria-labelledby', heading.id);
    if (label) intro.append(element('p', 'eyebrow', label));
    intro.append(heading);
    if (description) intro.append(element('p', '', description));
    node.append(intro);
    return { node, heading };
  }

  function actions(...controls) {
    const nav = element('nav', 'lab-navigation moment-actions');
    nav.setAttribute('aria-label', 'Stage navigation');
    nav.append(...controls);
    return nav;
  }

  function list(items, ordered = false) {
    const node = element(ordered ? 'ol' : 'ul');
    node.append(...items.map(text => element('li', '', text)));
    return node;
  }

  function facts(entries) {
    const node = element('dl', 'moment-facts');
    for (const [label, value] of entries) {
      const item = element('div');
      item.append(element('dt', '', label), element('dd', '', value));
      node.append(item);
    }
    return node;
  }

  function message(title, paragraphs, style = '') {
    const node = element('div', 'moment-message ' + style);
    node.append(element('h3', '', title), ...paragraphs.map(text => element('p', '', text)));
    return node;
  }

  function conditions(current) {
    const node = element('section', 'moment-conditions');
    function update(values) {
      node.replaceChildren(
        element('h3', '', 'Simulation Conditions'),
        facts(Object.entries(conditionLabels).map(([key, label]) => [label, values[key]])),
        element('p', 'support', 'These descriptions illustrate what is happening in the simulation. They do not measure emotions or evaluate your performance.')
      );
    }
    update(current);
    return { node, update };
  }

  function assessedConditions(decision) {
    const path = copy.initial[decision.initial];
    const { assumptions, requirements, redirected } = decision.assessment;
    return {
      activation: redirected ? 'Frustration present, attention redirected' : path.activation,
      clarity: requirements ? 'Key requirements confirmed' : assumptions ? 'Improved, scope still unconfirmed' : path.clarity,
      tension: path.tension,
      resolution: requirements ? 'Information gathered' : 'Unaddressed'
    };
  }

  function availableOptions(group, decision) {
    return Object.entries(group.options).filter(([key]) => {
      if (key === 'repair') return decision.initial === 'send';
      if (key === 'confirm') return decision.assessment.requirements;
      if (key === 'check') return decision.assessment.assumptions && !decision.assessment.requirements;
      if (key === 'capacity') return decision.assessment.redirected;
      return true;
    });
  }

  function evaluate(decision) {
    const { opening, clarification, steps } = decision.selections;
    const { assumptions, requirements } = decision.assessment;
    const tone = opening === 'acknowledge' && decision.initial === 'send' ? 'unresolved' : opening;
    const information = clarification === 'check' ? 'ask' : clarification;
    // Each paragraph has one job: address the interaction, specify scope, then coordinate the work.
    const reply = [tone, information, steps].map(key => copy.reply[key]);
    const feedback = [copy.outcomeFeedback[tone]];
    if (clarification === 'assume') {
      feedback.push(copy.outcomeFeedback.assume);
      if (requirements) feedback.push(copy.outcomeFeedback.overlooked);
      else if (assumptions) feedback.push(copy.outcomeFeedback.checkedAssumption);
    } else {
      const detail = clarification === 'ask' && requirements ? 'recheck' : clarification;
      feedback.push(copy.outcomeFeedback[detail]);
    }
    feedback.push(copy.outcomeFeedback[steps]);
    if (clarification === 'assume' && steps === 'prioritize') feedback.push(copy.outcomeFeedback.correctedPlan);
    if (decision.initial === 'aside') feedback.push(copy.outcomeFeedback.time);

    const current = assessedConditions(decision);
    return {
      reply, feedback,
      conditions: {
        // Communication choices do not determine how Avery feels.
        activation: current.activation,
        clarity: 'Key requirements confirmed',
        tension: { blame: 'Continuing', repair: 'Beginning to improve', unresolved: 'Unresolved', acknowledge: 'Unchanged' }[tone],
        resolution: {
          defer: 'Information gathered, next steps open',
          promise: 'Information gathered, timing unassessed',
          prioritize: 'Plan established',
          capacity: 'Next steps identified'
        }[steps]
      }
    };
  }

  function welcome() {
    return lab.welcome({
      title: copy.title, topic: 'Practice Lab 02', tagline: copy.tagline, paragraphs: copy.welcome,
      time: copy.time, art: document.querySelector('#moment-art').content.firstElementChild.cloneNode(true),
      begin: () => go('recognize'), beginLabel: 'Begin Simulation'
    });
  }

  function recognize() {
    const view = stage('An Unexpected Change', copy.scenario, 'Recognize the Reaction');
    const map = element('section', 'moment-region');
    map.append(element('h3', '', 'Emotional Response Map'),
      element('p', '', 'Open each card to see what Avery experiences. These reactions can occur together. Explore them in any order.'));
    const grid = element('div', 'reaction-map');
    const hub = element('span', 'reaction-hub support', 'Avery’s reaction');
    grid.append(hub);
    const guidance = lab.feedback('Recognizing the Reaction', [copy.reactionFeedback]).node;
    const next = button('Continue to Your Draft', () => go('pause'), 'primary');
    function update() {
      const ready = state.examined.size === copy.reactions.length;
      guidance.hidden = !ready;
      next.disabled = !ready;
      hub.dataset.active = String(state.examined.size > 0);
    }
    for (const [index, [title, detail]] of copy.reactions.entries()) {
      const item = element('div', 'reaction-card');
      const result = element('p', '', detail);
      result.id = 'reaction-' + index;
      const toggle = card(title, () => {
        if (state.examined.has(index)) return;
        state.examined.add(index);
        reveal();
        update();
        shell.announce(detail + (next.disabled ? '' : ' All four cards are open. You can continue to your draft.'));
      });
      toggle.setAttribute('aria-controls', result.id);
      function reveal() {
        const revealed = state.examined.has(index);
        item.dataset.revealed = String(revealed);
        toggle.setAttribute('aria-expanded', String(revealed));
        result.hidden = !revealed;
      }
      reveal();
      item.append(toggle, result);
      grid.append(item);
    }
    update();
    map.append(grid, guidance);
    view.node.append(message('From: Project Team Member', copy.incoming), map, actions(next));
    return view;
  }

  function chooseInitial(key) {
    const decision = state.decision;
    decision.initial = key;
    if (key === 'send') {
      decision.messages.push(
        { title: 'Avery’s First Message', paragraphs: [copy.draft] },
        { title: 'Reply from Project Team Member', paragraphs: [copy.initial.send.event] }
      );
    }
    go(key === 'pause' ? 'pause' : 'initialOutcome');
  }

  function rewind() {
    state.decision = freshDecision();
    state.sequence = [];
    go('pause');
  }

  function pause() {
    const decision = state.decision;
    const reviewing = decision.initial === 'pause';
    const view = stage(reviewing ? 'Review the Unsent Draft' : 'Create the Pause', reviewing
      ? 'Work through these actions at your own pace.'
      : 'Avery has drafted a reply. Decide what to do with it.');
    view.node.append(message('Unsent Draft', [copy.draft]));
    if (!reviewing) {
      const controls = Object.entries(copy.initial).map(([key, path]) =>
        button(path.label, () => chooseInitial(key), key === 'pause' ? 'primary' : 'secondary'));
      view.node.append(actions(...controls));
      return view;
    }

    const steps = element('ol', 'pause-steps');
    const next = button('See What Changed', () => go('initialOutcome'), 'primary');
    next.disabled = true;
    for (const [index, [label, detail]] of copy.pause.entries()) {
      const item = element('li');
      const reveal = element('div', 'pause-detail');
      reveal.id = 'pause-detail-' + index;
      reveal.hidden = true;
      reveal.append(element('p', '', detail));
      if (index === 2) reveal.append(message('From: Project Team Member', copy.incoming));
      const control = button(label, () => {
        if (decision.pause !== index) return;
        decision.pause++;
        control.setAttribute('aria-expanded', 'true');
        reveal.hidden = false;
        const following = item.nextElementSibling?.querySelector('button');
        if (following) following.disabled = false;
        else next.disabled = false;
        shell.announce(detail + (following ? '' : ' You can now review what changed.'));
      });
      control.setAttribute('aria-controls', reveal.id);
      control.setAttribute('aria-expanded', 'false');
      control.disabled = index !== 0;
      item.append(control, reveal);
      steps.append(item);
    }
    view.node.append(steps, actions(button('Rewind This Decision', rewind), next));
    return view;
  }

  function initialOutcome() {
    const decision = state.decision;
    const path = copy.initial[decision.initial];
    const view = stage('What Happened Next', path.label);
    if (decision.messages.length) {
      for (const entry of decision.messages) view.node.append(message(entry.title, entry.paragraphs));
    } else {
      view.node.append(message('Draft Status', [path.event]));
    }
    view.node.append(conditions(assessedConditions(decision)).node,
      lab.feedback('What Changed', [path.feedback]).node,
      actions(button('Rewind This Decision', rewind), button('Assess the Situation', () => go('assess'), 'primary')));
    return view;
  }

  function assessmentResult(key, item, decision) {
    const result = element('div', 'assessment-result');
    if (key === 'assumptions') result.append(facts(item.evidence), element('p', '', item.feedback));
    else if (key === 'requirements') {
      result.append(element('p', 'support', 'Reply from Project Team Member'));
      result.append(element('p', '', requirementsReply(decision)));
      if (decision.initial === 'send') result.append(element('p', '', item.afterSend));
    } else result.append(element('p', '', item.feedback));
    return result;
  }

  function requirementsReply(decision) {
    const { reply, detail } = copy.assessment.requirements;
    return decision.initial === 'send' ? reply : reply + ' ' + detail;
  }

  function assess() {
    const decision = state.decision;
    const view = stage('Assess the Situation', 'Use the Situation Assessment Board in any order. You can continue whenever you’re ready.');
    const panel = conditions(assessedConditions(decision));
    const board = element('div', 'assessment-board');
    for (const [key, item] of Object.entries(copy.assessment)) {
      const area = element('section', 'moment-panel');
      const result = assessmentResult(key, item, decision);
      result.id = 'assessment-' + key;
      result.hidden = !decision.assessment[key];
      const control = button(item.action, () => {
        if (decision.assessment[key]) return;
        decision.assessment[key] = true;
        if (key === 'requirements') {
          decision.messages.push(
            { title: 'Avery’s Clarifying Message', paragraphs: ['Which sections need to change?'] },
            { title: 'Project Team Member’s Clarification', paragraphs: [requirementsReply(decision)] }
          );
        }
        result.hidden = false;
        control.setAttribute('aria-expanded', 'true');
        const updated = assessedConditions(decision);
        panel.update(updated);
        const detail = {
          assumptions: 'The message says part of the work needs revision. ' + updated.clarity + '.',
          requirements: item.reply + ' Key requirements confirmed.',
          redirected: item.feedback
        };
        shell.announce(detail[key]);
      });
      control.setAttribute('aria-controls', result.id);
      control.setAttribute('aria-expanded', String(!result.hidden));
      area.append(element('h3', '', item.title), list(item.scope), control, result);
      board.append(area);
    }
    view.node.append(panel.node, board, lab.feedback('Assessing Under Stress', [copy.assessmentFeedback]).node,
      actions(button('Rewind This Decision', rewind),
        button('Construct Your Response', () => go('respond'), 'primary')));
    return view;
  }

  function messageParts(decision) {
    return copy.groups.map(group => group.options[decision.selections[group.id]]?.[1]);
  }

  function respond() {
    const decision = state.decision;
    const view = stage('Choose Your Response', 'Choose one fragment for each part of Avery’s message. You can change any part before sending.');
    const known = decision.assessment.requirements
      ? 'The introduction and recommendations are the only sections that need revisions.'
      : decision.assessment.assumptions
        ? 'The original message says part of the work needs revisions. The specific sections are still unclear.'
        : 'The specific sections that need revisions are still unclear.';
    const context = message('What Avery Knows', [known], 'neutral-message');
    if (decision.initial === 'aside') context.append(element('p', '', 'Some time has passed since the original message.'));
    if (decision.initial === 'send') context.append(element('p', '', 'The first message has already been sent, and tension remains.'));
    const groups = element('div', 'fragment-groups');
    const draft = element('section', 'moment-message draft-preview');
    draft.append(element('h3', '', 'Your Draft'));
    const preview = element('div');
    draft.append(preview);
    const send = button('Send Your Response', () => {
      const parts = messageParts(decision);
      const result = evaluate(decision);
      state.history.push({
        initial: decision.initial,
        assessment: { ...decision.assessment },
        sent: parts,
        previous: [...decision.messages],
        ...result
      });
      go('outcome');
    }, 'primary');

    function update() {
      const parts = messageParts(decision);
      preview.replaceChildren(...parts.map((part, index) => element('p', part ? '' : 'support draft-placeholder',
        part || 'Choose a fragment for ' + copy.groups[index].title.toLowerCase() + '.')));
      send.disabled = !parts.every(Boolean);
    }

    for (const group of copy.groups) {
      const field = element('fieldset', 'fragment-group');
      field.append(element('legend', '', group.title));
      for (const [key, [label, text]] of availableOptions(group, decision)) {
        const option = element('label', 'fragment');
        const input = element('input');
        input.type = 'radio';
        input.name = group.id;
        input.value = key;
        input.checked = decision.selections[group.id] === key;
        const description = element('span', 'fragment-text', text);
        description.id = 'fragment-' + key;
        const title = element('span', 'fragment-label', label);
        title.id = 'fragment-label-' + key;
        input.setAttribute('aria-labelledby', title.id);
        input.setAttribute('aria-describedby', description.id);
        const textBlock = element('span');
        textBlock.append(title, description);
        option.append(input, textBlock);
        input.addEventListener('change', () => {
          decision.selections[group.id] = key;
          update();
          shell.announce(group.title + ' updated in your draft.' + (send.disabled ? '' : ' Your message is ready to send.'));
        });
        field.append(option);
      }
      groups.append(field);
    }
    update();
    const layout = element('div', 'response-layout');
    layout.append(groups, draft);
    view.node.append(context, layout, actions(button('Return to Assessment', () => {
      decision.selections = {};
      go('assess');
    }), send));
    return view;
  }

  function comparisonEntry(run, index) {
    const node = element('div', 'moment-panel comparison-entry');
    const observed = [];
    if (run.assessment.requirements) observed.push('Introduction and recommendations confirmed before sending.');
    else observed.push('Specific sections learned in the reply.');
    if (run.assessment.assumptions) observed.push('Reviewed the scope assumption.');
    if (run.assessment.redirected) observed.push('Redirected attention to manageable work.');
    node.append(element('h4', '', 'Attempt ' + index),
      facts([
        ['Initial decision', copy.initial[run.initial].label],
        ['Information gathered', observed.join(' ')],
        ['Interpersonal tension', run.conditions.tension],
        ['Final response', run.sent.join(' ')],
        ['Problem resolution', run.conditions.resolution]
      ]));
    return node;
  }

  function comparison() {
    const count = state.history.length;
    const node = element('section', 'moment-region');
    node.append(element('h3', '', 'Compare Your Pathways'),
      element('p', '', 'Compare what Avery knew before sending, how the conversation unfolded, and what remained to be done.'));
    const grid = element('div', 'comparison-grid');
    grid.append(comparisonEntry(state.history[count - 2], count - 1), comparisonEntry(state.history[count - 1], count));
    node.append(grid);
    if (count > 2) {
      const earlier = element('details', 'moment-details');
      earlier.append(element('summary', '', 'Earlier Attempts'));
      for (const [index, run] of state.history.slice(0, -2).entries()) {
        earlier.append(comparisonEntry(run, index + 1));
      }
      node.append(earlier);
    }
    return node;
  }

  function outcome() {
    const run = state.history.at(-1);
    const view = stage('Review the Outcome', 'This reply illustrates one way the conversation could unfold.');
    const exchange = element('div', 'outcome-exchange');
    exchange.append(message('Avery’s Sent Response', run.sent), message('Reply from Project Team Member', run.reply, 'recipient-message'));
    view.node.append(exchange, conditions(run.conditions).node, lab.feedback('How Your Choices Shaped the Conversation', run.feedback).node);
    if (run.previous.length) {
      const earlier = element('details', 'moment-details');
      earlier.append(element('summary', '', 'Earlier Messages in This Pathway'));
      for (const entry of run.previous) earlier.append(message(entry.title, entry.paragraphs));
      view.node.append(earlier);
    }
    if (state.history.length > 1) view.node.append(comparison());
    view.node.append(actions(
      button('Try a Different Message', () => go('respond')),
      button('Explore a Different Initial Decision', rewind),
      button('Continue to the Transfer Challenge', () => go('transfer'), 'primary')
    ));
    return view;
  }

  function transfer() {
    const view = stage(copy.transfer.title, copy.transfer.scenario, 'Transfer Challenge');
    view.node.append(element('p', '', 'Add actions to build your approach. Move or remove actions to change the sequence. You can review any nonempty sequence.'));
    const layout = element('div', 'transfer-layout');
    const available = element('section', 'moment-panel moment-region');
    const chosen = element('section', 'moment-panel moment-region');
    const availableList = element('ul', 'transfer-options');
    const sequenceList = element('ol', 'transfer-sequence');
    const placeholder = element('p', 'support', 'Your sequence is empty.');
    const allAdded = element('p', 'support', 'All available actions are in your sequence.');
    const review = button('Review Your Sequence', () => go('transferReview'), 'primary');
    available.append(element('h3', '', 'Available Actions'), availableList, allAdded);
    chosen.append(element('h3', '', 'Your Sequence'), sequenceList, placeholder);
    layout.append(available, chosen);
    view.node.append(layout, actions(review));

    function update() {
      const sequence = state.sequence;
      const adds = new Map();
      const rows = new Map();
      availableList.replaceChildren();
      sequenceList.replaceChildren();
      for (const [key, text] of Object.entries(copy.transfer.actions)) {
        if (sequence.includes(key)) continue;
        const item = element('li');
        const control = card(text, () => {
          sequence.push(key);
          const current = update();
          (current.adds.values().next().value || current.rows.get(key).remove).focus();
          shell.announce('Action added at position ' + sequence.length + ': ' + text);
        });
        control.append(element('span', 'transfer-add support', 'Add to sequence'));
        adds.set(key, control);
        item.append(control);
        availableList.append(item);
      }
      for (const [index, key] of sequence.entries()) {
        const text = copy.transfer.actions[key];
        const row = element('li');
        const controls = element('div', 'actions');
        function move(offset, preferred) {
          const target = index + offset;
          [sequence[index], sequence[target]] = [sequence[target], sequence[index]];
          const rowControls = update().rows.get(key);
          (rowControls[preferred].disabled ? rowControls.remove : rowControls[preferred]).focus();
          shell.announce('Action moved to position ' + (target + 1) + ': ' + text);
        }
        const up = button('Move Up', () => move(-1, 'up'));
        const down = button('Move Down', () => move(1, 'down'));
        const remove = button('Remove', () => {
          sequence.splice(index, 1);
          update().adds.get(key).focus();
          shell.announce('Removed from your sequence: ' + text);
        });
        up.disabled = index === 0;
        down.disabled = index === sequence.length - 1;
        for (const control of [up, down, remove]) {
          control.setAttribute('aria-label', control.textContent + ': ' + text);
        }
        controls.append(up, down, remove);
        row.append(element('p', '', text), controls);
        sequenceList.append(row);
        rows.set(key, { up, down, remove });
      }
      placeholder.hidden = sequence.length > 0;
      allAdded.hidden = adds.size > 0;
      review.disabled = sequence.length === 0;
      return { adds, rows };
    }
    update();
    return view;
  }

  function sequenceFeedback(sequence) {
    const text = copy.transfer.feedback;
    const pauseAt = sequence.indexOf('pause');
    const gatherAt = sequence.indexOf('gather');
    const planAt = sequence.indexOf('plan');
    const outwardAction = sequence.findIndex(action => action === 'blame' || action === 'gather');
    const feedback = [];
    if (sequence.includes('notice')) feedback.push(text.notice);
    if (pauseAt < 0) feedback.push(text.noPause);
    else feedback.push(outwardAction < 0 || pauseAt < outwardAction ? text.pause : text.latePause);
    if (gatherAt >= 0 && planAt >= 0) feedback.push(gatherAt < planAt ? text.gatherFirst : text.gatherLater);
    if (sequence.includes('blame')) feedback.push(text.blame);
    if (planAt >= 0 && gatherAt < 0) feedback.push(text.planAlone);
    feedback.push(planAt >= 0 ? text.plan : text.noPlan);
    return feedback;
  }

  function transferReview() {
    const view = stage('Review Your Approach', 'Consider what this sequence would make possible for you and the group.', 'Transfer Challenge');
    const sequence = element('section', 'moment-panel moment-region');
    sequence.append(element('h3', '', 'Your Sequence'),
      list(state.sequence.map(key => copy.transfer.actions[key]), true));
    view.node.append(sequence, lab.feedback('What Your Sequence Could Change', sequenceFeedback(state.sequence)).node,
      actions(button('Try Another Sequence', () => go('transfer')),
        button('Complete Simulation', () => go('completion'), 'primary')));
    return view;
  }

  function completion() {
    const view = lab.completion({
      title: 'Simulation Complete', subtitle: copy.title, practiced: copy.practiced, reflection: copy.reflection,
      message: ['You have completed Practice Lab 02.', 'No submission is required. This activity is for practice only.'],
      play: () => reset(), finish: () => go('finished')
    });
    view.heading.parentElement.append(element('p', '', copy.tagline));
    return view;
  }

  function finished() {
    const view = stage('Practice Lab Finished', 'Return to your Canvas module to continue. No submission is required.');
    view.node.append(actions(button('Play Again', () => reset())));
    return view;
  }

  reset(false);
})();
