const fs = require('fs');
const path = require('path');

const base = 'https://apps.ebmapps.cc';
const pages = [
  ['index.html', 'EBM Apps — Less friction. More productivity.', 'Focused tools for working, learning and creating.', 'homepage', 'website'],
  ['autoscroll/index.html', 'AutoScroll — Scroll smarter. Stay in flow.', 'Hands-free scrolling and Quick Controls for Chrome, so long pages stay effortless.', 'autoscroll', 'product'],
  ['imageresizer/index.html', 'Image Resizer — Resize a whole batch in one pass.', 'Compress and resize batches of images locally in Chrome with less repetitive work.', 'imageresizer', 'product'],
  ['autofill-snippets/index.html', 'AutoFill Snippets — Stop typing the same things over and over.', 'Save repeatable text and insert it where you work with a faster Chrome workflow.', 'autofill-snippets', 'product'],
  ['quiettube/index.html', 'QuietTube — Less noise. More knowledge.', 'Get the useful knowledge from YouTube without watching every minute.', 'quiettube', 'product'],
  ['video-hook/index.html', 'Video Hook — Create promotional videos faster.', 'Add the words that give short promotional clips their point, with less editing overhead.', 'video-hook', 'product'],
  ['app-store-review-analyzer/index.html', 'App Store Review Analyzer — Discover what customers really want.', 'Bring scattered customer feedback into one place so useful product insights are easier to spot.', 'app-store-review-analyzer', 'product'],
  ['lyricshub/index.html', 'LyricsHub — Find the song. Learn to sing it.', 'Search or identify a song, open available lyrics, practice, and save it for later on iPhone.', 'lyricshub', 'product'],
  ['image-resizer/index.html', 'Image Resizer for iPhone — Prepare every image for where it goes.', 'Resize, compress, crop, convert, and preview photos on iPhone for social, marketplaces, and the web.', 'image-resizer', 'product'],
  ['blogtobook/index.html', 'BlogToBook — Turn a blog archive into a book.', 'Turn a public blog or newsletter archive into one chronological EPUB for calm offline reading.', 'blogtobook', 'product'],
  ['data/index.html', 'EBM Apps Data — Ready-to-use research data.', 'Structured datasets derived from important public rankings and lists for research and professional workflows.', 'data', 'website'],
  ['clipflowai/index.html', 'ClipFlow AI Studio — Turn one demo into a ready-to-share clip.', 'Turn one app demo video into hooks, captions, and a downloadable vertical clip.', 'clipflowai', 'product'],
];

function esc(value) { return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;'); }
function update(file, title, description, slug, type) {
  const filePath = path.join(process.cwd(), file);
  let html = fs.readFileSync(filePath, 'utf8');
  const url = `${base}/${file.replace(/index\.html$/, '')}`;
  const image = `${base}/assets/og/${slug}.png`;
  const alt = `${title} — EBM Apps social sharing image`;
  html = html.replace(/\s*<meta\s+(?:property|name)="(?:og:[^"]+|twitter:[^"]+)"[^>]*>/gi, '');
  const block = `\n  <meta property="og:title" content="${esc(title)}">\n  <meta property="og:description" content="${esc(description)}">\n  <meta property="og:image" content="${image}">\n  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">\n  <meta property="og:image:alt" content="${esc(alt)}">\n  <meta property="og:url" content="${url}">\n  <meta property="og:type" content="${type}">\n  <meta property="og:site_name" content="EBM Apps">\n  <meta name="twitter:card" content="summary_large_image">\n  <meta name="twitter:title" content="${esc(title)}">\n  <meta name="twitter:description" content="${esc(description)}">\n  <meta name="twitter:image" content="${image}">\n  <meta name="twitter:image:alt" content="${esc(alt)}">`;
  html = html.replace(/(<link rel="canonical"[^>]*>)/i, `$1${block}`);
  if (!html.includes('og:image')) html = html.replace(/(<title>.*?<\/title>)/is, `$1${block}`);
  fs.writeFileSync(filePath, html);
}

for (const page of pages) update(...page);
