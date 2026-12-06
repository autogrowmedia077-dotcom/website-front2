import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "client", "public");
const siteUrl = "https://autogrowmedia.store";
const today = "2026-12-06";
const publisher = {
  name: "AutoGrow Media",
  legalName: "PinnaclePlus (Gadget Glitz Mobile Accessories)",
  email: "auto.grow.media077@gmail.com",
  phoneDisplay: "+91 77718 29773",
  phoneHref: "+917771829773",
  address: "31, Indra Market, Jabalpur, Madhya Pradesh 482001",
};

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

const absolute = (url) => url.startsWith("http") ? url : `${siteUrl}${url.startsWith("/") ? url : `/${url}`}`;
const formatDate = (date) => new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
}).format(new Date(`${date}T00:00:00+05:30`));

function ensureDir(dir) { mkdirSync(dir, { recursive: true }); }
function write(file, content) { ensureDir(path.dirname(file)); writeFileSync(file, content); }

const css = `
:root{--bg:#101014;--panel:#1e1e27;--ink:#f7f7f9;--mut:#a6a6b3;--orange:#f4512c;--orange-d:#c93a1c;--blue:#2f54eb;--line:rgba(255,255,255,.1);color-scheme:dark}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:17px;line-height:1.65;-webkit-font-smoothing:antialiased}a{color:inherit}.wrap{max-width:1120px;margin:0 auto;padding:0 18px}@media(min-width:760px){.wrap{padding:0 24px}}
header.nav{position:sticky;top:0;z-index:40;background:rgba(16,16,20,.96);border-bottom:1px solid var(--line)}.nav-in{display:flex;align-items:center;justify-content:space-between;min-height:66px;gap:14px}.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:18px;letter-spacing:-.03em;text-decoration:none;font-family:Sora,Inter,sans-serif}.logo-mark{width:34px;height:34px;border-radius:11px;background:var(--orange);display:flex;align-items:flex-end;justify-content:center;gap:3px;padding-bottom:8px;flex:none}.logo-mark i{display:block;width:4px;background:#fff;border-radius:2px}.logo-mark i:nth-child(1){height:6px}.logo-mark i:nth-child(2){height:10px}.logo-mark i:nth-child(3){height:15px}.logo em{font-style:normal;color:var(--orange)}.nav-links{display:none;gap:24px;font-size:14px;color:var(--mut);font-weight:600}.nav-links a{text-decoration:none}.nav-links a:hover,.nav-links a[aria-current="page"]{color:var(--ink)}@media(min-width:760px){.nav-links{display:flex}}
.btn{display:inline-flex;align-items:center;justify-content:center;background:var(--orange);color:#fff;font-weight:800;font-size:14px;padding:0 18px;min-height:44px;border-radius:999px;text-decoration:none;white-space:nowrap}.btn:hover{background:var(--orange-d)}
main{padding:42px 0 72px}.eyebrow{display:inline-block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-weight:800;margin-bottom:14px;background:var(--ink);color:#101014;padding:6px 12px;border-radius:999px}h1,h2,h3{font-family:Sora,Inter,system-ui,sans-serif;line-height:1.08;letter-spacing:-.03em}h1{font-size:clamp(36px,7vw,64px);margin:0 0 18px}h2{font-size:clamp(26px,4vw,36px);margin:38px 0 12px}h3{font-size:21px;margin:28px 0 8px}p{margin:0 0 18px}.lead{font-size:19px;color:var(--mut);max-width:760px}.meta{color:var(--mut);font-size:14px;display:flex;flex-wrap:wrap;gap:8px 16px;margin:18px 0 28px}.badge{display:inline-block;background:var(--blue);color:#fff;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
.hero-img,.card img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;display:block;background:var(--panel)}.hero-img{border-radius:26px;margin:28px 0 36px}.article{max-width:780px;margin:0 auto}.article p,.article li{font-size:17px}.article ul{padding-left:22px;margin:0 0 22px}.article li{margin:7px 0}.article a{color:#ffb4a2;font-weight:600}.article blockquote{margin:30px 0;padding:22px 24px;background:var(--panel);border-left:5px solid var(--orange);border-radius:18px}.article blockquote p{margin:0}.article hr{border:0;border-top:1px solid var(--line);margin:34px 0}
.cards{display:grid;gap:22px;margin-top:34px}@media(min-width:760px){.cards{grid-template-columns:repeat(2,1fr)}}.card{background:var(--panel);border-radius:26px;overflow:hidden}.card-body{padding:22px}.card h2{font-size:25px;margin:14px 0 10px}.card h2 a{text-decoration:none}.card p{color:var(--mut);font-size:16px}.card .meta{margin:14px 0 0}
.cta{background:var(--blue);border-radius:26px;padding:28px;margin:38px 0;color:#fff}.cta h2{margin:0 0 10px;font-size:28px}.cta p{color:rgba(255,255,255,.9)}.cta .btn{background:#fff;color:#101014}
.page{max-width:820px;margin:0 auto}.page li{margin:8px 0}.page a{color:#ffb4a2;font-weight:600}.updated{color:var(--mut);font-size:14px;margin-bottom:28px}
footer{border-top:1px solid var(--line);padding:36px 0 44px;color:var(--mut);font-size:14px}footer .fbrand{font-weight:800;color:var(--ink);font-size:16px}footer p{margin:6px 0}footer a{color:#ffb4a2;text-decoration:none;font-weight:600}.footer-links{display:flex;flex-wrap:wrap;gap:10px 18px;margin-top:18px}
`;

