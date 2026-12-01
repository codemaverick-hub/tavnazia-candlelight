// Background clip sequence for studio.html. It plays top to bottom, then starts over.
// "repeat" = how many times that clip plays before moving on (each loop is 5 s).
// Clips that don't exist yet are skipped. You can also drop several clips on the page at once.
// Seconds of crossfade between clips, to hide small mismatches at the joins (0 = hard cut).
// Check the joins with:  python check-clips.py
window.CLIP_XFADE = 0.4;
window.CLIPS = [
  { src: "art/prishe-safehold-loop.mp4", repeat: 1 },   // pose A: swaying to the music, mug in both hands
  { src: "art/prishe-a-to-b.mp4",        repeat: 1 },   // sets the mug on the sill, hugs her knees
  { src: "art/prishe-pose-b-loop.mp4",   repeat: 8 },   // pose B: chin on knees, eyes closed, vibing (~40 s)
  { src: "art/prishe-b-to-a.mp4",        repeat: 1 },   // picks the mug back up and sips
];
