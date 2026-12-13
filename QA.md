# v1 Quality check

- Production build: `npm run build` passed (Next.js 16.5.1).
- Browser: connected browser could not reach workspace localhost; used local headless Chromium via Playwright.
- Verified at 1536×1024 and 390×844: landing page, mobile navigation, CMS dashboard. No page overflow; CMS tables scroll horizontally on small screens.
- Verified English toggle, service details modal, creation of draft, published content visible on public site, local inquiry submission, admin inquiry display and handled status. Test data was in disposable browser storage only. No browser page errors detected.
- Visual comparison: centered spaced wordmark and nav, warm photo hero with balanced serif heading, olive CTA, ivory backgrounds, about image/text layout, photo-led cards, olive admin rail and data table. Compared design reference and rendered screenshots. Adjusted desktop hero title wrap to balance its two lines and hid nav entries for sections with no published content. Demo notice and language toggle are functional exceptions to visual mockup. Desktop hero image uses a subtle darkening for legible white text. Design reference was a multiview board, not a 1:1 full-page screenshot.
- Design reference: original generated concept board in conversation (DECO LIFE STUDIO — Website Design Reference).
- No cloud verification yet: Supabase Auth/RLS, production permissions, Vercel deployment and domain/DNS need verification after user's accounts are connected.
