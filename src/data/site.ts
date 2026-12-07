// Every visible string that isn't generated from a data feed lives here.
// Feeds: fitness.json (Garmin, rewritten every 6 h by .github/workflows), travel.json, places.json,
// journal.json, media.json (written by scripts/optimize-media.mjs).
// Nothing on the site is invented: copy comes from the previous site, with spelling fixed and dashes removed.

export const site = {
  name: 'Aamir Dhanani',
  role: 'Builder, runner and photographer',
  url: 'https://aamirdhanani.com',
  description:
    'Aamir Dhanani builds software and hardware, runs long distances and photographs cars and Formula 1. MSc Business Analytics student at Ivey Business School.',
  email: 'contact@aamirdhanani.com',
  location: 'Ontario, Canada',
  socials: [
    { label: 'LinkedIn', handle: 'in/aamir-dhanani', href: 'https://ca.linkedin.com/in/aamir-dhanani' },
    { label: 'GitHub', handle: '@aamirdhanani', href: 'https://github.com/aamirdhanani' },
    { label: 'Instagram', handle: '@aamirdhanani', href: 'https://www.instagram.com/aamirdhanani/' },
    { label: 'Strava', handle: 'Follow my runs', href: 'https://www.strava.com/athletes/66377789' },
  ],
};

export const nav = [
  { label: 'Work', href: '/portfolio/' },
  { label: 'Hobbies', href: '/hobbies/' },
  { label: 'Fitness', href: '/fitness/' },
  { label: 'Travel', href: '/travel/' },
  { label: 'Contact', href: '/contact/' },
];

export const facts = [
  { k: 'Now', v: 'Full-time graduate student', s: 'Ivey Business School' },
  { k: 'Studying', v: 'MSc in Management, Business Analytics', s: 'Ivey Business School, Western University' },
  { k: 'Studied', v: 'BSc Computer Science (Honours), minor in Business', s: 'Brock University' },
  { k: 'Previously', v: 'Software Developer', s: 'Niagara Clifton Group' },
  { k: 'Before that', v: 'Information Systems Technician', s: '' },
  { k: 'Based', v: 'Ontario, Canada', s: '' },
];

/* ---------- Photography ---------- */
export type Series = { name: string; dir: string; path: string; cover: string; blurb: string };
// `dir` is the folder in media/photography; `path` keeps the old public URLs working.
export const series: Series[] = [
  { name: 'Automotive', dir: 'automotive', path: 'Automotive', cover: 'img-1914', blurb: 'Parking lots, showrooms and the odd car meet. Mostly yellow Porsches, if I am honest.' },
  { name: 'Formula 1', dir: 'formula-1', path: 'Formula 1', cover: 'img-5858', blurb: 'Grandstand at the Mexico City Grand Prix, one long lens and three days of cars through the stadium section.' },
  { name: 'City', dir: 'city', path: 'City', cover: 'img-3256', blurb: 'Naples, Rome, Toronto, New York and Mexico City, shot while walking around.' },
  { name: 'Nature', dir: 'nature', path: 'Nature', cover: 'img-2847', blurb: 'Peggy’s Cove, the Bay of Naples and the top of Mount Washington.' },
  { name: 'Still life', dir: 'still-life', path: 'Still life', cover: '2', blurb: 'Things on tables.' },
  { name: 'Food', dir: 'food', path: 'Food', cover: '1', blurb: 'Before anyone was allowed to eat.' },
];

