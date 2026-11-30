/*
  EDIT THIS FILE TO CHANGE THE WEBSITE TEXT, PRICES, LINKS AND WORK.
  You don't need to touch any other file.

  Rules:
  - Keep the quotes "..." around every piece of text.
  - Keep the comma at the end of each line inside a list.
  - Put images in the images/ folder and write the path, e.g. "images/work/club-night.jpg".
  - Leave image: "" empty to show a placeholder box.
*/

window.SITE = {

  /* ---------- Your details ---------- */
  name: "Designer Asit",
  role: "Flyer & Motion Designer",
  tagline: "I make your brand move.",
  intro: "Flyers, motion flyers and logos for clubs, events and brands. 12+ years of making things people stop scrolling for.",
  experience: "12+",

  /* Small status line at the top of the page. Change it whenever your availability changes. */
  status: "Booking open — 2 slots this week",

  /* Clock in the top bar. timezone examples: "Asia/Kolkata", "Asia/Dubai", "Asia/Bangkok", "Europe/London" */
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",

  /* WhatsApp number with country code, digits only (no + or spaces). Example: "919876543210" */
  whatsapp: "917008975875",
  whatsappMessage: "Hi Asit, I'd like a design.",
  phone: "+91 70089 75875",
  /* Leave email: "" to hide the email line. */
  email: "",
  instagram: "designwithasit",
  instagramPersonal: "heyasit",

  /* ---------- Studio location (Google Maps) ---------- */
  city: "Bhubaneswar, Odisha",
  address: "3rd floor, Parvati Nivas, Plot no-307/3707, Lane Number 5, Jayadev Vihar, Bhubaneswar, Odisha 751013",
  hours: "Opens 10 am",
  mapLink: "https://maps.app.goo.gl/53FgTbFKfXoBJKuU9",
  mapEmbed: "https://www.google.com/maps?q=20.3002394,85.817457&z=16&output=embed",
  /* Your Google rating. Update these when the numbers change. Leave rating: "" to hide. */
  googleRating: "5.0",
  googleReviews: "8",

  /* ---------- Featured plugin (big highlighted section on the Home page) ----------
     show: true shows the section. Empty fields show grey placeholder text so you can see where they go.
     link: where people buy/download it. Leave "" to show a "Notify me" button that opens WhatsApp.
     demo: optional link to a demo video (YouTube, Instagram Reel).
     image or video: picture or short silent loop shown on the right, e.g. "images/plugin/cover.jpg" or "images/plugin/demo.mp4".
     When name is filled in, a "New: <name>" link also appears in the top bar of every page.
  */
  plugin: {
    show: true,
    badge: "Coming soon",
    name: "Asit's Motion Studio",
    tagline: "Effects, transitions, text animations and presets for After Effects. Browse them in one panel and apply in one click.",
    software: "After Effects plugin",
    price: "$10 / month at launch",
    link: "",
    demo: "",
    image: "images/plugin/motion-studio-presets.png",
    video: "",
    features: [
      "One click to apply, one Undo to take it back",
      "Everything it adds is normal After Effects content you can edit",
      "Save your own looks as presets and reuse them",
      "One subscription works on 2 devices"
    ]
  },

  /* ---------- Big statement under the hero ----------
     Words wrapped in *stars* get the green highlight.
  */
  statement: "I design the *flyer* that fills the room, the *motion* that stops the scroll, and the *logo* people remember after the night is over.",

  /* ---------- Work / portfolio ----------
     Every item gets its own project page automatically.
     type must be one of: "flyer", "motion", "logo"
     image: main picture. video: for motion work, e.g. "images/work/name.mp4" (plays silently on loop).
     year: optional. about: optional 1–3 sentences shown on the project page.
     gallery: optional extra pictures for the project page, e.g. ["images/work/a.jpg", "images/work/b.jpg"]
  */
  work: [
    { title: "Forex Renginys Palanga", client: "Forex event, Palanga", type: "flyer", year: "", image: "images/work/forex-renginys-palanga.webp", video: "", about: "Story-size programme flyer for a one-day Forex trading event in Palanga, Lithuania. The full schedule of talks, speakers and times sits on a glass panel over a gold-lit event hall, so it reads clearly on a phone.", gallery: [] },
    { title: "Jak zacząć?", client: "W1N", type: "flyer", year: "", image: "images/work/jak-zaczac-w1n.webp", video: "", about: "Instagram story for a W1N partner explaining how to get started in five simple steps. A cut-out portrait, an Instagram profile mockup and gold serif headline keep it personal and premium.", gallery: [] },
    { title: "Weekend Motion",      client: "Event name", type: "motion", year: "", image: "", video: "", about: "", gallery: [] },
    { title: "Brand Logo",          client: "Brand name", type: "logo",   year: "", image: "", video: "", about: "", gallery: [] },
    { title: "Guest Artist Motion", client: "Event name", type: "motion", year: "", image: "", video: "", about: "", gallery: [] },
    { title: "Festival Flyer",      client: "Event name", type: "flyer",  year: "", image: "", video: "", about: "", gallery: [] },
    { title: "Lounge Logo",         client: "Brand name", type: "logo",   year: "", image: "", video: "", about: "", gallery: [] },
    { title: "New Year Motion",     client: "Club name",  type: "motion", year: "", image: "", video: "", about: "", gallery: [] },
    { title: "Birthday Bash",       client: "Promoter",   type: "flyer",  year: "", image: "", video: "", about: "", gallery: [] }
  ],

  /* Text used on a project page when that project has no "about" written. */
  typeAbout: {
    flyer: "A flyer built for the feed: bold enough to stop the scroll, with every detail promoters need to fill the room.",
    motion: "A motion flyer made for Reels and Stories, timed so the key details land before people swipe away.",
    logo: "A logo designed to work everywhere: on a flyer, a profile picture, a wristband and a big screen."
  },

  /* ---------- Services (shown as a festival "line-up") ----------
     Leave price: "" to show "DM for price".
     headliner: true makes it the big highlighted one.
  */
  services: [
    {
      name: "Flyer + Motion",
      price: "",
      note: "Static and animated version",
      features: ["Feed + story sizes", "Animated version for Reels", "Music-synced on request", "2 revision rounds"],
      headliner: true
    },
    {
      name: "Single Flyer",
      price: "",
      note: "One static flyer",
      features: ["Feed + story sizes", "24–48 hour delivery", "2 revision rounds"],
      headliner: false
    },
    {
      name: "Monthly Club Pack",
      price: "",
      note: "For venues with weekly nights",
      features: ["4 flyers + 4 motion versions", "All sizes", "Priority delivery"],
      headliner: false
    },
    {
      name: "Logo Design",
      price: "",
      note: "For brands, events and party series",
      features: ["3 concepts", "All file formats", "Logo animation add-on"],
      headliner: false
    }
  ],

  /* ---------- How booking works (shown as "set times") ---------- */
  process: [
    { time: "22:00", step: "Message me",   text: "DM \"FLYER\" on Instagram or WhatsApp." },
    { time: "22:30", step: "Send details", text: "Event or brand name, date, artists, and any reference you like." },
    { time: "23:00", step: "Pay deposit",  text: "50% advance to lock your slot." },
    { time: "00:00", step: "First draft",  text: "Delivered in 24–48 hours." },
    { time: "02:00", step: "Final files",  text: "Two revision rounds, then all final sizes." }
  ],

  /* ---------- Shop (digital assets) ----------
     link: your Gumroad / Lemon Squeezy / Etsy product page. Leave "" to show "Coming soon".
     desc: one short line shown on the Shop page.
     The home page shows the first 4; the Shop page shows them all.
  */
  shop: [
    { name: "Asit's Motion Studio", price: "$10 / month", tag: "After Effects", image: "images/plugin/motion-studio-presets.png", link: "", desc: "My After Effects plugin: effects, transitions, text animations and presets in one panel. Coming soon." },
    { name: "Club Flyer Template Pack", price: "", tag: "PSD", image: "", link: "", desc: "Editable club night flyers in feed and story sizes." },
    { name: "3D Text Effects Pack",     price: "", tag: "PSD", image: "", link: "", desc: "Gold, chrome and neon text styles. Type your words, done." },
    { name: "Motion Flyer Templates",   price: "", tag: "After Effects", image: "", link: "", desc: "Swap the photo and text, export a Reel-ready flyer." },
    { name: "Glow & Light Overlays",    price: "", tag: "PNG", image: "", link: "", desc: "Light leaks, flares and glow to add atmosphere to any design." },
    { name: "Social Media Kit",         price: "", tag: "Canva", image: "", link: "", desc: "Weekly line-up, table booking and story templates in one style." },
    { name: "New Year's Eve Bundle",    price: "", tag: "PSD", image: "", link: "", desc: "Flyers, stories and countdown posts for the biggest night of the year." }
  ],

  /* Shop page: how buying works */
  shopSteps: [
    { step: "Pick a pack", text: "Every pack shows the format and the software you need." },
    { step: "Pay securely", text: "Checkout happens on a trusted store page, so your payment details never touch this site." },
    { step: "Download instantly", text: "Your files arrive by email straight away, ready to open and edit." }
  ],

  /* ---------- Free pack ----------
     formAction: the signup form link from your email tool (e.g. Mailchimp, ConvertKit, MailerLite).
     Leave "" and the button opens WhatsApp instead.
  */
  freePack: {
    title: "Free flyer starter pack",
    text: "Light leaks, glow overlays and a flyer template. Free when you join my email list.",
    formAction: ""
  },

  /* ---------- Reviews ----------
     Paste real client words here, copied from your Google reviews or client messages.
     Ask the client first, and use first name + initial (e.g. "Rahul S.").
     While this list is empty, the site shows one big Google rating card instead.

     Each review shows 5 stars and a Google badge. stars: 1–5 (default 5).
     source: "google" shows the Google badge; use "" for reviews from WhatsApp or elsewhere.

     Example of one review (copy the line, remove the // at the start):
     // { quote: "Paste the exact review text here.", name: "Rahul S.", role: "Club owner", stars: 5, source: "google" },
  */
  reviews: [
    { quote: "Absolutely loved the designs! The creativity, attention to detail, and overall quality were outstanding. Delivered exactly what we were looking for.", name: "Rfal K.", role: "", stars: 5, source: "google" },
    { quote: "One of the best designers I've worked with. Very creative, professional, and understands the vision perfectly. Highly recommended!", name: "Alejandra", role: "Coach", stars: 5, source: "google" },
    { quote: "Very talented designer with a great sense of creativity and style. Every design feels unique and professionally executed. Will definitely work together again!", name: "Valentina C.", role: "", stars: 5, source: "google" }
  ],

  /* ---------- Services page: questions people ask ---------- */
  faq: [
    { q: "How fast can I get my flyer?", a: "The first draft usually arrives in 24–48 hours. Need it the same day? Ask on WhatsApp and I'll tell you if a rush slot is free." },
    { q: "How many changes can I ask for?", a: "Two rounds of revisions are included in every package. Extra rounds can be added if you need them." },
    { q: "How does payment work?", a: "A 50% advance locks your slot. The rest is paid when you approve the final design, before the full-size files are sent." },
    { q: "What should I send you?", a: "Event or brand name, date, venue, artist names and photos, logos, and any flyer you like the look of. The more you send, the faster it goes." },
    { q: "Can I get print files too?", a: "Yes. Print-ready files for posters and handouts are available on request, in the size your printer needs." },
    { q: "Do you work with clients outside Bhubaneswar?", a: "Yes. Everything happens on WhatsApp, so I work with clubs, events and brands anywhere." }
  ],

  /* ---------- About page ---------- */
  greetings: ["Hello", "Namaste", "Namaskar", "Hola"],
  /* Change this list to the software you actually use. */
  tools: ["Photoshop", "After Effects", "Illustrator", "Premiere Pro"],
  approach: [
    { title: "Built for the feed", text: "Every design is made for where it will be seen first: Instagram posts, Stories and Reels." },
    { title: "Fast, every week", text: "Clubs run nights every weekend. I deliver first drafts in 24–48 hours so you're never late to promote." },
    { title: "Made to move", text: "A static flyer can become a motion flyer in the same style, so your promotion stands out in the scroll." }
  ],

  /* ---------- About ---------- */
  about: [
    "I'm Asit, a flyer and motion designer with more than 12 years of experience.",
    "I design for clubs, events and brands that need to stand out in a crowded feed. Every flyer I make is built for where it will actually be seen: Instagram posts, Stories and Reels.",
    "Most of my clients come back every week. That's the goal: designs you don't have to worry about."
  ],
  photo: ""
};
