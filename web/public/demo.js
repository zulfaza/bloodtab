const bar = (width, fill, ink) => `<rect width="${width}" height="34" fill="${fill}"/><circle cx="20" cy="17" r="6" fill="#ee2e48"/><circle cx="40" cy="17" r="6" fill="#c0bfbd"/><circle cx="60" cy="17" r="6" fill="#9c9b99"/>${ink}`;
const lines = (rows, x, y, step, attrs) => rows.map((row, i) => `<text x="${x}" y="${y + i * step}" ${attrs}>${row}</text>`).join("");
const c = (color, value) => `<tspan fill="${color}">${value}</tspan>`;

const code = [
  c("#ee2e48", "namespace") + " oven", "",
  c("#ee2e48", "enum") + " Loaf { Rye, Seeded, Baguette }", "",
  c("#ee2e48", "fn") + " " + c("#d5d4d2", "minutes") + "(loaf: Loaf) -> u64 {",
  "    " + c("#ee2e48", "match") + " loaf {",
  "        .Rye => " + c("#cdccca", "55"),
  "        .Seeded => " + c("#cdccca", "42"),
  "        .Baguette => " + c("#cdccca", "24"),
  "    }", "}", "",
  c("#7a7977", "// Steam for the first ten minutes."),
  c("#ee2e48", "fn") + " " + c("#d5d4d2", "steam") + "(elapsed: u64) -> bool { elapsed &lt; " + c("#cdccca", "10") + " }",
];

const browser = (address) => bar(760, "#eeedeb", `<rect x="190" y="6" width="380" height="22" rx="7" fill="#fffefc"/><text x="380" y="21.5" font-size="12" text-anchor="middle" fill="#555452">${address}</text>`);
const mail = [
  ["Ferry office", "Your crossing on Saturday", "08:12", true],
  ["Book club", "Chapter nine, and who brings cake", "07:50", true],
  ["Town library", "Two loans are due next week", "Fri", true],
  ["Garden shop", "The tomato seeds are back", "Fri", false],
  ["Bike repair", "Your wheel is ready to collect", "Thu", false],
];

