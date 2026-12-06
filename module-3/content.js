window.AttentionBudgetContent = {
  title: 'The Attention Budget',
  tagline: 'Protect Your Focus. Manage Your Energy.',
  note: 'Time, energy, work units, and reorientation costs are simplified gameplay values. They do not measure real-world productivity, attention, or mental energy.',
  welcome: [
    'Your time is limited. Your attention is valuable. How will you spend it?',
    'In this simulation, you will manage a work session while balancing an important assignment, other responsibilities, distractions, and changing mental energy.',
    'Experiment with different approaches and observe how your decisions influence your ability to accomplish what matters.'
  ],
  survey: [
    'You have one hour available to work on an important assignment. You have already completed some preliminary work, but you need to develop the remaining sections.',
    'You also have messages waiting for your attention, upcoming responsibilities, and several potential distractions.',
    'Your goal is to make meaningful progress on the assignment while managing your attention and mental energy. One important message needs a response before the session ends.',
    'You decide how to use the hour.'
  ],
  workspace: [
    ['Laptop', 'M5 4h14v12H5z M5 16l-3 4h20l-3-4 M8 8h8 M8 11h5', 'Your assignment is open, along with several unrelated browser tabs that may compete for your attention.'],
    ['Phone', 'M7 2h10v20H7z M10 5h4 M11 19h2', 'Notifications, messages, and social media updates are available. One important message needs a response before the session ends.'],
    ['Task List', 'M5 3h14v18H5z M8 8l1 1 2-2 M13 8h3 M8 13h8 M8 17h8', 'You have other upcoming responsibilities. Thoughts about unfinished work may draw your attention away from the assignment.'],
    ['Mental State', 'M3 6h16v12H3z M19 10h2v4h-2 M7 9v6 M11 9v6 M15 9v6', 'You begin the session with moderate mental energy. Sustained concentration requires effort, and your energy may change as the session progresses.']
  ],
  actions: {
    focus: {
      label: 'Focus on the Assignment',
      icon: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',
      tradeoff: 'Develop the draft. Progress depends on starting energy and competing demands.'
    },
    message: {
      label: 'Check and Respond to Messages',
      icon: 'M3 4h18v13H9l-6 4z M7 8h10 M7 12h6',
      tradeoff: 'Handle communication using time and energy. Focus immediately afterward may require reorientation.'
    },
    break: {
      label: 'Take a Purposeful Break',
      icon: 'M8 5v14 M16 5v14 M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
      tradeoff: 'Restore mental energy using time that could otherwise go to the draft or messages.'
    },
    prepare: {
      label: 'Prepare a Focused Environment',
      icon: 'M4 4l16 16 M14 17H4l2-3V9 M9 5a5 5 0 0 1 9 3v6 M10 21h4',
      tradeoff: 'Spend a block silencing nonessential notifications to protect later focus.'
    },
    browse: {
      label: 'Browse Unrelated Content',
      icon: 'M3 4h18v16H3z M3 8h18 M7 12h10 M7 16h6',
      tradeoff: 'Change activities for a block. Focus immediately afterward may require reorientation.'
    }
  },
  notifications: {
    2: 'Your group chat is receiving unrelated messages.',
    4: 'A social media application sends an update.'
  },
  strategies: [
    'Prepare my environment earlier.',
    'Protect consecutive blocks of focused work.',
    'Take a purposeful break before my mental energy is depleted.',
    'Be more intentional about when I check messages.',
    'Reduce unnecessary task switching.'
  ],
  transfer: {
    reading: [
      'You have 30 minutes between classes to complete a challenging reading assignment.',
      'You are in a shared space with background conversations. Your phone is nearby, and you keep thinking about other responsibilities.',
      'You want to make meaningful progress without ignoring legitimate responsibilities.'
    ],
    areas: [
      ['before', 'Before Beginning', 'Establish conditions for concentration.'],
      ['during', 'While Working', 'Support sustained attention.'],
      ['shift', 'When Attention Shifts', 'Redirect or restore attention.']
    ],
    cards: {
      task: ['Define a specific task', 'Choose an achievable section or question to guide the reading.', 'Use a question or section goal to guide the next part of the reading.', 'Name the next paragraph or idea to give yourself a clear point of return.'],
      silence: ['Silence nonessential notifications', 'Reduce phone interruptions while leaving room for intentional message checks.', 'If alerts start competing with the reading, silence them for the rest of the focus block.', 'Silence further alerts and decide when you will check for messages you need to answer.'],
      thoughts: ['Write down distracting thoughts', 'Jot down known responsibilities so you have somewhere to return to them later.', 'Keep a short list nearby for thoughts that arise as you read.', 'Capture a distracting thought briefly, then return to where you stopped.'],
      block: ['Establish a focus block', 'Set aside a portion of the 30 minutes for reading and leave time for other needs.', 'Use a defined stretch of time to stay with a section before deciding whether to switch tasks.', 'Start a short focus block when you need a realistic way to reenter a difficult passage.'],
      messages: ['Schedule message checking', 'Decide when you will check for anything that needs a timely reply.', 'Use a natural stopping point to check messages and mark where you will resume.', 'Give the urge to check a specific time, then return to the reading until that point.'],
      move: ['Move to a quieter location', 'A quieter space may help if one is nearby and moving fits the time available.', 'If conversations make reading difficult, weigh the cost of relocating against the time left.', 'If background conversation keeps drawing your attention, consider whether a nearby quieter seat would help.'],
      rest: ['Take a purposeful break', 'A short reset can help you begin if you arrive fatigued. Set aside enough of the 30 minutes for reading.', 'A brief restorative pause can support concentration. Budget it within the 30 minutes.', 'If fatigue pulls you away from the text, a short reset may help you return with more energy.'],
      tabs: ['Close unrelated browser tabs', 'Leave open the reading and any resources you need for it.', 'Close tabs that compete with the reading as you notice them.', 'Remove the tab that drew you away and return to your place in the reading.']
    }
  },
  practiced: [
    'Managing limited time and mental energy.',
    'Recognizing internal and external distractions.',
    'Examining the costs of switching between tasks.',
    'Creating conditions that support sustained attention.',
    'Using purposeful breaks.',
    'Evaluating and adjusting attention management strategies.'
  ],
  reflection: [
    'Think about a task that requires your sustained attention.',
    'What tends to compete for your attention?',
    'How does your mental energy influence your ability to concentrate?',
    'What changes to your environment or behavior might help you maintain your focus?',
    'Managing attention means being intentional about where you direct your time, energy, and effort.'
  ]
};
