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
                { steps: ["First step", "Second step"] }   numbered steps
                { warn: "Something to watch out for.", title: "Short title" }
                { feature: "Feature name", n: 1, app: "Photoshop 2027", cost: "No credits", where: "Menu > Item" }
              Put **two stars** around words to make them bold.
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
    read: 10,
    excerpt: "Photoshop 2027 landed with 21 new features. Here are the ones a flyer and poster designer will actually use: what each one does, where to find it, the steps, and what it costs in credits.",
    cover: "images/blog/ps2027-cover.webp",
    body: [
      "Adobe released **Photoshop 2027** (version 28.0) at Adobe MAX on November 10, 2026, together with **Camera Raw 19** and a new **Photoshop Beta** (28.1). Between the three there are 21 new features. Most of my work is flyers, posters and motion flyers, so this is not the full list. It's a step-by-step guide to the eleven that change a flyer designer's day.",
      { h: "At a glance" },
      { list: [
        "**Convert to Text Layers** (Beta): edit the text in a flat JPEG. 10 credits",
        "**Relight**: add new light to a photo after the shoot. 30 credits per render",
        "**Remove related elements**: remove an object with its shadow and reflection. 10 credits",
        "**Denoise for JPEGs**: clean noisy phone and club photos. Free",
        "**Generative Recompose**: one design photo in every size. 10 to 30 credits",
        "**Firefly Upscaler 2**: enlarge up to about 67 megapixels. 10 to 20 credits",
        "**Mockups** (Beta): wrap artwork onto a product photo. Free",
        "**Three LUTs and new Glow styles** in Camera Raw. Free",
        "**Your own placeholder text**, **Quick Compare** and the **new interface**. Free"
      ] },
      { h: "Before you start" },
      { steps: [
        "Open the **Creative Cloud** desktop app, go to **Apps** and click **Update** next to Photoshop. Camera Raw 19 comes with it.",
        "For the Beta features, install **Photoshop (Beta)** from **Apps > Beta apps**. It sits next to your normal Photoshop and does not replace it.",
        "Check the version under **Photoshop > About Photoshop** (Mac) or **Help > About Photoshop** (Windows). It should say 28.0 or later."
      ] },
      "Many of the AI features spend **generative credits**, which come with your plan each month. Photoshop shows the cost before you confirm, and the **Generative Credits Usage** panel at the top right lists the price of every feature.",
      { list: [
        "**Creative Cloud Pro**: 4,000 credits a month",
        "**Photography 1TB**: 1,000",
        "**Photoshop single app** (subscribed before June 17, 2025): 500",
        "**Photography 20GB**: 100",
        "**Photoshop single app** (subscribed on or after June 17, 2025) and **Creative Cloud Standard**: 25"
      ] },
      { warn: "On a 25-credit plan, a single Relight render (30 credits) is more than your whole month. Plan your AI edits before you click.", title: "Do the maths first" },

      { feature: "Convert to Text Layers", n: 1, app: "Photoshop (Beta) 28.1", cost: "10 credits", where: "Type > Convert to Text Layers" },
      "Every designer knows this message: \"Just change the date, I only have the JPEG.\" This feature finds the text in a flat image, matches the fonts and rebuilds each line as a real type layer, with the text cleaned off the background underneath.",
      { steps: [
        "Open the flat flyer (JPEG or PNG) in Photoshop Beta.",
        "Choose **Type > Convert to Text Layers**, or **More > Convert to text layers** in the Contextual Task Bar.",
        "Photoshop builds a group called **Converted text layers**: one type layer per piece of text, plus a copy of the image with the text removed.",
        "Double-click a type layer and change the words. Press **Cmd/Ctrl + Z** if you want to undo the conversion."
      ] },
      { warn: "Heavy styling on the letters, like grain, gradients or strong layer effects, is not rebuilt. Expect to restyle headline text by hand.", title: "Effects don't come across" },
      { tip: "Use it for date, venue and price changes on old flyers. For a full redesign it is still faster and cleaner to rebuild from the PSD." },

      { feature: "Relight", n: 2, app: "Photoshop 2027", cost: "30 credits per Done", where: "Layer > New Relight Layer" },
      "Relight adds up to three new lights to a photo after it was taken. You place each light by hand and set its colour, brightness and softness. The result sits on its own Relight Layer, so the original photo is untouched. For flyers this is the big one: you can light an artist photo to match the colours of your design.",
      { steps: [
        "Select the photo layer and choose **Layer > New Relight Layer**. A light handle appears on the image.",
        "Drag the light into place. Open **Window > Properties** for all the controls.",
        "Click **Add Light** for a second or third light, for example a rim light from behind.",
        "When the lighting is right, click **Done**. That renders the full-resolution result."
      ] },
      { list: [
        "**Color** sets the light's colour, with Kelvin presets or a custom colour. Use custom to pick the accent colour of your flyer",
        "**Left/Right, Low/High, Close/Far** position the light. Far puts it behind the subject",
        "**Intensity** is brightness, **Diffusion** goes from hard to soft light",
        "**Original lighting** at 0% removes the photo's own light so you start from zero",
        "Press **N** to hide or show the light handles. To change it later, select the Relight Layer and click **Edit Lighting**"
      ] },
      { warn: "The low-resolution preview is free. The full render costs 30 credits every time you click Done, including later edits. Get the lights right first, then confirm once. Relight also works on 8-bit image data, so check hair and fine edges at 100% before print.", title: "Every Done costs credits" },

      { feature: "Remove related elements", n: 3, app: "Photoshop 2027", cost: "10 credits, Enhance 10 to 20 more", where: "Remove tool > Options bar" },
      "The Remove tool can now take out an object together with what it leaves behind: shadows, reflections, smoke, footprints, ripples. Useful when you cut a crowd member, a mic stand or a bottle out of an artist photo.",
      { steps: [
        "Pick the **Remove tool** (J). In the Options bar set **Generative AI on** and **Cloud**.",
        "In the dropdown next to them choose **Remove related elements**.",
        "Draw a loop around the object, then click **Remove** in the Contextual Task Bar.",
        "The result lands on a new layer called **Remove tool edits**. Your photo stays underneath."
      ] },
      { warn: "Generative removal can soften detail across the image, not only where the object was. Keep the result on its own layer, mask it down to just the repaired area, and let the original photo show everywhere else.", title: "Protect the rest of the photo" },
      { tip: "The same Remove tool can run on your own computer with no credits: set Generative AI processing to Device. It needs a recent machine, and it does not do related elements." },

      { feature: "Denoise for JPEGs", n: 4, app: "Camera Raw 19", cost: "No credits", where: "Filter > Camera Raw Filter > Detail" },
      "Camera Raw's AI Denoise used to work only on raw files. Now it also works on JPEG, HEIC, PNG, TIFF, WebP and PSD. Club and stage photos are usually shot on a phone at high ISO, so this is the feature I expect to use on almost every artist photo. It generates nothing new, it only cleans what is there.",
      { steps: [
        "Choose **Filter > Convert for Smart Filters** so you can change the setting later.",
        "Choose **Filter > Camera Raw Filter** (Shift + Cmd/Ctrl + A).",
        "Open the **Detail** panel, tick **Denoise** and set the amount. It starts at 50.",
        "If the photo looks too smooth, add a little sharpening back with **Amount**, **Radius** and **Detail**."
      ] },

      { feature: "Generative Recompose", n: 5, app: "Photoshop 2027", cost: "10 to 30 credits", where: "Edit > Generative Recompose" },
      "Clubs need the same visual as a feed post, a story and a screen banner. Recompose turns a horizontal photo into a vertical, square or wide version and rearranges the scene so it still fits.",
      { steps: [
        "Choose **Edit > Generative Recompose**.",
        "Pick an **Aspect ratio**: 9:16 for stories and Reels, 1:1 for the feed, 16:9 for screens.",
        "Pick an **Output size**. It decides the cost, from 10 to 30 credits.",
        "Optionally add an instruction such as \"keep the subject centered\", then click **Generate**. The result opens as a new document."
      ] },
      { img: "images/blog/ps2027-generative-recompose.webp", caption: "Aspect ratio, output size and your own instruction in the Generative Recompose dialog." },
      { warn: "Recompose regenerates the whole picture, so faces and small details can change. Never use it on a photo where the artist's real face has to stay exact.", title: "It changes the whole image" },
      { tip: "When the original pixels must stay, extend the canvas with the Crop tool and click Generative Expand instead. It only fills the new area." },

      { feature: "Firefly Upscaler 2", n: 6, app: "Photoshop 2027", cost: "10 to 20 credits", where: "Image > Generative Upscale" },
      "Generative Upscale has a new model that enlarges photos up to about 67 megapixels. Handy when a client sends a small artist photo and the flyer also has to be printed as a poster.",
      { steps: [
        "Choose **Image > Generative Upscale**.",
        "Under **Model** choose **Firefly Upscaler 2**.",
        "Choose **2x** or **4x**. The dialog shows the final size.",
        "Click **Upscale**. The result opens as a new document. It costs 10 credits up to 25 megapixels and 20 above that."
      ] },
      { img: "images/blog/ps2027-generative-upscale.webp", caption: "The Generative Upscale dialog: pick the model and 2x or 4x, and it shows the final size." },
      { warn: "It sharpens detail that already exists. On very small or blurry images it starts inventing texture and patterns that were never there, so check logos, clothing and jewellery closely.", title: "Small photos get invented detail" },

      { feature: "Mockups", n: 7, app: "Photoshop (Beta) 28.1", cost: "No credits", where: "Layer > Convert to Mockup" },
      "Put a logo or flyer on a product photo and Photoshop makes it follow the folds and curves so it looks printed on. Great for showing a client their logo on a T-shirt, tote bag or banner.",
      { steps: [
        "Place your artwork on its own layer above the photo, sized and positioned.",
        "Select both layers (Cmd/Ctrl-click the second one).",
        "Choose **Layer > Convert to Mockup**. It takes around half a minute.",
        "Move the artwork and it follows the surface. Fine-tune **Environment lighting** and **Accent highlight and shadows** in **Window > Properties**."
      ] },
      { tip: "Flat and softly folded surfaces like fabric and paper work best. On strongly curved objects such as bottles, a manual Warp is still more reliable." },

      { feature: "Three LUTs and new Glow styles", n: 8, app: "Camera Raw 19", cost: "No credits", where: "Color Grading > Apply LUT · Effects > Glow" },
      "Two additions in Camera Raw that suit nightlife artwork. You can stack up to three LUTs on one photo, each with its own amount, and Glow gets two new styles, **Motion** and **Streak**, that pull the highlights into light streaks.",
      { steps: [
        "In **Color Grading**, open **Apply LUT** and pick a LUT. Hover the list to preview each one.",
        "Set its **Amount**, then click **Add another** for a second or third. The order changes the look.",
        "Use **Import** to load your own .cube files.",
        "In **Effects**, raise **Glow**, open its options and set **Style** to Motion or Streak. Shape it with **Range**, **Spread**, **Direction** and **Softness**."
      ] },
      { tip: "Streak on stage lights and LED screens gives an instant anamorphic club look before you even start the layout." },

      { feature: "Your own placeholder text", n: 9, app: "Photoshop 2027", cost: "No credits", where: "Settings > Type" },
      "When you click with the Type tool, Photoshop fills the layer with Lorem ipsum. Now you can replace that with your own words, in any language.",
      { steps: [
        "Open **Settings > Type** (Photoshop > Settings on a Mac, Edit > Preferences on Windows).",
        "Keep **Fill new type layers with placeholder text** ticked.",
        "Type your words in **Point Text** (used when you click) and **Paragraph Text** (used when you drag a box). Click **OK**."
      ] },
      { img: "images/blog/ps2027-placeholder-text.webp", caption: "Point Text and Paragraph Text under Settings > Type." },
      { tip: "Set Point Text to something like \"SATURDAY NIGHT\" and Paragraph Text to your usual line-up block. It also stops Lorem ipsum from ever slipping into a finished flyer." },

      { feature: "Quick Compare", n: 10, app: "Photoshop 2027", cost: "No credits", where: "Toolbar > Quick Compare button" },
      "A new button shows the before and after of the whole document, so you don't have to toggle layers to see what changed.",
      { steps: [
        "Click the **Quick Compare** button at the bottom of the toolbar, or choose **View > Quick Compare**.",
        "In the Options bar choose **Left/Right Split View**, **Top/Bottom Split View** or **Single View**.",
        "Click **Done** to leave."
      ] },
      { warn: "\"Before\" means the document as it was when you opened it in this session, not your first layer. If you save, close and reopen, there is nothing to compare yet. It also does not work with artboards.", title: "What \"before\" means" },

      { feature: "The new interface", n: 11, app: "Photoshop 2027", cost: "No credits", where: "Settings > Interface" },
      "Photoshop 2027 looks different: rounded panels and buttons, tool groups that open when you hover, recent colours under the Color Picker, and one-click channel buttons in Curves. If it slows you down, you can switch most of it off.",
      { steps: [
        "Open **Settings > Interface**.",
        "Under **Options**, untick **Enable Modern User Interface**, **Enable Modern Color User Interface**, or both.",
        "Click **OK**. Tool groups open with click-and-hold again."
      ] },
      { img: "images/blog/ps2027-interface-options.webp", caption: 'The two "Modern" switches under Settings > Interface.' },
      { tip: "If only the hover bothers you, untick Show Tool Groups on Hover in the Toolbar under Settings > Tools and keep the rest." },

      { h: "Should you update?" },
      "Yes. The free features alone are worth it: Denoise for JPEGs, custom placeholder text, Quick Compare and faster opening and saving of big PSD files, which needs no setup at all. The Beta installs next to your normal Photoshop, so you can try Convert to Text Layers and Mockups without risking client work.",
      "Credit costs are the ones Adobe listed in November 2026 and they can change, so check the Generative Credits Usage panel before you rely on them."
    ]
  }
];
