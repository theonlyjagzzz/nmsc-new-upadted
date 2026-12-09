// =====================================================================
//  EDIT YOUR CONTENT HERE  (photos go in the images/ folder)
//  Missing photos automatically show a profile-icon placeholder.
//  To add a photo: save it with the exact file name written in "img".
// =====================================================================

const SITE = {
  phones: "+91 88502 93612 | +91 72763 00169",
  whatsapp: "https://wa.me/918850293612",
  instaHandle: "nmsc.offcial",
  joinLink: "", // paste your Join/Google Form link here later. Empty = button does nothing.
};

// Home page hero slider (group photos)
const SLIDES = [
  { img: "images/slides/slide1.jpg", caption: "The NMSC Family" },
  { img: "images/slides/slide2.jpg", caption: "Official Jersey Launch" },
];

// ---------- PEOPLE ----------
const LEADERS = [
  { name: "Vikrant Patil", role: "Owner", desc: "Leads NMSC’s vision of giving every student athlete a rightful platform.", insta: "vikrantpatilofficial", img: "images/team/vikrant-patil.jpg" },
  { name: "Shubham (Shubzz Visuals)", role: "Founder", desc: "Founder of NMSC, building the club from the ground up.", insta: "shubzzvisuals", img: "images/team/shubham.jpg" },
  { name: "Mohini Vikrant", role: "Core Support & Community Partner", desc: "Supports the club and keeps the NMSC community connected.", insta: "mohinivikrant", img: "images/team/mohini-vikrant.jpg" },
  { name: "Snehal Tai Dhamale", role: "Patron & Supporter", desc: "A guiding patron who backs NMSC’s mission for young athletes.", insta: "snehal_tai_dhamale_official", img: "images/team/snehal-dhamale.jpg" },
];

const CORE = [
  { name: "Aishwarya Pal", role: "Core Committee", desc: "Helps plan and run NMSC events.", img: "images/team/aishwarya-pal.jpg" },
  { name: "Arjun Unnikrishnan", role: "Core Committee", desc: "Helps plan and run NMSC events.", img: "images/team/arjun-unnikrishnan.jpg" },
  { name: "Sanika Mhatre", role: "Core Committee", desc: "Helps plan and run NMSC events.", img: "images/team/sanika-mhatre.jpg" },
  { name: "Shrushti Chaugule", role: "Core Committee", desc: "Helps plan and run NMSC events.", img: "images/team/shrushti-chaugule.jpg" },
];

const VOLUNTEERS = [
  { name: "Abdullah Khan Deshmukh", img: "images/team/volunteers/abdullah-khan-deshmukh.jpg" },
  { name: "Ajil Sam", img: "images/team/volunteers/ajil-sam.jpg" },
  { name: "Gayatri Pedde", img: "images/team/volunteers/gayatri-pedde.jpg" },
  { name: "Shinsa", img: "images/team/volunteers/shinsa.jpg" },
  { name: "Jagriti Prasad", img: "images/team/volunteers/jagriti.jpg" },
  { name: "Anushka Kanhere", img: "images/team/volunteers/anushka-kanhere.jpg" },
  { name: "Vedanti Mayekar", img: "images/team/volunteers/vedanti-mayekar.jpg" },
].map((v) => ({ role: "Volunteer", desc: "Helps with event-day operations and the athlete community.", ...v }));

const SPONSORS = [
  { name: "Vajra Fitness", type: "Fitness Partner", img: "images/sponsors/vajra-fitness.jpg" },
  { name: "The Athlete’s Nutrition", type: "Nutrition Sponsor", img: "images/sponsors/athletes-nutrition.jpg" },
];