function metaTags({ title, description, canonicalPath, image, type = "website", article = null }) {
  const canonical = absolute(canonicalPath);
  const imageUrl = absolute(image);
  const articleMeta = article ? `
<meta property="article:published_time" content="${article.datePublished}T00:00:00+05:30">
<meta property="article:modified_time" content="${article.dateModified}T00:00:00+05:30">
<meta property="article:author" content="AutoGrow Media Team">
<meta property="article:section" content="${escapeHtml(article.category)}">` : "";
  return `
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:image" content="${imageUrl}">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="720">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="AutoGrow Media">${articleMeta}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
<meta name="twitter:image" content="${imageUrl}">`;
}

function layout({ title, description, canonicalPath, image, type, article, preloadImage = false, jsonLd = null, current = "", body }) {
  const navLink = (href, label, key) => `<a href="${href}"${current === key ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark">
<link rel="icon" href="data:,">
<title>${escapeHtml(title)}</title>${metaTags({ title, description, canonicalPath, image, type, article })}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
${preloadImage ? `<link rel="preload" as="image" href="${image}" fetchpriority="high">` : ""}
<link rel="stylesheet" href="/assets/site.css">
<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','3449297221944239');
fbq('track','PageView');
</script>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ""}
</head>
<body>
<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=3449297221944239&ev=PageView&noscript=1" alt=""></noscript>
<header class="nav"><div class="wrap nav-in">
<a class="logo" href="/" aria-label="AutoGrow Media home"><span class="logo-mark"><i></i><i></i><i></i></span><span>AutoGrow <em>Media</em></span></a>
<nav class="nav-links" aria-label="Primary">${navLink("/", "Home", "home")}${navLink("/blog/", "Blog", "blog")}${navLink("/#price", "Pricing", "pricing")}${navLink("/about/", "About", "about")}</nav>
<a class="btn" href="/#price">Start for Rs 2,999/month</a>
</div></header>
<main><div class="wrap">${body}</div></main>
<footer><div class="wrap">
<p class="fbrand">AutoGrow Media · a service of ${publisher.legalName}, Jabalpur</p>
<p>${publisher.address}</p>
<p>Email: <a href="mailto:${publisher.email}">${publisher.email}</a> · Phone/WhatsApp: <a href="tel:${publisher.phoneHref}">${publisher.phoneDisplay}</a></p>
<p>Results vary. We do not guarantee followers, views, sales or income.</p>
<nav class="footer-links" aria-label="Footer"><a href="/blog/">Blog</a><a href="/terms/">Terms</a><a href="/privacy/">Privacy</a><a href="/refund/">Refund</a><a href="/about/">About</a></nav>
</div></footer>
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;
}

function inlineMarkdown(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/\[(.+?)\]\((https?:\/\/[^)]+|\/[^)]*)\)/g, '<a href="$2">$1</a>');
}

function markdownBlocks(markdown) {
  const lines = markdown.trim().split(/\r?\n/);
  const blocks = [];
  let paragraph = [];
  let list = [];
  const flushParagraph = () => {
    if (paragraph.length) blocks.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
    paragraph = [];
  };
  const flushList = () => {
    if (list.length) blocks.push(`<ul>${list.map((item) => `<li>${inlineMarkdown(item)}</li>`).join("")}</ul>`);
    list = [];
  };
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) { flushParagraph(); flushList(); continue; }
    if (line.startsWith("## ")) { flushParagraph(); flushList(); blocks.push(`<h2>${inlineMarkdown(line.slice(3))}</h2>`); continue; }
    if (line.startsWith("### ")) { flushParagraph(); flushList(); blocks.push(`<h3>${inlineMarkdown(line.slice(4))}</h3>`); continue; }
    if (line === "---") { flushParagraph(); flushList(); blocks.push("<hr>"); continue; }
    if (line.startsWith("> ")) { flushParagraph(); flushList(); blocks.push(`<blockquote><p>${inlineMarkdown(line.slice(2))}</p></blockquote>`); continue; }
    if (line.startsWith("- ")) { flushParagraph(); list.push(line.slice(2)); continue; }
    flushList();
    paragraph.push(line);
  }
  flushParagraph(); flushList();
  return blocks;
}

function parsePost(file) {
  const raw = readFileSync(file, "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing front matter in ${file}`);
  const data = {};
  for (const line of match[1].split("\n")) {
    const index = line.indexOf(":");
    if (index > -1) data[line.slice(0, index).trim()] = line.slice(index + 1).trim();
  }
  const slug = path.basename(file, ".md");
  const words = match[2].trim().split(/\s+/).length;
  return { ...data, slug, body: match[2], readingTime: Math.max(1, Math.ceil(words / 200)) };
}

