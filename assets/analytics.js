(function () {
  var GA_ID = "G-YSJ8698PZ0";
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    var ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
    document.head.appendChild(ga);
  }
  "use strict";
  function productFromPath() {
    var path = window.location.pathname;
    if (/^(www\.)?chinaready\.cc$/i.test(window.location.hostname)) return "chinaready";
    var map = {"/imageresizer/":"image_resizer","/image-resizer/":"image_resizer_ios","/tweetatlas/":"tweetatlas","/blogatlas/":"blogatlas","/chatindex/":"chatindex","/chinaready/":"chinaready","/blogtobook/":"blogtobook","/filmatlas/":"filmatlas","/autoscroll/":"autoscroll","/lyricshub/":"lyricshub","/autofill-snippets/":"autofill_snippets","/quiettube/":"quiettube","/launchatlas/":"launchatlas","/video-hook/":"video_hook"};
    for (var key in map) if (path.indexOf(key) === 0) return map[key];
    return "ebm_apps";
  }
  function send(name, params) { if (typeof window.gtag === "function") window.gtag("event", name, params || {}); }
  document.addEventListener("click", function (event) {
    var el = event.target.closest && event.target.closest("a,button");
    if (!el) return;
    var href = el.href || "";
    var text = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 100);
    var product = el.dataset.product || productFromPath();
    var section = el.closest("header,nav,section,footer");
    var params = {product: product, placement: el.dataset.placement || (section ? section.tagName.toLowerCase() : "page"), link_text: text, destination: href.slice(0, 200)};
    if (href.indexOf("chromewebstore.google.com") >= 0 || href.indexOf("chrome.google.com/webstore") >= 0) send("extension_click", params);
    else if (href.indexOf("mikel8.github.io") >= 0 || el.dataset.webApp === "true" || /web app/i.test(text)) send("web_app_click", params);
    else if (href.indexOf("buy.stripe.com") >= 0 || href.indexOf("gumroad.com") >= 0 || /pricing|buy|pro access/i.test(text)) send("pricing_click", params);
    else if (el.matches("[data-event]")) send(el.dataset.event, params);
  }, true);
  document.addEventListener("play", function (event) { if (event.target && event.target.tagName === "VIDEO") send("video_play", {product: productFromPath(), placement: "page"}); }, true);
})();
