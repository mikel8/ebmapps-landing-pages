# EBM Apps customer feedback standard

This is the reusable, no-account feedback pattern for EBM Apps products.

The operational matrix is [PORTFOLIO_FEEDBACK_MATRIX.md](PORTFOLIO_FEEDBACK_MATRIX.md), and review/contact/announcement procedures are in [FEEDBACK_OPERATIONS.md](FEEDBACK_OPERATIONS.md). Codex sessions working on an EBM Apps product must read this standard and the mandatory checklist before implementing or releasing feedback functionality.

## Entry point

- Shared page: `https://apps.ebmapps.cc/feedback/`
- Product links use `?product=<slug>` for context and route to that product's hosted PostHog survey.
- Email is optional and is collected only when a respondent elects to request a reply.
- Beta or future-conversation consent is a separate optional question.

## PostHog

Use a hosted `external_survey` for central feedback and a short `popover` or `widget` only when a product has a suitable PostHog SDK integration. Keep surveys to 1–3 core questions plus optional contact/consent questions. Review responses in PostHog and validate recurring needs before adding them to a product UX backlog.

Pilot survey IDs:

- LyricsHub: `01a26852-4b0b-0000-72b6-aae58930448f`
- AutoScroll: `01a26852-9577-0000-77c1-7cdb131e6e9d`

## Product integration

Link to `/feedback/?product=<slug>` from the product's support or settings surface. For Chrome extensions, use `chrome.runtime.setUninstallURL()` with the product feedback URL only when the extension already has a valid background/service-worker entry point. Do not add permissions to support feedback.

## Privacy

Document PostHog-hosted feedback, optional email, and voluntary beta contact separately from anonymous product analytics. Never send user-authored content, credentials, payment data, or sensitive content to feedback or analytics systems.

## Review workflow

Review new responses weekly by product, category, and recurring problem. Record validated themes in the product's existing UX backlog; do not treat an individual suggestion as an approved feature.

## Mandatory launch checklist

- [ ] Add a permanent product-specific feedback link to the support/settings surface.
- [ ] Create and launch a product-specific hosted survey using the shared questions and optional email/beta consent fields.
- [ ] For Chrome extensions, add an uninstall feedback URL without adding permissions.
- [ ] Link the product to the central What's New page.
- [ ] Update the applicable privacy disclosure and document what is, and is not, collected.
- [ ] Add the product survey to the central PostHog dashboard.
- [ ] Submit one clearly labeled synthetic response and exclude it from customer reporting.
- [ ] Run source, build, and production/runtime checks before release; record source status separately from store availability.

## What's New

Use `https://apps.ebmapps.cc/whats-new/` as the centrally managed announcement surface. Product pages and future releases may link to it, but products must not execute remote code or depend on announcements for core behavior.
