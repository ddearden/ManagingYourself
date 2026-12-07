window.PressureTestContent = {
  title: 'The Pressure Test',
  tagline: 'Choose Your Response, Not Your Reaction.',
  time: '3–5 minutes',
  welcome: [
    'Pressure can change how you think, communicate, and make decisions. How you manage that pressure influences what happens next.',
    'In this activity, you will respond to a situation involving competing responsibilities, unexpected information, and limited time.',
    'Your decisions will help you examine how pressure influences your judgment and how you can respond more intentionally.'
  ],
  instructions: [
    'Read the situation and choose one response at each of three decision points. Read the feedback and potential consequence before continuing. You can change your selection until you continue.',
    'Review how your decisions fit together, then complete the lab. The times shown are part of the scenario. Take as much time as you need.'
  ],
  opening: {
    title: 'When Everything Happens at Once',
    paragraphs: [
      'It is 2:00 p.m. on a Thursday. You have an important assignment due at 5:00 p.m. and are scheduled to begin work at 4:00 p.m.',
      "Your supervisor sends you a message asking you to arrive an hour early. At the same time, you receive a message from your professor questioning whether you followed the assignment instructions correctly.",
      'You have already spent several hours working on the assignment.',
      'You feel frustrated, rushed, and uncertain about what to do next.'
    ],
    question: 'How will you manage yourself in this situation?'
  },
  situation: [
    ['Assignment deadline', '5:00 p.m.'],
    ['Scheduled work shift', '4:00 p.m.'],
    ["Supervisor’s request", 'Arrive at 3:00 p.m.'],
    ["Professor’s concern", 'Assignment instructions.']
  ],
  decisions: [
    {
      title: 'Your Immediate Reaction',
      time: '2:00 p.m.',
      scenario: "Your professor's message catches you off guard. You feel frustrated because you have already invested several hours in the assignment.",
      question: 'What do you do first?',
      actions: [
        {
          id: 'respond-immediately',
          title: 'Respond Immediately',
          description: 'Explain how much time you have spent on the assignment.',
          feedback: "An immediate response may communicate your frustration rather than address the professor's concern. The time you invested does not necessarily establish that the instructions were followed.",
          consequence: 'Your frustration may influence the conversation.',
          reminder: 'You responded to your professor while feeling frustrated.'
        },
        {
          id: 'review-message',
          title: "Review the Professor's Message",
          description: 'Identify what the professor is actually questioning before responding.',
          feedback: 'Reviewing the message helps you separate what the professor communicated from your interpretation of it. This supports a more informed response.',
          consequence: 'You have a clearer understanding of the concern.',
          reminder: "You reviewed your professor's concern before responding."
        },
        {
          id: 'put-message-aside',
          title: 'Put the Message Aside',
          description: "Continue working and deal with the professor's concern later.",
          feedback: 'Continuing to work may feel productive, but delaying clarification may lead to additional work that does not address the concern.',
          consequence: "The professor's concern remains unresolved.",
          reminder: "You have not yet addressed your professor's concern."
        }
      ]
    },
    {
      title: 'Competing Demands',
      time: '2:10 p.m.',
      scenario: 'Your supervisor is waiting for a response about arriving at work early. You still need to address the assignment before its deadline.',
      question: 'How will you manage these competing responsibilities?',
      actions: [
        {
          id: 'assess-requirements',
          title: 'Assess What Is Required',
          description: 'Determine the remaining assignment work and respond with realistic availability.',
          feedback: 'Assessing your responsibilities before responding helps you make a realistic commitment. Your supervisor may still need assistance, but you can communicate what you are able to provide.',
          consequence: 'Your response reflects your available capacity.',
          reminder: 'You have assessed your responsibilities and communicated your availability.'
        },
        {
          id: 'delay-response',
          title: 'Delay Responding',
          description: 'Wait until you know whether the assignment will be finished.',
          feedback: 'Waiting gives you more information, but it also leaves your supervisor uncertain. An early update may help both of you plan.',
          consequence: 'Your supervisor is still waiting for an answer.',
          reminder: 'Your supervisor is still waiting for your response.'
        },
        {
          id: 'agree-early',
          title: 'Agree to Arrive Early',
          description: 'Tell your supervisor you will be there at 3:00 p.m.',
          feedback: "Agreeing immediately may resolve your supervisor's request, but it reduces the time available for your existing academic commitment.",
          consequence: 'Your available time to address the assignment is reduced.',
          reminder: 'You have agreed to arrive at work at 3:00 p.m.'
        }
      ]
    },
    {
      title: 'Making a Difficult Decision',
      time: '2:20 p.m.',
      scenario: 'The professor clarifies that one section of your assignment needs revision. The deadline remains unchanged, and you still need to prepare for work.',
      question: 'How will you use your remaining time?',
      actions: [
        {
          id: 'start-over',
          title: 'Start the Assignment Over',
          description: 'Redo the entire assignment to avoid making another mistake.',
          feedback: 'Starting over may feel safer, but it increases the amount of work without necessarily improving the section that needs attention.',
          consequence: 'You have added work under an existing deadline.'
        },
        {
          id: 'submit-as-is',
          title: 'Submit the Assignment as It Is',
          description: 'Avoid further stress and move on to your work responsibilities.',
          feedback: 'Submitting immediately reduces the pressure in the moment but leaves a known issue unresolved. Consider the longer-term academic consequences.',
          consequence: 'The immediate pressure decreases, but the academic concern remains.'
        },
        {
          id: 'prioritize-revision',
          title: 'Prioritize the Required Revision',
          description: 'Address the specific concern, check the relevant requirements, and reassess your progress.',
          feedback: 'Focusing on the identified problem helps you direct your remaining time toward what matters most. A targeted quality check supports both judgment and execution.',
          consequence: 'Your attention is directed toward the immediate priority.'
        }
      ]
    }
  ],
  // Each observation connects the final decision to one earlier choice.
  review: {
    professor: {
      'respond-immediately': {
        'start-over': 'Responding while frustrated and then choosing to start over may add work even after the professor identifies a specific concern.',
        'submit-as-is': 'Responding quickly and choosing to submit the draft as it is both address immediate pressure. The identified revision would still be outstanding.',
        'prioritize-revision': 'You responded while frustrated, then used the professor’s clarification to identify where to focus your work.'
      },
      'review-message': {
        'start-over': 'Reviewing the message helped clarify the concern. Starting over would expand the work beyond the section the professor identified.',
        'submit-as-is': 'Reviewing the message helped clarify the concern. Submitting the draft as it is would leave the identified section unrevised.',
        'prioritize-revision': 'Reviewing the professor’s concern and prioritizing the required revision demonstrates how clarification can support focused action.'
      },
      'put-message-aside': {
        'start-over': 'Putting the message aside delayed your attention to the concern. Starting over would add work once the scope of the revision is clear.',
        'submit-as-is': 'Putting the message aside postponed addressing the concern. Submitting the draft as it is would leave it unresolved even after the clarification.',
        'prioritize-revision': 'You initially put the message aside, then used the clarification to focus on the section that needs revision.'
      }
    },
    supervisor: {
      'assess-requirements': {
        'start-over': 'You communicated based on your initial assessment. Starting over changes the workload, so check whether the availability you gave still fits.',
        'submit-as-is': 'You communicated realistic availability. In deciding whether to submit the draft as it is, weigh the short-term relief against the academic concern that would remain.',
        'prioritize-revision': 'Assessing your availability and focusing on one revision helps you plan around both responsibilities. Check whether your remaining work still fits the availability you communicated.'
      },
      'delay-response': {
        'start-over': 'Starting over adds work while your supervisor is still waiting. An update could help your supervisor plan while you reassess your availability.',
        'submit-as-is': 'Choosing to submit the draft as it is might free time, and your supervisor still needs an answer about when you can arrive.',
        'prioritize-revision': 'Prioritizing the required revision addresses the immediate academic concern. Your supervisor is still waiting for an answer about your availability.'
      },
      'agree-early': {
        'start-over': 'Agreeing to arrive early while restarting the assignment creates additional competing demands under an existing deadline.',
        'submit-as-is': 'Choosing to submit the draft as it is could ease the pressure of your 3:00 p.m. commitment while leaving the academic concern unresolved.',
        'prioritize-revision': 'A targeted revision limits the scope of the work. Check what you can realistically finish around your 3:00 p.m. commitment.'
      }
    }
  },
  reviewTakeaway: 'You cannot always control the circumstances that create pressure. You can exercise greater control over how you respond to them.',
  practiced: [
    'Recognizing how pressure influences judgment.',
    'Separating facts from assumptions.',
    'Considering the consequences of your decisions.',
    'Managing competing responsibilities.',
    'Directing attention toward immediate priorities.',
    'Responding intentionally under pressure.'
  ],
  reflection: [
    'Think about a recent situation in which you felt pressured to make a decision.',
    'What influenced your judgment?',
    'Did you consider the longer-term consequences of your response?',
    'What would help you respond more intentionally the next time?'
  ],
  takeaway: 'Pressure is a circumstance. Your response is a choice.',
  completion: [
    'You have completed Practice Lab 06.',
    'No submission is required. This activity is for practice only.'
  ]
};
