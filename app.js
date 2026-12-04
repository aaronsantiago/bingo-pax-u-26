const PLAYERS = [
  { id: "spencer",   name: "Spencer",   aisle: 1, color: "var(--pink)" },
  { id: "aaron",     name: "Aaron",     aisle: 2, color: "var(--cyan)" },
  { id: "wilhelmine", name: "Wilhelmine", aliases: ["wilhemine"], aisle: 3, color: "var(--sun)" },
  { id: "solomon",   name: "Solomon",   aisle: 4, color: "var(--teal)" },
  { id: "jody",      name: "Jody",      aisle: 5, color: "var(--orange)" },
];

const SIZE = 5;
const FREE = Math.floor((SIZE * SIZE) / 2);
const TAG_COLORS = ["pink", "cyan", "sun", "teal", "orange", "purple"];

// ---------- deterministic shuffle ----------
function hashString(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle(arr, seed) {
  const rand = mulberry32(hashString(seed));
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- items ----------
function normalize(item) {
  return typeof item === "string" ? { text: item, about: [] } : { about: [], ...item };
}
function isAbout(item, player) {
  if (item.about.some((p) => p.toLowerCase() === player.id)) return true;
  return [player.name, ...(player.aliases || [])].some((n) => new RegExp(`\\b${n}\\b`, "i").test(item.text));
}
function boardFor(player) {
  const pool = ITEMS.map(normalize).filter((it) => !isAbout(it, player));
  const picked = shuffle(pool, `${SHUFFLE_SEED}:${player.id}`).slice(0, SIZE * SIZE - 1);
  const cells = picked.map((it) => it.text);
  cells.splice(FREE, 0, null);
  return { cells, poolSize: pool.length };
}

// ---------- marks (saved on this device) ----------
const storeKey = (p) => `bingomart:${SHUFFLE_SEED}:${p.id}`;
function loadMarks(p) {
  try { return new Set(JSON.parse(localStorage.getItem(storeKey(p)) || "[]")); }
  catch { return new Set(); }
}
function saveMarks(p, marks) {
  localStorage.setItem(storeKey(p), JSON.stringify([...marks]));
}

function winningLines(marks) {
  const has = (i) => i === FREE || marks.has(i);
  const lines = [];
  for (let r = 0; r < SIZE; r++) lines.push([...Array(SIZE)].map((_, c) => r * SIZE + c));
  for (let c = 0; c < SIZE; c++) lines.push([...Array(SIZE)].map((_, r) => r * SIZE + c));
  lines.push([...Array(SIZE)].map((_, i) => i * SIZE + i));
  lines.push([...Array(SIZE)].map((_, i) => i * SIZE + (SIZE - 1 - i)));
  return lines.filter((l) => l.every(has));
}

// ---------- views ----------
const app = document.getElementById("app");

function renderPicker() {
  document.title = "BINGO VI";
  app.innerHTML = `
    <section class="picker">
      <h2 class="sign">SELECT YOUR CHARACTER</h2>
      <div class="aisles">
        ${PLAYERS.map((p) => `
          <a class="aisle-card" href="#${p.id}" style="--c:${p.color}">
            <span class="aisle-num">PLAYER ${p.aisle}</span>
            <span class="aisle-name${p.name.length > 8 ? " long" : ""}">${p.name}</span>
            <span class="aisle-go">START MISSION ▸</span>
          </a>`).join("")}
      </div>
    </section>`;
}

function renderBoard(player) {
  document.title = `${player.name} · BINGO VI`;
  const { cells, poolSize } = boardFor(player);
  const marks = loadMarks(player);
  const short = poolSize < SIZE * SIZE - 1;

  app.innerHTML = `
    <section class="board-wrap" style="--c:${player.color}">
      <div class="board-head">
        <a class="back" href="#">◂ SWITCH CHARACTER</a>
        <div class="who"><h2 class="sign">${player.name.toUpperCase()}</h2><div class="wanted" aria-label="Bingos">${"★".repeat(5).split("").map(() => "<span>★</span>").join("")}</div></div>
        <button class="clear" type="button">RESTART MISSION</button>
      </div>
      ${short ? `<p class="warn">Not enough squares: only ${poolSize} squares can go on ${player.name}'s board, 24 are needed. Add more to items.js.</p>` : ""}
      <div class="letters">${"BINGO".split("").map((l) => `<span>${l}</span>`).join("")}</div>
      <div class="board">
        ${cells.map((text, i) => {
          if (i === FREE) {
            return `<div class="cell free"><span class="starburst">FREE!</span></div>`;
          }
          if (text == null) return `<div class="cell empty">—</div>`;
          const tag = TAG_COLORS[i % TAG_COLORS.length];
          return `<button class="cell tag-${tag}${text.length > 60 ? " long" : ""}" data-i="${i}" type="button" aria-pressed="false">
                    <span class="txt"></span>
                    <span class="stamp">DONE</span>
                  </button>`;
        }).join("")}
      </div>
      <p class="hint">Tap a square when it happens. Your marks are saved on this device.</p>
    </section>`;

  // fill text safely
  app.querySelectorAll(".cell[data-i]").forEach((el) => {
    el.querySelector(".txt").textContent = cells[+el.dataset.i];
  });

  let prevWins = winningLines(marks).length;
  const paint = () => {
    const wins = winningLines(marks);
    const winCells = new Set(wins.flat());
    app.querySelectorAll(".cell[data-i]").forEach((el) => {
      const i = +el.dataset.i;
      el.classList.toggle("marked", marks.has(i));
      el.setAttribute("aria-pressed", marks.has(i));
      el.classList.toggle("win", winCells.has(i));
    });
    app.querySelector(".free").classList.toggle("win", winCells.has(FREE));
    app.querySelectorAll(".wanted span").forEach((s, k) => s.classList.toggle("on", k < wins.length));
    if (wins.length > prevWins) celebrate();
    prevWins = wins.length;
  };

  app.querySelector(".board").addEventListener("click", (e) => {
    const el = e.target.closest(".cell[data-i]");
    if (!el) return;
    const i = +el.dataset.i;
    marks.has(i) ? marks.delete(i) : marks.add(i);
    saveMarks(player, marks);
    paint();
  });
  app.querySelector(".clear").addEventListener("click", () => {
    if (!confirm("Restart the mission? This unmarks every square.")) return;
    marks.clear();
    saveMarks(player, marks);
    paint();
  });
  paint();
}

function celebrate() {
  const o = document.getElementById("bingo-burst");
  o.hidden = false;
  o.classList.remove("go");
  void o.offsetWidth;
  o.classList.add("go");
  clearTimeout(celebrate.t);
  celebrate.t = setTimeout(() => (o.hidden = true), 2200);
}
document.getElementById("bingo-burst").addEventListener("click", (e) => (e.currentTarget.hidden = true));

function route() {
  const id = location.hash.slice(1).toLowerCase();
  const player = PLAYERS.find((p) => p.id === id || (p.aliases || []).includes(id));
  player ? renderBoard(player) : renderPicker();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
