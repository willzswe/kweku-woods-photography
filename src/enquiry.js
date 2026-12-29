const sessions = {
  Portrait: {
    topic: 'a portrait session',
    request: 'Could I book a portrait session with you for',
    question: 'What are your rates, and how many edited portraits does a session include?',
    hint: 'Who will be in the portraits? Tell us about the look you have in mind and any outfit changes.'
  },
  Birthday: {
    topic: 'birthday photography',
    request: 'Are you available for a birthday shoot on',
    question: 'Could you share your rates and let me know what options you offer for backdrops and styling?',
    hint: 'Tell us who’s celebrating, the theme or colours you have in mind and when you need the photos.'
  },
  Wedding: {
    topic: 'wedding photography',
    request: 'Would you be available to photograph a wedding on',
    question: 'Could you share your wedding packages, including the cost and hours of coverage for each?',
    hint: 'Share the ceremony and reception times, any changes of venue and the moments you’d love us to capture.'
  },
  Engagement: {
    topic: 'engagement photography',
    request: 'Are you available for engagement photography on',
    question: 'Could you share your engagement packages and how much time each allows for portraits?',
    hint: 'Are you planning portraits, a ceremony or both? Include the start time and any family photos you’d like.'
  },
  Graduation: {
    topic: 'graduation portraits',
    request: 'Could I book graduation portraits with you for',
    question: 'How long does a graduation session last, and what are your rates?',
    hint: 'Include your campus, ceremony time and who you’d like to join you for photos.'
  },
  Cultural: {
    topic: 'cultural photography',
    request: 'Could we arrange a cultural shoot for',
    question: 'How much time would you recommend for the shoot, and what would it cost?',
    hint: 'Tell us about the occasion, traditional attire and any details or customs you’d like us to capture.'
  },
  Event: {
    topic: 'event photography',
    request: 'Are you available to photograph an event on',
    question: 'How do you charge for event coverage, and what does the fee include?',
    hint: 'What’s the occasion? Include the start and finish times, guest count and key moments.'
  },
  Video: {
    topic: 'a film project',
    request: 'Would you be available to film on',
    question: 'What details would you need to quote for filming and editing?',
    hint: 'Tell us what you’re filming, how long you’d like the final video to be and where you’ll share it.'
  },
  Other: {
    topic: 'a custom shoot',
    request: 'Could we arrange a shoot for',
    question: 'What details would help you suggest an approach and prepare a quote?',
    hint: 'Describe your idea, who’s involved and what you’d like to take away from the shoot.'
  }
}

export const sessionTypes = Object.keys(sessions)
export const bookingHint = session => sessions[session]?.hint || 'Tell us about your plans, preferred time and any special requests.'

export function chatMessage(session) {
  const details = sessions[session]
  if (!details) return 'Hello Kwaku, I’m planning a shoot. What details do you need to check availability and prepare a quote?'
  return `Hello Kwaku, I’m interested in ${details.topic}. ${details.question}`
}

const fullDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeZone: 'UTC' })

export function enquiryMessage({session, name, phone, date, location, message}) {
  const {topic, request, question} = sessions[session] ?? sessions.Other
  const opening = date
    ? `${request} ${fullDate.format(new Date(date+'T00:00:00Z'))}?\n📍 ${location}`
    : `I’m interested in ${topic}.`
  return ['Hello Kwaku,', opening, message?.trim() || question, `Thank you,\n${name}\n${phone}`].join('\n\n')
}
