LUNA SLEEP - installable web app (PWA)

WHAT THIS IS
A folder of static files. Put the whole folder on any HTTPS web host and visitors can
open the link and install Luna Sleep to their home screen like an app. No app store.

FILES
  index.html            the app
  manifest.webmanifest  name, colors and icons (this is what makes it installable)
  sw.js                 lets it open offline and load fast
                  app icons

PUT IT ONLINE (any one of these, all free)
  Netlify:       drag this folder onto app.netlify.com/drop, then (optional) attach your own domain.
  Cloudflare Pages: create a project and upload this folder.
  GitHub Pages:  put the files in a repo and turn on Pages.
It must be served over https:// (all of the above do this for you). Opening index.html
straight from your computer will work as a page but will not be installable.

HOW YOUR SUBSCRIBERS INSTALL IT
  Android (Chrome): open the link, tap the "Install app" button in the top bar
                    (or menu > Install app).
  iPhone/iPad:      open the link in Safari, tap Share, then "Add to Home Screen".
  Computer:         use the install icon in the address bar.

UPDATING LATER
Replace index.html, then change VERSION at the top of sw.js (for example luna-sleep-v1
to luna-sleep-v2) and re-upload. Installed copies refresh the next time they are opened
with a connection.

NOTES
- Everyone's progress, saved sessions and settings stay on their own device. The app has
  a Backup file option for moving them.
- The page itself and its text (including unreleased track names) can be read by anyone with
  the link. Only the audio is gated, by Patreon.