/* ---------- Projects ---------- */
export type Project = {
  slug: string; title: string; kind: 'Software' | 'Hardware' | 'Handmade' | 'Web';
  summary: string; image?: string; url?: string;
};
export const projects: Project[] = [
  { slug: 'lisant', title: 'Lisant', kind: 'Software', url: 'https://lisant.aamirdhanani.com',
    summary: 'An AI news aggregator that curates and summarizes the day’s most important stories. Factual, personalized, no clickbait.' },
  { slug: 'agreement-archive', title: 'Agreement Archive', kind: 'Software', url: 'https://archive.aamirdhanani.com',
    summary: 'Secure document storage with quick notes and an AI chat that answers questions straight from your files.' },
  { slug: 'split-keyboard', title: 'Split Keyboard', kind: 'Hardware', image: 'images/projects/splitkeeb',
    summary: 'A hand-soldered, 3D-printed split mechanical keyboard. Ergonomics, custom key mapping and a lot of patience.' },
  { slug: 'macro-pad', title: 'Macro Pad', kind: 'Hardware', image: 'images/projects/macropad',
    summary: 'A compact pad of programmable keys for shortcuts I use all day.' },
  { slug: 'leather-cardholder', title: 'Leather Cardholder', kind: 'Handmade', image: 'images/projects/leathercardholder',
    summary: 'A cardholder made by hand to learn saddle stitching, burnishing and pattern design.' },
  { slug: 'my-closet-app', title: 'My Closet App', kind: 'Software',
    summary: 'A wardrobe manager that organizes outfits, tracks what gets worn and makes the morning decision quicker.' },
  { slug: 'this-site', title: 'This site', kind: 'Web',
    summary: 'Built from scratch. The route at the top of the home page is my latest run, pulled from my watch every six hours.' },
  { slug: 'threshold-athletics', title: 'Threshold Athletics', kind: 'Web',
    summary: 'A website for Threshold Athletics, built for a clean interface, accessibility and fast loading.' },
  { slug: 'wader', title: 'Wader.ca', kind: 'Web',
    summary: 'A simple, mobile-first website for Wader.ca.' },
  { slug: 'desiety', title: 'Desiety.com', kind: 'Web',
    summary: 'A multi-page site for Desiety.com, focused on presenting the brand and easy content updates.' },
];

/* ---------- Races ---------- */
export type Race = { year: number; name: string; km: number; time: string; note: string; image?: string };
export const races: Race[] = [
  // From the Garmin export (Jul 25, 2026, Hamilton).
  { year: 2026, name: 'Talley in the Valley', km: 100, time: '23:09:14', note: 'Hamilton, Ontario. 100 km in just over 23 hours, my longest run yet.' },
  { year: 2026, name: 'Chilly Half Marathon', km: 21.1, time: '2:16:07', note: 'Burlington, Ontario.' },
  { year: 2025, name: 'Go Nuts for Donuts', km: 5, time: '0:27:15', image: 'images/racing/gonutsfordonuts', note: 'New York with my cousin Saif. We ran the whole of Governors Island, which was pretty cool.' },
  { year: 2025, name: 'Brita Ultra Night Run', km: 5, time: '0:41:56', note: 'Did the night run for fun.' },
  { year: 2025, name: 'Terry Fox Run', km: 5, time: '0:27:38', note: 'Raised money for the Terry Fox Foundation. Ran it with Elvin.' },
  { year: 2025, name: 'The Sunburn Solstice', km: 78.55, time: '15:07:00', image: 'images/racing/sunburn', note: 'Not sure what compelled me to do this, but it was a wild experience. One task for the day, repeated for 15 hours.' },
  { year: 2024, name: 'Niagara Falls Marathon', km: 42.2, time: '4:09:00', note: 'First full marathon. I don’t think I could ever describe what it felt like to do something for that long.' },
  { year: 2024, name: 'Brita Ultra Night Run', km: 10, time: '0:54:38', image: 'images/racing/2024britarun', note: 'Did the 10K alone because my friends only signed up for the 5. Lame.' },
  { year: 2024, name: 'Under Armour 10K', km: 10, time: '0:57:22', image: 'images/racing/2024underarmour', note: 'Pacing Elvin, who wanted 57 minutes for the ten.' },
  { year: 2024, name: 'Around the Bay', km: 35, time: '3:43:00', note: 'A test for marathon prep. It was meant to be 30 km, construction made it 34, then a sinkhole on race morning added another.' },
  // Date and time from Garmin (Oct 15, 2023, 21.34 km in 2:07:37).
  { year: 2023, name: 'TCS Toronto Waterfront', km: 21.1, time: '2:07:37', image: 'images/racing/tcshalfmarathon', note: 'A rough one. I felt sick and it was really cold.' },
  { year: 2023, name: 'Michelob Ultra Night Run', km: 5, time: '0:29:56', note: 'It was fun last time, so why not. Dragged my cousin Saif along this time.' },
  { year: 2023, name: 'Niagara Ultra', km: 10, time: '1:01:00', note: 'I’d gotten lazy since the last race. Elvin couldn’t make it and forcefully transferred the bib to me.' },
  { year: 2022, name: 'Niagara Falls Half Marathon', km: 21.21, time: '2:06:00', image: 'images/racing/2022niagarahalfmarathon', note: 'First big race ever. Little did I know the story to follow.' },
  { year: 2022, name: 'Michelob Ultra Night Run', km: 10, time: '0:57:30', image: 'images/racing/2022ultranightrun', note: 'First race ever. Shout out to Jacob for hyping me up here and at pretty much every event since.' },
];

