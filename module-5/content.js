window.ReliabilityChallengeContent = {
  title: 'The Reliability Challenge',
  tagline: 'Turn Commitments Into Actions.',
  time: '3–5 minutes',
  welcome: [
    'Making a commitment is the beginning. What you do next determines whether others can depend on you.',
    'In this activity, you will create an execution plan for an important responsibility and respond to an unexpected setback.',
    'Your decisions will help you examine how planning, communication, and accountability influence reliable follow-through.'
  ],
  instructions: [
    'Select five actions for your execution plan and three actions for your response to the setback.',
    'Actions join the end of your list. Use Earlier, Later, or Remove to change your sequence. Review your choices when your list is full.',
    'Use the feedback to consider how your choices affect your teammates. You can revise or continue from either review.'
  ],
  stages: [
    {
      title: 'Build Your Execution Plan',
      scenarioTitle: 'Others Are Counting on You',
      scenario: [
        'You are part of a four-person team preparing a presentation for Friday. You have committed to completing the research and developing three presentation slides.',
        'Your teammates need your work by Thursday afternoon so they have time to assemble and review the presentation.',
        'It is Monday morning. You have several other responsibilities this week.',
        'How will you make sure your teammates can depend on you?'
      ],
      commitment: [
        'Research and develop three presentation slides.',
        'Deliver the completed contribution by Thursday afternoon.',
        'Three teammates depend on the contribution.'
      ],
      limit: 5,
      listTitle: 'Your Execution Plan',
      directions: 'Add five actions in the order you intend to complete them. Use Earlier, Later, or Remove to make changes.',
      reviewLabel: 'Review My Execution Plan',
      reviseLabel: 'Revise My Plan',
      continueLabel: 'Continue',
      reviewNote: 'You had room for five actions. In practice, you may combine steps or handle some informally.',
      takeaway: 'Reliable follow-through requires more than remembering what you promised. It requires a plan for delivering it.',
      actions: [
        { id: 'confirm', title: 'Confirm Expectations', description: 'Clarify the content, format, and deadline with your teammates.' },
        { id: 'schedule', title: 'Schedule Work Time', description: 'Reserve specific time to complete your contribution.' },
        { id: 'research', title: 'Begin the Research', description: 'Start gathering information and developing your slides.' },
        { id: 'update', title: 'Provide a Progress Update', description: 'Let your teammates know how the work is progressing.' },
        { id: 'review', title: 'Review Your Work', description: 'Check accuracy, completeness, and presentation quality.' },
        { id: 'deliver', title: 'Deliver Your Contribution', description: 'Send your completed work to the team.' },
        { id: 'memory', title: 'Rely on Your Memory', description: 'Keep the commitment in mind without setting aside specific work time.' },
        { id: 'reminder', title: 'Wait for a Reminder', description: 'Begin your work when a teammate checks in with you.' }
      ],
      feedback: {
        missingWorkAndHandoff: 'Make time to research and develop the slides, and plan when you’ll hand them off. Your teammates need time to assemble the presentation.',
        missingWork: 'Set aside time for the research and slide development. The other steps depend on having work to share.',
        missingHandoff: 'Plan the handoff. Your teammates need the slides by Thursday afternoon so they can assemble and review the presentation.',
        earlyHandoff: 'Sending the slides before doing the research leaves your teammates without a finished contribution.',
        earlyCheck: 'Reviewing before research limits what you can check. A quality check is more useful once you’ve developed the slides.',
        lateCheck: 'If you review after the handoff, your teammates may have to assemble the presentation using slides you haven’t checked yet.',
        qualityCheck: 'Reviewing the slides before delivery gives you time to catch mistakes before teammates use your work.',
        missingCheck: 'Consider how you’ll check the slides for accuracy and completeness before your teammates use them.',
        lateConfirm: 'Clarifying expectations after the handoff can mean revising slides the team has already started using.',
        confirmAfterStart: 'Starting before you clarify expectations can lead to rework if the team needs a different format or focus.',
        earlyConfirm: 'Clarifying expectations before you start helps you build slides that meet your teammates’ needs.',
        lateUpdate: 'An update after the handoff gives your teammates little chance to adjust if your work is delayed.',
        earlyUpdate: 'An early check-in can share your plan. Follow up once you’ve started so your teammates know how the work is progressing.',
        usefulUpdate: 'Sharing a progress update while you work helps your teammates plan their part of the presentation.',
        missingUpdate: 'Consider how your teammates will know whether the slides are on track before the handoff.',
        scheduleAfterStart: 'Starting builds momentum. Reserving time earlier can help protect time to finish when other responsibilities come up.',
        earlySchedule: 'Reserving work time before you start helps protect your commitment when other responsibilities come up.',
        memoryOnly: 'Relying on memory without reserving time leaves your commitment vulnerable to competing demands.',
        memoryAndSchedule: 'Your reserved work time gives your commitment a place in the week. Use that time as a cue to check your progress.',
        waitForReminder: 'Waiting for a reminder shifts some responsibility for getting started to your teammates.'
      }
    },
    {
      title: 'When Plans Change',
      scenarioTitle: 'An Unexpected Setback',
      scenario: [
        'It is Wednesday afternoon.',
        'An unexpected personal responsibility has taken up the time you intended to spend on your presentation slides.',
        'Your contribution is due tomorrow afternoon, and you are no longer certain you can complete everything on time.',
        'Your teammates are still counting on you.',
        'What will you do next?'
      ],
      limit: 3,
      listTitle: 'Your Response',
      directions: 'Add three actions in the order you intend to take them. Use Earlier, Later, or Remove to make changes.',
      reviewLabel: 'Review My Response',
      reviseLabel: 'Revise My Response',
      continueLabel: 'Complete Practice Lab',
      takeaway: 'Accountability does not require everything to go according to plan. It requires taking responsibility when plans change.',
      actions: [
        { id: 'assess', title: 'Assess the Remaining Work', description: 'Determine what still needs to be completed and how much time is available.' },
        { id: 'contact', title: 'Contact the Team Now', description: 'Communicate the potential delay before the deadline.' },
        { id: 'adjust', title: 'Propose an Adjusted Plan', description: 'Establish a realistic path forward with the team.' },
        { id: 'work', title: 'Continue Working Without an Update', description: 'Attempt to meet the original commitment independently.' },
        { id: 'wait', title: 'Wait Until the Deadline', description: 'Delay communicating until the outcome is certain.' },
        { id: 'promise', title: 'Promise Everything Will Be Finished', description: 'Reassure the team without first assessing feasibility.' }
      ],
      feedback: {
        missedWindow: 'Waiting until the deadline before contacting the team leaves little time to adjust. Share the risk as soon as you recognize it.',
        waitWithoutContact: 'Waiting until the deadline leaves your teammates little time to respond. Give them a heads-up while they can still adjust.',
        waitAfterContact: 'Your early warning helps the team adapt. If you wait until the deadline to share what happens next, uncertainty can still hold up their work.',
        earlyPromise: 'Promising everything before checking what remains can create another commitment you may struggle to keep.',
        promiseAfterAssessment: 'Checking the remaining work gives you a basis for an update. Promise only what fits the time you have.',
        adjustTooSoon: 'An adjusted plan can help, but check the remaining work before committing to a new division of tasks or timing.',
        realisticAdjustment: 'Checking what remains before proposing changes helps you agree on a plan the team can carry out.',
        earlyContact: 'A quick heads-up gives the team time to adapt. Follow up with specifics once you’ve assessed what remains.',
        timelyContact: 'Letting the team know about the risk gives them time to adapt. Share what you know and when you’ll update them.',
        workThenContact: 'Working first delays your teammates’ chance to adapt. A short heads-up lets you keep working while the team considers its options.',
        workAfterContact: 'You’ve alerted the team and can keep working. Send another update when you know more so teammates can coordinate.',
        workWithoutContact: 'Working independently may move the slides forward, but teammates still need an early update to plan around a potential delay.',
        workDuringUncertainty: 'Continuing to work can help. Focus first on the slides or findings your teammates need most.',
        usefulAssessment: 'Checking the time and tasks remaining helps you decide what you can realistically deliver.'
      }
    }
  ],
  practiced: [
    'Translating commitments into specific actions.',
    'Planning for reliable follow-through.',
    'Considering the sequence and timing of your actions.',
    'Communicating proactively when circumstances change.',
    'Taking responsibility when commitments are at risk.',
    'Connecting accountability and reliability with trust.'
  ],
  reflection: [
    'Think about a recent commitment you made to someone else.',
    'Did you establish a specific plan for completing it?',
    'Did the other person know whether you were on track?',
    'When circumstances changed, how did you respond?'
  ],
  takeaway: 'Reliability is demonstrated through consistent actions, not good intentions.',
  completion: [
    'You have completed Practice Lab 05.',
    'No submission is required. This activity is for practice only.'
  ]
};
