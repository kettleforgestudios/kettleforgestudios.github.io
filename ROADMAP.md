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

## Kernelcade on wearables: KernelLink (in testing)

From a December 5, 2026 brainstorm. Target: Galaxy Watch 6 Classic and other Wear OS watches.
The watch app is called **KernelLink**. It works with Kernelcade and Kernelcade Ultra and opens
to a pie with four slices: HUD, MAP, CHEAT and PAD. Items are in rough order.

- [x] **KernelLink, first version (in testing since Dec 5, 2026).** Talks to Kernelcade on the
      phone over the Wearable Data Layer (Bluetooth or Wi-Fi to the paired watch, never the
      internet). HUD and MAP work; Pause, Save and Load are a long-press away. Not yet tried on
      a real watch.
- [ ] **Save slots and buzzes.** Turn the bezel to pick a save slot, a buzz confirms, plus
      haptics: rumble requests, or events read from game memory (for example losing a life)
      buzz the watch.
- [x] **MAP.** A game's own minimap shown live and bigger; a grabbed map screen with a dot where
      you are; or, for games with no map, a map that fills in as you play. Turn the bezel to
      zoom, tap to centre on yourself.
- [ ] **CHEAT slice.** Turn cheats on and off from the watch. Needs cheats in Kernelcade first.
- [ ] **PAD slice.** Extra buttons on the watch, set per game.
- [ ] **Watch as a steering wheel for kart racers.** Tilt the wrist to steer. Bezel clicks are too
      steppy to steer with on their own, so the bezel sets steering sensitivity instead.
      Auto-accelerate by default, with a toggle to turn it off. Tap to brake or drift, flick to
      use an item. Optionally hold the phone in the other hand for gas, brake and item buttons
      (works best when the game is on a TV or tablet).
- [x] **Custom watch HUD per game.** Each game profile lists several cut-outs (rectangles) of the
      live game screen, arranged on the round watch face. Each cut-out sends at a low frame rate
      (2 to 10 fps, set per cut-out) and only when its pixels change. Stats read from game memory
      can be mixed in. Kernel Drop, Kip's Parlor, Fields of Silk and Seedbound have profiles;
      other games get a default HUD (the whole screen, small, with save, load and pause).
- [ ] **HUD extras.** A low-refresh battery mode, and an option to show the DS bottom screen on
      the watch.
- [ ] **Tiny Pocket games on the watch.** Small Kettle Forge games that run on the watch itself,
      with gesture input: flick to jump, shake for an item, and a party mode.

Legal notes for this work:

- Never ship other games' art, logos or ROMs, in the app, the HUD profiles or marketing.
- Don't use trademarked game names in marketing or on this page. Use generic phrasing such as
  "kart racers" or "platformers".

## TractorBeam: two-player over LoRa radio (in development)

TractorBeam lets two players with Kernelcade play a turn-based Kettle Classic over LoRa radio,
with no Wi-Fi or phone signal, by passing moves through a Meshtastic radio paired to each phone.
The game side already exists: Kip's Parlor (GBC) sends each move as one 6-byte message that can
cross a slow radio. The Kernelcade side (the radio bridge) is not built yet.

How to describe it on the site, so it stays honest:

- **Turn-based games only.** LoRa is very slow (around 1 kilobit per second on Meshtastic's
  default setting) and each move can take a few seconds to arrive. It suits board games like
  checkers or four in a row. It cannot carry action games or regular link-cable play.
- **Range depends on where you are.** Say "up to" with conditions, never a flat number. Usually
  a few kilometers in town; much farther with clear line of sight, height and good antennas.
  Buildings, hills, trees and the inside of a car cut it down a lot.
- **Needs extra hardware.** Each player needs their own Meshtastic-compatible LoRa radio.
  A phone alone can't do it.
- **Only games made for it.** Kettle Classics with link play (starting with Kip's Parlor), not
  any game file.
- Avoid taglines like "miles apart, no towers needed" unless the same sentence says it's
  turn-based and range varies.

- [ ] **Kernelcade radio bridge.** Pass whole link messages to and from a paired Meshtastic radio.
- [ ] **Test real range and move delay** in town and in open country before quoting any numbers.
- [ ] **Kernelcade page and privacy page.** Once it works, describe it there using the rules
      above, and note that moves may pass through other people's Meshtastic radios on the way.

Saved for later (owner, December 5, 2026): this "Planned" box was on the Kernelcade page and was
taken down until TractorBeam is closer. To bring it back, paste it into `kernelcade/index.html`
just above the "Systems" card.

```html
<section class="kf-card">
  <div class="card-head">
    <div class="title-tags"><h2>TractorBeam: play over radio</h2> <span class="state dev">Planned</span></div>
    <p class="blurb">Turn-based games, no Wi-Fi or phone signal needed.</p>
  </div>
  <div class="card-body">
    <p>TractorBeam will let two players send moves to each other over LoRa radio, so you can keep a board game going when you're out of Wi-Fi and phone range. It isn't in Kernelcade yet.</p>
    <ul>
      <li><strong>Turn-based only.</strong> LoRa radio is slow, and each move can take a few seconds to arrive. Great for checkers or four in a row, not for action games.</li>
      <li><strong>Range varies a lot.</strong> Often a few kilometers in town, farther with a clear view and good antennas. Buildings, hills and trees cut it down.</li>
      <li><strong>Extra hardware.</strong> Each player needs a Meshtastic-compatible LoRa radio paired with their phone.</li>
      <li><strong>Games made for it.</strong> Kettle Classics with link play, starting with Kip's Parlor.</li>
    </ul>
  </div>
</section>
```

## Checked and not a problem

- Player menu looked translucent and didn't close on Escape in the test browser. The code
  uses a solid sheet with a fade-in and already closes on Escape, so these were most likely
  side effects of the automated browser. Worth a quick manual check on a real computer.
- The "Tap anywhere to unlock audio" pill stayed visible in the test browser. The code hides it
  once audio starts; the automated browser likely never unlocked audio.
