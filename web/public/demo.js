const bar = (width, fill, ink) => `<rect width="${width}" height="34" fill="${fill}"/><circle cx="20" cy="17" r="6" fill="#ff5f57"/><circle cx="40" cy="17" r="6" fill="#febc2e"/><circle cx="60" cy="17" r="6" fill="#28c840"/>${ink}`;
const lines = (rows, x, y, step, attrs) => rows.map((row, i) => `<text x="${x}" y="${y + i * step}" ${attrs}>${row}</text>`).join("");
const c = (color, value) => `<tspan fill="${color}">${value}</tspan>`;

const code = [
  c("#ff8891", "namespace") + " oven", "",
  c("#ff8891", "enum") + " Loaf { Rye, Seeded, Baguette }", "",
  c("#ff8891", "fn") + " " + c("#ffd08a", "minutes") + "(loaf: Loaf) -> u64 {",
  "    " + c("#ff8891", "match") + " loaf {",
  "        .Rye => " + c("#9fd6ff", "55"),
  "        .Seeded => " + c("#9fd6ff", "42"),
  "        .Baguette => " + c("#9fd6ff", "24"),
  "    }", "}", "",
  c("#8d7482", "// Steam for the first ten minutes."),
  c("#ff8891", "fn") + " " + c("#ffd08a", "steam") + "(elapsed: u64) -> bool { elapsed &lt; " + c("#9fd6ff", "10") + " }",
];

const browser = (address) => bar(760, "#eceef0", `<rect x="190" y="6" width="380" height="22" rx="7" fill="#fff"/><text x="380" y="21.5" font-size="12" text-anchor="middle" fill="#555">${address}</text>`);
const mail = [
  ["Ferry office", "Your crossing on Saturday", "08:12", true],
  ["Book club", "Chapter nine, and who brings cake", "07:50", true],
  ["Town library", "Two loans are due next week", "Fri", true],
  ["Garden shop", "The tomato seeds are back", "Fri", false],
  ["Bike repair", "Your wheel is ready to collect", "Thu", false],
];