const cta = (heading) => `<aside class="cta"><h2>${heading}</h2><p>AutoGrow Media creates and posts 2 Instagram reels every day for your business. No shooting, editing, writing or uploading from your side.</p><a class="btn" href="/#price">See the Rs 2,999/month plan</a></aside>`;

// Remove only generated route folders so deleted posts/pages do not linger.
for (const route of ["blog", "terms", "privacy", "refund", "about", "assets"]) {
  rmSync(path.join(publicDir, route), { recursive: true, force: true });
}
write(path.join(publicDir, "assets", "site.css"), css);

const postsDir = path.join(root, "content", "blog");
const posts = readdirSync(postsDir)
  .filter((file) => file.endsWith(".md"))
  .map((file) => parsePost(path.join(postsDir, file)))
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished));

for (const post of posts) {
  const canonicalPath = `/blog/${post.slug}/`;
  const blocks = markdownBlocks(post.body);
  if (post.cta !== "false") {
    const insertAt = Math.max(3, Math.floor(blocks.length * 0.45));
    blocks.splice(insertAt, 0, cta("Want daily reels without daily work?"));
  }
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: [absolute(post.image)],
    datePublished: `${post.datePublished}T00:00:00+05:30`,
    dateModified: `${post.dateModified}T00:00:00+05:30`,
    author: { "@type": "Organization", name: "AutoGrow Media Team", url: `${siteUrl}/about/` },
    publisher: { "@type": "Organization", name: "AutoGrow Media", url: siteUrl },
    mainEntityOfPage: { "@type": "WebPage", "@id": absolute(canonicalPath) },
  };
  const body = `<article class="article">
<span class="badge">${escapeHtml(post.category)}</span>
<h1>${escapeHtml(post.title)}</h1>
<p class="lead">${escapeHtml(post.description)}</p>
<div class="meta"><span>By AutoGrow Media Team</span><span>Published ${formatDate(post.datePublished)}</span><span>Updated ${formatDate(post.dateModified)}</span><span>${post.readingTime} min read</span></div>
<img class="hero-img" src="${post.image}" alt="${escapeHtml(post.imageAlt)}" width="1280" height="720" fetchpriority="high" decoding="async">
${blocks.join("\n")}
${post.cta === "false" ? "" : cta("Keep your Instagram active every day")}
</article>`;
  write(path.join(publicDir, "blog", post.slug, "index.html"), layout({
    title: `${post.title} | AutoGrow Media Blog`,
    description: post.description,
    canonicalPath,
    image: post.image,
    type: "article",
    article: post,
    preloadImage: true,
    jsonLd,
    current: "blog",
    body,
  }));
}

