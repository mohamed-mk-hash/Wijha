# WIJHA V5 — verification
- TypeScript typecheck and Next.js production build: passed.
- Production build generated 127 static pages and dynamic bilingual routes.
- HTTP smoke test: 123 PASS log entries, including localized route groups, all 8 video detail routes in both languages, both live stream embeds, removed /apps routes and missing-page responses.
- Chromium browser: video grid → independent article detail, six social buttons, WhatsApp share URL, bookmark persistence across AR/FR, same-page language switching, RTL/LTR document attributes, French home links and visible content, accent-insensitive French search, mobile burger menu, hidden ticker and desktop navigation on mobile, no horizontal page overflow at 390 px and no runtime exceptions.
- YouTube player URLs and thumbnail fallback were tested using network interception because the environment cannot establish normal YouTube playback; playback remains subject to availability, publisher embed permissions and network/region.
- The front-end does not yet have Firebase, write operations on a backend, or an administrator dashboard. The local editorial text and metrics require replacement before public launch.

## V6 — shared video player and share layout
- TypeScript and Next.js production build passed.
- Bilingual HTTP smoke test passed (123 PASS entries), including video player IDs and social controls after both image and video.
- Browser tests with mocked YouTube IFrame API: successful initialization, simulated 101 rejection -> alternate video, simulated 150 rejection -> external watch link with no broken iframe, French video 100 error -> alternate, blocked API transport -> official live channel link, correct publisher credit, WhatsApp share URL, share controls after media and mobile width. No runtime errors.
- Actual external playback could not be tested in this restricted network. Video availability and embeddability remain publisher-controlled.
