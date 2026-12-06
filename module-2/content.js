/* Scenario copy, available actions, and instructional feedback. */
window.momentBetweenContent = {
  title: 'The Moment Between',
  tagline: 'Pause. Assess. Choose.',
  time: '5–7 minutes',
  welcome: [
    'You cannot always control what happens. You can practice managing how you respond.',
    'In this simulation, you will experience a stressful situation, examine your initial reaction, and make decisions that influence what happens next.',
    'There is no single required pathway. Experiment with different approaches, observe their consequences, and consider what you learn.'
  ],
  instructions: [
    'Open the four reaction cards in any order. Then decide what to do with Avery’s draft and see what happens.',
    'Use the assessment board to examine whatever would help you. Build a message and read the simulated reply. You can revise the message or try a different initial decision.',
    'In the transfer challenge, add and arrange actions with the move controls. Use Tab to move between controls and Enter or Space to activate them.',
    'The lab is ungraded. Messages and choices stay in the current page session.'
  ],
  scenario: 'You are Avery. You have spent several hours preparing for an important project. Shortly before the deadline, you receive an unexpected message.',
  incoming: [
    'Hi Avery,',
    'We’ve made a change to the project plan. Part of the work you completed yesterday needs to be revised. We still need everything finished by the original deadline.',
    'Please make the necessary adjustments and let me know when you’re finished.'
  ],
  reactions: [
    ['Physical Sensations', 'Your muscles tense and your heartbeat increases.'],
    ['Emotions', 'You feel frustrated, angry, and stressed.'],
    ['Thoughts', 'This is ridiculous. Why am I finding out about this now?'],
    ['Behavioral Impulses', 'You feel an immediate urge to send an angry reply.']
  ],
  reactionFeedback: 'Recognizing your initial reaction is an important part of self-regulation. Frustration and stress can signal that something matters to you. Recognizing these experiences creates an opportunity to decide how you will respond.',
  draft: 'Seriously? I spent hours working on this yesterday. It’s ridiculous that you’re changing everything at the last minute and expecting me to fix it.',
  initial: {
    send: {
      label: 'Send Now',
      event: 'I understand you’re frustrated, but I didn’t make this decision. We still need the work completed.',
      feedback: 'Your immediate response has introduced another issue into the conversation. You still have an opportunity to address both the project and the interpersonal tension.',
      activation: 'Elevated', clarity: 'Limited', tension: 'Increased'
    },
    aside: {
      label: 'Set Aside Without a Plan',
      event: 'No message has been sent. Some time passes, and the work is still waiting.',
      feedback: 'Stepping away may provide temporary relief. Without a plan to return, the original problem remains. A purposeful break includes a plan to come back to the situation.',
      activation: 'Temporarily reduced', clarity: 'Limited', tension: 'Unchanged'
    },
    pause: {
      label: 'Pause and Review',
      event: 'Your draft remains unsent. You have created an opportunity to examine the situation before responding.',
      feedback: 'Creating space between a reaction and a response allows for more deliberate judgment. You can respond intentionally while still feeling frustrated.',
      activation: 'Still elevated but recognized', clarity: 'Developing', tension: 'Unchanged'
    }
  },
  pause: [
    ['Notice Your Reaction', 'Your muscles are tense, and you feel frustrated.'],
    ['Recognize the Urge', 'You notice the urge to send the reply immediately.'],
    ['Reread the Original Message', 'You reread the request before deciding what to do.']
  ],
  assessment: {
    assumptions: {
      title: 'What I Control',
      scope: ['My response', 'How I organize my work', 'How I communicate my concerns'],
      action: 'Review My Assumptions',
      feedback: 'You notice that the sender said part of the work needs revision. The message gives you a reason to check which sections are affected.',
      evidence: [['Avery’s assumption', 'Everything must be redone.'], ['Original message', 'Part of the work you completed yesterday needs to be revised.']]
    },
    requirements: {
      title: 'What I Influence',
      scope: ['Clarification of expectations', 'Negotiation of priorities', 'Support from others'],
      action: 'Ask Which Sections Need to Change',
      reply: 'Only the introduction and recommendations need revisions.',
      detail: 'The rest of the project is fine.',
      afterSend: 'You received useful information. The earlier interpersonal tension remains.'
    },
    redirected: {
      title: 'What I Don’t Control',
      scope: ['The change that has already been made', 'When I was notified', 'Other people’s reactions'],
      action: 'Redirect My Attention',
      feedback: 'You cannot change when you received the message. You can decide how to organize your remaining time and communicate your concerns.'
    }
  },
  assessmentFeedback: 'Stress can narrow our attention and encourage us to act on assumptions. Assessing the situation helps us distinguish what we know from what we assume and direct our effort toward things we can control or influence.',
  groups: [
    { id: 'opening', title: 'Opening', options: {
      blame: ['Express blame', 'This change is unreasonable, and it should have been communicated earlier.'],
      acknowledge: ['Acknowledge the situation', 'I’m frustrated by the timing, but I understand that the plan has changed.'],
      repair: ['Repair the earlier interaction', 'My earlier message was more reactive than I intended. I’d like to refocus on the work.']
    } },
    { id: 'clarification', title: 'Clarification', options: {
      assume: ['Act on an assumption', 'I’ll assume that the entire project needs to be revised.'],
      ask: ['Request clarification', 'Can you confirm which sections need to change?'],
      confirm: ['Confirm known requirements', 'Thanks for clarifying that only the introduction and recommendations need revisions.'],
      check: ['Check the scope of the change', 'I understand that part of the work needs to change. I want to make sure I’m focusing on the right sections.']
    } },
    { id: 'steps', title: 'Next Steps', options: {
      promise: ['Make an unconditional commitment', 'I’ll get everything done by the deadline, regardless of what it takes.'],
      prioritize: ['Establish priorities', 'I’ll prioritize the required revisions and let you know if the deadline becomes a concern.'],
      defer: ['Defer action', 'I’ll deal with the changes later.'],
      capacity: ['Review the work and available time', 'I’ll review the remaining work and identify what I can realistically complete before the deadline.']
    } }
  ],
  reply: {
    blame: 'Let’s focus on getting the work done. We can discuss the timing and communication separately.',
    repair: 'I appreciate you clarifying your earlier message.',
    acknowledge: 'I understand the timing is frustrating.',
    unresolved: 'I understand the timing is frustrating. We can also talk about your earlier message after we address the revisions.',
    assume: 'Please leave the rest of the project as it is. Only the introduction and recommendations need changes.',
    ask: 'The introduction and recommendations are the only sections that need changes.',
    confirm: 'Yes, those are the two sections that need revisions.',
    promise: 'Please check the time you have and flag any deadline concerns early.',
    prioritize: 'Start with those revisions and keep me updated if you encounter a problem.',
    defer: 'I need to know when you expect to begin so we can coordinate the remaining work.',
    capacity: 'Review what remains and let me know what you can take on before the deadline.'
  },
  outcomeFeedback: {
    blame: 'Expressing a concern is appropriate. Assigning blame may make it more difficult to address the underlying problem.',
    repair: 'Recognizing and addressing a reactive response can help repair an interaction. Some tension may take longer to resolve.',
    acknowledge: 'Avery expressed frustration and focused the conversation on the change. Frustration can still be present during intentional communication.',
    unresolved: 'The latest opening names the frustration constructively. The first message may still need attention.',
    assume: 'Acting on an assumption can create unnecessary work and additional pressure.',
    overlooked: 'The assessment board had already confirmed which sections needed changes. The reply brings the focus back to those two sections.',
    checkedAssumption: 'Avery had noticed that the original message said part of the work would change. The reply shows what can happen when that observation gets left out of the message.',
    ask: 'The recipient’s reply supplied the specific sections. That information gives Avery a clearer basis for planning.',
    recheck: 'The assessment board had already supplied the details. Asking again confirmed the same scope.',
    check: 'Avery used the sender’s wording to check the scope. The reply filled in the specific details.',
    confirm: 'The response used the information Avery gathered to confirm a shared understanding of what needs to change.',
    promise: 'An unconditional promise comes before checking available time and capacity. The recipient still needs to know if the deadline is at risk.',
    prioritize: 'Identifying manageable next steps helps turn emotional regulation into purposeful action.',
    correctedPlan: 'The reply identifies which revisions to prioritize. Avery can now apply the plan to the corrected scope.',
    defer: 'Deferring action without establishing a plan leaves the original problem unresolved.',
    capacity: 'Reviewing the remaining work and available time creates a practical next step before Avery makes a commitment.',
    time: 'Setting the draft aside gave Avery some temporary relief. The time that passed makes checking the remaining workload especially relevant.'
  },
  transfer: {
    title: 'The Missing Contribution',
    scenario: 'Your group presentation is tomorrow. A teammate has not completed their portion and has just informed you that they need more time. You feel angry and want to tell them how irresponsible they have been.',
    actions: {
      notice: 'Notice the frustration and impulse to react.',
      pause: 'Leave the initial angry message unsent.',
      gather: 'Find out what has been completed.',
      plan: 'Identify what the group can do next.',
      blame: 'Send a message blaming the teammate.'
    },
    feedback: {
      notice: 'Noticing the frustration and the urge to react helps you recognize when you have a response to choose.',
      pause: 'Leaving the draft unsent creates space to choose your next action.',
      latePause: 'The pause comes after an outward action. Try moving it earlier and consider what Avery could do with that space.',
      noPause: 'Consider where creating a pause could help you respond more deliberately.',
      gatherFirst: 'Finding out what is complete before making a plan gives the group a clearer basis for deciding what to do.',
      gatherLater: 'Your plan comes before you find out what is complete. The new information could change the plan or who needs to help.',
      planAlone: 'Checking what is complete could help you choose a next step that fits the time available.',
      blame: 'Sending a blaming message may introduce more tension when the group needs to coordinate.',
      plan: 'Identifying a practical next step directs attention toward work the group can still do.',
      noPlan: 'Consider a practical next step so the group knows how to move forward.'
    }
  },
  practiced: [
    'Recognizing the indicators of an initial stress response.',
    'Creating space between a reaction and a response.',
    'Distinguishing control from influence.',
    'Examining assumptions before acting.',
    'Responding intentionally, even when experiencing difficult emotions.',
    'Recovering from an ineffective initial response.'
  ],
  reflection: [
    'Think about a recent situation in which you experienced a strong emotional reaction.',
    'Pause: What signs indicated that you were reacting?',
    'Assess: What was within your control or influence?',
    'Choose: What response would have been consistent with your intentions?',
    'Self-regulation is about managing how you respond to emotions, even while you are feeling them.'
  ]
};