// ---------- PAST EVENTS (newest first) ----------
// Click a poster on the Past Events page → popup shows description, details and winners.
// winners: label = big text, sub = small text. Add player names in "sub" when you have them.
const EVENTS = [
  {
    title: "NMSC Powerlifting Event 2026",
    tag: "Completed",
    date: "5 December 2026",
    venue: "Vajra Fitness, Kharghar",
    poster: "images/events/powerlifting/poster.jpg",
    summary: "Students and fitness lovers lifted together at Vajra Fitness, with trophies for the top two and certificates for everyone who took part.",
    about: [
      "The NMSC Powerlifting Event 2026 took place on Saturday, 5 December 2026 at Vajra Fitness, Kharghar, with reporting at 9:30 AM. It was built around one idea: lift together, cheer together.",
      "Along with the main lifting categories, the day included friendly Push-ups & Pull-ups fun competitions where participants could earn certificates for their effort and energy.",
    ],
    details: [
      "📅 Saturday, 5 December 2026 · Reporting 9:30 AM",
      "📍 Vajra Fitness, Kharghar",
      "🏆 1st & 2nd place: Trophy + Certificate",
      "🎖️ All participants: Participation Certificate",
      "💪 Fun competitions: Push-ups & Pull-ups",
    ],
    winners: [
      { img: "images/events/powerlifting/womens-open-1st.jpg", label: "Priyanka Rampravesh Ram", sub: "1st Place · Women’s Open Category" },
      { img: "images/events/powerlifting/womens-open-2nd.jpg", label: "Shinsa Mary Shaji", sub: "2nd Place · Women’s Open Category" },
    ],
  },
  {
    title: "NMSC Badminton Tournament 2026",
    tag: "Inaugural Event",
    date: "5 October 2026",
    venue: "Little World, Kharghar",
    poster: "images/events/badminton/poster.jpg",
    summary: "Our very first student-led tournament, Season 1 (2026–27), with knockout matches across singles, doubles and mixed doubles.",
    about: [
      "NMSC’s first-ever tournament, the Badminton Tournament 2026 (Season 1, 2026–27), was held on 5 October 2026 at Little World, Kharghar, from 10:00 AM to 6:00 PM.",
      "Players from across Navi Mumbai, Kamothe, Kharghar and Panvel battled it out in Singles, Doubles and Mixed Doubles brackets. Every category’s champion and runner-up went home with a trophy, medal and certificate, and the event laid the foundation of our growing sports family.",
    ],
    details: [
      "📅 5 October 2026 · 10:00 AM – 6:00 PM",
      "📍 Little World, Kharghar",
      "🏸 Men’s Singles, Women’s Singles, Doubles & Mixed Doubles (1 male + 1 female)",
      "🎟️ Entry: ₹150 singles · ₹300 per mixed doubles team",
      "🏅 1st & 2nd place: Trophy + Medal + Certificate",
    ],
    winners: [
      { img: "images/events/badminton/mens-singles-champion.jpg", label: "Men’s Singles", sub: "Champion" },
      { img: "images/events/badminton/mens-singles-runner-up.jpg", label: "Men’s Singles", sub: "Runner-up" },
      { img: "images/events/badminton/womens-singles-champion.jpg", label: "Women’s Singles", sub: "Champion" },
      { img: "images/events/badminton/womens-singles-runner-up.jpg", label: "Women’s Singles", sub: "Runner-up" },
      { img: "images/events/badminton/doubles-champion.jpg", label: "Doubles", sub: "Champions" },
      { img: "images/events/badminton/doubles-runner-up.jpg", label: "Doubles", sub: "Runners-up" },
      { img: "images/events/badminton/mixed-doubles-champion.jpg", label: "Mixed Doubles", sub: "Champions" },
      { img: "images/events/badminton/mixed-doubles-runner-up.jpg", label: "Mixed Doubles", sub: "Runners-up" },
    ],
  },
];

// ---------- OUR JOURNEY (slideable story on Past Events page) ----------
const JOURNEY = [
  { date: "August 2026", title: "NMSC is born", text: "A group of students in Navi Mumbai set out to build a rightful platform (खेळाडूंसाठी हक्काचे व्यासपीठ) where every athlete, in every sport, gets noticed.", img: "images/slides/slide1.jpg" },
  { date: "5 October 2026", title: "Our first tournament", text: "The NMSC Badminton Tournament 2026 at Little World, Kharghar put us on the map, with champions crowned in singles, doubles and mixed doubles.", img: "images/events/badminton/poster.jpg", pos: "top" },
  { date: "2026", title: "A new identity, a new pride", text: "We launched our official NMSC jersey, so volunteers, core members and athletes now play and work under one name.", img: "images/slides/slide2.jpg" },
  { date: "5 December 2026", title: "Powerlifting, together", text: "Strength took centre stage at Vajra Fitness, Kharghar, with winners celebrated and certificates for every participant.", img: "images/events/powerlifting/poster.jpg", pos: "top" },
  { date: "Coming next", title: "Multi-sport & fitness camp", text: "Kamothe, Panvel and Nerul are next. Follow us on Instagram so you never miss the announcement.", img: "images/slides/slide1.jpg", pos: "center 30%" },
];
