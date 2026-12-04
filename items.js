// ============================================================
//  BINGO MART — INVENTORY
// ============================================================
//  Put your bingo squares in ITEMS below, one per line.
//
//  Any square that mentions a player's name (Spencer, Aaron,
//  Wilhelmine, Solomon, Jody) is automatically kept OFF that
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

const SHUFFLE_SEED = "pax-u-26-v2";

const ITEMS = [
  "Furry (head + paws min.)",
  "Visible horizontal ab lines",
  "Square board game backpack",
  "5 identical cosplays",
  "Live-streaming",
  "Video game → board game demo",
  "Demo person doesn’t know rules",
  "Huge fight",
  "Ubiquitous doohickey",
  "Board game tattoo",
  "Knocked-over board game",
  "Literal infant",
  "Rando correcting",
  "Bored significant other",
  "Lit menorah on floor",
  "Way-outdated meme game",
  "Six seven motion",
  "Sweater, no shirt underneath",
  "Military recruiting",
  "Explicit art",
  "New TCG",
  "Spencer wins 2+ prizes at 2 booths",
  "Social justice game",
  "Free Red Bull",
  "Movie tie-in game (not Pokémon)",
  "Board game left behind",
  "Tableau splitter",
  "Clone reskin game (not a tie-in)",
  "Surprise person you know",
  "AI art (all agree)",
  "Board game with AI built in",
  "Stranger gets a rule wrong twice",
  "Sandbagger",
  "Large sexy statue",
  "Off-duty worker asks about the con",
  "“I didn’t know so many people liked board games”",
  "One of us waits at a raffle",
  "Scavenger hunt / puzzle solved",
  "Prop you can fully get inside (legally)",
  "Walkie-talkie forgotten for hours",
  "Spencer finds a food obsession",
  "Solomon collects free Magic cards",
  "Jody goes to a panel",
  "Aaron hates a game we all love",
  "Wilhelmine does a puzzle",
  "Wilhelmine hotel break & returns",
  "You get up on time Sunday",
  "Stranger asks us to take their photo",
  "Spencer goes to the gym",
  "Jody hears a pitch, plays anyway, hates it",
];
