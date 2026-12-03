# QA tracker — Maya Laurent portfolio

> Round 2 (after step 08): every automatable item was run with checks.mjs (puppeteer). Results are in the Round 2 sections at the bottom. What is left needs a real browser, device or screen reader.

Status key: [ ] not yet checked · [x] checked · [~] checked, decision pending
How I test: production build (`npx vite build && npx vite preview --port 4173`) driven by puppeteer-core + Chrome headless.
Scripts live in /private/var/folders/nc/yplm09cd6856p46db443509h0000gn/T/opencode/qa (shot.mjs, rows.mjs). Use `?skip` to bypass the preloader, `RM=1` env var for reduced motion.

## Environment notes
- npm cache at ~/.npm has root-owned files. Fix once: `sudo chown -R 501:20 ~/.npm` (I used a temp cache to install).
- gsap pinned to 3.13 (newest major conflicts with @gsap/react peer range).

## Step 02 — preloader, hero, ribbons
- [ ] Preloader: re-screenshot the full greeting sequence (Hello → Hallo) after the stacked-words fix
- [ ] Hero lens: idle Lissajous drift after ~2.5s without mouse movement
- [ ] Hero stickers: throw / inertia after release, tilt with velocity
- [ ] Hero stickers: per-sticker pointer parallax
- [ ] Magnetic "See selected work" button (pull + release)
- [ ] Ribbons: seamless loop at the wrap point; pause when off-screen
- [~] Design call: ink ribbon covers most of the red ribbon near the crossing
- [~] Design call: yellow lens is a solid ink disc (heavy); red lens is a faint tint
- [ ] Cursor "Drag" label on stickers (label layering was fixed, re-verify on hero)

## Step 03 — statement
- [ ] Scroll-lit statement and count-up in night mode
- [ ] Statement and facts at 390px width

## Step 04 — posters
- [~] Verde 2nd close-up includes flat yellow background; Northwind crops are plain
- [ ] Posters under the gallery parallax crop (verified indirectly in step 05 only)

## Step 05 — gallery and case study
- [ ] Nav hide/show while the gallery is pinned
- [ ] The 12px poster drift (visual check)
- [ ] Case study top bar at 390px after the count-pill fix
- [ ] Case study at 960px breakpoint (hero stack)
- [ ] Scroll position restored exactly after closing the overlay
- [~] Overlay hero poster blends into background for Verde/Pulse (same colour as page)

## Step 06 — archive, services, about
- [ ] Archive preview tile tilt while moving the mouse fast
- [ ] Archive keyboard access (rows are not focusable, no preview for keyboard users)
- [ ] Collage throw / inertia, drag inside bounds, z-order after drag
- [ ] Services accordion keyboard (Enter/Space, aria-expanded)
- [ ] Archive, services, about in night mode

## Step 07 — testimonials, contact, footer
- [x] Auto-advance every 9s works (verified 01 → 02); quote fades up on arrival
- [x] Contact: "Say hi" circle turns yellow on hover, "Write" cursor label, "Copy email" → "Copied!"
- [x] Descender/italic clipping on headlines fixed globally (hl__w padding)
- [x] Contact, footer and testimonials at 390px look right (Say hi circle drops into the flow)
- [ ] Magnetic pull of the "Say hi" circle (movement not captured in screenshots)
- [ ] Spinning flower and starburst actually animate (static screenshots only)
- [ ] Copy email: real clipboard write in a normal (non-headless) browser
- [ ] Testimonials: keyboard pause (auto-advance stops while focus is inside); Next quote via keyboard
- [ ] Footer wordmark fit after a window resize and after fonts load
- [ ] Footer "Back to top" scrolls to top with Lenis
- [ ] Contact/testimonials/footer in night mode
- [~] Decision: auto-advance pauses on keyboard focus only, not on mouse hover
- [~] Social links point at placeholder profile root URLs; email is a placeholder

