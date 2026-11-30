/* Classic deferred scripts keep the labs usable from a local file and static hosting. */
window.PracticeLab = (() => {
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function button(label, action, style = 'secondary') {
    const node = element('button', 'button ' + style, label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function card(label, action) {
    const node = element('button', 'card-button', label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function icon(path) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const line = document.createElementNS(svg.namespaceURI, 'path');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    line.setAttribute('d', path);
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', 'currentColor');
    line.setAttribute('stroke-width', '1.7');
    line.setAttribute('stroke-linecap', 'round');
    line.setAttribute('stroke-linejoin', 'round');
    svg.append(line);
    return svg;
  }

  function modal(title, content, actions) {
    const dialog = element('dialog');
    const heading = element('h2', '', title);
    heading.id = 'lab-dialog-title';
    dialog.setAttribute('aria-labelledby', heading.id);
    const copy = element('div', 'dialog-copy');
    copy.id = 'lab-dialog-copy';
    dialog.setAttribute('aria-describedby', copy.id);
    copy.append(...content);
    const controls = element('div', 'actions');
    for (const { label, run, style } of actions) {
      controls.append(button(label, () => {
        dialog.close();
        run?.();
      }, style));
    }
    controls.firstElementChild.setAttribute('autofocus', '');
    dialog.append(heading, copy, controls);
    dialog.addEventListener('close', () => dialog.remove());
    document.body.append(dialog);
    dialog.showModal();
  }

  function feedback(title, paragraphs, tone = 'guide') {
    const node = element('div', 'feedback');
    const heading = element('strong');
    const copy = element('div');
    node.append(heading, copy);
    function set(label, messages, kind = 'guide') {
      node.dataset.tone = kind;
      heading.textContent = label;
      copy.replaceChildren(...messages.map(message => element('p', 'support', message)));
    }
    set(title, paragraphs, tone);
    return { node, set };
  }

  function hint(action) {
    const node = button('Hint', action);
    node.classList.add('hint-control');
    return node;
  }

  function navigation({ back, advance, label = 'Continue', ready = false }) {
    const node = element('nav', 'lab-navigation');
    node.setAttribute('aria-label', 'Stage navigation');
    if (back) node.append(button('Back', back));
    const next = button(label, advance, 'primary');
    next.disabled = !ready;
    node.append(next);
    return { node, next };
  }

  function welcome({ title, topic, tagline, paragraphs, time, art, begin, beginLabel = 'Begin Practice Lab' }) {
    const node = element('section', 'surface welcome');
    const copy = element('div', 'welcome-copy');
    const heading = element('h2', 'game-title', title);
    node.setAttribute('aria-labelledby', 'screen-title');
    heading.id = 'screen-title';
    copy.append(element('p', 'eyebrow', topic), heading, element('p', 'tagline', tagline));
    copy.append(...paragraphs.map(paragraph => element('p', '', paragraph)));
    copy.append(element('p', 'support', 'Estimated playing time: ' + time + '. Ungraded. Unlimited attempts.'));
    copy.append(button(beginLabel, begin, 'primary'));
    node.append(copy);
    if (art) node.append(art);
    return { node, heading };
  }

  function completion({ title, subtitle, practiced, reflection, message, play, finish }) {
    const node = element('section', 'surface debrief');
    const intro = element('div', 'stage-intro');
    const heading = element('h2', 'game-title', title);
    heading.id = 'screen-title';
    node.setAttribute('aria-labelledby', heading.id);
    intro.append(heading, element('p', 'eyebrow', subtitle));
    const review = element('section');
    const list = element('ul');
    list.append(...practiced.map(item => element('li', '', item)));
    review.append(element('h3', '', 'What You Practiced'), list);
    const transfer = element('section', 'reflection');
    transfer.append(element('h3', '', 'Take It Beyond the Game'));
    transfer.append(...reflection.map(item => element('p', '', item)));
    const closing = element('div');
    closing.append(...message.map(item => element('p', '', item)));
    const controls = element('div', 'actions');
    controls.append(button('Play Again', play), button('Finish Practice Lab', finish, 'primary'));
    node.append(intro, review, transfer, closing, controls);
    return { node, heading };
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[other]] = [copy[other], copy[index]];
    }
    return copy;
  }

  /* A stage supplies its rules; this component only manages selection and input. */
  function selectAndPlace({ select, place }) {
    let selected = null;
    let dragged = null;
    const sources = new Map();
    function setSelection(key) {
      sources.get(selected)?.setAttribute('aria-pressed', 'false');
      selected = key;
      sources.get(selected)?.setAttribute('aria-pressed', 'true');
      select(selected);
    }
    function dropAt(key) {
      if (selected === null) {
        place(null, key);
        return;
      }
      const sourceKey = selected;
      setSelection(null);
      place(sourceKey, key);
    }
    function source(key, label) {
      const node = card(label, () => setSelection(selected === key ? null : key));
      sources.set(key, node);
      node.draggable = true;
      node.setAttribute('aria-pressed', 'false');
      node.addEventListener('dragstart', event => {
        dragged = key;
        event.dataTransfer.setData('text/plain', String(key));
        event.dataTransfer.effectAllowed = 'move';
        setSelection(key);
      });
      node.addEventListener('dragend', () => { dragged = null; });
      return node;
    }
    function destination(key, label) {
      const node = card(label, () => dropAt(key));
      node.addEventListener('dragover', event => {
        if (dragged === null) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        node.classList.add('drop-target');
      });
      node.addEventListener('dragleave', event => {
        if (!node.contains(event.relatedTarget)) node.classList.remove('drop-target');
      });
      node.addEventListener('drop', event => {
        if (dragged === null) return;
        event.preventDefault();
        node.classList.remove('drop-target');
        dropAt(key);
        dragged = null;
      });
      return node;
    }
    return { source, destination };
  }

  function createShell(root, { name, time, stages, instructions, restart, hasProgress }) {
    const header = element('header', 'lab-header');
    const brand = element('div', 'frame header-inner');
    brand.append(
      element('p', 'course-line', 'LEAD 3030 | Managing Yourself Before Leading Others'),
      element('h1', '', name)
    );
    header.append(brand);
    const utility = element('nav', 'lab-utility');
    utility.setAttribute('aria-label', 'Practice Lab tools');
    const toolbar = element('div', 'frame utility-inner');
    const duration = element('p', 'time-label support');
    duration.append(
      icon('M12 7v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'),
      document.createTextNode(time)
    );
    const tools = element('div', 'utility-actions');
    tools.append(
      button('How to Play', () => modal('How to Play', instructions(), [{ label: 'Close' }]), 'quiet'),
      button('Restart', () => {
        if (!hasProgress()) {
          restart();
          return;
        }
        modal('Restart Practice Lab?', [
          element('p', '', 'Restarting clears your current progress and returns you to the welcome screen.')
        ], [
          { label: 'Keep Playing' },
          { label: 'Restart Practice Lab', run: restart, style: 'primary' }
        ]);
      }, 'quiet')
    );
    toolbar.append(duration, tools);
    utility.append(toolbar);

    const main = element('main', 'frame lab-main');
    main.id = 'lab-main';
    main.tabIndex = -1;
    const skip = element('a', 'button secondary skip-link', 'Skip to activity');
    skip.href = '#lab-main';
    skip.addEventListener('click', event => {
      event.preventDefault();
      main.focus();
    });
    const progress = element('div', 'progress-region');
    const label = element('span', 'progress-label support');
    label.id = 'lab-progress-label';
    const track = element('div', 'progress-track');
    track.style.gridTemplateColumns = 'repeat(' + stages + ', minmax(0, 1fr))';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-labelledby', label.id);
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', String(stages));
    for (let index = 0; index < stages; index++) {
      track.append(element('span', 'progress-segment'));
    }
    progress.append(label, track);
    const live = element('div', 'sr-only');
    live.setAttribute('role', 'status');
    live.setAttribute('aria-atomic', 'true');
    const screen = element('div');
    main.append(progress, live, screen);
    const footer = element('footer', 'lab-footer');
    footer.append(element('div', 'frame', 'LEAD 3030 | Practice Lab | Ungraded Learning Activity'));
    root.append(skip, header, utility, main, footer);

    let announcement;
    function announce(message) {
      window.clearTimeout(announcement);
      live.textContent = '';
      announcement = window.setTimeout(() => { live.textContent = message; }, 40);
    }
    function show({ node, heading }, stage = null, moveFocus = true) {
      progress.hidden = stage === null;
      announce('');
      if (stage !== null) {
        const description = 'Stage ' + stage + ' of ' + stages;
        label.textContent = description;
        track.setAttribute('aria-valuenow', String(stage));
        track.setAttribute('aria-valuetext', description);
        [...track.children].forEach((segment, index) => {
          segment.classList.toggle('reached', index < stage);
        });
        announce(description);
      }
      screen.replaceChildren(node);
      heading.tabIndex = -1;
      if (moveFocus) heading.focus();
    }
    return { show, announce };
  }

  return {
    element, button, card, icon, feedback, hint, navigation, welcome, completion,
    shuffle, selectAndPlace, createShell
  };
})();
