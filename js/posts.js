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
                { link: "https://example.com", label: "Text of the link" }
*/

window.POST_CATEGORIES = ["Tools & plugins", "News"];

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
    slug: "photoshop-2027-new-features-for-flyer-designers",
    title: "Photoshop 2027: the new features that matter for flyer designers",
    category: "Tools & plugins",
    date: "2026-12-09",
    read: 5,
    excerpt: "Photoshop 2027 landed with 21 new features. Here are the ones a flyer and poster designer will actually use, where to find them and what they cost in credits.",
    cover: "",
    body: [
      "Adobe released Photoshop 2027 (version 28.0) at Adobe MAX on November 10, 2026, together with Camera Raw 19 and a new Photoshop Beta. Between the three there are 21 new features. Most of my work is flyers, posters and motion flyers, so this is not a full list. It's the short list of what changes a flyer designer's day.",
      { h: "The quick list" },
      { list: [
        "Convert to Text Layers (Beta): turns the text in a flat JPEG back into editable type. 10 credits",
        "Relight: add up to three new lights to a photo after the shoot. 30 credits each time you confirm",
        "Remove related elements: removes an object together with its shadow and reflection. 10 credits",
        "Generative Recompose: reshapes one design photo to 9:16, 1:1 or 16:9. 10 to 30 credits",
        "Firefly Upscaler 2: enlarges images up to about 67 megapixels. 10 to 20 credits",
        "Denoise for JPEGs in Camera Raw: cleans noisy phone and club photos. Free",
        "Your own placeholder text, Quick Compare and faster saving of big PSDs. All free"
      ] },
      { h: "Editing a flyer when the client has no PSD" },
      "Every designer knows this message: \"Just change the date, I only have the JPEG.\" In the Photoshop Beta, Type > Convert to Text Layers finds the text in a flat image, matches the fonts and rebuilds each line as a real type layer, with the text cleaned off the background underneath. Heavy effects like grain or gradients on the letters don't come across, so expect to restyle those by hand. For last-minute date and venue changes it will save a lot of rebuilding.",
      { h: "Fixing artist photos" },
      "Artist and DJ photos are usually the weakest part of a club flyer: shot on a phone, in bad light, at high ISO. Three of the new tools help here.",
      { list: [
        "Denoise now works on JPEG, HEIC, PNG and PSD files, not only raw. Open Filter > Camera Raw Filter, go to Detail and tick Denoise. It uses no credits and generates nothing new, it only cleans what is there",
        "Relight (Layer > New Relight Layer) lets you place new lights, set their colour, brightness and softness, and add a rim light from behind. Perfect for matching an artist to the colour of your flyer. The preview is free, but every click on Done costs 30 credits, so set the lights first and confirm once",
        "The Remove tool has a new \"Remove related elements\" option that also clears the shadow, reflection or smoke an object leaves behind"
      ] },
      { tip: "AI edits can soften fine detail like hair. Always zoom to 100% and check the face and hair before you send a flyer to print." },
      { h: "One design, every size" },
      "Clubs need the same flyer as a feed post, a story and a screen banner. Edit > Generative Recompose rebuilds a photo for a new aspect ratio and rearranges the scene to fit. It regenerates the whole image though, so faces and small details can change. When the artist's real face has to stay untouched, extend the canvas with the Crop tool and use Generative Expand instead, which only fills the new area.",
      "For print sizes, Image > Generative Upscale has a new Firefly Upscaler 2 model that goes up to about 67 megapixels. It works best when the photo already has real detail. On very small images it starts inventing texture that was never there.",
      { h: "Small things that save time every day" },
      { list: [
        "Your own placeholder text: in Settings > Type you can replace Lorem ipsum with your own words, in any language. Set it to your usual event line and every new text layer starts there",
        "Quick Compare: a new button at the bottom of the toolbar shows before and after for the whole document, split or single view. Great for showing a client what changed",
        "Big PSD and PSB files open and save faster, with nothing to switch on. If your flyers have hundreds of layers, you will feel it",
        "The interface has a new rounded look, and tool groups open on hover. If you don't like it, switch it off in Settings > Interface",
        "Mockups (Beta): Layer > Convert to Mockup wraps a logo or flyer onto a product photo so it follows the folds. No credits"
      ] },
      { h: "Watch your credits" },
      "Many of the AI features spend generative credits from your Creative Cloud plan, and the plans are very different: Creative Cloud Pro gets 4,000 a month, while a newer single-app Photoshop plan gets 25. On 25 credits, one Relight is more than your whole month. Photoshop shows the cost before you confirm, and the Generative Credits Usage panel at the top right lists the price of every feature.",
      { tip: "The free features are the safest upgrade: Denoise for JPEGs, Quick Compare, custom placeholder text and faster saving cost nothing." },
      { h: "Should you update?" },
      "Yes. The free features alone are worth it, and the Beta installs next to your normal Photoshop, so you can try Convert to Text Layers and Mockups without risking client work. Update from the Creative Cloud app under Apps.",
      "The feature details and credit costs here are based on Adobe's release and on PiXimperfect's full guide by Unmesh Dinda, which covers all 21 features with a video walkthrough.",
      { link: "https://www.piximperfect.com/blog/photoshop-2027-new-features", label: "Read PiXimperfect's full guide to all 21 features" }
    ]
  }
];
