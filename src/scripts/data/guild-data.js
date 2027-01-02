// Edit this file to manage seasons. Newest first.
// status: 'upcoming' (date announced or being planned), 'open' (registration open, needs registerUrl), 'past'.
// sample: true shows a "sample content" label. Set it to false once the details are real.
export const guildSeasons = [
  {
    number: 3,
    status: 'upcoming',
    sample: true,
    theme: 'Build for your own campus',
    date: 'Date to be announced',
    venue: 'Hyderabad',
    registerUrl: '',
    summary: 'Bring a problem you see every week at college. Find people who see it differently and build a first version together.',
    sessions: ['Working with AI coding tools without switching your brain off', 'Turning a complaint into a problem statement', 'Your first open source pull request'],
    builds: [],
    photos: []
  },
  {
    number: 2,
    status: 'past',
    sample: true,
    theme: 'Small tools, real users',
    date: 'Sample date',
    venue: 'Hyderabad',
    registerUrl: '',
    summary: 'A sample recap: short talks in the morning, crews by noon, working demos by evening.',
    sessions: ['APIs for people who have never called one', 'Designing on paper before designing on screen', 'Shipping a static site in one sitting'],
    builds: [
      { name: 'Queue Buddy (sample)', text: 'Shows how long the canteen line is.' },
      { name: 'Notes Swap (sample)', text: 'Lets classmates trade handwritten notes.' },
      { name: 'Bus Ping (sample)', text: 'A shared alert when the college bus leaves.' }
    ],
    photos: ['2SP00610', '2SP00621', '2SP01624']
  },
  {
    number: 1,
    status: 'past',
    sample: true,
    theme: 'Show up and make something',
    date: 'Sample date',
    venue: 'Hyderabad',
    registerUrl: '',
    summary: 'A sample recap: the first guild, built around introductions, a problem wall and one afternoon of making.',
    sessions: ['Git without fear', 'What builders actually do at a hackathon'],
    builds: [
      { name: 'Study Circle (sample)', text: 'Matches people revising the same subject.' },
      { name: 'Lost and Found (sample)', text: 'One board for the whole campus.' }
    ],
    photos: ['2SP00716', '2SP00731', '2SP01508']
  }
];
