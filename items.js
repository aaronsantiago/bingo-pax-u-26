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

const SHUFFLE_SEED = "pax-u-26-v3";

const ITEMS = [
  "Furry (head & paws)",
  "Visible 6 pack",
  "Group board game backpack",
  "5 of the exact same cosplay",
  "Live-streaming",
  "New BG videogame adaptation",
  "Demo person doesn’t know rules",
  "Huge fight",
  "Ubiquitous doohickey",
  "Board game tattoo",
  "Knocked over board game",
  "Literal infant",
  "Rando correcting",
  "Bored significant other",
  "Lit menorah on floor",
  "Out of date meme reference game",
  "Six seven motion",
  "Whole shirt off sweater",
  "Military recruitment",
  "Explicit art",
  "New TCG",
  "Spencer wins 2 prize diff booths",
  "Social justice game",
  "Receive free Red Bull",
  "Movie tie in",
  "Someone left their board game behind",
  "Tableau splitter",
  "Clone reskin game (can’t be tie in)",
  "See someone you know UNEXPECTEDLY",
  "AI art (everyone agrees)",
  "Board game that integrates AI",
  "Stranger gets rule wrong twice",
  "Sandbagger",
  "Large sexy statue",
  "Service person clocking and asks about convention",
  "Hear “I didn’t know so many people were into board games”",
  "One of us actually waits at a raffle",
  "Scavenger hunt / puzzle thing completed",
  "Prop thing you can get fully inside (without breaking the rules)",
  "Someone doesn’t respond on walkie talkie for hours",
  "Spencer finds food obsession",
  "Solomon collects free Magic cards",
  "Jody goes to panel",
  "Aaron hates a game everyone else loves",
  "Wilhelmine does a puzzle",
  "Wilhelmine takes break in hotel room and comes back",
  "You personally get up on time on Sunday",
  "Someone asks us to take a picture of them",
  "Spencer goes to the gym",
  "Jody hears explanation of a game that he thinks he won’t like, plays it, doesn’t like it",
  "Aaron completes buttonshy quest",
  "Solomon buys 3 game or spends $200",
  "Solomon starts food talk",
  "Person besides sol/wil plays GTA",
];
