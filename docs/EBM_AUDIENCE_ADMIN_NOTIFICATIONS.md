# EBM Apps subscriber notifications

The `ebm-audience` Supabase Edge Function sends an administrator email to `michaellu8@gmail.com` after a genuine subscriber's first successful email confirmation.

Each notification includes the subscriber email, submitted product and landing-page URL, confirmation timestamp, total confirmed-subscriber count, and Resend synchronization result.

Delivery uses the existing Resend API credentials and is independent of segment synchronization. A database ledger keyed by `confirmed:<subscriber_id>` prevents duplicates. Repeated confirmation-link visits do not resend; failed ledger entries are recorded for retry.

Rows whose email, product, page, or referrer contains `SYNTHETIC` are excluded from notifications and genuine confirmed-subscriber totals. Delivery failures are recorded in the ledger without failing confirmation.

Configuration: `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, optional `EBM_AUDIENCE_ADMIN_EMAIL` (defaults to `michaellu8@gmail.com`), and `RESEND_EBM_APPS_UPDATES_SEGMENT_ID`.

Verification covers a controlled non-synthetic signup, browser confirmation, mailbox delivery, one `sent` ledger row, repeat-confirmation deduplication, synthetic exclusion, and delivery when Resend segment synchronization is pending.
