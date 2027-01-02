// Add new events to `moreEvents`. A date of today or later shows under "Coming up";
// it moves to "Past events" by itself afterwards. Use date: null if you don't know it yet.
import { obw2026 } from './obw-2026-data.js';

// {
//   series: 'meetup',             // obw | builders-day | dev-days | meetup
//   title: 'Event name',
//   date: '2027-02-14',
//   place: 'Venue, Hyderabad',
//   summary: 'One or two plain sentences.',
//   links: [{ label: 'Register', href: 'https://...' }]
// },
const moreEvents = [
  {
    series: 'builders-day',
    title: 'Builders Day: OpenBuild Week grand finale',
    date: '2026-09-26',
    place: 'Hyderabad',
    summary: 'The final stage of OpenBuild Week: a hackathon for teams of one to four.',
    links: [{ label: 'Devfolio page', href: 'https://builders-day-hackunion.devfolio.co/overview' }]
  },
  {
    series: 'dev-days',
    title: 'GitHub Copilot Dev Days 2.0',
    date: null,
    place: '',
    summary: 'Practical, builder-first sessions on AI-assisted development.',
    links: [{ label: 'Edition page', href: '../copilot-dev-days/2.0/' }]
  },
  {
    series: 'dev-days',
    title: 'GitHub Copilot Dev Days 1.0',
    date: null,
    place: '',
    summary: 'The first edition of our GitHub Copilot Dev Days series.',
    links: [{ label: 'Edition page', href: '../copilot-dev-days/1.0/' }]
  }
];

const campusStops = obw2026.campusStops
  .filter((stop) => !stop.isFinale)
  .map((stop) => ({
    series: 'obw',
    title: `OpenBuild Week at ${stop.name}`,
    date: stop.dateISO.slice(0, 10),
    place: stop.fullName,
    summary: stop.format,
    links: [
      stop.galleryUrl && { label: 'Photos', href: stop.galleryUrl },
      { label: 'Programme page', href: '../openbuildweek/' }
    ].filter(Boolean)
  }));

export const events = [...campusStops, ...moreEvents];
