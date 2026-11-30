/*
  BLOG POSTS — add, edit or delete posts here.
  Newest post goes at the TOP of the list. The first post is shown as the big "featured" post.

  Each post:
    slug:     short web address, lowercase-with-dashes (must be unique)
    title:    post title
    category: one of the names in POST_CATEGORIES below
    date:     "YYYY-MM-DD"
    read:     minutes to read (number)
    excerpt:  one or two sentences shown on the blog list
    cover:    optional image, e.g. "images/blog/my-post.jpg" (leave "" for a designed text cover)
    body:     the post, as a list of blocks:
                "A normal paragraph."
                { h: "A heading" }
                { list: ["point one", "point two"] }
                { tip: "A highlighted tip box." }
                { img: "images/blog/example.jpg", caption: "Optional caption" }
                { quote: "A big quote." }
*/

window.POST_CATEGORIES = ["Design ideas", "Tips & tricks", "Tools & plugins", "News"];

window.POSTS = [
  {
    slug: "asits-motion-studio-coming-soon",
    title: "Asit's Motion Studio: my After Effects plugin is coming",
    category: "News",
    date: "2026-11-30",
    read: 2,
    excerpt: "I've been building my own After Effects plugin: effects, transitions, text animations and presets in one panel, applied in one click.",
    cover: "images/plugin/motion-studio-presets.png",
    body: [
      "For years I've rebuilt the same animations again and again for client flyers and motion work. So I'm turning them into a tool: Asit's Motion Studio, a panel inside After Effects.",
      { h: "What it does" },
      { list: [
        "Browse effects, transitions, text animations and presets in one panel",
        "Apply any of them to your layers in one click",
        "Take it back with a single Undo if you don't like it",
        "Everything it adds is normal After Effects content, so you can keep editing it",
        "Save your own looks as presets and reuse them on the next project"
      ] },
      { img: "images/plugin/motion-studio-presets.png", caption: "Some of the looks in the panel: text reveals, glitch, neon, light leaks, wipes and more." },
      { h: "Price" },
      "The plan is a simple subscription: $10 a month, usable on 2 devices, cancel any time.",
      { tip: "Want to know the moment it's ready? Tap \"Notify me\" on the home page or message me on WhatsApp and I'll let you know first." }
    ]
  },
  {
    slug: "new-years-eve-flyer-ideas-2026",
    title: "New Year's Eve flyer ideas for 2026",
    category: "Design ideas",
    date: "2026-11-11",
    read: 4,
    excerpt: "NYE is the biggest promo night of the year. Here are six directions that stand out when every club in town is posting gold and glitter.",
    cover: "",
    body: [
      "Every December the feed fills up with the same gold balloons and champagne glasses. If your New Year's Eve flyer looks like everyone else's, people scroll straight past it. Here are six directions I'm pitching to clients this season.",
      { h: "1. Countdown typography" },
      "Make the numbers the hero. A huge 3, 2, 1 or the time 23:59 set in a bold display font says New Year's Eve instantly, without a single balloon.",
      { h: "2. Chrome instead of gold" },
      "Gold is expected. Liquid chrome and silver feel fresher, look great with neon accents, and photograph well on dark backgrounds.",
      { h: "3. The ticket" },
      "Design the flyer as an admission ticket: tear line, seat number, barcode. It feels exclusive and makes people think about booking early.",
      { h: "4. One colour, full bleed" },
      "Pick one strong colour, fill the whole canvas, and put everything in black or white. In a feed full of busy flyers, a single bold colour wins attention.",
      { h: "5. The artist, big" },
      "If you have a headline artist, give them 70% of the space. A great cut-out photo with good lighting sells the night better than any effect.",
      { h: "6. Make it move" },
      "A 6–8 second motion version for Reels and Stories gets far more attention than a still image. Animate the date and the countdown first.",
      { tip: "Start promoting NYE 3–4 weeks before the night. Book your designer early: December slots fill up fast." }
    ]
  },
  {
    slug: "flyer-mistakes-that-look-cheap",
    title: "5 flyer mistakes that make your event look cheap",
    category: "Tips & tricks",
    date: "2026-11-11",
    read: 3,
    excerpt: "Small details decide whether people see your night as premium or skip it. Fix these five and your flyers instantly look more professional.",
    cover: "",
    body: [
      "After 12+ years of designing for clubs and events, I see the same mistakes again and again. None of them are hard to fix.",
      { h: "1. Too many fonts" },
      "Three or four different fonts make a flyer look messy. Use one bold font for the headline and one clean font for the details. That's it.",
      { h: "2. Low-quality artist photos" },
      "A blurry or badly cut-out photo ruins even a good layout. Ask the artist for a high-resolution press photo, and cut it out carefully around the hair.",
      { h: "3. Every word the same size" },
      "If everything is big, nothing stands out. Decide what matters most, usually the event name, the artist and the date, and make the rest smaller.",
      { h: "4. Text too close to the edges" },
      "Instagram crops posts and covers the top and bottom of Stories with buttons. Keep important text well inside the frame.",
      { h: "5. No clear next step" },
      "People see the flyer, get excited, then don't know what to do. Always add how to book: a WhatsApp number, a link in bio, or a table booking line.",
      { tip: "Quick test: look at your flyer on your phone for three seconds, then look away. Can you remember the event name and the date? If not, simplify." }
    ]
  },
  {
    slug: "static-to-motion-what-to-animate-first",
    title: "Turning a static flyer into a motion flyer: what to animate first",
    category: "Design ideas",
    date: "2026-11-11",
    read: 3,
    excerpt: "You don't need to animate everything. Animate these elements in this order and your motion flyer feels polished without taking days.",
    cover: "",
    body: [
      "A motion flyer is not a new design. It's your static flyer with a few smart movements. Here's the order I animate things in.",
      { list: [
        "Background first: a slow push-in, drifting smoke or light leaks set the mood.",
        "The artist second: a gentle scale or a parallax shift makes the photo feel alive.",
        "The headline third: one strong entrance, a slide or a glitch, then hold it still so people can read it.",
        "The date and venue last: keep these steady and clear. Never make people chase the key details."
      ] },
      { h: "Keep it short" },
      "6–8 seconds is enough for a Story. Make sure all the important text is visible for at least the last 3 seconds so viewers can read it before they tap away.",
      { h: "Sync to music" },
      "If the event has a sound, cut the movements to the beat. Even simple animations feel professional when they hit the drop.",
      { tip: "Export a 1080 × 1920 MP4 for Stories and Reels and a 1080 × 1350 version for the feed." }
    ]
  },
  {
    slug: "photoshop-features-i-use-on-every-flyer",
    title: "Photoshop features I use on every flyer",
    category: "Tools & plugins",
    date: "2026-11-11",
    read: 4,
    excerpt: "Before reaching for plugins, master these built-in Photoshop features. They save hours on every weekly flyer.",
    cover: "",
    body: [
      "Plugins are great, but most of my speed comes from a few features already inside Photoshop. If you design flyers every week, learn these first.",
      { h: "Smart Objects" },
      "Put artist photos and logos inside Smart Objects. You can resize them as often as you like without losing quality, and swap the photo for next week's artist in seconds.",
      { h: "Adjustment layers" },
      "Use Curves, Hue/Saturation and Gradient Map as adjustment layers instead of editing the photo directly. You can change the mood of the whole flyer at any time.",
      { h: "Artboards" },
      "Keep the feed, Story and print versions in one file using artboards. Change the headline once and copy it across all sizes.",
      { h: "Layer styles" },
      "Glows, strokes and 3D text effects saved as layer styles let you apply your signature look with one click.",
      { h: "Content-Aware Fill" },
      "When a photo isn't wide enough for a Story, extend the background with Content-Aware Fill instead of stretching it.",
      { tip: "Build one master template for each weekly club night. Next week you only change the artist, the date and the colour." }
    ]
  },
  {
    slug: "what-to-send-your-designer",
    title: "What to send your designer for a fast flyer",
    category: "Tips & tricks",
    date: "2026-11-11",
    read: 2,
    excerpt: "The fastest flyers start with a complete brief. Copy this checklist into WhatsApp and your first draft arrives sooner.",
    cover: "",
    body: [
      "Most delays happen because details arrive one message at a time. Send everything in one go and your designer can start straight away.",
      { list: [
        "Event name and theme",
        "Date, start time and venue",
        "Artist or DJ names, spelled exactly as they should appear",
        "High-resolution artist photos",
        "Your venue or brand logo",
        "Ticket price, table booking number or link",
        "Sizes you need: feed post, Story, print",
        "Two or three flyers you like the look of"
      ] },
      { tip: "Need it urgently? Say so in your first message with the exact deadline, so your designer can tell you straight away if a rush slot is free." }
    ]
  },
  {
    slug: "new-website-is-live",
    title: "The new Designer Asit website is live",
    category: "News",
    date: "2026-11-11",
    read: 1,
    excerpt: "Work, services, a shop for templates and this blog, all in one place. Here's what you'll find.",
    cover: "",
    body: [
      "Welcome to the new site. Everything I do is now in one place.",
      { list: [
        "Work: flyers, motion flyers and logos, each with its own project page",
        "Services: clear packages, booking steps and answers to common questions",
        "Shop: templates and assets I use in my own work",
        "Blog: design ideas, tips, tools and studio news, like this post"
      ] },
      "Booking still happens on WhatsApp, the fastest way to reach me. Tap the green button on any page to start."
    ]
  }
];