## Step 08 — responsive, a11y, performance, QA (done, results)
- [x] Day + night desktop (1440×900), day mobile (390×844), reduced motion: every section, plus case study at 3 scroll depths — contact sheets reviewed, nothing cropped or unreadable
- [x] Mobile hero: stickers now live in their own band below the name (nothing covers the name or meta row); squiggle and asterisk hidden; name 24.5vw
- [x] Night: ink ribbons got a cream outline (they vanished into the dark paper); black badge got a cream outline
- [x] Preloader sequence verified frame by frame (Hello … Hallo → curtain → hero letters rise)
- [x] Hero lens idle drift verified (lens moves between frames with no mouse)
- [x] ?lite verified (no grain, no cursor, no second lens); ?skip verified; ?full disables the watchdog (for testing)
- [x] Watchdog verified: normal run stays full, a deliberately slow page flips to lite (kills grain, cursor, yellow lens, spins, shadows)
- [x] Accessibility audit script: no un-hidden decorative SVGs, no unnamed buttons/links, no duplicate ids, h1 then h2s in order
- [x] Skip link added; footer focus ring is yellow on ink
- [x] Console clean in the production build
- [ ] Night mode on mobile (390px) not captured
- [ ] 960px (tablet) breakpoint screenshots: about stack, case study hero stack, hero bottom row
- [ ] Real GPU/Safari/Firefox run: watchdog threshold (42ms) and hero lens cost on a weak machine
- [ ] Screen reader pass (VoiceOver): dialog announcement, accordion, statement aria-label
- [ ] Keyboard-only full tour: tab order through nav → hero → gallery posters → archive → services → contact
- [ ] Safari: `mask-image` on the hero dots, `:has()` in the archive dimming, `inert`
- [ ] Touch devices: sticker dragging vs page scroll (touch-action none on stickers/collage)
- [ ] Case study: scroll position after closing; browser back button (no per-project URLs by design)
- [ ] Replace placeholders before publishing: email, social URLs, copy, real project imagery
- [~] Open design questions: yellow lens weight; ribbon overlap; Verde/Northwind crops; case-study top bar is transparent between its solid buttons


## Round 2 — verified (Chrome headless, production build)
- [x] Hero magnetic button pulls toward the mouse (+14,+6px) and releases to 0
- [x] "Say hi" circle magnet pulls (+24,+16px) and releases
- [x] Copy email writes hello@mayalaurent.studio to the clipboard; label reads "Copied!"
- [x] Spin/wobble animations really run: hero flower, hero starburst wobble, about burst, testimonials burst, contact flower
- [x] Ribbons scroll; loop distance equals one group width (seamless)
- [x] Footer wordmark refits after a resize (1339px to 837px, matches the container each time)
- [x] "Back to top" returns to scrollY 0
- [x] Nav hides scrolling down inside the pinned gallery and returns scrolling up
- [x] Poster drift runs between +12px and -12px across the track
- [x] Case study: dialog role/aria-modal/label, focus moves in, background inert, page locked; after Esc the scroll position is identical (diff 0) and focus returns to the poster you clicked
- [x] Accessibility tree exposes the dialog, skip link and named buttons
- [x] Testimonials: no auto-advance while the button has focus; Enter and Space advance; auto-advance resumes after blur
- [x] Services accordion: Enter opens, Space closes, aria-expanded updates
- [x] Archive tile now sits ~40px to the right of the cursor (flips to the left near the right edge); tilts with fast movement
- [x] Collage: drag + throw (inertia carries on after release)
- [x] Keyboard tab order is logical through the whole page; every stop shows a 3px ring
- [x] Touch: sticker drag works on a 390px touch viewport, and swiping outside stickers still scrolls the page
- [x] Hero sticker drag works at 1440, 1920 and 1280 wide, in dev and production, with and without the preloader (could not reproduce "not working", hardened anyway, see changes)
- [x] 960px (tablet) screenshots of every section: about stacks, case-study hero stacks, nothing cropped
- [x] Night mode on 390px: every section reads correctly

