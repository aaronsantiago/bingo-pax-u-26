// ============================================================
//  BINGO MART — INVENTORY
// ============================================================
//  Put your bingo squares in ITEMS below, one per line.
//
//  Any square that mentions a player's name (Spencer, Aaron,
//  Wilhemine, Solomon, Jody) is automatically kept OFF that
//  player's board. Matching ignores case.
//
//  If a square is about someone without naming them, use the
//  object form and list them in `about`:
//      { text: "Someone loses their phone", about: ["jody"] },
//
//  Each board needs 24 squares (the middle is a free space), so
//  every player needs at least 24 squares that aren't about them.
//
//  Boards are the same every time someone opens the page. Change
//  SHUFFLE_SEED to deal everyone a new board (this also clears
//  everyone's marked squares).
// ============================================================

const SHUFFLE_SEED = "pax-u-26";

const ITEMS = [
  // ---- PLACEHOLDERS: replace these with the real list ----
  "Spencer buys a snack he didn't need",
  "Aaron says 'one more game'",
  "Wilhemine finds a deal",
  "Solomon wins a game on the first try",
  "Jody knows a stranger",
  "Someone loses a badge",
  "Line longer than 1 hour",
  "Free swag acquired",
  "Someone buys a T-shirt",
  "Spilled drink",
  "Phone dies",
  "Cosplayer photo",
  "Someone gets lost",
  "Overpriced convention food",
  "Board game demo",
  "Dice purchased",
  "Someone naps",
  "Group photo",
  "Late night karaoke",
  "Someone says 'I'm not buying anything today'",
  "Elevator wait over 5 minutes",
  "Wrong hall entirely",
  "Someone forgets lunch",
  "High-five from a stranger",
  "Coffee run",
  "Pin trading",
  "Spontaneous dance",
  "Someone checks the schedule 10 times",
  "Merch sold out",
  "Lost and found visit",
  "Rain",
  "Someone starts a new game obsession",
];