/* ---------- Hobbies ---------- */
export type Hobby = { title: string; text: string; image?: string };
export const hobbies: Hobby[] = [
  { title: 'Photography', image: 'images/hobbies/photography', text: 'I like using a camera for what it’s for. Somehow I’ve ended up with five of them, from new to old. The better pictures are in the photography section.' },
  { title: 'Running', text: 'Half marathons, a full marathon and one 15-hour ultra. The fitness page has the numbers.' },
  { title: 'Sim racing', image: 'images/hobbies/simracing', text: 'I’ve been into cars since I was little. Most of my time is on the small rig at home. The one in the photo is overkill and would need its own room. It was fun to use, though.' },
  { title: '3D printing', image: 'images/hobbies/3dprinting', text: 'The machine that makes objects appear out of nowhere. It got me into building a keyboard from scratch and a few organizing systems.' },
  { title: 'Flying planes', image: 'images/hobbies/flyingplane', text: 'Nowhere near the hours I need yet, but I loved flying and want to start working toward my RPL soon.' },
  { title: 'Leatherwork', image: 'images/hobbies/leatherwork', text: 'Nothing in real leather yet, since I don’t think I have the skills for it. I like making things with my hands that I use every day.' },
  { title: 'Driving (in real life)', image: 'images/hobbies/drivingirl', text: 'I love driving around and finding new places. Statistically my heart rate is second lowest while driving, after sleeping.' },
  { title: 'Skiing', image: 'images/hobbies/skiing', text: 'Love hitting the slopes, especially with friends.' },
  { title: 'Drone flying', image: 'images/hobbies/flyingdrone', text: 'For pictures, and for exploring from up there.' },
  { title: 'Camping', image: 'images/hobbies/camping', text: 'Nothing like time outdoors. Have I tested my gear on my parents’ deck? Yes. Did I then sleep outside for a few days? Also yes.' },
  { title: 'Watching Formula 1', image: 'images/hobbies/watchingf1', text: 'Yes, a Red Bull fan. Get over it.' },
  { title: 'Watching the NBA', image: 'images/hobbies/watchingnba', text: 'Let’s go Raptors.' },
  { title: 'Music', image: 'images/hobbies/music', text: 'A very wide variety. Country, rap, classical: I can bop to pretty much anything.' },
  { title: 'Food', image: 'images/hobbies/food', text: 'Maybe this is a hobby, maybe I just like to eat. Who knows.' },
  { title: 'Coding', text: 'Putting together things that solve a problem I have, or that show who I am.' },
  { title: 'Reading', text: 'I like learning as much as I can. I also get distracted and rarely finish my books.' },
  { title: 'Watches', text: 'Recently collecting. Learning the difference between what a watch costs and what it means.' },
  { title: 'Traveling', text: 'Not sure it counts as a hobby, but I love hopping on a plane to somewhere new.' },
  { title: 'Neuroscience', text: 'Studied it in my spare time, because why not. I took the Fundamentals of Neuroscience course on edX.' },
  { title: 'Cycling', text: 'Less of a fascination now, but I still enjoy riding outside.' },
];
