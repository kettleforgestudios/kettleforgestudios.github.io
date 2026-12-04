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
      the player and QR. EthaGauge and Husk OS still need their own cards, since the studio card
      shows games.
- [x] **Player About text.** "Clean-room ... Powered by SameBoy" reads as contradictory. Reword
      to "a web player by Kettle Forge Studios, built on the open-source emulator SameBoy".
- [ ] **About and press section.** Who is behind the studio, contact, logos, screenshots and
      one-line descriptions for press and partners.
- [ ] **Screenshots on product pages.** EthaGauge (calculator screen) and Husk OS (a photo of the
      board running it).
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
- [ ] **Lesion OS note.** Move the old-name note lower or into an FAQ so newcomers aren't
      confused.
- [ ] **EthaGauge platform note.** Say whether an iPhone version is planned.

## Checked and not a problem

- Player menu looked translucent and didn't close on Escape in the test browser. The code
  uses a solid sheet with a fade-in and already closes on Escape, so these were most likely
  side effects of the automated browser. Worth a quick manual check on a real computer.
- The "Tap anywhere to unlock audio" pill stayed visible in the test browser. The code hides it
  once audio starts; the automated browser likely never unlocked audio.