const blogCards = posts.map((post) => `<article class="card">
<a href="/blog/${post.slug}/"><img src="${post.image}" alt="${escapeHtml(post.imageAlt)}" width="1280" height="720" loading="lazy" decoding="async"></a>
<div class="card-body"><span class="badge">${escapeHtml(post.category)}</span>
<h2><a href="/blog/${post.slug}/">${escapeHtml(post.title)}</a></h2>
<p>${escapeHtml(post.description)}</p>
<div class="meta"><span>${formatDate(post.datePublished)}</span><span>${post.readingTime} min read</span></div></div>
</article>`).join("\n");

write(path.join(publicDir, "blog", "index.html"), layout({
  title: "AutoGrow Media Blog — Instagram Growth for Local Businesses",
  description: "Practical Instagram marketing guides for local businesses, covering daily reels, consistency, content ideas and customer discovery.",
  canonicalPath: "/blog/",
  image: posts[0]?.image || "/images/blog/instagram-reels-daily-posting-local-business-guide.jpg",
  current: "blog",
  body: `<span class="eyebrow">AutoGrow Media Blog</span><h1>Instagram growth, made practical.</h1><p class="lead">Simple guides for local businesses that want to stay visible on Instagram without spending every day shooting and editing.</p><section class="cards">${blogCards}</section>`,
}));

const legalPages = {
  terms: {
    title: "Terms of Service | AutoGrow Media",
    description: "Terms for using AutoGrow Media Instagram Autopilot, including service scope, account access, payments, cancellation and results.",
    heading: "Terms of Service",
    body: `
<p>These terms apply when you buy or use AutoGrow Media Instagram Autopilot, a service of ${publisher.legalName}, Jabalpur.</p>
<h2>The service</h2>
<p>The current plan is Rs 2,999 per month for one business. It includes creating and posting 2 Instagram reels per day, up to 60 reels in a monthly cycle, based on the business details and materials provided during onboarding.</p>
<h2>Account access</h2>
<p>We never ask for your Instagram password in chat or on this website. Account connection is completed through the secure onboarding process and official access methods available for your account. You are responsible for keeping your account secure and for telling us if access changes.</p>
<h2>Your responsibilities</h2>
<ul><li>Provide accurate business, contact and payment details.</li><li>Make sure photos, logos and other materials you provide can legally be used in your reels.</li><li>Tell us promptly if your business details, offers or account access change.</li></ul>
<h2>Payments, cancellation and refunds</h2>
<p>Payment is collected through the payment link shown on this website. Cancellation and refund requests are handled under our <a href="/refund/">Refund &amp; Cancellation Policy</a>.</p>
<h2>Results</h2>
<p>Results vary. We do not guarantee followers, views, sales or income. Consistent posting creates more chances for discovery, but performance depends on your business, market, offer and audience.</p>
<h2>Acceptable use</h2>
<p>You must not use the service for unlawful, deceptive or infringing content. We may pause or refuse content that creates a legal, safety or platform-policy risk.</p>
<h2>Changes and contact</h2>
<p>We may update these terms when the service changes. The version published on this page applies from its update date. Questions can be sent to <a href="mailto:${publisher.email}">${publisher.email}</a>.</p>`,
  },
  privacy: {
    title: "Privacy Policy | AutoGrow Media",
    description: "How AutoGrow Media collects, uses and protects contact, payment, onboarding and website information.",
    heading: "Privacy Policy",
    body: `
<p>AutoGrow Media is a service of ${publisher.legalName}, Jabalpur. This policy explains the information we handle when you visit this website, contact us, pay for a plan, or complete onboarding.</p>
<h2>Information we collect</h2>
<ul><li>Contact details you send us, such as your name, phone number, WhatsApp number and email address.</li><li>Business details, Instagram handle, photos, logos and other materials provided for onboarding and content creation.</li><li>Payment confirmation details shared by our payment provider. Card and bank credentials are entered with the payment provider, not stored by this website.</li><li>Basic website usage and advertising measurement data collected through tools such as Meta Pixel.</li></ul>
<h2>How we use information</h2>
<p>We use information to respond to enquiries, verify payments, set up and deliver the service, create and schedule reels, provide support, prevent misuse, and understand whether our website and advertising are working.</p>
<h2>Contact form</h2>
<p>The website contact form opens your email app with the message prepared. The website itself does not store that form submission; the information reaches us only if you send the email.</p>
<h2>Service providers</h2>
<p>We may use payment, hosting, email, analytics, advertising and social-media providers to operate the service. They process information only as needed for their role and under their own terms and privacy policies.</p>
<h2>Retention and security</h2>
<p>We keep customer information only for as long as needed to provide the service, maintain business records, resolve disputes and meet legal obligations. We use reasonable safeguards, but no online system can be guaranteed completely secure.</p>
<h2>Your choices</h2>
<p>You can ask us to correct or delete personal information that we no longer need to retain. You can also control cookies and advertising preferences through your browser and the relevant platform settings.</p>
<h2>Contact</h2>
<p>For privacy questions, email <a href="mailto:${publisher.email}">${publisher.email}</a> or write to ${publisher.address}.</p>`,
  },
  refund: {
    title: "Refund & Cancellation Policy | AutoGrow Media",
    description: "AutoGrow Media refund and cancellation terms, including investigation of posting records and cancellation by email.",
    heading: "Refund & Cancellation",
    body: `
<ul>
<li>Refunds are given only when the service was not delivered. If the reels for your plan were created and posted as scheduled, the service counts as delivered and no refund applies.</li>
<li>Every refund request is fully investigated first. We check our posting records for your account, and the refund is approved only if the investigation confirms the service was not delivered.</li>
<li>Low views, fewer followers or fewer sales are not grounds for a refund — as stated on this page, we never guarantee results.</li>
<li>To cancel, email us at <a href="mailto:${publisher.email}">${publisher.email}</a> anytime. Your service continues until the end of your paid month, and you are not charged again after that.</li>
<li>Approved refunds are credited back to your original payment method.</li>
</ul>`,
  },
  about: {
    title: "About AutoGrow Media — Instagram Autopilot for Local Businesses",
    description: "About AutoGrow Media, a Jabalpur-based service that creates and posts daily Instagram reels for local businesses.",
    heading: "About AutoGrow Media",
    body: `
<p class="lead">AutoGrow Media helps local businesses stay active on Instagram without shooting, editing, writing or uploading reels every day.</p>
<h2>What we do</h2>
<p>Our Instagram Autopilot service creates and posts 2 reels every day, up to 60 reels in a monthly cycle, for Rs 2,999 per month. It is built for busy local businesses that want consistent visibility but do not have time for daily content production.</p>
<h2>Publisher information</h2>
<p>AutoGrow Media is a service of ${publisher.legalName}, Jabalpur.</p>
<p><strong>Address:</strong> ${publisher.address}<br>
<strong>Email:</strong> <a href="mailto:${publisher.email}">${publisher.email}</a><br>
<strong>Phone/WhatsApp:</strong> <a href="tel:${publisher.phoneHref}">${publisher.phoneDisplay}</a></p>
<h2>Our approach</h2>
<p>We focus on consistency and honest expectations. Daily posting gives a business more chances to be discovered, but results vary and we do not guarantee followers, views, sales or income.</p>
<p><a href="/blog/">Read the AutoGrow Media blog</a> for practical Instagram guidance for local businesses.</p>`,
  },
};

