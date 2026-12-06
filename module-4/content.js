window.CommitmentChallengeContent = {
  title: 'The Commitment Challenge',
  tagline: 'Every Yes Has a Trade-Off.',
  time: '3–5 minutes',
  welcome: [
    'Every commitment requires something from you. Your time, energy, and capacity are limited, even when the opportunities are worthwhile.',
    'In this activity, you will decide which commitments to accept, renegotiate, or decline. Then you will respond to an unexpected change.'
  ],
  instructions: [
    'Choose one response for each of the four requests. Watch how your decisions affect the 20 hours available this week, then review your board.',
    'When an unexpected responsibility arrives, keep or adjust your decisions and compare the two boards. You can continue even if you are overcommitted.'
  ],
  scenario: [
    'You have several academic, professional, and personal commitments this week. You have 20 hours available outside your regularly scheduled responsibilities.',
    'Several new requests arrive. Each has value, but you cannot realistically accommodate everything. How will you manage your commitments?'
  ],
  protected: [
    { title: 'Coursework and studying', hours: 6 },
    { title: 'Family responsibilities', hours: 3 },
    { title: 'Personal well-being', hours: 3 }
  ],
  unexpected: { title: 'Additional group project work', hours: 3 },
  surprise: 'Your professor announces that your group project requires an additional three hours of work this week. You now need to reconsider your commitments.',
  requests: [
    {
      id: 'classmate', title: 'Help a Classmate',
      description: 'A classmate asks you to help prepare for an upcoming exam.',
      options: [
        { kind: 'accept', hours: 3, label: 'Accept' },
        { kind: 'renegotiate', hours: 1, label: 'Renegotiate', offer: 'Offer a one-hour review session.' },
        { kind: 'decline', hours: 0, label: 'Respectfully decline' }
      ]
    },
    {
      id: 'shift', title: 'Additional Work Shift',
      description: 'Your supervisor asks whether you can cover an additional shift.',
      options: [
        { kind: 'accept', hours: 5, label: 'Accept' },
        { kind: 'renegotiate', hours: 2, label: 'Renegotiate', offer: 'Offer to cover two hours.' },
        { kind: 'decline', hours: 0, label: 'Respectfully decline' }
      ]
    },
    {
      id: 'event', title: 'Student Organization Event',
      description: 'Your organization needs help preparing for an upcoming event.',
      options: [
        { kind: 'accept', hours: 4, label: 'Accept' },
        { kind: 'renegotiate', hours: 1, label: 'Renegotiate', offer: 'Offer to complete one specific task requiring one hour.' },
        { kind: 'decline', hours: 0, label: 'Respectfully decline' }
      ]
    },
    {
      id: 'workshop', title: 'Professional Development',
      description: 'You have an opportunity to attend a career development workshop.',
      options: [
        { kind: 'accept', hours: 2, label: 'Accept' },
        { kind: 'decline', hours: 0, label: 'Respectfully decline' }
      ]
    }
  ],
  outcomes: { accept: 'Accepted', renegotiate: 'Renegotiated', decline: 'Declined' },
  capacityFeedback: [
    ['Overcommitted', 'Your commitments exceed your available time. Even worthwhile commitments can become unrealistic when considered together.', 'retry'],
    ['No uncommitted time', 'Your commitments fit within your available time, but you have no flexibility for unexpected demands.', 'hint'],
    ['Limited flexibility', 'Your commitments fit within your available time, with limited flexibility for unexpected demands.', 'hint'],
    ['Flexibility preserved', 'You have preserved some flexibility while making decisions about competing commitments.', 'guide']
  ],
  communication: 'Tell the person affected promptly so they can plan for the change.',
  agreement: 'In this activity, assume reasonable renegotiation requests are accepted. In real life, renegotiation requires the other person’s agreement.',
  practiced: [
    'Recognizing the limits of your available capacity.',
    'Considering existing responsibilities before accepting new commitments.',
    'Accepting, declining, and renegotiating commitments.',
    'Maintaining flexibility for unexpected responsibilities.',
    'Connecting realistic commitments with reliable follow-through.'
  ],
  reflection: [
    'Consider how you manage commitments in your own life.',
    'Do you consider your existing responsibilities before saying yes?',
    'When was the last time you renegotiated a commitment rather than accepting or declining it entirely?',
    'Do you leave enough flexibility for unexpected demands?'
  ]
};
