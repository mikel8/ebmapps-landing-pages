(() => {
  const products = [['AutoScroll','/autoscroll/'],['Image Resizer Extension','/imageresizer/'],['AutoFill Snippets','/autofill-snippets/'],['QuietTube','/quiettube/'],['Video Hook','/video-hook/'],['App Store Review Analyzer','/app-store-review-analyzer/'],['BlogAtlas','/blogatlas/'],['ChatIndex','/chatindex/'],['TweetAtlas','/tweetatlas/'],['FilmAtlas','/filmatlas/'],['LyricsHub','/lyricshub/'],['Image Resizer for iPhone','/image-resizer/'],['BlogToBook','/blogtobook/']];
  const slugs = {'/autoscroll/':'autoscroll','/imageresizer/':'imageresizer','/autofill-snippets/':'autofill-snippets','/quiettube/':'quiettube','/video-hook/':'video-hook','/app-store-review-analyzer/':'app-store-review-analyzer','/blogatlas/':'blogatlas','/tweetatlas/':'tweetatlas','/filmatlas/':'filmatlas','/chatindex/':'chatindex','/lyricshub/':'lyricshub','/image-resizer/':'image-resizer','/blogtobook/':'blogtobook'};
  const productPath = Object.keys(slugs).find(path => location.pathname.endsWith(path));
  const feedbackLink = productPath ? `<a href="/feedback/?product=${slugs[productPath]}">Give feedback</a>` : '<a href="/feedback/">Give feedback</a>';
  const links = items => items.map(([label, href]) => `<a href="${href}">${label}</a>`).join('');
  const footer = document.createElement('footer'); footer.className = 'ebm-site-footer';
  footer.innerHTML = `<div class="ebm-footer-inner"><div class="ebm-footer-grid"><div class="ebm-footer-brand-block"><p class="ebm-footer-brand">EBM Apps</p><p class="ebm-footer-intro">Focused tools for working, learning, and creating.</p></div><div><p class="ebm-footer-heading">Chrome extensions</p><nav class="ebm-footer-links" aria-label="Chrome extensions">${links(products.slice(0,8))}</nav></div><div><p class="ebm-footer-heading">Apps &amp; tools</p><nav class="ebm-footer-links" aria-label="Apps and tools">${links(products.slice(8))}<a href="/data/">Datasets</a></nav></div><div><p class="ebm-footer-heading">Company</p><nav class="ebm-footer-links" aria-label="Company links"><a href="/#about">About EBM Apps</a><a href="/whats-new/">What's New</a>${feedbackLink}<a href="/privacy/">Privacy Policy</a><a href="mailto:support@ebmapps.cc">Support</a></nav></div></div><div class="ebm-footer-bottom"><span>© 2026 EBM Apps</span><span class="ebm-footer-legal"><a href="/privacy/">Privacy</a><a href="mailto:support@ebmapps.cc">Support</a></span></div></div>`;
  const old = document.querySelector('body > footer:not(.ebm-site-footer)'); if (old) old.replaceWith(footer); else document.body.appendChild(footer);
  const audienceScript = document.createElement('script');
  audienceScript.src = '/audience/signup.js';
  audienceScript.dataset.product = productPath ? slugs[productPath] : 'ebm_apps';
  document.body.appendChild(audienceScript);
})();
