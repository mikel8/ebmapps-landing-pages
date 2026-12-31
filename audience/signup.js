(() => {
  const script = document.currentScript;
  const api = script?.dataset.api || "https://hqcklghtagnlihrccyqo.supabase.co/functions/v1/ebm-audience";
  const product = script?.dataset.product || "ebm_apps";
  const page = window.location.href;
  const dismissalKey = "ebmapps_newsletter_popup_dismissed";
  const sessionDismissed = () => { try { return window.sessionStorage.getItem(dismissalKey) === "1"; } catch (_) { return false; } };
  const dismissForSession = () => { try { window.sessionStorage.setItem(dismissalKey, "1"); } catch (_) {} };
  if (sessionDismissed()) return;
  const footer = document.querySelector("footer");
  const mount = footer || document.querySelector("main");
  if (!mount) return;
  const bar = document.createElement("aside");
  bar.className = "ebm-audience-bar";
  bar.setAttribute("aria-label", "EBM Apps updates signup");
  bar.innerHTML = `<button type="button" class="ebm-audience-close" aria-label="Close newsletter signup">×</button><div class="ebm-audience-copy"><strong>Get updates on new apps, tools, and my indie developer journey.</strong><small>Occasional updates. Unsubscribe anytime.</small></div><form novalidate><label class="ebm-sr-only" for="ebm-audience-email">Your email</label><input id="ebm-audience-email" name="email" type="email" autocomplete="email" placeholder="Your email" required maxlength="254"><button type="submit">Subscribe</button></form><p class="ebm-audience-status" role="status" aria-live="polite"></p>`;
  const style = document.createElement("style");
  style.textContent = `.ebm-audience-bar{position:fixed;z-index:2147483000;top:88px;left:18px;display:flex;flex-direction:column;align-items:stretch;gap:11px;width:min(300px,calc(100vw - 36px));box-sizing:border-box;padding:15px;border:1px solid rgba(134,239,172,.35);border-radius:12px;background:rgba(15,23,42,.96);box-shadow:0 12px 30px rgba(0,0,0,.28);color:#e2e8f0;font:14px/1.35 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.ebm-audience-copy{display:flex;flex-direction:column;gap:4px}.ebm-audience-copy small{color:#94a3b8;font-size:12px}.ebm-audience-bar form{display:flex;gap:8px;width:100%}.ebm-audience-bar input{min-width:0;flex:1;border:1px solid #475569;border-radius:7px;background:#0f172a;color:#fff;padding:9px 10px}.ebm-audience-bar input:focus{outline:2px solid #86efac;outline-offset:1px}.ebm-audience-bar button{border:0;border-radius:7px;background:#86efac;color:#0f172a;cursor:pointer;font-weight:700;padding:9px 12px}.ebm-audience-bar button:disabled{cursor:wait;opacity:.65}.ebm-audience-close{position:absolute;top:5px;right:7px;padding:0!important;background:transparent!important;color:#94a3b8!important;font-size:20px;line-height:1;font-weight:400}.ebm-audience-close:hover{color:#fff!important}.ebm-audience-status{margin:0;color:#86efac;font-size:12px}.ebm-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}@media(max-width:680px){.ebm-audience-bar{top:72px;left:12px;width:min(300px,calc(100vw - 24px))}}`;
  document.head.appendChild(style);
  mount.parentNode.insertBefore(bar, mount === footer ? footer : mount.nextSibling);
  bar.querySelector(".ebm-audience-close").addEventListener("click", () => { dismissForSession(); bar.remove(); });
  const track = (event, extra = {}) => { const props = { source_product: product, source_page: location.pathname, ...extra }; if (window.posthog?.capture) window.posthog.capture(event, props); if (window.gtag) window.gtag("event", event, props); };
  track("audience_signup_impression");
  bar.querySelector("form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.email.value.trim().toLowerCase();
    const status = bar.querySelector(".ebm-audience-status");
    if (!form.checkValidity()) { status.textContent = "Enter a valid email address."; form.email.focus(); return; }
    const button = form.querySelector("button"); button.disabled = true; status.textContent = "Saving…"; track("audience_signup_attempt");
    const params = new URLSearchParams(location.search); const utm = {}; ["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach((key) => { if (params.get(key)) utm[key] = params.get(key); });
    try {
      const response = await fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "subscribe", email, source_product: product, source_page: page, referrer: document.referrer, utm_params: utm, consent: true, consent_version: "2026-12-12" }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "signup_failed");
      status.textContent = result.duplicate ? "You’re already subscribed." : "Check your inbox to confirm your email."; form.reset(); dismissForSession(); track(result.duplicate ? "audience_signup_duplicate" : "audience_signup_success");
    } catch (error) { status.textContent = error.message === "rate_limited" ? "Please try again later." : "We couldn’t save that email. Please try again."; track("audience_signup_error", { error_code: error.message }); button.disabled = false; }
  });
})();