const windows = {
  code: { app: "Bracket", title: "oven.blood", w: 760, h: 475, at: [70, 62, 700], art:
    `<rect width="760" height="475" fill="#21101b"/>${bar(760, "#2e1826", '<text x="380" y="22" text-anchor="middle" font-size="13" fill="#cbb">oven.blood</text>')}
    <rect y="34" width="150" height="441" fill="#29141f"/><rect x="10" y="78" width="130" height="26" rx="6" fill="#4a2338"/>${lines(["bakery", "  oven.blood", "  dough.blood", "  shelf.blood"], 20, 66, 29, 'font-size="13" fill="#d9c3cd" xml:space="preserve"')}
    <g font-family="ui-monospace, Menlo, monospace">${lines(code.map((_, i) => i + 1), 184, 68, 27, 'font-size="13" fill="#6d4d5d" text-anchor="end"')}${lines(code, 204, 68, 27, 'font-size="14.5" fill="#f3e4ea" xml:space="preserve"')}</g>` },
  tides: { app: "Harbor", title: "Tide times for Saturday", w: 760, h: 475, at: [650, 80, 700], art:
    `<rect width="760" height="475" fill="#fff"/>${browser("tides.example")}
    <text x="48" y="92" font-size="29" font-weight="700" fill="#0d3140">Tide times for Saturday</text><text x="48" y="119" font-size="15" fill="#4c6a76">North pier. Heights in metres.</text>
    <path d="M0 330C70 330 100 185 190 185S310 375 400 375 520 205 610 205 710 320 760 320V475H0Z" fill="#8fd0d8"/><path d="M0 372C70 372 100 250 190 250S310 415 400 415 520 262 610 262 710 360 760 360V475H0Z" fill="#2f8fa3"/>
    <g font-size="16" font-weight="600" text-anchor="middle" fill="#0d3140"><circle cx="190" cy="185" r="6"/><text x="190" y="168">05:48, 4.1 m</text><circle cx="400" cy="375" r="6" fill="#fff"/><text x="400" y="318">11:56, 0.9 m</text><circle cx="610" cy="205" r="6"/><text x="610" y="188">18:10, 3.8 m</text></g>` },
  notes: { app: "Quill", title: "Packing list", w: 480, h: 440, at: [60, 330, 420], art:
    `<rect width="480" height="440" fill="#fffbe6"/>${bar(480, "#f6eebf", "")}
    <text x="36" y="84" font-size="28" font-weight="700" fill="#3a3210">Packing list</text>
    ${["Rain jacket", "Head torch", "Ferry tickets", "Rye loaf", "Playing cards", "Spare socks"].map((item, i) => `<circle cx="47" cy="${122 + i * 48}" r="11" fill="${i < 3 ? "#e0a400" : "none"}" stroke="#e0a400" stroke-width="2"/>${i < 3 ? `<path d="m42 ${122 + i * 48} 4 4 7-8" fill="none" stroke="#fff" stroke-width="2.5"/>` : ""}<text x="72" y="${128 + i * 48}" font-size="19" fill="${i < 3 ? "#93895a" : "#3a3210"}">${item}</text>`).join("")}` },
  cabin: { app: "Harbor", title: "Cabin by the lighthouse", w: 760, h: 475, at: [430, 300, 640], art:
    `<rect width="760" height="475" fill="#fff"/>${browser("cabins.example")}
    <rect y="34" width="760" height="250" fill="#ffc9a3"/><circle cx="590" cy="120" r="44" fill="#fff1cf"/><path d="M0 230Q190 150 380 215T760 190V284H0Z" fill="#6f8f72"/><path d="M0 262Q240 215 470 250T760 238V284H0Z" fill="#3f6250"/>
    <path d="M196 248V176l64-46 64 46v72Z" fill="#8c3b2e"/><path d="m184 184 76-56 76 56" fill="none" stroke="#3b1a18" stroke-width="10"/><rect x="246" y="198" width="30" height="50" fill="#3b1a18"/><rect x="212" y="194" width="22" height="22" fill="#ffe08a"/><rect x="288" y="194" width="22" height="22" fill="#ffe08a"/><path d="m476 246 10-126h28l10 126Z" fill="#fff"/><path d="m480 200 3-34h34l3 34Z" fill="#d5394b"/><rect x="484" y="98" width="32" height="22" fill="#ffe08a"/><path d="m480 98 20-20 20 20Z" fill="#d5394b"/>
    <text x="40" y="330" font-size="26" font-weight="700" fill="#222">Cabin by the lighthouse</text><text x="40" y="360" font-size="16" fill="#666">Two rooms, a wood stove and a very loud foghorn.</text><rect x="40" y="388" width="170" height="44" rx="10" fill="#1f6d5b"/><text x="125" y="416" text-anchor="middle" font-size="16" font-weight="600" fill="#fff">Check dates</text>` },
  mail: { app: "Post", title: "Inbox (3 unread)", w: 760, h: 475, at: [700, 270, 660], art:
    `<rect width="760" height="475" fill="#fff"/>${bar(760, "#f0f0f4", '<text x="380" y="22" text-anchor="middle" font-size="13" fill="#555">Inbox</text>')}
    <rect y="34" width="170" height="441" fill="#e9ebf6"/><rect x="12" y="52" width="146" height="32" rx="8" fill="#4a5bd4"/><text x="26" y="73" font-size="15" font-weight="600" fill="#fff">Inbox</text>${lines(["Drafts", "Sent", "Archive"], 26, 111, 36, 'font-size="15" fill="#444a70"')}
    ${mail.map(([from, subject, time, unread], i) => `<g transform="translate(170 ${34 + i * 86})">${unread ? '<circle cx="22" cy="35" r="5" fill="#4a5bd4"/>' : ""}<text x="42" y="40" font-size="18" font-weight="${unread ? 700 : 500}" fill="#1c1d2b">${from}</text><text x="42" y="65" font-size="15" fill="#6a6c80">${subject}</text><text x="566" y="40" text-anchor="end" font-size="14" fill="#8a8ca0">${time}</text><path d="M42 86H590" stroke="#e6e6ee"/></g>`).join("")}` },
  shell: { app: "Conch", title: "bakery: timer", w: 640, h: 400, at: [250, 200, 560], art:
    `<rect width="640" height="400" fill="#10211f"/>${bar(640, "#1d3431", '<text x="320" y="22" text-anchor="middle" font-size="13" fill="#a9c7c0">bakery: timer</text>')}
    <g font-family="ui-monospace, Menlo, monospace" fill="#cfeee4">${lines([c("#6fe0b5", "bakery $") + " loaves --today", "rye        6   done", "seeded     4   in the oven", "baguette  12   next", "", c("#6fe0b5", "bakery $") + " timer 42m seeded", c("#ffd08a", "[##############------]") + "  29:24"], 26, 76, 32, 'font-size="18" xml:space="preserve"')}<rect x="26" y="286" width="11" height="21"/></g>` },
  music: { app: "Reel", title: "Side B", w: 420, h: 420, at: [930, 130, 380], art:
    `<rect width="420" height="420" fill="#33205c"/>${bar(420, "#40296f", "")}
    <circle cx="210" cy="180" r="112" fill="#191030"/><g fill="none" stroke="#4a3a78" stroke-width="2"><circle cx="210" cy="180" r="94"/><circle cx="210" cy="180" r="78"/><circle cx="210" cy="180" r="62"/></g><circle cx="210" cy="180" r="42" fill="#ffb84d"/><circle cx="210" cy="180" r="6" fill="#191030"/>
    <text x="210" y="332" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">Slow Kettle</text><text x="210" y="357" text-anchor="middle" font-size="15" fill="#c6b8ea">The Night Porters</text><rect x="60" y="382" width="300" height="5" rx="2.5" fill="#6a55a0"/><rect x="60" y="382" width="120" height="5" rx="2.5" fill="#ffb84d"/>` },
  month: { app: "Daybook", title: "June", w: 600, h: 420, at: [420, 170, 560], art:
    `<rect width="600" height="420" fill="#fff"/>${bar(600, "#f2f2f2", "")}<text x="32" y="84" font-size="28" font-weight="700" fill="#222">June</text>
    ${Array.from({ length: 30 }, (_, i) => `<text x="${64 + (i % 7) * 78}" y="${140 + Math.floor(i / 7) * 60}" text-anchor="middle" font-size="18" fill="${i === 12 ? "#d5394b" : "#444"}" font-weight="${i === 12 ? 700 : 400}">${i + 1}</text>`).join("")}` },
};

const icon = (fill, mark) => `<svg class="icon" viewBox="0 0 64 64" aria-hidden="true"><rect x="3" y="3" width="58" height="58" rx="14" fill="${fill}"/>${mark}</svg>`;
const icons = {
  Bracket: icon("#3a1a2c", '<path d="M25 18h-7v28h7M39 18h7v28h-7" fill="none" stroke="#ff8891" stroke-width="5"/>'),
  Harbor: icon("#2f8fa3", '<circle cx="32" cy="18" r="5" fill="none" stroke="#fff" stroke-width="4"/><path d="M32 24v26M15 36c1 9 8 14 17 14s16-5 17-14M24 30h16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'),
  Quill: icon("#ffd84d", '<path d="M18 48C20 30 30 17 48 15c-1 16-10 26-24 28" fill="#fff" stroke="#6b5200" stroke-width="3"/><path d="M16 51 36 28" stroke="#6b5200" stroke-width="3"/>'),
  Post: icon("#4a5bd4", '<rect x="13" y="20" width="38" height="26" rx="4" fill="#fff"/><path d="m15 23 17 13 17-13" fill="none" stroke="#4a5bd4" stroke-width="3"/>'),
  Conch: icon("#17302d", '<path d="m17 22 10 10-10 10M32 43h15" fill="none" stroke="#6fe0b5" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
  Reel: icon("#ffb84d", '<circle cx="32" cy="32" r="19" fill="#33205c"/><circle cx="32" cy="32" r="6" fill="#ffb84d"/>'),
  Daybook: icon("#fff", '<path d="M3 24h58V17A14 14 0 0 0 47 3H17A14 14 0 0 0 3 17Z" fill="#d5394b"/><g fill="#999"><circle cx="19" cy="36" r="3.5"/><circle cx="32" cy="36" r="3.5"/><circle cx="45" cy="36" r="3.5"/><circle cx="19" cy="48" r="3.5"/><circle cx="45" cy="48" r="3.5"/></g><circle cx="32" cy="48" r="5" fill="#d5394b"/>'),
};

const picture = (id, name) => `<svg class="${name}" viewBox="0 0 ${windows[id].w} ${windows[id].h}" aria-hidden="true"><use href="#w-${id}"/></svg>`;
const tileTitle = (item) => (item.kind === "concealed" ? `${item.state} — ${windows[item.id].title}` : windows[item.id].title);
const tile = (item, on, tag, index) => {
  const open = item.kind !== "app";
  const app = open ? windows[item.id].app : item.app;
  const label = open ? tileTitle(item) : "No Visible Windows";
  const attrs = tag === "button" ? `type="button" data-index="${index}" aria-pressed="${on}"` : "";
  return `<${tag} class="tile${on ? " on" : ""}" ${attrs}>${icons[app]}<span class="name">${app}</span><span class="title${open ? "" : " none"}">${label}</span>${open ? picture(item.id, "shot") : icons[app].replace('class="icon"', 'class="shot app"')}</${tag}>`;
};

const find = (selector) => document.querySelector(selector);
document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(windows).map(([id, { w, h, art }]) => `<symbol id="w-${id}" viewBox="0 0 ${w} ${h}"><g font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif">${art}</g></symbol>`).join("")}</defs></svg>`);

const desktop = find("#desktop");
const layer = find("#windows");
const switcher = find("#switcher");
const status = find("#status");
const optionKey = find("#key-option");
const tabKey = find("#key-tab");
const narrow = matchMedia("(max-width: 700px)");

const fresh = () => ({
  order: ["code", "tides", "notes", "cabin", "mail", "shell", "music"],
  concealed: [],
  running: ["Bracket", "Harbor", "Quill", "Post", "Conch", "Reel", "Daybook"],
});
let state = fresh();
let held = "none"; // "none", "keyboard" or "click"
let grid = { kind: "closed" };

for (const [id, { at: [x, y, width] }] of Object.entries(windows)) {
  layer.insertAdjacentHTML("beforeend", `<div class="window" data-id="${id}" style="left:${(x / 1440) * 100}%;top:${(y / 700) * 100}%;width:${(width / 1440) * 100}%">${picture(id, "")}</div>`);
}

const items = () => [
  ...state.order.map((id) => ({ kind: "window", id })),
  ...state.concealed.map((entry) => ({ kind: "concealed", ...entry })),
  ...state.running.filter((app) => ![...state.order, ...state.concealed.map(({ id }) => id)].some((id) => windows[id].app === app)).map((app) => ({ kind: "app", app })),
];
const itemApp = (item) => (item.kind === "app" ? item.app : windows[item.id].app);
const itemName = (item) => (item.kind === "app" ? item.app : windows[item.id].title);
const sameItem = (a, b) => a.kind === b.kind && a.id === b.id && a.app === b.app;

function draw(message) {
  for (const node of layer.children) {
    const depth = state.order.indexOf(node.dataset.id);
    node.classList.toggle("gone", depth < 0);
    node.style.zIndex = depth < 0 ? 0 : 20 - depth;
  }
  find("#front-app").textContent = state.order.length ? windows[state.order[0]].app : "Desktop";
  optionKey.classList.toggle("down", held !== "none");
  optionKey.setAttribute("aria-pressed", String(held !== "none"));
  for (const button of document.querySelectorAll(".keys button")) button.disabled = grid.kind === "closed";

  if (grid.kind === "closed") {
    switcher.replaceChildren();
    status.textContent = message ?? (held === "none" ? "Press the keys above, or use your keyboard." : "Now tap tab.");
    return;
  }
  const list = items();
  const columns = narrow.matches ? 2 : 4;
  const page = Math.floor(grid.selected / (columns * 2)) * columns * 2;
  const focused = switcher.contains(document.activeElement);
  switcher.innerHTML = `<div class="panel" style="--cols:${Math.min(columns, list.length)}">${list.slice(page, page + columns * 2).map((item, i) => tile(item, page + i === grid.selected, "button", page + i)).join("")}</div>`;
  if (focused) switcher.querySelector(".on").focus();
  const release = held === "click" ? "Press option again" : "Let go of option";
  status.textContent = `${release} to switch to ${itemName(list[grid.selected])}.`;
}

function move(step) {
  const count = items().length;
  const from = grid.kind === "open" ? grid.selected : 0;
  grid = { kind: "open", selected: (from + step + count) % count };
  draw();
}
function close(message) {
  held = "none";
  grid = { kind: "closed" };
  draw(message);
}
function restored(item) {
  if (item.kind === "app") return Object.keys(windows).filter((id) => windows[id].app === item.app);
  if (item.kind === "window" || item.state === "Minimized") return [item.id];
  const others = state.concealed.filter(({ id, state: how }) => how === "Hidden" && id !== item.id && windows[id].app === itemApp(item));
  return [item.id, ...others.map(({ id }) => id)];
}
function choose(index) {
  const item = items()[index];
  const ids = restored(item);
  state.order = [...ids, ...state.order.filter((id) => !ids.includes(id))];
  state.concealed = state.concealed.filter(({ id }) => !ids.includes(id));
  close(`Switched to ${itemName(item)}.`);
}
function letGo() {
  if (grid.kind === "open") choose(grid.selected);
  else close();
}
function conceal(ids, how) {
  state.order = state.order.filter((id) => !ids.includes(id));
  state.concealed.push(...ids.map((id) => ({ id, state: how })));
}
function selectionAfter(before, next) {
  const { kind } = before[grid.selected];
  const candidates = [...before.slice(grid.selected), ...before.slice(0, grid.selected).reverse()].filter((item) => item.kind === kind);
  const kept = candidates.find((item) => next.some((other) => sameItem(item, other)));
  return kept ? next.findIndex((other) => sameItem(kept, other)) : 0;
}
function change(code) {
  const before = items();
  const item = before[grid.selected];
  const app = itemApp(item);
  if (code === "KeyQ") {
    state.running = state.running.filter((name) => name !== app);
    state.order = state.order.filter((id) => windows[id].app !== app);
    state.concealed = state.concealed.filter(({ id }) => windows[id].app !== app);
  } else if (code === "KeyW") {
    state.order = state.order.filter((id) => id !== item.id);
    state.concealed = state.concealed.filter(({ id }) => id !== item.id);
  } else if (item.kind === "window") {
    if (code === "KeyM") conceal([item.id], "Minimized");
    else conceal(state.order.filter((id) => windows[id].app === app), "Hidden");
  }
  if (state.order.length === 0) {
    state = fresh();
    close("No visible window remained, so the grid closed. The demo opened the windows again.");
    return;
  }
  grid = { kind: "open", selected: selectionAfter(before, items()) };
  draw();
}
function press(code) {
  if (grid.kind === "closed") return false;
  const columns = narrow.matches ? 2 : 4;
  const row = (step) => { if (grid.selected + step >= 0 && grid.selected + step < items().length) move(step); };
  const actions = {
    ArrowLeft: () => move(-1), ArrowRight: () => move(1), ArrowUp: () => row(-columns), ArrowDown: () => row(columns),
    Enter: letGo, Escape: () => close("Cancelled. The same window stays in front."),
    KeyW: () => change("KeyW"), KeyM: () => change("KeyM"), KeyH: () => change("KeyH"), KeyQ: () => change("KeyQ"),
  };
  if (!(code in actions)) return false;
  actions[code]();
  return true;
}
function tapTab(step) {
  tabKey.classList.add("down");
  setTimeout(() => tabKey.classList.remove("down"), 130);
  move(step);
}

let intro = [];
const stopIntro = () => { intro.forEach(clearTimeout); intro = []; };

let inView = true;
new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }).observe(desktop);

addEventListener("keydown", (event) => {
  if (!inView || event.metaKey || event.ctrlKey) return;
  if (event.key === "Alt") {
    stopIntro();
    held = "keyboard";
    draw();
  } else if (event.code === "Tab" && event.altKey) {
    event.preventDefault();
    stopIntro();
    held = "keyboard";
    tapTab(event.shiftKey ? -1 : 1);
  } else if (event.altKey && press(event.code)) {
    event.preventDefault();
  } else if (event.code === "Escape" && grid.kind === "open") {
    stopIntro();
    press("Escape");
  }
});
addEventListener("keyup", (event) => { if (event.key === "Alt" && held === "keyboard") letGo(); });
addEventListener("blur", () => { if (held === "keyboard") close(); });

optionKey.addEventListener("click", () => {
  stopIntro();
  if (held === "none") { held = "click"; draw(); } else letGo();
});
tabKey.addEventListener("click", () => {
  stopIntro();
  if (held === "none") held = "click";
  tapTab(1);
});
switcher.addEventListener("click", (event) => {
  const target = event.target.closest(".tile");
  if (!target) return;
  stopIntro();
  choose(Number(target.dataset.index));
});
find(".keys").addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;
  stopIntro();
  press(target.dataset.code);
});
narrow.addEventListener("change", () => draw());

draw();
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  held = "click";
  move(2);
} else {
  intro = [
    setTimeout(() => { held = "click"; draw(); }, 700),
    setTimeout(() => tapTab(1), 1300),
    setTimeout(() => tapTab(1), 2100),
  ];
}

const pair = (attrs) => `<div class="panel ${attrs}" style="--cols:2">${["tides", "cabin"].map((id, i) => tile({ kind: "window", id }, i === 1, "div", i)).join("")}</div>`;
find("#same-app").innerHTML = pair("");
find("#look-panel").innerHTML = pair("light frosted");

const form = find("#look");
const applyLook = () => {
  const values = new FormData(form);
  const panel = find("#look-panel .panel");
  panel.classList.toggle("light", values.get("theme") === "light");
  panel.classList.toggle("frosted", values.get("background") === "frosted");
  panel.style.setProperty("--alpha", Number(values.get("opacity")) / 100);
  panel.style.setProperty("--radius", values.get("radius"));
  panel.style.setProperty("--unselected", Number(values.get("unselected")) / 100);
  panel.style.setProperty("--hl", values.get("highlight"));
};
form.addEventListener("input", applyLook);
form.addEventListener("submit", (event) => event.preventDefault());
applyLook();
