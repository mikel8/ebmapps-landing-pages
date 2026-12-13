# EBM Apps targeted announcements

Production uses the protected `ebm-announcements` Supabase Edge Function and the existing Resend email API. Supabase remains authoritative; Resend segments are not created, changed or required.

Workflow: create a draft, preview its eligible recipient count, obtain explicit operator approval, then obtain a separate explicit send confirmation before calling `send` with `confirm_send:true`. Use `test_only:true` for controlled tests; this selects only synthetic subscribers. Use `history` to inspect campaign and per-recipient delivery history.

Endpoint: `https://hqcklghtagnlihrccyqo.supabase.co/functions/v1/ebm-announcements`

Protected POST actions are `create_draft`, `preview`, `approve`, `send`, `retry`, and `history`. Supply the existing scheduler secret through `x-ebm-sync-secret` from a secure operator environment only. Do not expose or commit it.

Eligibility requires confirmed status, recorded consent and a non-synthetic record. Unsubscribed/suppressed rows are excluded and rechecked before every delivery. Unique campaign/subscriber and campaign/email constraints prevent duplicates. Each email receives a unique unsubscribe link; following it marks the Supabase row unsubscribed and applies Resend global suppression plus EBM Apps Updates topic opt-out.

Delivery failures and rate-limit responses are recorded with attempts, error and next retry time. Exponential backoff is capped at 24 hours. The active `ebm-announcement-retry` pg_cron job runs every 15 minutes and invokes retry automatically. A campaign is `sent` only after no pending/failed deliveries remain.

This workflow does not send a Resend Broadcast, consume a fourth segment, upgrade the plan or alter the three existing segments. Operators must continue to follow Resend acceptable-use, consent, content and volume policies. No dashboard is required; future Codex sessions should use the protected commands and report preview, approval, send, history and scheduler evidence.