for (const [slug, page] of Object.entries(legalPages)) {
  write(path.join(publicDir, slug, "index.html"), layout({
    title: page.title,
    description: page.description,
    canonicalPath: `/${slug}/`,
    image: posts[0]?.image || "/images/blog/instagram-reels-daily-posting-local-business-guide.jpg",
    current: slug === "about" ? "about" : "",
    body: `<article class="page"><span class="eyebrow">AutoGrow Media</span><h1>${page.heading}</h1><p class="updated">Last updated ${formatDate(today)}</p>${page.body}</article>`,
  }));
}

const sitemapUrls = [
  { loc: "/", lastmod: today, priority: "1.0" },
  { loc: "/blog/", lastmod: today, priority: "0.8" },
  ...posts.map((post) => ({ loc: `/blog/${post.slug}/`, lastmod: post.dateModified, priority: "0.8" })),
  ...Object.keys(legalPages).map((slug) => ({ loc: `/${slug}/`, lastmod: today, priority: slug === "about" ? "0.6" : "0.4" })),
];
write(path.join(publicDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map((url) => `  <url>\n    <loc>${absolute(url.loc)}</loc>\n    <lastmod>${url.lastmod}</lastmod>\n    <priority>${url.priority}</priority>\n  </url>`).join("\n")}\n</urlset>\n`);
write(path.join(publicDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

console.log(`Generated ${posts.length} blog post(s), blog index, legal pages, robots.txt and sitemap.xml.`);
