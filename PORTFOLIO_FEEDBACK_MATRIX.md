# EBM Apps feedback implementation matrix

Status is intentionally split between source implementation, runtime validation, release status, and production availability. A landing-page link or hosted survey does not imply that a native product release has shipped.

| Product | Hosted survey | Landing feedback | In-app feedback | Contextual survey | Uninstall feedback | What's New | Privacy | Source implementation | Runtime validation | Release status | Production availability |
|---|---|---|---|---|---|---|---|---|---|---|---|
| LyricsHub | Live | Live | Pushed in Settings | Live, `lyrics_search_completed`, once/14-day wait | N/A | Pushed in Settings | Shared policy live | `b8350be` | Type-check passed; physical-device test pending | Next normal app release | Landing/survey live; app change pending |
| AutoScroll | Live | Live | Pushed in popup | N/A | Pushed via `setUninstallURL` | Pushed in popup | Shared policy live | `eb873cc` | 42 tests + build passed; installed-extension test pending | Next normal extension release | Landing/survey live; extension change pending |
| Image Resizer for iPhone | Live | Live | Not yet wired | N/A | N/A | Shared footer live | Shared policy live | Landing only | Hosted form only | Next normal app release | Landing/survey live |
| Image Resizer Chrome | Live | Live | Not yet wired | N/A | Not yet wired | Shared footer live | Shared policy live | Landing only | Hosted form only | Next normal extension release | Landing/survey live |
| IndieSignal web/PWA | Live | Live | Web app link available | N/A | N/A | Shared footer live | Product privacy live | Landing only | Hosted form + dashboard verified | Already live | Production live |
| IndieSignal Chrome extension | Live | Live | Not yet wired | N/A | Not yet wired | Shared footer live | Product privacy live | Existing extension unchanged | Store/runtime separate | Store approval pending | Web app live; extension pending |
| AutoFill Snippets | Live | Live | Not yet wired | N/A | Not yet wired | Shared footer live | Shared policy live | Landing only | Hosted form only | Next normal extension release | Landing/survey live |
| QuietTube | Live | Live | Not yet wired | N/A | Not yet wired | Shared footer live | Shared policy live | Landing only | Hosted form only | Next normal extension release | Landing/survey live |
| Video Hook | Live | Live | Not yet wired | N/A | Not yet wired | Shared footer live | Shared policy live | Landing only | Hosted form only | Next normal release | Landing/survey live |
| App Store Review Analyzer | Live | Live | Not yet wired | N/A | Not yet wired | Shared footer live | Shared policy live | Landing only | Hosted form only | Next normal release | Landing/survey live |
| BlogToBook | Live | Live | Not yet wired | N/A | N/A | Shared footer live | Shared policy live | Landing only | Hosted form only | Next normal release | Landing/survey live |
| ClipFlow AI Studio | Live | Live | Not yet wired | N/A | N/A | Shared footer live | Shared policy live | Landing only | Hosted form only | Next normal release | Landing/survey live |

## Known gaps

- Native integrations marked “Not yet wired” remain release-bound work.
- LyricsHub physical-device and AutoScroll installed-extension runtime checks remain pending.
- Chrome uninstall feedback is implemented only in AutoScroll source today.
- Synthetic responses are labeled `SYNTHETIC TEST` and must be excluded from genuine-customer reporting.
