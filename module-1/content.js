/* Keep case evidence, correct classifications, and instructional copy together. */
window.patternDetectiveContent = {
  title: 'The Pattern Detective',
  topic: 'Recognizing Patterns, Habits, and Triggers',
  time: '5–7 minutes',
  welcome: [
    'You are a behavioral investigator. Your assignment is to examine evidence, reconstruct behavioral patterns, and understand how circumstances, triggers, responses, and consequences relate to one another.',
    'Your goal is to understand what happened, not judge the person or decide how they should change.'
  ],
  instructions: [
    'Open the evidence cards in any order. Read all five to move to the pattern board.',
    'Select an evidence card, then select a position on the board. With a keyboard, use Tab to move between controls and Enter or Space to select. With a mouse, you can also drag a card to a position.',
    'Read the feedback and try a different position when a card doesn’t fit. Compare two evenings, then use the same model on a new case. A Hint is available in the new case.'
  ],
  elements: [
    { id: 'context', label: 'Context', definition: 'The circumstances surrounding the behavior.' },
    { id: 'trigger', label: 'Trigger', definition: 'The event or cue that prompts a response.' },
    { id: 'response', label: 'Response', definition: 'The action or behavior that follows.' },
    { id: 'immediate', label: 'Immediate Result', definition: 'What the behavior provides in the moment.' },
    { id: 'later', label: 'Longer-Term Result', definition: 'The consequences that develop over time.' }
  ],
  sam: {
    file: 'Case File 001',
    title: 'The Disappearing Evening',
    scenario: 'Sam gets home after a long day and knows several things need to be completed that evening. After putting down a bag and sitting on the couch, Sam’s phone buzzes with a notification. Checking the phone feels like a quick way to unwind, so Sam picks it up intending to look at one message. Forty-five minutes later, Sam is still scrolling. The tasks have not been started, and Sam now feels rushed and frustrated.',
    evidence: [
      {
        id: 'sam-1', slot: 'context',
        text: 'Sam returns home after a long day with several tasks to complete.',
        confirm: 'Correct. Context establishes the circumstances in which a behavior occurs.',
        hint: 'These are the circumstances surrounding the behavior, rather than the event that directly prompts it.'
      },
      {
        id: 'sam-2', slot: 'trigger',
        text: 'Sam’s phone buzzes with a notification.',
        confirm: 'Correct. The notification is the immediate cue prompting Sam’s response.',
        hint: 'This event directly prompts Sam’s response. Look for the element that initiates the behavior.'
      },
      {
        id: 'sam-3', slot: 'response',
        text: 'Sam picks up the phone and continues scrolling.',
        confirm: 'Correct. Picking up the phone and scrolling is Sam’s behavioral response.',
        hint: 'This describes the action Sam takes after the cue.'
      },
      {
        id: 'sam-4', slot: 'immediate',
        text: 'Checking the phone provides an easy way to unwind.',
        confirm: 'Correct. Temporary relaxation helps explain why the behavior may be repeated.',
        hint: 'This describes what Sam gains immediately from the behavior.'
      },
      {
        id: 'sam-5', slot: 'later',
        text: 'Forty-five minutes pass. Tasks remain unfinished, and Sam feels rushed and frustrated.',
        confirm: 'Correct. Unfinished tasks and frustration are consequences that emerge over time.',
        hint: 'These consequences develop after the behavior continues.'
      }
    ],
    summary: 'You have reconstructed Sam’s behavioral pattern. The immediate benefit of relaxation helps explain why the behavior may continue despite its longer-term consequences. You have examined the behavior without labeling Sam or prescribing a solution.'
  },
  alternative: {
    scenario: 'Sam returns home after another long day with several tasks to complete. This time, the phone does not receive a notification. Instead, Sam notices the phone sitting on the table, picks it up, and begins scrolling. Checking the phone provides temporary relaxation. Forty-five minutes later, the tasks remain unfinished, and Sam feels rushed and frustrated.',
    evidence: 'Sam notices the phone sitting on the table.',
    slot: 'trigger',
    unchanged: {
      context: 'Sam is still home after a long day with tasks to complete.',
      response: 'Sam still picks up the phone and scrolls.',
      immediate: 'Checking the phone still provides temporary relaxation.',
      later: 'The tasks are still unfinished after forty-five minutes, and Sam still feels rushed and frustrated.'
    },
    summary: [
      'Different triggers can prompt the same response. In these two accounts, the surrounding circumstances, response, and consequences remain consistent, while the immediate trigger changes.',
      'Recognizing a behavioral pattern requires looking beyond a single event and examining the relationships among its components.',
      'These are illustrative scenarios. They do not establish that a particular trigger will always produce a particular response.'
    ]
  },
  alex: {
    file: 'Case File 002',
    title: 'The Interrupted Study Session',
    scenario: 'Alex sits down to work on a challenging assignment that is due the following morning. After struggling with the opening paragraph, Alex notices a new message in a group chat. Alex joins the conversation and feels relieved to be doing something more enjoyable. An hour later, the assignment is still unfinished, and Alex is concerned about completing it on time.',
    evidence: [
      {
        id: 'alex-1', slot: 'context',
        text: 'Alex is working on a challenging assignment due the following morning and is struggling with the opening paragraph.',
        hint: 'Look at what was already happening before the group chat message appeared.'
      },
      {
        id: 'alex-2', slot: 'trigger',
        text: 'Alex notices a new message in a group chat.',
        hint: 'Look at what prompts Alex to switch from the assignment to the conversation.'
      },
      {
        id: 'alex-3', slot: 'response',
        text: 'Alex joins the group conversation.',
        hint: 'Look at what Alex does after noticing the message.'
      },
      {
        id: 'alex-4', slot: 'immediate',
        text: 'Alex feels relieved to be doing something more enjoyable.',
        hint: 'Look at what joining the conversation provides for Alex right away.'
      },
      {
        id: 'alex-5', slot: 'later',
        text: 'An hour later, the assignment remains unfinished, and Alex is concerned about completing it on time.',
        hint: 'Look at what happens as time passes after Alex joins the conversation.'
      }
    ],
    summary: 'Although Sam and Alex experienced different situations, both behaviors provided an immediate benefit while creating difficulties later. Recognizing these relationships helps explain why behavioral patterns may continue.'
  },
  completion: {
    title: 'Investigation Complete',
    practiced: [
      'Distinguishing context from a trigger.',
      'Identifying a behavioral response.',
      'Recognizing immediate and longer-term consequences.',
      'Examining patterns without judging the person.'
    ],
    reflection: [
      'Think about a behavior you find yourself repeating.',
      'What circumstances surround it? What tends to trigger it? What does the behavior provide in the moment, and what happens afterward?',
      'For now, focus on recognizing the pattern rather than changing it.'
    ],
    message: [
      'You have completed Practice Lab 01.',
      'No submission is required. This activity is for practice only.'
    ]
  }
};
