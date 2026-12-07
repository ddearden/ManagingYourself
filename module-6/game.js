(() => {
  const lab = window.PracticeLab;
  const content = window.PressureTestContent;
  const { element, button } = lab;
  let choices = [];

  const shell = lab.createShell(document.querySelector('#practice-lab'), {
    name: content.title,
    time: content.time,
    stages: content.decisions.length,
    instructions: () => content.instructions.map(copy => element('p', '', copy)),
    restart: reset,
    hasProgress: () => choices.length > 0
  });

  function reset(moveFocus = true) {
    choices = [];
    shell.show(lab.welcome({
      title: content.title,
      topic: 'Practice Lab 06',
      tagline: content.tagline,
      paragraphs: content.welcome,
      time: content.time,
      art: document.querySelector('#pressure-art').content.cloneNode(true),
      begin: openScenario,
      beginLabel: 'Begin the Challenge'
    }), null, moveFocus);
  }

  function screen(title) {
    const node = element('section', 'surface pressure-screen');
    const heading = element('h2', 'game-title', title);
    heading.id = 'screen-title';
    node.setAttribute('aria-labelledby', heading.id);
    node.append(heading);
    return { node, heading };
  }

  function situation() {
    const section = element('section', 'pressure-situation');
    const facts = element('dl');
    for (const [label, value] of content.situation) {
      const fact = element('div');
      fact.append(element('dt', '', label + ': '), element('dd', '', value));
      facts.append(fact);
    }
    section.append(element('h3', '', 'Situation Summary'), facts);
    return section;
  }

  function openScenario() {
    const { title, paragraphs, question } = content.opening;
    const view = screen(title);
    const navigation = lab.navigation({ advance: () => showDecision(0), ready: true });
    view.node.append(...paragraphs.map(copy => element('p', '', copy)), situation(),
      element('p', 'pressure-question', question), navigation.node);
    shell.show(view);
  }

  function showDecision(index) {
    const decision = content.decisions[index];
    const last = index === content.decisions.length - 1;
    const view = screen(decision.title);
    view.node.append(element('p', 'support', 'Simulated time: ' + decision.time),
      situation(), element('p', '', decision.scenario));
    if (index > 0) {
      view.node.append(element('p', 'pressure-reminder', choices[index - 1].reminder));
    }

    const options = element('fieldset', 'pressure-options');
    const legend = element('legend', 'pressure-question', decision.question);
    const cards = element('div', 'pressure-cards');
    options.append(legend, cards);

    const feedback = lab.feedback('', []);
    feedback.node.hidden = true;
    const consequence = element('p', 'support');
    const consequenceText = element('span');
    consequence.append(element('b', '', 'Potential consequence: '), consequenceText);
    feedback.node.append(consequence);

    const navigation = lab.navigation({
      label: last ? 'Review My Decisions' : 'Continue',
      advance: last ? showReview : () => showDecision(index + 1)
    });

    for (const action of decision.actions) {
      const label = element('label', 'card-button pressure-option');
      const radio = element('input');
      radio.type = 'radio';
      radio.name = 'response';
      radio.value = action.id;
      const copy = element('span');
      const name = element('strong', '', action.title);
      const description = element('span', 'support', action.description);
      name.id = action.id + '-title';
      description.id = action.id + '-description';
      radio.setAttribute('aria-labelledby', name.id);
      radio.setAttribute('aria-describedby', description.id);
      copy.append(name, description);
      label.append(radio, copy);
      cards.append(label);

      radio.addEventListener('change', () => {
        choices[index] = action;
        feedback.set('Selected response: ' + action.title, [action.feedback]);
        consequenceText.textContent = action.consequence;
        feedback.node.hidden = false;
        navigation.next.disabled = false;
        shell.announce(action.feedback + ' Potential consequence: ' + action.consequence);
      });
    }

    view.node.append(options, feedback.node, navigation.node);
    shell.show(view, index + 1);
  }

  function showReview() {
    const view = screen('Your Response Under Pressure');
    const summary = element('ol', 'pressure-review');
    for (const [index, action] of choices.entries()) {
      const item = element('li');
      const consequence = element('p', 'support');
      consequence.append(element('b', '', 'Potential consequence: '), document.createTextNode(action.consequence));
      item.append(element('h3', '', content.decisions[index].title),
        element('p', 'pressure-question', action.title), consequence);
      summary.append(item);
    }

    const [professor, supervisor, revision] = choices;
    const observations = lab.feedback('How your decisions fit together', [
      content.review.professor[professor.id][revision.id],
      content.review.supervisor[supervisor.id][revision.id]
    ]);
    view.node.append(situation(), summary, observations.node,
      element('p', 'reflection', content.reviewTakeaway),
      lab.navigation({ label: 'Complete Practice Lab', advance: complete, ready: true }).node);
    shell.show(view);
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
    const actions = element('div', 'actions');
    actions.append(button('Play Again', () => reset()));
    view.node.append(element('p', '', 'Return to your Canvas module to continue. No submission is required.'), actions);
    shell.show(view);
  }

  reset(false);
})();
