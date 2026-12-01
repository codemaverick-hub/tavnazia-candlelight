// Default effect layout for studio.html. It loads for the Prishe art and clips
// (any image or clip whose name matches "match") until you place your own effects with E;
// your saved per-image layout always wins. "Clear" in the panel goes back to an empty layout,
// and deleting the saved layout (localStorage key "tv-fx:<name>") brings these defaults back.
//
// Positions are fractions of art/prishe-safehold.png (1672x941, same framing as the Kling clips).
// emit: t = steam | flame | glow, s = size, a = strength (1 = normal).
// No steam: the mug moves between the clips and Kling already draws its steam.
// No snow overlay: the snow falls outside the window in the clips; the page's snow would fall indoors too.
window.DEFAULT_FX = {
  match: /prishe-/i,
  aspect: 1672 / 941,
  fx: {
    emit: [
      { t: "glow", x: .958, y: .470, s: 1.0, a: .55 },  // candles in the stone niche
      { t: "glow", x: .927, y: .190, s: .6,  a: .45 },  // candle on the book shelf
      { t: "glow", x: .966, y: .735, s: .9,  a: .55 },  // lantern, lower right
      { t: "glow", x: .230, y: .090, s: .5,  a: .25 },  // moon behind the clouds
    ],
    rain: [],
  },
  settings: { dust: 25, embers: 6, snow: 0 },
  // Dawn Choir albums: the studio adds 20 more embers and a soft dawn glow from above.
  metal: { settings: { dust: 30, embers: 10 }, glow: 1.15 },
};