## Still open (needs real hardware / other browsers)
- [ ] Safari and Firefox (installed on this Mac but not drivable from here): :has() archive dimming, inert, paint-order outline on the yellow lens, mask-image dot grid, SVG textPath on the badge, drag with a real trackpad
- [ ] Weak/real GPU: watchdog threshold of 42ms and the cost of the two lenses
- [ ] Screen reader pass (VoiceOver): the accessibility tree looks right, actual announcements unchecked
- [ ] Archive rows are not keyboard-focusable (no preview for keyboard users): design decision pending
- [ ] Back button while a case study is open (no per-project URLs by design)
- [~] Case-study top bar is transparent between its solid buttons, so text scrolls under it (spec reads that way)
- [~] Statement chip (half-disc) still has cream arcs; only the hero sticker was changed to black arcs
- [ ] Replace placeholder content before publishing

## Round 2 changes
- Hero name, lenses, meta row and stickers are no longer text-selectable; native text selection and drag are cancelled on stickers and the collage (they could interrupt a drag in Safari/Firefox)
- Yellow lens: faint yellow bubble with yellow letters and a thin ink outline (matches the red lens)
- Hero half-disc sticker: inner arcs are now black
- Archive preview tile: offset 40px right of the cursor


## Round 3 — Firefox report
- [x] Firefox 154 is now testable here (puppeteer + a separate Firefox profile, -no-remote). Parallax, bubbles following the mouse and dragging all work in a normal Firefox session
- [x] Found: with reduced motion ON there is no parallax, no pull, no bubble following and no inertia by design (spec). Firefox honours the macOS "Reduce motion" setting. Needs confirming whether the reporter has it on
- [x] Found: parallax made stickers drift away from the pointer while you aimed at them (0.9s lag, opposite direction), so a click often landed on the page behind. Fixed: stickers now lean toward the cursor within ~260px (up to 30px) and release when it leaves; parallax is stronger (x1.6) and faster (0.5s); parallax/pull pauses on a sticker while it is held
- [x] Human-like approach + press: 7/7 stickers drag in Firefox and Chrome
- [x] Inner bubble now has a 2.5px black ring (it only had outlined letters before); the red bubble does not
- [ ] Still unverified: a real mouse in a real Firefox window (my input is synthetic); reporter to confirm Reduce Motion setting and console errors


## Round 4 — Safari "M" invisible on refresh, name line gap
- [x] Name line-height 0.86 -> 0.96 (the y descender of "Maya" was touching the L of "Laurent"); checked at 1728x1117, 1512x982 and 390x844
- [x] Intro now waits for the display fonts (document.fonts.load for Playfair/Space, 2.5s cap) before the letters rise; removed will-change from the letters and clear the transforms once the animation ends
- [ ] NOT verified in Safari: could not reproduce here (Safari cannot be automated without enabling its driver, and the WebKit test build I tried hung). Reporter to confirm: refresh 5-10 times in Safari, watch the "M"
- [ ] If it still happens: next step is to drop the letter-by-letter split on Safari (animate whole lines instead) or render the name letters without overflow:hidden masks


## Round 5 — experience list, dress sticker
- [x] Experience section restructured (src/data/experience.ts + src/sections/Experience.tsx): years column, role + company/type, duration, expandable detail (company, dates, length, location, summary, highlights, tags), total-experience line. Nav link renamed Experience, anchor id is now #experience
- [x] Hero "Hello!" starburst replaced by a swinging dress-on-hanger sticker, moved lower; mobile band re-laid out
- [ ] Dates, locations, job types and highlight bullets in experience.ts are placeholders
- [ ] Nav "Work" link points at a section that is currently commented out in App.tsx
- [ ] Experience list in night mode and with 4+ roles not captured
