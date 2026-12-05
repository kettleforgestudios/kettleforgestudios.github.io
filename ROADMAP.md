# Kettle Forge Studios website roadmap

Issues and recommendations from the simulated audience test of kettleforgestudios.com
(December 4, 2026). Full report: https://claude.ai/artifact/R8V21q3a14AgPgCfJ2vp6Y

Status: `[x]` done, `[ ]` to do. Items are in priority order within each section.

## Now: biggest impact

- [x] **Don't promise a tester program yet.** The site said "Closed testing" for Kernelcade, but
      there is no Google Play developer account or tester list yet. Changed the label to
      "In development" (still "Coming to Google Play").
- [ ] **Show the Kernelcade 2.5D effect.** The page describes pop-out depth in words only (its
      images are the logo, icon and wordmark). Add a looping GIF or short video of a game
      tilting into layers near the top.
- [x] **Desktop player controls hint.** On a computer the on-screen controls are hidden and the
      keyboard map was only inside Menu. Show the key map under the game screen on desktop.

## Next: polish and clarity

- [x] **One-line studio intro** under the tagline on the home page, so the games and the Labs
      half (Husk OS, EthaGauge, QR tool) read as one studio.
- [x] **Link preview image.** No `og:image` anywhere, so shared links showed no picture. Add a
      share card image and Open Graph / Twitter tags on the main pages. Done for home, Kernelcade,
      the player and QR (studio card), plus their own cards for EthaGauge and Husk OS.
- [x] **Player About text.** "Clean-room ... Powered by SameBoy" reads as contradictory. Reword
      to "a web player by Kettle Forge Studios, built on the open-source emulator SameBoy".
- [ ] **About and press section.** Who is behind the studio, contact, logos, screenshots and
      one-line descriptions for press and partners.
- [ ] **Photo of Husk OS running.** A photo of the board running Husk OS on its page. (EthaGauge
      already shows its calculator screen.)
- [ ] **Per-game pages.** Screenshot, controls, short description and changelog for each Kettle
      Classic. A short "what is this game" line and an age note would also help parents.
- [ ] **Signal log teaser.** One line for newcomers so the page reads as an intentional mystery,
      not a broken page.
- [ ] **Where to follow.** Link an itch.io page, Discord, or social account, if any exist.

## Later

- [ ] **Notify-me list.** Once launch is closer (after the Google Play developer account),
      add a "Tell me when it's out" option on Kernelcade and EthaGauge and a "Get updates" box
      on the home page. Then a tester signup when closed testing actually starts.
- [ ] **Husk OS source.** "Public source code is planned" makes the GitHub link disappointing to
      makers; publish when ready, or say on the page when to expect it.
- [x] **Lesion OS note.** Moved the old-name note from the downloads card to the page footer.
- [ ] **EthaGauge platform note.** Say whether an iPhone version is planned.

## Kernelcade on wearables (ideas, not started)

From a December 5, 2026 brainstorm. Target: Galaxy Watch 6 Classic and other Wear OS watches.
Nothing here is built yet. Items are in rough order.

- [ ] **Wear OS companion app.** Talks to Kernelcade on the phone over the Wearable Data Layer.
      First step: quick save and load from the watch (turn the bezel to pick a slot, a buzz
      confirms), plus haptics: rumble requests, or events read from game memory (for example
      losing a life) buzz the watch.
- [ ] **Watch as a steering wheel for kart racers.** Tilt the wrist to steer. Bezel clicks are too
      steppy to steer with on their own, so the bezel sets steering sensitivity instead.
      Auto-accelerate by default, with a toggle to turn it off. Tap to brake or drift, flick to
      use an item. Optionally hold the phone in the other hand for gas, brake and item buttons
      (works best when the game is on a TV or tablet).
- [ ] **Custom watch HUD per game.** Each game profile lists several cut-outs (rectangles) of the
      live game screen, arranged on the round watch face. Each cut-out sends at a low frame rate
      (2 to 10 fps, set per cut-out) and only when its pixels change. Stats read from game memory
      can be mixed in. Kettle Classics get profiles first; games without one get a default HUD
      (save, load, pause). Add a low-refresh battery mode, and an option to show the DS bottom
      screen on the watch.
- [ ] **Tiny Pocket games on the watch.** Small Kettle Forge games that run on the watch itself,
      with gesture input: flick to jump, shake for an item, and a party mode.

Legal notes for this work:

- Never ship other games' art, logos or ROMs, in the app, the HUD profiles or marketing.
- Don't use trademarked game names in marketing or on this page. Use generic phrasing such as
  "kart racers" or "platformers".

## Checked and not a problem

- Player menu looked translucent and didn't close on Escape in the test browser. The code
  uses a solid sheet with a fade-in and already closes on Escape, so these were most likely
  side effects of the automated browser. Worth a quick manual check on a real computer.
- The "Tap anywhere to unlock audio" pill stayed visible in the test browser. The code hides it
  once audio starts; the automated browser likely never unlocked audio.