const windows = {
  code: { app: "Bracket", title: "oven.blood", w: 760, h: 475, at: [70, 62, 700], art:
    `<rect width="760" height="475" fill="#141311"/>${bar(760, "#1e1d1b", '<text x="380" y="22" text-anchor="middle" font-size="13" fill="#bfbebc">oven.blood</text>')}
    <rect y="34" width="150" height="441" fill="#191816"/><rect x="10" y="78" width="130" height="26" rx="6" fill="#2d2c2a"/>${lines(["bakery", "  oven.blood", "  dough.blood", "  shelf.blood"], 20, 66, 29, 'font-size="13" fill="#c8c7c5" xml:space="preserve"')}
    <g font-family="ui-monospace, Menlo, monospace">${lines(code.map((_, i) => i + 1), 184, 68, 27, 'font-size="13" fill="#555452" text-anchor="end"')}${lines(code, 204, 68, 27, 'font-size="14.5" fill="#e8e7e5" xml:space="preserve"')}</g>` },
  tides: { app: "Harbor", title: "Tide times for Saturday", w: 760, h: 475, at: [650, 80, 700], art:
    `<rect width="760" height="475" fill="#fffefc"/>${browser("tides.example")}
    <text x="48" y="92" font-size="29" font-weight="700" fill="#2a2927">Tide times for Saturday</text><text x="48" y="119" font-size="15" fill="#646361">North pier. Heights in metres.</text>
    <path d="M0 330C70 330 100 185 190 185S310 375 400 375 520 205 610 205 710 320 760 320V475H0Z" fill="#c3c2c0"/><path d="M0 372C70 372 100 250 190 250S310 415 400 415 520 262 610 262 710 360 760 360V475H0Z" fill="#ee2e48"/>
    <g font-size="16" font-weight="600" text-anchor="middle" fill="#2a2927"><circle cx="190" cy="185" r="6"/><text x="190" y="168">05:48, 4.1 m</text><circle cx="400" cy="375" r="6" fill="#fffefc"/><text x="400" y="318">11:56, 0.9 m</text><circle cx="610" cy="205" r="6"/><text x="610" y="188">18:10, 3.8 m</text></g>` },
  notes: { app: "Quill", title: "Packing list", w: 480, h: 440, at: [60, 262, 400], art:
    `<rect width="480" height="440" fill="#faf9f7"/>${bar(480, "#ecebe9", "")}
    <text x="36" y="84" font-size="28" font-weight="700" fill="#31302e">Packing list</text>
    ${["Rain jacket", "Head torch", "Ferry tickets", "Rye loaf", "Playing cards", "Spare socks"].map((item, i) => `<circle cx="47" cy="${122 + i * 48}" r="11" fill="${i < 3 ? "#a5a4a2" : "none"}" stroke="#a5a4a2" stroke-width="2"/>${i < 3 ? `<path d="m42 ${122 + i * 48} 4 4 7-8" fill="none" stroke="#fffefc" stroke-width="2.5"/>` : ""}<text x="72" y="${128 + i * 48}" font-size="19" fill="${i < 3 ? "#888785" : "#31302e"}">${item}</text>`).join("")}` },
  cabin: { app: "Harbor", title: "Cabin by the lighthouse", w: 760, h: 475, at: [430, 236, 620], art:
    `<rect width="760" height="475" fill="#fffefc"/>${browser("cabins.example")}
    <rect y="34" width="760" height="250" fill="#d2d1cf"/><circle cx="590" cy="120" r="44" fill="#f2f1ef"/><path d="M0 230Q190 150 380 215T760 190V284H0Z" fill="#868583"/><path d="M0 262Q240 215 470 250T760 238V284H0Z" fill="#595856"/>
    <path d="M196 248V176l64-46 64 46v72Z" fill="#ee2e48"/><path d="m184 184 76-56 76 56" fill="none" stroke="#21201e" stroke-width="10"/><rect x="246" y="198" width="30" height="50" fill="#21201e"/><rect x="212" y="194" width="22" height="22" fill="#e0dfdd"/><rect x="288" y="194" width="22" height="22" fill="#e0dfdd"/><path d="m476 246 10-126h28l10 126Z" fill="#fffefc"/><path d="m480 200 3-34h34l3 34Z" fill="#ee2e48"/><rect x="484" y="98" width="32" height="22" fill="#e0dfdd"/><path d="m480 98 20-20 20 20Z" fill="#ee2e48"/>
    <text x="40" y="330" font-size="26" font-weight="700" fill="#22211f">Cabin by the lighthouse</text><text x="40" y="360" font-size="16" fill="#666563">Two rooms, a wood stove and a very loud foghorn.</text><rect x="40" y="388" width="170" height="44" rx="10" fill="#5b5a58"/><text x="125" y="416" text-anchor="middle" font-size="16" font-weight="600" fill="#fffefc">Check dates</text>` },
  mail: { app: "Post", title: "Inbox (3 unread)", w: 760, h: 475, at: [720, 214, 640], art:
    `<rect width="760" height="475" fill="#fffefc"/>${bar(760, "#f0efed", '<text x="380" y="22" text-anchor="middle" font-size="13" fill="#555452">Inbox</text>')}
    <rect y="34" width="170" height="441" fill="#ebeae8"/><rect x="12" y="52" width="146" height="32" rx="8" fill="#605f5d"/><text x="26" y="73" font-size="15" font-weight="600" fill="#fffefc">Inbox</text>${lines(["Drafts", "Sent", "Archive"], 26, 111, 36, 'font-size="15" fill="#4b4a48"')}
    ${mail.map(([from, subject, time, unread], i) => `<g transform="translate(170 ${34 + i * 86})">${unread ? '<circle cx="22" cy="35" r="5" fill="#ee2e48"/>' : ""}<text x="42" y="40" font-size="18" font-weight="${unread ? 700 : 500}" fill="#1e1d1b">${from}</text><text x="42" y="65" font-size="15" fill="#6d6c6a">${subject}</text><text x="566" y="40" text-anchor="end" font-size="14" fill="#8d8c8a">${time}</text><path d="M42 86H590" stroke="#e7e6e4"/></g>`).join("")}` },
  shell: { app: "Conch", title: "bakery: timer", w: 640, h: 400, at: [250, 200, 560], art:
    `<rect width="640" height="400" fill="#1d1c1a"/>${bar(640, "#2f2e2c", '<text x="320" y="22" text-anchor="middle" font-size="13" fill="#c0bfbd">bakery: timer</text>')}
    <g font-family="ui-monospace, Menlo, monospace" fill="#e7e6e4">${lines([c("#c5c4c2", "bakery $") + " loaves --today", "rye        6   done", "seeded     4   in the oven", "baguette  12   next", "", c("#c5c4c2", "bakery $") + " timer 42m seeded", c("#ee2e48", "[##############------]") + "  29:24"], 26, 76, 32, 'font-size="18" xml:space="preserve"')}<rect x="26" y="286" width="11" height="21"/></g>` },
  music: { app: "Reel", title: "Side B", w: 420, h: 420, at: [930, 130, 380], art:
    `<rect width="420" height="420" fill="#282725"/>${bar(420, "#333230", "")}
    <circle cx="210" cy="180" r="112" fill="#141311"/><g fill="none" stroke="#42413f" stroke-width="2"><circle cx="210" cy="180" r="94"/><circle cx="210" cy="180" r="78"/><circle cx="210" cy="180" r="62"/></g><circle cx="210" cy="180" r="42" fill="#ee2e48"/><circle cx="210" cy="180" r="6" fill="#141311"/>
    <text x="210" y="332" text-anchor="middle" font-size="22" font-weight="700" fill="#fffefc">Slow Kettle</text><text x="210" y="357" text-anchor="middle" font-size="15" fill="#bfbebc">The Night Porters</text><rect x="60" y="382" width="300" height="5" rx="2.5" fill="#5f5e5c"/><rect x="60" y="382" width="120" height="5" rx="2.5" fill="#ee2e48"/>` },
  month: { app: "Daybook", title: "June", w: 600, h: 420, at: [420, 170, 560], art:
    `<rect width="600" height="420" fill="#fffefc"/>${bar(600, "#f2f1ef", "")}<text x="32" y="84" font-size="28" font-weight="700" fill="#22211f">June</text>
    ${Array.from({ length: 30 }, (_, i) => `<text x="${64 + (i % 7) * 78}" y="${140 + Math.floor(i / 7) * 60}" text-anchor="middle" font-size="18" fill="${i === 12 ? "#ee2e48" : "#444341"}" font-weight="${i === 12 ? 700 : 400}">${i + 1}</text>`).join("")}` },
};

const icon = (fill, mark) => `<svg class="icon" viewBox="0 0 64 64" aria-hidden="true"><rect x="3" y="3" width="58" height="58" rx="14" fill="${fill}"/>${mark}</svg>`;
const icons = {
  Bracket: icon("#22211f", '<path d="M25 18h-7v28h7M39 18h7v28h-7" fill="none" stroke="#ee2e48" stroke-width="5"/>'),
  Harbor: icon("#7c7b79", '<circle cx="32" cy="18" r="5" fill="none" stroke="#fffefc" stroke-width="4"/><path d="M32 24v26M15 36c1 9 8 14 17 14s16-5 17-14M24 30h16" fill="none" stroke="#fffefc" stroke-width="4" stroke-linecap="round"/>'),
  Quill: icon("#d6d5d3", '<path d="M18 48C20 30 30 17 48 15c-1 16-10 26-24 28" fill="#fffefc" stroke="#51504e" stroke-width="3"/><path d="M16 51 36 28" stroke="#51504e" stroke-width="3"/>'),
  Post: icon("#605f5d", '<rect x="13" y="20" width="38" height="26" rx="4" fill="#fffefc"/><path d="m15 23 17 13 17-13" fill="none" stroke="#605f5d" stroke-width="3"/>'),
  Conch: icon("#2a2927", '<path d="m17 22 10 10-10 10M32 43h15" fill="none" stroke="#c5c4c2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
  Reel: icon("#d8d7d5", '<circle cx="32" cy="32" r="19" fill="#282725"/><circle cx="32" cy="32" r="6" fill="#ee2e48"/>'),
  Daybook: icon("#fffefc", '<path d="M3 24h58V17A14 14 0 0 0 47 3H17A14 14 0 0 0 3 17Z" fill="#ee2e48"/><g fill="#999896"><circle cx="19" cy="36" r="3.5"/><circle cx="32" cy="36" r="3.5"/><circle cx="45" cy="36" r="3.5"/><circle cx="19" cy="48" r="3.5"/><circle cx="45" cy="48" r="3.5"/></g><circle cx="32" cy="48" r="5" fill="#ee2e48"/>'),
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
const dock = find("#dock");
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
let held = "none"; // "none", "click", or the key that is down: "Alt" or "KeyA"
let grid = { kind: "closed" };

const light = (action, x, w, mark) => `<i class="light" data-action="${action}" style="left:${((x - 10) / w) * 100}%;width:${(20 / w) * 100}%"><svg viewBox="0 0 20 20"><path d="${mark}"/></svg></i>`;
for (const [id, { w, h }] of Object.entries(windows)) {
  layer.insertAdjacentHTML("beforeend", `<div class="window" data-id="${id}">${picture(id, "art")}<div class="bar" style="height:${(34 / h) * 100}%"><span class="lights">${light("close", 20, w, "m7 7 6 6M13 7l-6 6")}${light("minimize", 40, w, "M6.5 10h7")}${light("zoom", 60, w, "M10 6.500v7M6.500 10h7")}</span></div><i class="corner-grip"></i></div>`);
}
dock.innerHTML = Object.keys(icons).map((app) => `<button type="button" data-app="${app}" aria-label="Open ${app}" title="${app}">${icons[app]}</button>`).join("");

const place = (node, { x, y, width }) => {
  node.style.left = `${x}%`;
  node.style.top = `${y}%`;
  node.style.width = `${width}%`;
};
function arrange() {
  for (const node of layer.children) {
    const [x, y, width] = windows[node.dataset.id].at;
    delete node.dataset.back;
    place(node, { x: (x / 1440) * 100, y: (y / 700) * 100, width: (width / 1440) * 100 });
  }
}
arrange();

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
  for (const button of dock.children) button.classList.toggle("running", state.running.includes(button.dataset.app));
  optionKey.classList.toggle("down", held !== "none");
  optionKey.setAttribute("aria-pressed", String(held !== "none"));
  for (const button of document.querySelectorAll(".keys button")) button.disabled = grid.kind === "closed";

  if (grid.kind === "closed") {
    switcher.replaceChildren();
    status.textContent = message ?? (held === "none" ? "hold A and tap S, or click TAB above." : (held === "KeyA" ? "now tap S." : "now click TAB."));
    return;
  }
  const list = items();
  const columns = narrow.matches ? 2 : 4;
  const page = Math.floor(grid.selected / (columns * 2)) * columns * 2;
  const focused = switcher.contains(document.activeElement);
  switcher.innerHTML = `<div class="panel" style="--cols:${Math.min(columns, list.length)}">${list.slice(page, page + columns * 2).map((item, i) => tile(item, page + i === grid.selected, "button", page + i)).join("")}</div>`;
  if (focused) switcher.querySelector(".on").focus();
  const release = { Alt: "let go of Option", KeyA: "let go of A" }[held] ?? "click OPTION or a tile";
  status.textContent = `${release} to switch to ${itemName(list[grid.selected])}.`;
}

function move(step) {
  const count = items().length;
  if (count === 0) {
    close("no app is open. click one in the Dock.");
    return;
  }
  const from = grid.kind === "open" ? grid.selected : state.order.length === 0 && step > 0 ? -1 : 0;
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
  close(`switched to ${itemName(item)}.`);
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
function apply(code, item) {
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
}
function change(code) {
  const before = items();
  const hadVisible = state.order.length > 0;
  apply(code, before[grid.selected]);
  const next = items();
  if (next.length === 0 || (hadVisible && state.order.length === 0)) {
    close("no visible window remains, so the grid closed. open an app from the Dock.");
    return;
  }
  grid = { kind: "open", selected: selectionAfter(before, next) };
  draw();
}
function press(code) {
  if (grid.kind === "closed") return false;
  const columns = narrow.matches ? 2 : 4;
  const row = (step) => { if (grid.selected + step >= 0 && grid.selected + step < items().length) move(step); };
  const actions = {
    ArrowLeft: () => move(-1), ArrowRight: () => move(1), ArrowUp: () => row(-columns), ArrowDown: () => row(columns),
    Enter: letGo, Escape: () => close("canceled. the same window stays in front."),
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

const keyIsHeld = () => held === "Alt" || held === "KeyA";
const demoHasFocus = () => document.activeElement?.closest("#demo, .keys") != null;
addEventListener("keydown", (event) => {
  if (!inView || event.metaKey || event.ctrlKey) return;
  if (event.code === "KeyA" && !event.altKey) {
    event.preventDefault();
    if (event.repeat) return;
    stopIntro();
    held = "KeyA";
    draw();
    return;
  }
  if ((event.code === "Tab" && event.altKey) || (event.code === "KeyS" && held === "KeyA")) {
    event.preventDefault();
    stopIntro();
    held = event.altKey ? "Alt" : "KeyA";
    tapTab(event.shiftKey ? -1 : 1);
    return;
  }
  const typed = keyIsHeld() || (!event.altKey && event.code !== "Enter" && demoHasFocus());
  if (typed && press(event.code)) {
    event.preventDefault();
    stopIntro();
  }
});
addEventListener("keyup", (event) => {
  if ((held === "Alt" && event.key === "Alt") || (held === "KeyA" && event.code === "KeyA")) letGo();
});
addEventListener("blur", () => { if (keyIsHeld()) close(); });

optionKey.addEventListener("click", () => {
  stopIntro();
  if (held === "none") { held = "click"; draw(); } else letGo();
});
tabKey.addEventListener("click", (event) => {
  stopIntro();
  if (event.altKey) held = "Alt";
  else if (held === "none") held = "click";
  tabKey.focus({ preventScroll: true });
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

const toFront = (id) => { state.order = [id, ...state.order.filter((other) => other !== id)]; };

function openApp(app) {
  const own = Object.keys(windows).filter((id) => windows[id].app === app);
  const wasInFront = state.order.length > 0 && windows[state.order[0]].app === app;
  const minimized = state.concealed.find(({ id, state: how }) => how === "Minimized" && own.includes(id));
  const hidden = state.concealed.filter(({ id, state: how }) => how === "Hidden" && own.includes(id)).map(({ id }) => id);
  const closed = own.find((id) => !state.order.includes(id) && !state.concealed.some((entry) => entry.id === id));
  const front = [...state.order.filter((id) => own.includes(id)), ...hidden];
  const extra = wasInFront || front.length === 0 ? minimized?.id ?? closed : undefined;
  if (extra) front.unshift(extra);
  if (!state.running.includes(app)) state.running.push(app);
  state.order = [...front, ...state.order.filter((id) => !front.includes(id))];
  state.concealed = state.concealed.filter(({ id }) => !front.includes(id));
  close(extra ? `opened ${windows[extra].title}.` : `${app} is in front.`);
}
dock.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;
  stopIntro();
  openApp(target.dataset.app);
});

function zoom(node) {
  if (node.dataset.back) {
    const [x, y, width] = node.dataset.back.split(" ").map(Number);
    delete node.dataset.back;
    place(node, { x, y, width });
    return;
  }
  const { w, h } = windows[node.dataset.id];
  const area = layer.getBoundingClientRect();
  const screen = desktop.getBoundingClientRect();
  const top = find(".menubar").getBoundingClientRect().bottom;
  const room = dock.getBoundingClientRect().top - top;
  const width = Math.min(screen.width, (room * w) / h);
  node.dataset.back = [node.style.left, node.style.top, node.style.width].map(parseFloat).join(" ");
  place(node, {
    x: ((screen.left + (screen.width - width) / 2 - area.left) / area.width) * 100,
    y: ((top - area.top) / area.height) * 100,
    width: (width / area.width) * 100,
  });
}

const windowActions = {
  close: (node) => { apply("KeyW", { kind: "window", id: node.dataset.id }); draw(`closed ${windows[node.dataset.id].title}. its app is still in the Dock.`); },
  minimize: (node) => { apply("KeyM", { kind: "window", id: node.dataset.id }); draw(`minimized ${windows[node.dataset.id].title}. the grid still shows it.`); },
  zoom: (node) => { zoom(node); draw(); },
};

const clamp = (value, low, high) => Math.min(Math.max(value, low), high);

layer.addEventListener("pointerdown", (event) => {
  const node = event.target.closest(".window");
  if (!node || event.button !== 0) return;
  stopIntro();
  toFront(node.dataset.id);
  close(`${windows[node.dataset.id].title} is in front.`);
  const resizing = event.target.closest(".corner-grip") !== null;
  if (event.target.closest(".light") || !(resizing || event.target.closest(".bar"))) return;
  event.preventDefault();

  const area = layer.getBoundingClientRect();
  const screen = desktop.getBoundingClientRect();
  const start = node.getBoundingClientRect();
  const top = find(".menubar").getBoundingClientRect().bottom;
  const floor = dock.getBoundingClientRect().top;
  const grab = { x: event.clientX - start.left, y: event.clientY - start.top };
  const follow = (at) => {
    if (at.pointerId !== event.pointerId) return;
    delete node.dataset.back;
    const x = clamp(at.clientX, screen.left, screen.right);
    if (resizing) {
      const width = clamp(x - start.left + start.width - grab.x, screen.width * 0.18, screen.width);
      node.style.width = `${(width / area.width) * 100}%`;
      return;
    }
    const y = clamp(at.clientY, top + grab.y, floor);
    node.style.left = `${((x - grab.x - area.left) / area.width) * 100}%`;
    node.style.top = `${((y - grab.y - area.top) / area.height) * 100}%`;
  };
  const stop = (at) => {
    if (at.pointerId !== event.pointerId) return;
    node.removeEventListener("pointermove", follow);
    node.removeEventListener("pointerup", stop);
    node.removeEventListener("pointercancel", stop);
  };
  node.setPointerCapture(event.pointerId);
  node.addEventListener("pointermove", follow);
  node.addEventListener("pointerup", stop);
  node.addEventListener("pointercancel", stop);
});
layer.addEventListener("click", (event) => {
  const target = event.target.closest(".light");
  if (target) windowActions[target.dataset.action](target.closest(".window"));
});
layer.addEventListener("dblclick", (event) => {
  if (event.target.closest(".bar") && !event.target.closest(".light")) zoom(event.target.closest(".window"));
});
desktop.addEventListener("pointerdown", (event) => {
  if (grid.kind === "closed" || event.target.closest(".window, #dock, .panel")) return;
  stopIntro();
  close("canceled. the same window stays in front.");
});
find("#reset").addEventListener("click", () => {
  stopIntro();
  state = fresh();
  arrange();
  close();
});

draw();
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  held = "click";
  move(2);
} else {
  intro = [
    setTimeout(() => { held = "click"; draw(); }, 700),
    setTimeout(() => tapTab(1), 1300),
    setTimeout(() => tapTab(1), 2100),
    setTimeout(letGo, 4200),
  ];
}

const pair = (attrs) => `<div class="panel ${attrs}" style="--cols:2">${["tides", "cabin"].map((id, i) => tile({ kind: "window", id }, i === 1, "div", i)).join("")}</div>`;
find("#same-app").innerHTML = pair("");
find("#look-panel").innerHTML = pair("frosted");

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

const race = find(".lead .bars");
const runRace = () => {
  race.classList.remove("race");
  race.getBoundingClientRect();
  race.classList.add("race");
};
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  find("#replay").hidden = false;
  find("#replay").addEventListener("click", runRace);
  new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    runRace();
  }, { threshold: 1 }).observe(race);
}