- Haptic scores: scores/*.json are the masters, tools/gen-score.py compacts them into index.html (npm run check
  verifies they match). THE CALL is the first. Playback follows the Spotify embed's page API (a script from
  open.spotify.com, loaded only when the switch is on and the track has a score), with a by-hand fallback.
- The app never listens: it uses no microphone, camera or motion sensors. The Hold pad and every haptic
  feature only respond to touch and to timers.

- v56 storage: lunaSleep.stimer (sleep timer choice) is included in backups. lunaSleep.last (last tracks and tool),
  lunaSleep.filt (Library and Combos filters, 3-day expiry) and lunaSleep.nm (Night mode's remembered settings) are
  deliberately not backed up. Closing a dialog returns to the previous dialog or the Menu (see cxS in index.html).

- v58 storage: lunaSleep.mixes (up to six saved Trigger Mixes: name, texture, strength, heartbeat speed, glow color) is
  included in backups. lunaSleep.vib gained an optional hue (glow color). The Count stores nothing and uses touch only.

- v58 notifications: the Worker lives at luna-push.thorned-rose2010.workers.dev (code in worker/worker.js, paste it into
  the Cloudflare editor). It needs a KV binding named SUBS, a secret named ADMIN_TOKEN and a cron every 15 minutes.
  Pushes carry no text; the service worker asks the Worker's /latest what to show. New-release alerts come from
  releases.json, which worker/make-releases.py builds from the catalog: run it and push the file whenever dates change.
  Only SFW titles are ever shown. The Worker's /admin page sends a manual notice. The app stores nothing for this.

v59 NOTES
- New storage: lunaSleep.act (daily activity counts for the weekly recap), lunaSleep.push (notification choices),
  lunaSleep.mixes (Trigger Mix saves). Reader font, size and spacing now save with the main state.
  Delete everything clears all of them. Backup carries act and mixes; push choices stay on the phone because a
  notification subscription belongs to one device.
- Get help (trafficking and domestic violence hotlines) is in the Emergency Exit screen, Safety and consent, and the Resources tab. It saves nothing.
- Developer docs are in README.md, CLAUDE.md and docs/. Run "npm run check" before releasing.
- If worker/worker.js changed, paste it into the Cloudflare Worker editor again and Deploy.

v93 NOTES
- Nothing was released after Nov 6, so the whole unreleased schedule starts again Monday Jan 4, 2027 (by request). Same order, Mon/Wed/Fri, and the same blackout windows (Dec 20-Jan 1, and 7 days around Apr 20, May 3, Aug 24, Oct 2). The Nov 19 double release (RO-01 and A-01) is undone: RO-01 Jan 4, A-01 Jan 6, W-01 Jan 8. Last regular track (S-M3) is now Jul 28, 2028.
- Gold: Station Zero moves to Dec 20, 2027 to Jan 1, 2028. Untitled Gold moves from 2027 to Dec 20, 2028 to Jan 1, 2029 and is renamed Untitled 2028 Gold. The Den card for Station Zero follows the new dates.
- Act month labels and album windows recomputed. Guide copy adds "Releases are paused until Monday, January 4, 2027." What's new note added. releases.json regenerated.

v92 NOTES
- RO-01 and A-01 both moved to Thu Nov 19, 2026 (a one-day double release, by request). W-01 stays Fri Nov 20. Album window starts for both updated to Nov 19. Nothing else in the schedule moved. What's new note added.

v91 NOTES
- Search and sharing: new page title and description, canonical link, Open Graph and Twitter card tags, og-image.png (1200x630), JSON-LD (WebApplication, free, 18+), robots meta, font preconnect, a short noscript message, sitemap.xml, and manifest id/lang/description. Unannounced ("Small polish"). Tests in t159.js.
- Note: GitHub Pages only honors robots.txt at the domain root, so none is shipped; submit sitemap.xml in Search Console instead.

v90 NOTES
- New SECRET theme: The Pack (ported from Luna Life; unlisted in What's new; secret achievement "Run with the pack"). Scene is themes/pack.js (about 770 KB), fetched only when the theme is chosen, then cached by the service worker. Not in the SW precache on purpose.
- Montana and Pack on phones: backdrop blur off and panels a touch more solid (Luna Life glitch fix). Fixed Montana's gradient button rule, which used .btn.pri instead of .btn.primary.
- Theme picker groups are now Album colors, Pride, Seasonal and Other themes (Just for fun and More looks folded into Other themes). Pride, Seasonal and Other themes are alphabetical; Album colors keep the pillar order.

v89 NOTES
- Whole release schedule (all non-Gold tracks from RO-01 on) moved back one week. Rule used: +7 days, a track that would land in the Station Zero window (Dec 20 to Jan 1) or a 7-day blackout (Apr 20, May 3, Aug 24, Oct 2) waits until the window ends, order and Mon/Wed/Fri kept. 22 tracks moved 14 or 21 days. Gold albums unchanged. Dates updated in CAT, Map rows, combo ready dates, album windows, guide Status lines and prose.

v88 NOTES
- New SECRET theme: Montana night (unlisted in What's new; secret achievement "Big sky"; ported from the Luna Life app). Animated scene is #mtnfx, built only while the theme is active, stopped by reduced motion and calm mode.

v87 NOTES
- TLSA_EPS kushtaka now points at the synced episode 38M3eju7aPVy5eOMsvs2sU.

v86 NOTES
- TLSA_SHOW updated to the working Spotify show link (4dZQwZXpkAH5bYQO4W9Jjm). The episode link may change once Spotify finishes syncing.

v85 NOTES
- TLSA episode 1 (kushtaka story) linked in TLSA_EPS; show link in TLSA_SHOW (Archives page button).

v84 NOTES
- Haptic scores for G-01 THE CLEARING and R-01 THE MARKING (scores/the-clearing.json, scores/the-marking.json, then python3 tools/gen-score.py). FEELS entries added too.
- What's new shows the newest 9 updates only (SHOWN in the LOG block). The full list is the resource whats-new-history, built from LOG at load, so it never needs editing by hand. Keep adding new entries to the top of LOG as before.

v83 NOTES
- Bug-report Discord link now matches the Menu invite (XsjKJjeYVs).

v82 NOTES
- G-01 and R-01 are out. Spotify links set in CAT; new optional track field `patreon` (post URL) shows a 'View on Patreon' link via patLink(). Add `"patreon":"https://www.patreon.com/..."` next to `spotify` for later tracks.
- Resources care-manual (Green) and heat-manual (Red, adult) added; Care/Heat manual buttons on G-0x / R-0x track pages.
- RELTIME is now empty (the Nov 6 hold is no longer needed); the mechanism stays. t154 re-adds a hold for its own test.

v81 NOTES
- Newcomer Welcome on Home is now a real pitch (lede, the mask, the nine pillars grouped, consent, how to hear). Written from the owner's own guides; edit it in viewHome (search 'You spend all day').

v80 NOTES
- Release clock: RELTIME (near released()) holds a release date until a set moment. 2026-11-06 goes live at 9pm Mountain (04:00Z Nov 7); Home and the countdown say 'tonight at 9pm Mountain' until then. To hold another day, add its date and an ISO time. Notifications are still sent by hand from /admin.
- TLSA episode links: add the story id and episode URL to TLSA_EPS (https only), e.g. 'files-1':'https://...'. The link appears on the story card, inside the story, and on the Archives page, which then drops its not-out-yet line. Story ids: files-1..files-7, persephone, jakob, artist, rehab, kushtaka, prompt, two, micro.
- Archives framing (owner, Nov 6): The Luna Sleep Archives (TLSA) is its OWN free weekly podcast, separate from Luna Sleep (nine pillars, paid), same Patreon page, different RSS feeds. Never call it part of Luna Sleep.
- Newcomer pass (owner OK'd rearranging): for listeners with nothing heard, Home order is Welcome, Foundation card (now with a how-to-hear line and Patreon link), Tonight, In the Den now; returning listeners keep the old order. Your path step 1 fixed (Foundation first, then pick a path). Library gets an intro line. toast() returns while the Den is open.
- Clarity pass: #tabhint (one line per tab, set in renderChrome) and the selected tab scrolls into view; new-listener Welcome hero now sits above the Tonight card; Home gets a small Archives card; new Archives page (S.tab='archives', viewArchives, 4th button in bonusNav, counts as the Bonus & Lore tab). Archives facts come from the owner's Luna Life Archives page; the first episode is not out, so the page says so and carries no feed link. Add the feed link on that page when it exists.

v79 NOTES
- Start here FAQ (faq-start-here, in ALLR) gets a What is the idea? section: purpose, consent-forward, the nine pillars in one line each, which are NSFW. Source of truth for that wording is the owner's own description, so keep edits in her voice.

v78 NOTES
- Library track cards (tcard) get a heard tick (.fcheck.tcheck), same behaviour as the Foundation list and the Mark as heard button: stampHeard and afterHeard on tick, undo on untick. Hidden while a track is still locked behind the Foundation (the lock pill already says so). Cards that are heard get .heardcard.

v77 NOTES
- What's new now opens on every app open (after the welcome is accepted) until the listener ticks Don't show this when the app opens (same flag as before, lunaSleep.newOptOut, so earlier opt-outs stay opted out). It is still closable with Close or Escape and never blocks the app. Its z-index is 94, under the Emergency Exit button (95), so Emergency Exit stays reachable while it is open. Tests that only set lunaSleep.newSeen now also set lunaSleep.newOptOut so the dialog stays out of their way.
- Join on Patreon, Join the Discord and Report a bug (opens Help) sit at the very top of the Menu (#ql-menu) and of What's new (#ql-new), built once by one function. The old Send feedback / Subscribe on Patreon row in What's new is gone. Test: tests/t150.js.

v76 NOTES
- Menu > Support block: Show the Discord server panel button (#dc-show). The iframe for Discord's server widget (id 1513689038710767777) is created only when tapped and removed when hidden, so nothing from discord.com loads on its own and nothing is stored (no localStorage, nothing for Backup or Delete everything). Dark or light theme is picked from the current page colour. Test: tests/t149.js.

v75 NOTES
- Bestiary: tap to enlarge. A released creature's sketch plate (rel:true) is a button that opens a full-size viewer (#sk-dlg, z-index 94 so the Emergency Exit button stays on top; Escape, Close and the back button close it). Unreleased (blurred) sketches are not interactive. Unreleased entries keep their text visible by decision of the owner. The Golden Thread and The Craytoad numbers (threat, nature, sense, realm) are confirmed by the owner. Test: tests/t148.js.

v74 NOTES
- Bestiary: every entry gets a header (pillar-coloured edge, thumbnail or letter tile, No. 0XX line, larger title) and a sketch plate. Field sketch rule: `sketch` is the image path, `rel:true` means the episode is out; a sketch without `rel` is blurred with a Not featured yet note; no sketch shows a dashed spot that says No field notes yet. Threat is five dots plus the word. New entry The Craytoad (No. 030, bestiary/craytoad.webp, cached offline via CORE in sw.js). Its threat, nature, sense and realm are confirmed by the owner. Applied with the owner's apply_bestiary_v2.py. Lore: The Gilt Shuck is now a Persephone subclass; new entry The Golden Thread (No. 031, no sketch yet, classified against the Moirai, Norns and Red Thread of Fate); Persephone's eyes corrected to amber to match the story. Threat, nature, sense and realm for the Thread are confirmed by the owner. The Wendigo now has a field sketch (bestiary/wendigo.webp, blurred until `rel:true`). New theme Craytoad (More looks): bayou green, frog gold, shell red, fireflies and mist, still under Calm mode or reduced motion; secret achievement Spore print (not named in What's new). Test: tests/t147.js.

v73 NOTES
- Schedule: R-01 THE MARKING moves from Wed Nov 4 to Fri Nov 6, the same day as G-01 (double release day). RO-01 and everything after keep their dates. Changed in DATA, CAT and the Red album window, then worker/make-releases.py rewrote releases.json. What's new gets a short note (Luna is under the weather, Wednesday's release moves to Friday) that does not name the NSFW title; LOGV 2026-11-04a. Test: tests/t144.js.

v72 NOTES
- Fix: Home's Out now list only showed the ten Foundation tracks, so B-01 THE TETHER and later releases never appeared there. It now lists every released track, newest first, then the Foundation ten. Adult-gated tracks stay hidden unless adult content is on. What's new entry added, LOGV 2026-11-03a. Test: tests/t144.js.
- New theme Inuit (More looks): arctic night, northern-lights green, lamp-flame amber accent, with the secret achievement Keeper of the flame (not named in What's new). Moving aurora (two curtains, sway and hue drift), twinkling stars and a night-to-horizon sky; static under Calm mode or reduced motion. Also falling snow (two depths), a ridge line, shooting stars, and a figure (Deer Woman) that stands far off on the ridge now and then, drawn by a small #inuit-fx layer that applySkin adds and removes. Everything holds still under Calm mode or reduced motion. Hand-written CSS sits right after the generated theme block. Test: tests/t145.js.

v71 NOTES
- Secret theme Beach City (pastel sunset, gem diamonds and stars) with the secret achievement Crystal clear. Not in What's new. APP_VERSION and the service worker move to v71; LOGV stays 2026-11-02a. Test: t142.

v70 NOTES
- B-01 THE TETHER released: Spotify episode added to the catalog (CAT), haptic score (scores/the-tether.json, texture cues), Bloom manual (resource bloom-manual, with a Bloom manual button on B-01 to B-09 pages) and the B-01 track deep dive (dd-b01, ord 19.5 so it follows SKU 09). What's new v70. LOGV is 2026-11-02a. Test: t143. released() now counts a track as out from the start of its release day (local clock) instead of the end of it, so a track shows Play here the day it releases.

v69 NOTES
- Three secret themes (Hollywoo, Horsin' Around, Midnight Swim) with matching secret achievements (Missing a letter, Studio audience, Deep end). Not in What's new, like the other secret themes. APP_VERSION and the service worker move to v69; LOGV stays 2026-11-01b. Test: t142.

v68 NOTES
- Score by hand: Start score runs a 3-2-1 countdown (ticks via LT.tick) so the listener can press play in Spotify on go; Cancel while it counts. A Jump to box (m:ss or seconds) moves the score to a typed time. Nothing new is stored. LOGV is 2026-11-01b. Test: t141.

v67 NOTES
- The Spotify iFrame API player (createController) loaded but would not start playback on a real Android phone. Auto-follow stays on by default, with a Follow Spotify automatically switch (vib.follow, in the backup whitelist) to fall back to the plain embed and by-hand panel. Tracks with a score no longer get the separate Feel it chip (feelFor returns null for them), since two vibrate sources override each other. LOGV is 2026-11-01a. Tests: t137 turns follow on where it tests the Spotify mock.

v66 NOTES
- At a glance strip on each ungated track page (built only from catalog facts; blanks are left out). One-time new-track notification nudge in the banner slot after the first heard track; S.pushAsk is saved in the main blob (so in Backup and Delete everything) and the nudge never returns after any answer. Test: t138. LOGV is 2026-10-31b.
- Haptic scores for the rest of the Foundation (SKU 01 to 09), in a new texture-cue format (kind tex: a named texture for d seconds; heart takes bpm). Textures with randomness are seeded from the cue time. Masters in scores/*.json, compacted by tools/gen-score.py. FEELS fallbacks for those tracks follow the author's sheet. Tests: t139.
- Thanksgiving theme (Seasonal group, from tools/gen-themes.py) with a secret achievement, 'Second helpings' (never named in What's new). Test: t140.

v65 NOTES
- Three secret themes (Edward, Alphonse, Winry) with matching secret achievements. Deliberately not in What's new, like the other secret themes. APP_VERSION and the service worker move to v65 so installed copies update; LOGV stays put.

v64 NOTES
- Out of beta: the beta box in What's new is now a one-line thanks with Send feedback and a Patreon link. Push announcement is sent by hand from the worker's /admin page (App news).

v63 NOTES
- A screen wake lock is held while a haptic score runs (lunaSleep.vib scoreWake, default on). Released on pause, stop and low battery.

v62 NOTES
- THE CALL haptic score (scores/the-call.json). Edit the master, run python3 tools/gen-score.py, run the tests (t137).
- Settings key lunaSleep.vib gains "score" (backup and wipe already cover it).
- Not verified against real Spotify from the build machine: auto-follow is tested with a mock of the page API. Try it on a phone.

v61 NOTES
- Six new haptic textures (knead, fur, paws, bellows, cricket, chimes). To add one: TEX, TXN, a texPat branch and a group in TXC. Backup, mixes and the Every texture achievement follow TEX.
- texPick is the shared group-and-texture picker used by Haptics and Trigger Mix.
- Haptics and glow is built from collapsible sections (sec() in LT.hapticsOpen).

v60 NOTES
- Backups now include settings (theme, text size, contrast, font, calm, night mode, reader options, story positions) in ls.prefs.
- Dusk theme: Auto uses it on dark-mode phones in place of the light album colors (White, Silver, Rose, Prism, Gold).
- What's new opens by itself only when LOGV changes.
- tests/personas.js walks the app as a new, returning and veteran listener; tests/crawl.js opens everything.
