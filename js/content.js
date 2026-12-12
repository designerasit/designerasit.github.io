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

  /* Crisp live chat. Paste your Website ID from the Crisp dashboard
     (Settings > Website Settings > Setup instructions), e.g. "a1b2c3d4-0000-0000-0000-abcdef123456".
     Leave "" to turn the chat off. The lime chat button sits bottom-right and opens the Crisp chat window. */
  crispId: "dff22081-8a9a-40a7-8866-4a521bc007ea",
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
     type must be one of: "flyer" (club and event flyers), "corporate" (business, webinar and recognition flyers), "motion", "logo"
     image: main picture. video: for motion work, e.g. "images/work/name.mp4" (plays silently on loop).
     category: optional sub-category, shown as a second row of filters on the Work page, e.g. "DJ nights", "Live music",
       "Ladies' nights", "Openings", "Webinars & training", "Recognition", "Announcements". Use the same spelling each time.
     year: optional. about: optional 1–3 sentences shown on the project page.
     gallery: optional extra pictures for the project page, e.g. ["images/work/a.jpg", "images/work/b.jpg"]
  */
  work: [
    { title: "East Coast Frequency", client: "Raasta BBSR", type: "flyer", category: "DJ nights", year: "", image: "images/work/east-coast-frequency.webp", video: "", about: "Story-size flyer for an East Coast Frequency night on the Raasta main floor. The headliner's portrait is echoed behind him in a red scan-line glitch, with wide extended type for the title, artist and support acts.", gallery: [] },
    { title: "Ishq-e-Sufi", client: "Raasta BBSR", type: "flyer", category: "Live music", year: "", image: "images/work/ishq-e-sufi.webp", video: "", about: "Story-size flyer for a Sufi night on the Raasta rooftop. The singer sits under a golden Mughal arch with hanging lanterns and whirling dancers behind, and the title is set in gold calligraphic lettering.", gallery: [] },
    { title: "The One Man Show", client: "Raasta BBSR", type: "flyer", category: "Live music", year: "", image: "images/work/the-one-man-show.webp", video: "", about: "Story-size flyer for a live one-man show at Raasta. A black and white performance shot breaks out of a black frame over orange brush strokes, with a repeating type border and a handwritten script for the act.", gallery: [] },
    { title: "East Coast Electronic", client: "Raasta BBSR", type: "flyer", category: "DJ nights", year: "", image: "images/work/east-coast-electronic.webp", video: "", about: "Story-size flyer for an East Coast Electronic night at Raasta. Two artists in black stand against a deep blue textured wall, with oversized cream type running behind and below them.", gallery: [] },
    { title: "Sesja Edukacyjna", client: "Trading education session", type: "corporate", category: "Webinars & training", year: "", image: "images/work/sesja-edukacyjna.webp", video: "", about: "Story-size flyer for a live education session on trading the US market open. Two speaker portraits sit in front of a trading screen and a waving US flag, lit in electric blue, with the topic, names, date and time stacked clearly below.", gallery: [] },
    { title: "Poland Tour", client: "Speaker tour, Poland", type: "corporate", category: "Announcements", year: "", image: "images/work/poland-tour.webp", video: "", about: "Story-size tour flyer covering four cities: Kraków, Warszawa, Gdańsk and Poznań. A close-up portrait and a full-length figure stand over a city skyline at dusk, with torn-paper edges, a red and black title, and each stop listed with its dates.", gallery: [] },
    { title: "Saturdayz with Opposite Dimension", client: "Raasta BBSR", type: "flyer", category: "DJ nights", year: "", image: "images/work/saturdayz-opposite-dimension.webp", video: "", about: "Story-size flyer for a Saturdayz night on the Raasta main floor. The DJ's portrait in a red check jacket sits over red wave graphics and photo cut-ins, with a split custom logotype below.", gallery: [] },
    { title: "Ishq-e-Sufi: September Edition", client: "Raasta BBSR", type: "flyer", category: "Live music", year: "", image: "images/work/ishq-e-sufi-september.webp", video: "", about: "Story-size flyer for the September Sufi night on the Raasta rooftop. A cooler look for the same series: the singer seated in a midnight-blue arch with gold lanterns and a marble-and-gold title.", gallery: [] },
    { title: "Saturdayz with Hereafter", client: "Raasta BBSR", type: "flyer", category: "DJ nights", year: "", image: "images/work/saturdayz-hereafter.webp", video: "", about: "Story-size flyer for a Saturdayz night on the Raasta main floor. A monochrome portrait is set against olive green halftone type and smoke, with a script and custom logotype for the headliner.", gallery: [] },
    { title: "East Coast House", client: "Raasta BBSR", type: "flyer", category: "DJ nights", year: "", image: "images/work/east-coast-house.webp", video: "", about: "Story-size flyer for an East Coast House night on the Raasta main floor. Two portraits are washed in deep red behind ribbed glass, with wide white type for the title, headliner and line-up.", gallery: [] },
    { title: "Bollywood Takeover", client: "Re-Born, Bhubaneswar", type: "flyer", category: "DJ nights", year: "", image: "images/work/bollywood-takeover.webp", video: "", about: "Story-size flyer for a Bollywood night at Re-Born. A seated full-length portrait in lilac denim sits over four white circles on a soft purple gradient, with thin outlined type and a script accent.", gallery: [] },
    { title: "Cocktail Queens", client: "Re-Born, Bhubaneswar", type: "flyer", category: "Ladies' nights", year: "", image: "images/work/cocktail-queens.webp", video: "", about: "Story-size flyer for a ladies' night at Re-Born. A black and white collage on textured paper, with a hand-drawn marker title, a single red cocktail as the only colour, and the offer in bold at the bottom.", gallery: [] },
    { title: "Bella's Affair", client: "Havana Makarena, Bhubaneswar", type: "flyer", category: "Ladies' nights", year: "", image: "images/work/bellas-affair.webp", video: "", about: "Story-size flyer for the weekly Friday afternoon party at Havana Makarena. A cut-out figure in a wide-brim hat stands in deep green light beams, under a glowing display-serif title, with the resident DJ and offers below.", gallery: [] },
    { title: "Pre-Opening Experience", client: "Havana Makarena, Bhubaneswar", type: "flyer", category: "Openings", year: "", image: "images/work/pre-opening-experience.webp", video: "", about: "Story-size flyer for Havana Makarena's pre-opening night. Two portraits of the guest DJ are layered in warm cream and bronze light with glass circles, under a textured gold title.", gallery: [] },
    { title: "Grand Opening", client: "Havana Makarena, Bhubaneswar", type: "flyer", category: "Openings", year: "", image: "images/work/grand-opening.webp", video: "", about: "Story-size flyer for the grand opening of Havana Makarena. The headliner appears twice in red light, close-up and half-length, under a chrome title, with the date, time and a blackletter-style name.", gallery: [] },
    { title: "Femme Fever", client: "Havana Makarena, Bhubaneswar", type: "flyer", category: "Ladies' nights", year: "", image: "images/work/femme-fever.webp", video: "", about: "Story-size flyer for a ladies' afternoon party at Havana Makarena. A cut-out dancer in western wear crosses mustard-yellow shapes on white, with a blocky geometric title and an editorial grid for the details.", gallery: [] },
    { title: "Makarena Techno Night", client: "Havana Makarena, Bhubaneswar", type: "flyer", category: "DJ nights", year: "", image: "images/work/makarena-techno-night.webp", video: "", about: "Story-size flyer for a techno night at Havana Makarena. A large portrait of the guest DJ sits in front of glossy crimson 3D shapes, with a clean white title block and the date stacked top left.", gallery: [] },
    { title: "Sesje na Żywo", client: "Live trading sessions", type: "corporate", category: "Webinars & training", year: "", image: "images/work/sesje-na-zywo.webp", video: "", about: "Story-size flyer for a weekly series of live trading sessions on Smart Money Concept. A cut-out portrait sits between two glowing phone screens in neon green, with the four weekly session times lined up along the bottom.", gallery: [] },
    { title: "New Wave", client: "Online income webinar", type: "corporate", category: "Webinars & training", year: "", image: "images/work/new-wave.webp", video: "", about: "Story-size flyer for an evening online session about building passive income. Three speaker portraits are grouped under a tall white headline, with gold light streaks, coins and a crypto portfolio screen setting the theme, and the date and time large at the bottom.", gallery: [] },
    { title: "Qualified: Dubai Incentive", client: "Incentive trip announcement", type: "corporate", category: "Recognition", year: "", image: "images/work/qualified-dubai-incentive.webp", video: "", about: "Story-size announcement for a team member who qualified for a Dubai incentive trip. A cut-out portrait stands against a warm gold Dubai skyline, with a glowing headline above and the name and trip title in gold below.", gallery: [] },
    { title: "Mixlr Podcasts", client: "Podcast schedule", type: "corporate", category: "Webinars & training", year: "", image: "images/work/mixlr-podcasts.webp", video: "", about: "Story-size flyer announcing a twice-weekly podcast on Mixlr. A 3D white and red title with a script underline bursts out of a phone showing a studio microphone, over red stage lights, with the days and time below.", gallery: [] },
    { title: "Kobiety w Biznesie", client: "W1N", type: "corporate", category: "Webinars & training", year: "", image: "images/work/kobiety-w-biznesie.webp", video: "", about: "Story-size flyer for a W1N training evening for women in business, on becoming financially independent. Three speaker portraits rise out of purple smoke against a night city, with a bold violet headline, the date and time, and the W1N mark at the bottom.", gallery: [] },
    { title: "Prostota Tradingu", client: "W1N", type: "corporate", category: "Webinars & training", year: "", image: "images/work/prostota-tradingu.webp", video: "", about: "Story-size flyer for a W1N evening session on copy trading. Two speaker portraits sit in a warm gold spotlight over a city and candlestick chart, with a flowing script title, the date and time, and the W1N mark at the bottom.", gallery: [] },
    { title: "Od Zera do Milionera", client: "Online training session", type: "corporate", category: "Webinars & training", year: "", image: "images/work/od-zera-do-milionera.webp", video: "", about: "Story-size flyer for an online training session. Three speaker portraits stand in front of warm stage lights and falling gold confetti, under a textured gold headline, with the topic line, date and time below.", gallery: [] },
    { title: "Monetizacija Digitalne Ere", client: "Zoom session", type: "corporate", category: "Webinars & training", year: "", image: "images/work/monetizacija-digitalne-ere.webp", video: "", about: "Story-size flyer for a Zoom session on earning from social media. 3D social icons orbit a stack of cash and coins on a gold ribbon background, with a gold headline above and the day, time and platform below.", gallery: [] },
    { title: "Network Team Olympics", client: "Team competition announcement", type: "corporate", category: "Announcements", year: "", image: "images/work/network-team-olympics.webp", video: "", about: "Story-size flyer announcing a team competition and its prizes. Five portraits are framed by a golden laurel wreath under a polished gold 3D title, with the date and time on a glowing bar at the bottom.", gallery: [] },
    { title: "Elite Executive 5K", client: "Rank recognition", type: "corporate", category: "Recognition", year: "", image: "images/work/elite-executive-5k.webp", video: "", about: "Story-size recognition post for a new rank. A portrait in white stands in front of a giant frosted 5K, surrounded by team photos in a violet haze, with a glossy 3D serif title across the front.", gallery: [] },
    { title: "Executive 2000", client: "Rank recognition", type: "corporate", category: "Recognition", year: "", image: "images/work/executive-2000.webp", video: "", about: "Story-size recognition post in a clean white and silver style. The portrait overlaps a huge glowing 2000 on soft white fabric, with a handwritten script for the rank and surname.", gallery: [] },
    { title: "Executive 700", client: "Rank recognition", type: "corporate", category: "Recognition", year: "", image: "images/work/executive-700.webp", video: "", about: "Story-size recognition post in black, white and grey. A colour portrait sits over oversized numerals and monochrome echo portraits, with the name in a tall condensed headline at the bottom.", gallery: [] },
    { title: "Executive 2000: Teal Edition", client: "Rank recognition", type: "corporate", category: "Recognition", year: "", image: "images/work/executive-2000-teal.webp", video: "", about: "Story-size recognition post in glowing teal. The portrait crosses a giant white 2000 inside a ring of light, with echo portraits behind and the name in bright cyan with a neon script signature.", gallery: [] },
    { title: "Forex Renginys Palanga", client: "Forex event, Palanga", type: "corporate", category: "Webinars & training", year: "", image: "images/work/forex-renginys-palanga.webp", video: "", about: "Story-size programme flyer for a one-day Forex trading event in Palanga, Lithuania. The full schedule of talks, speakers and times sits on a glass panel over a gold-lit event hall, so it reads clearly on a phone.", gallery: [] },
    { title: "Jak zacząć?", client: "W1N", type: "corporate", category: "Announcements", year: "", image: "images/work/jak-zaczac-w1n.webp", video: "", about: "Instagram story for a W1N partner explaining how to get started in five simple steps. A cut-out portrait, an Instagram profile mockup and gold serif headline keep it personal and premium.", gallery: [] },
    /* Motion flyers and logos: none added yet, so those filter buttons stay hidden.
       To add one, copy a line below out of this comment and fill it in. The button comes back by itself.
       { title: "Weekend Motion", client: "Event name", type: "motion", year: "", image: "images/work/your-file.webp", video: "", about: "", gallery: [] },
       { title: "Brand Logo",     client: "Brand name", type: "logo",   year: "", image: "images/work/your-file.webp", video: "", about: "", gallery: [] },
    */
  ],

  /* Text used on a project page when that project has no "about" written. */
  typeAbout: {
    corporate: "A corporate flyer made for Stories: a clear headline, strong portraits and every detail people need to join.",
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
     free: true makes the card jump to the free pack email box instead of a store link.
  */
  shop: [
    { name: "Shape Elements Pack", price: "Free", tag: "PNG", image: "images/shop/shape-elements-pack.webp", free: true, desc: "108 shape elements in PNG. Stars, bursts, grids and globes for flyers and posters." },
    { name: "Asit's Motion Studio", price: "$10 / month", tag: "After Effects", image: "images/plugin/motion-studio-presets.png", link: "", desc: "My After Effects plugin: effects, transitions, text animations and presets in one panel. Coming soon." },
    { name: "Club Flyer Template Pack", price: "", tag: "PSD", image: "images/shop/club-flyer-template-pack.webp", link: "", desc: "Editable club night flyers in feed and story sizes." },
    { name: "3D Text Effects Pack",     price: "", tag: "PSD", image: "images/shop/3d-text-effects-pack.webp", link: "", desc: "Gold, chrome and neon text styles. Type your words, done." },
    { name: "Motion Flyer Templates",   price: "", tag: "After Effects", image: "images/shop/motion-flyer-templates.webp", link: "", desc: "Swap the photo and text, export a Reel-ready flyer." },
    { name: "Glow & Light Overlays",    price: "", tag: "PNG", image: "images/shop/glow-light-overlays.webp", link: "", desc: "Light leaks, flares and glow to add atmosphere to any design." },
    { name: "Social Media Kit",         price: "", tag: "Canva", image: "images/shop/social-media-kit.webp", link: "", desc: "Weekly line-up, table booking and story templates in one style." },
    { name: "New Year's Eve Bundle",    price: "", tag: "PSD", image: "images/shop/new-years-eve-bundle.webp", link: "", desc: "Flyers, stories and countdown posts for the biggest night of the year." }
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
    text: "108 shape elements in PNG for your flyers and posters. Enter your email and the download starts.",
    /* file: the zip people get. Put it in the downloads folder.
       formAction: optional https address of your email-list form (Mailchimp, Brevo, Formspree...).
       Leave "" and the email is NOT saved anywhere; the visitor just goes to the download page. */
    file: "downloads/designerasit-shape-elements.zip",
    fileInfo: "ZIP, 23 MB, 108 PNG files",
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
