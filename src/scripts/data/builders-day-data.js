// Edit this file to manage Builders Day. sample: true shows a "sample" label.
export const builderDay = {
  // Next hackathon. Add an ISO date such as '2027-03-20T09:00:00+05:30' to start the countdown.
  next: { title: 'Next Builders Day', date: '', registerUrl: '' },

  // role: 'Hosted', 'Partnered' or 'Supported'
  hackathons: [
    {
      role: 'Hosted',
      sample: false,
      title: 'Builders Day: OpenBuild Week finale',
      date: '26 September 2026',
      place: 'Hyderabad',
      text: 'The final stage of OpenBuild Week, for teams of one to four, with a $350 grand prize.',
      url: 'https://builders-day-hackunion.devfolio.co/'
    },
    {
      role: 'Partnered',
      sample: true,
      title: 'Your hackathon, co-organised',
      date: 'Date to be added',
      place: 'Venue to be added',
      text: 'A slot for a hackathon HackUnion partners on: shared planning, mentors and outreach.',
      url: ''
    },
    {
      role: 'Supported',
      sample: true,
      title: 'Your hackathon, backed',
      date: 'Date to be added',
      place: 'Venue to be added',
      text: 'A slot for a hackathon HackUnion supports by bringing builders, judges or promotion.',
      url: ''
    }
  ],

  // Add real winners as { place: 1, team: '', project: '' }. Empty places show as open.
  winners: [],

  // Replace with real submissions.
  projects: [
    { sample: true, track: 'Social good', name: 'Ramp Map', text: 'Marks step-free entrances around campus.', stack: 'Maps API, React' },
    { sample: true, track: 'AI', name: 'Lecture Lens', text: 'Turns a recorded class into short revision notes.', stack: 'Python, speech to text' },
    { sample: true, track: 'Web', name: 'Split Fair', text: 'Settles hostel expenses without the argument.', stack: 'JavaScript, Firebase' },
    { sample: true, track: 'Social good', name: 'Plate Share', text: 'Tells volunteers where surplus event food is.', stack: 'Flutter, Supabase' },
    { sample: true, track: 'AI', name: 'Sign Start', text: 'Practise basic sign language with a webcam.', stack: 'TensorFlow.js' },
    { sample: true, track: 'Web', name: 'Lab Slot', text: 'Books a free computer before you walk over.', stack: 'Node, Postgres' }
  ]
};
