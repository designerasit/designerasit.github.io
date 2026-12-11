# Designer Asit website

## Pages

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Hero, 6 latest projects, services line-up, shop, free pack, Google rating, short about |
| Work | `work.html` | Every project with filters |
| Project | `project.html` | One page per project, made automatically from the `work` list (big image, details, next project) |
| Services | `services.html` | All packages, booking steps ("set times"), questions and answers |
| Shop | `shop.html` | Every product with format filters, how buying works, free pack signup |
| Blog | `blog.html` | All posts with category filters; the newest post is shown big |
| Blog post | `post.html` | One page per post, made automatically from `js/posts.js` |

### Writing a blog post

Open `js/posts.js`, copy one post (from `{` to `},`), paste it at the top of the list and change the text. The instructions at the top of that file show how to add headings, lists, tip boxes, quotes and images. Put blog images in `images/blog/`.
| About | `about.html` | Your story, how you work, what you do, tools, Google rating |
| Contact | `contact.html` | WhatsApp, call, Instagram, an enquiry form that opens WhatsApp, studio map |

The menu and footer are shared: edit them once in `js/layout.js`.

## Change text, prices and links

Open `js/content.js`. Everything you need to edit is in that one file:

| What | Where in content.js |
|---|---|
| Availability line at the top | `status:` — e.g. `"Booking open — 2 slots this week"` |
| Clock time zone | `timezone:` and `timezoneLabel:` |
| Big statement with green words | `statement:` — wrap a word in `*stars*` to highlight it |
| Booking steps and times | `process:` — each step has a `time:` |
| Questions on the Services page | `faq:` |
| About page: greetings, tools, how you work | `greetings:`, `tools:`, `approach:` — change `tools` to the software you really use |
| Project page text | `about:` on each work item, or the default text in `typeAbout:` |
| WhatsApp number | `whatsapp:` — country code + number, digits only, e.g. `"919876543210"` |
| Email | `email:` |
| Prices | `price:` inside each item under `services:` — leave `""` to show "DM for price" |
| Portfolio | `work:` list |
| Shop products | `shop:` list — add your Gumroad / Etsy link in `link:` |
| Reviews | `reviews:` list — replace with real client words |
| About text and photo | `about:` and `photo:` |

## Add your work

1. Export each design as JPG (about 1200 × 1500 px, under 500 KB) or MP4 for motion (under 5 MB, no sound needed).
2. Put the files in `images/work/`.
3. In `content.js`, fill in the path, for example:

```js
{ title: "Saturday Night", client: "Club XYZ", type: "flyer", image: "images/work/saturday.jpg", video: "" },
{ title: "NYE Motion",     client: "Club XYZ", type: "motion", image: "images/work/nye-cover.jpg", video: "images/work/nye.mp4" },
```

`type` must be `flyer` (event and club flyers), `corporate` (business, webinar and recognition flyers), `motion` or `logo` — that's what the filter buttons use.

Put your photo in `images/` and set `photo: "images/asit.jpg"`.

## Free pack signup

Make a free account on an email tool (MailerLite, ConvertKit or Mailchimp), create a signup form, and paste its form link into `freePack.formAction`. Until then, the button opens WhatsApp with the visitor's email.

## Live site

The site is live at **https://designerasit.github.io**, hosted free on GitHub Pages from the repository `designerasit/designerasit.github.io`.

### Updating the live site

After editing files in this folder, run these three commands in Terminal from the `website` folder. The live site updates about a minute later.

```bash
git add -A
git commit -m "Describe what you changed"
git push
```

When you change `css/style.css` or anything in `js/`, raise the `?v=4` number in all the HTML files (to `?v=5`, and so on) so visitors' browsers load the new version.

The `_v1/` backup and the `fonts/` folder are not uploaded (see `.gitignore`).

### Sitemap, robots.txt and llms.txt

- `sitemap.xml` lists every page, finished project and blog post for Google and Bing.
- `robots.txt` lets all search engines and AI crawlers read the site and points them to the sitemap.
- `llms.txt` is a plain-text summary of who you are, your services, contact details and pages, for AI assistants like ChatGPT and Claude.

When you add a project or blog post, add its address to `sitemap.xml` and `llms.txt` too (or ask Claude to).

### Using your own domain later

If you buy a domain such as designerasit.com, add it under the repository's Settings → Pages → Custom domain, and follow GitHub's DNS instructions.

## Preview on your Mac

Double-click `index.html` to open it in your browser.

## Fonts

DM Sans, loaded from Google Fonts (free, SIL Open Font License, fine for commercial use). The files in `fonts/` are no longer used and can be deleted before uploading.

## Old version

The first, simpler design is kept in `_v1/`. Delete that folder before uploading if you don't need it.

## Live chat (Crisp)

Make a free account at crisp.chat, add this website, then copy the Website ID from Settings > Website Settings > Setup instructions. Paste it into `crispId:` in `js/content.js`. A lime chat button then appears bottom-right on every page and opens the Crisp chat window. Leave `crispId: ""` to turn it off.

## Security

- Every page has a Content-Security-Policy `<meta>` tag near the top of `<head>`. It only allows scripts from this site and Crisp chat, fonts from Google Fonts, and the Google Maps frame. If you add another outside tool (analytics, a video embed, an email form script), add its address to that tag on every page or the browser will block it.
- Links and image paths in `js/content.js` must be a path inside this site (`images/...`) or start with `https://`. Anything else is ignored.
- Never put passwords, API keys or tokens in this repo. It is public. The Crisp Website ID is meant to be public.
- Checks run on GitHub for every change (`.github/workflows`): JavaScript syntax, the rules in `.github/scripts/check-site.mjs`, a secret scan and CodeQL. Run the rules locally with `node .github/scripts/check-site.mjs`.

## Sitemap

`sitemap.xml` is generated from `js/content.js` and `js/posts.js`. After adding or removing a project or blog post, run `node .github/scripts/build-sitemap.mjs` from this folder and upload the new `sitemap.xml`.
