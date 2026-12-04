const EX = [
  [
    "Barbell Bench Press",
    "Chest",
    [
      "Lie flat, feet planted, grip just wider than shoulders.",
      "Lower the bar to mid-chest under control.",
      "Press up until arms are straight.",
    ],
  ],
  [
    "Incline Dumbbell Press",
    "Chest",
    [
      "Set bench to 30–45°, dumbbells at shoulder level.",
      "Press up and slightly in.",
      "Lower slowly until elbows are just below the bench.",
    ],
  ],
  [
    "Push-Up",
    "Chest",
    [
      "Hands under shoulders, body in a straight line.",
      "Lower chest to just above the floor.",
      "Push back up without sagging hips.",
    ],
  ],
  [
    "Deadlift",
    "Back",
    [
      "Bar over mid-foot, hinge at hips, flat back.",
      "Drive through the floor, keeping the bar close.",
      "Lock out hips, then lower with control.",
    ],
  ],
  [
    "Pull-Up",
    "Back",
    [
      "Hang with an overhand grip, shoulders engaged.",
      "Pull until chin clears the bar.",
      "Lower fully with control.",
    ],
  ],
  [
    "Barbell Row",
    "Back",
    [
      "Hinge forward with a flat back.",
      "Pull the bar to your lower ribs.",
      "Lower slowly, do not jerk with the torso.",
    ],
  ],
  [
    "Lat Pulldown",
    "Back",
    [
      "Sit with thighs secured, grip wide.",
      "Pull the bar to upper chest.",
      "Return slowly until arms are extended.",
    ],
  ],
  [
    "Back Squat",
    "Legs",
    [
      "Bar on upper back, feet shoulder-width.",
      "Sit down and back until thighs are parallel.",
      "Drive up through mid-foot.",
    ],
  ],
  [
    "Romanian Deadlift",
    "Legs",
    [
      "Soft knees, bar at thighs.",
      "Push hips back, feel the hamstrings stretch.",
      "Squeeze glutes to stand tall.",
    ],
  ],
  [
    "Leg Press",
    "Legs",
    [
      "Feet shoulder-width on the platform.",
      "Lower until knees reach about 90°.",
      "Press without locking knees hard.",
    ],
  ],
  [
    "Walking Lunge",
    "Legs",
    [
      "Step forward, lower back knee toward the floor.",
      "Keep torso upright.",
      "Push through the front heel and step through.",
    ],
  ],
  [
    "Overhead Press",
    "Shoulders",
    [
      "Bar at collarbone, grip just outside shoulders.",
      "Press overhead, moving your head through at the top.",
      "Lower to collarbone with control.",
    ],
  ],
  [
    "Lateral Raise",
    "Shoulders",
    [
      "Dumbbells at sides, slight elbow bend.",
      "Raise out to shoulder height.",
      "Lower slowly, avoid swinging.",
    ],
  ],
  [
    "Face Pull",
    "Shoulders",
    [
      "Set cable at face height with a rope.",
      "Pull toward your face, elbows high.",
      "Pause, then return slowly.",
    ],
  ],
  [
    "Barbell Curl",
    "Arms",
    [
      "Stand tall, elbows pinned to your sides.",
      "Curl the bar to shoulder height.",
      "Lower fully without swinging.",
    ],
  ],
  [
    "Triceps Pushdown",
    "Arms",
    [
      "Elbows tucked at your sides.",
      "Press the handle down until arms are straight.",
      "Return until forearms are just past 90°.",
    ],
  ],
  [
    "Hammer Curl",
    "Arms",
    [
      "Neutral grip, dumbbells at sides.",
      "Curl up without rotating the wrists.",
      "Lower with control.",
    ],
  ],
  [
    "Plank",
    "Core",
    [
      "Forearms down, elbows under shoulders.",
      "Keep body straight, brace the abs.",
      "Hold without letting hips drop.",
    ],
  ],
  [
    "Hanging Leg Raise",
    "Core",
    [
      "Hang from a bar, shoulders engaged.",
      "Raise legs to hip height or above.",
      "Lower slowly, avoid swinging.",
    ],
  ],
  [
    "Cable Crunch",
    "Core",
    [
      "Kneel facing the cable, rope at head.",
      "Curl ribs toward hips.",
      "Return slowly, keep hips still.",
    ],
  ],
].map((e, i) => ({ id: i, name: e[0], group: e[1], steps: e[2] }));
const GROUPS = ["Chest", "Back", "Legs", "Shoulders", "Arms", "Core"];
/* SetSmith – plain HTML/CSS/JS. One shared script; each HTML page sets <body data-page="..."> and only its renderer runs.
   Sections: data, leveling, page renderers (home, dashboard, log, history, exercises), muscle demo animation, chart. */
const KEY = "setsmith:v1";
let W = [];
try {
  W = JSON.parse(localStorage.getItem(KEY) || "[]");
} catch (e) {
  W = [];
}
if (!Array.isArray(W)) W = [];
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(W));
  } catch (e) {}
};
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const ex = (id) =>
  EX.find((e) => e.id === id) || { name: "Unknown", group: "" };
const today = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const fmtD = (d) =>
  new Date(d + "T00:00").toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const vol = (w) => w.weight * w.sets * w.reps;
const fmtN = (n) => Math.round(n).toLocaleString();
const has = (n, q) => n.toLowerCase().includes(q.toLowerCase().trim());
/* ---- Leveling: XP is derived from logged workouts, so edits/deletes stay consistent ---- */
const TITLES = [
  "Rookie",
  "Apprentice",
  "Journeyman",
  "Forgehand",
  "Ironworker",
  "Blacksmith",
  "Master Smith",
  "Grandmaster",
  "Legend",
];
const need = (n) => Math.round(150 * Math.pow(n - 1, 1.8)); // total XP required to reach level n
const title = (n) =>
  TITLES[Math.min(Math.floor((n - 1) / 3), TITLES.length - 1)];
function xpCalc() {
  const g = {},
    days = new Set(),
    best = {};
  let tot = 0;
  [...W]
    .sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id)
    .forEach((w) => {
      let x = w.sets * 10 + Math.round(vol(w) / 100); // 10 XP per set + 1 XP per 100 kg volume
      if (best[w.exId] !== undefined && w.weight > best[w.exId]) x += 40; // new personal record
      best[w.exId] = Math.max(best[w.exId] ?? 0, w.weight);
      const gr = ex(w.exId).group;
      g[gr] = (g[gr] || 0) + x;
      tot += x;
      if (!days.has(w.date)) {
        days.add(w.date);
        tot += 50;
      } // 50 XP per training day
    });
  return { tot, g };
}
function lvl(xp) {
  let n = 1;
  while (xp >= need(n + 1)) n++;
  return { n, cur: xp - need(n), span: need(n + 1) - need(n), xp };
}
const bar = (p, l) =>
  `<div class="xpbar" role="progressbar" aria-label="${l}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p)}"><span style="width:${p}%"></span></div>`;
function levelCard() {
  const L = lvl(xpCalc().tot);
  return `<div class="panel lvcard"><div class="lvbadge" aria-hidden="true">${L.n}</div><div class="lvinfo"><span class="label">Level ${L.n} · ${title(L.n)}</span>
  ${bar((L.cur / L.span) * 100, "Progress to next level")}<div class="meta">${fmtN(L.cur)} / ${fmtN(L.span)} XP to Level ${L.n + 1} · ${fmtN(L.xp)} XP total</div>
  <details class="how"><summary>How do I earn XP?</summary><ul><li>10 XP per set</li><li>1 XP per 100 kg of volume</li><li>+40 XP for each new personal record</li><li>+50 XP for every training day</li></ul></details></div></div>`;
}
function groupLv() {
  const g = xpCalc().g;
  return `<div class="panel"><span class="label">Muscle group levels</span><div class="grid2" style="gap:6px 24px">${GROUPS.map(
    (k) => {
      const L = lvl(g[k] || 0);
      return `<div style="padding:6px 0"><div class="row" style="border:0;padding:0 0 4px"><strong>${k}</strong><span class="meta">Lv ${L.n} · ${title(L.n)}</span></div>${bar((L.cur / L.span) * 100, k + " level progress")}</div>`;
    },
  ).join("")}</div></div>`;
}
let S = [],
  sdate = today(),
  editing = null,
  flash = null,
  lq = "",
  grp = "",
  hq = "",
  open = null,
  pex = null,
  pdel = null;

const PAGE = document.body.dataset.page;
function render() {
  stopDemo();
  ({ home, dashboard, log, history: historyPage, exercises })[PAGE]();
}
const emptyBlock = (t) =>
  `<div class="empty"><p>${t}</p><a href="log.html"><button>Log a workout</button></a> <button class="ghost" onclick="sample()">Load sample data</button></div>`;

function home() {
  $("#app").innerHTML =
    `<div class="panel hero"><h1>Build. Track. Progress.</h1><p>Log every exercise, weight, set and rep in one place, then watch your lifts climb.</p>
  <a href="log.html"><button>Log workout</button></a> <a href="app.html"><button class="ghost">View dashboard</button></a></div>
  <div class="grid3"><div class="stat"><small>Workout days</small><strong>${new Set(W.map((w) => w.date)).size}</strong></div>
  <div class="stat"><small>Entries logged</small><strong>${W.length}</strong></div>
  <div class="stat"><small>Exercises in library</small><strong>${EX.length}</strong></div>
  <div class="stat"><small>Level</small><strong>${lvl(xpCalc().tot).n}</strong></div></div>
  <div class="grid3">${[
    ["1. Log", "Pick an exercise, then enter weight, sets and reps."],
    [
      "2. Track",
      "Review every session in History, and edit or delete mistakes.",
    ],
    [
      "3. Level up",
      "Earn XP for sets, volume and personal records. Watch your lifts climb.",
    ],
  ]
    .map(
      ([t, d]) =>
        `<div class="panel" style="margin:0"><span class="label">${t}</span><p class="meta" style="margin:0">${d}</p></div>`,
    )
    .join("")}</div>
  <p class="center meta">Your data stays in this browser. Nothing is uploaded.</p>`;
}

function dashboard() {
  let h = `<h1>Dashboard</h1><p class="sub">Your training at a glance.</p>`;
  if (!W.length) {
    $("#app").innerHTML =
      h +
      `<div class="panel">${emptyBlock("No workouts yet. Log your first set to see your stats here.")}</div>`;
    return;
  }
  const pr = {};
  W.forEach((w) => {
    if (!pr[w.exId] || w.weight > pr[w.exId]) pr[w.exId] = w.weight;
  });
  const recent = [...W]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
    .slice(0, 8);
  h +=
    levelCard() +
    `<div class="grid3"><div class="stat"><small>Total workouts</small><strong>${new Set(W.map((w) => w.date)).size}</strong></div>
  <div class="stat"><small>Total volume</small><strong>${fmtN(W.reduce((s, w) => s + vol(w), 0))} kg</strong></div>
  <div class="stat"><small>Personal records</small><strong>${Object.keys(pr).length}</strong></div></div>
  ${groupLv()}<div class="panel"><span class="label">Personal bests</span><div>${Object.entries(
    pr,
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(
      ([i, v]) =>
        `<div class="row"><span>${esc(ex(+i).name)}</span><strong>${v} kg</strong></div>`,
    )
    .join("")}</div></div>
  <div class="panel"><span class="label">Recent workouts</span><div class="tw"><table><thead><tr><th>Date</th><th>Exercise</th><th>Sets × Reps</th><th>Weight</th></tr></thead><tbody>${recent.map((w) => `<tr><td>${fmtD(w.date)}</td><td>${esc(ex(w.exId).name)}</td><td>${w.sets} × ${w.reps}</td><td>${w.weight} kg</td></tr>`).join("")}</tbody></table></div></div>`;
  $("#app").innerHTML = h + progressHTML();
  bindProgress();
}

function log() {
  $("#app").innerHTML =
    `<h1>${editing != null ? "Edit Workout" : "Log Workout"}</h1><p class="sub">Build a session, review the summary, then save.</p>
  ${flash ? `<div class="msg ${flash.t}" role="alert">${esc(flash.m)}</div>` : ""}
  <div class="panel"><label for="f-date">Workout date</label><input id="f-date" type="date" value="${sdate}" style="max-width:220px"></div>
  <div class="panel"><span class="label">Add exercise</span>
  <input id="f-q" type="search" placeholder="Search exercises…" aria-label="Search exercises" value="${esc(lq)}">
  <div class="form"><div style="grid-column:1/-1"><label for="f-ex">Exercise</label><select id="f-ex"></select></div>
  <div><label for="f-wt">Weight (kg)</label><input id="f-wt" type="number" step="0.5" min="0" inputmode="decimal"></div>
  <div><label for="f-sets">Sets</label><input id="f-sets" type="number" step="1" min="1" inputmode="numeric"></div>
  <div><label for="f-reps">Reps</label><input id="f-reps" type="number" step="1" min="1" inputmode="numeric"></div>
  <div><button onclick="addS()">${editing != null ? "Replace entry" : "Add to session"}</button></div></div></div>
  <div class="panel"><span class="label">Session summary</span>${S.length ? S.map((s, i) => `<div class="row"><div><strong>${esc(ex(s.exId).name)}</strong><div class="meta">${s.weight} kg × ${s.sets} sets × ${s.reps} reps · ${fmtN(vol(s))} kg volume</div></div><button class="ghost sm del" onclick="S.splice(${i},1);log()">Remove</button></div>`).join("") + `<div class="row"><span class="meta">Session volume</span><strong>${fmtN(S.reduce((a, s) => a + vol(s), 0))} kg</strong></div>` : `<div class="meta">No exercises added yet.</div>`}</div>
  <div class="center"><button onclick="saveW()">Save workout</button>${editing != null ? ` <button class="ghost" onclick="cancelEdit()">Cancel</button>` : ""}</div>`;
  flash = null;
  fillSel();
  $("#f-q").oninput = (e) => {
    lq = e.target.value;
    fillSel();
  };
  $("#f-date").onchange = (e) => {
    sdate = e.target.value;
  };
}
function fillSel() {
  const cur = $("#f-ex").value,
    l = EX.filter((e) => has(e.name, lq));
  $("#f-ex").innerHTML = l.length
    ? `<option value="">Select…</option>` +
      l
        .map(
          (e) =>
            `<option value="${e.id}" ${String(e.id) === cur ? "selected" : ""}>${esc(e.name)} (${e.group})</option>`,
        )
        .join("")
    : `<option value="">No matching exercises</option>`;
}
function addS() {
  const exId = $("#f-ex").value,
    weight = parseFloat($("#f-wt").value),
    sets = Number($("#f-sets").value),
    reps = Number($("#f-reps").value),
    err = [];
  if (exId === "") err.push("select an exercise");
  if (isNaN(weight) || weight < 0 || weight > 1000)
    err.push("enter a weight between 0 and 1000 kg");
  if (!Number.isInteger(sets) || sets < 1 || sets > 20)
    err.push("enter sets as a whole number from 1 to 20");
  if (!Number.isInteger(reps) || reps < 1 || reps > 100)
    err.push("enter reps as a whole number from 1 to 100");
  if (err.length) {
    flash = { t: "err", m: "Please " + err.join(", ") + "." };
    return log();
  }
  const e = { exId: Number(exId), weight, sets, reps };
  if (editing != null) S = [e];
  else S.push(e);
  log();
}
function saveW() {
  sdate = $("#f-date").value;
  if (!sdate) {
    flash = { t: "err", m: "Please choose a workout date." };
    return log();
  }
  if (!S.length) {
    flash = {
      t: "err",
      m: "Add at least one exercise to the session before saving.",
    };
    return log();
  }
  if (editing != null) {
    Object.assign(
      W.find((x) => x.id === editing),
      S[0],
      { date: sdate },
    );
    editing = null;
    history.replaceState(null, "", "log.html");
    flash = { t: "ok", m: "Workout updated." };
  } else {
    const before = lvl(xpCalc().tot).n;
    S.forEach((s, i) =>
      W.push({
        id: Date.now() + i + Math.floor(Math.random() * 1e5),
        date: sdate,
        ...s,
      }),
    );
    const after = lvl(xpCalc().tot).n;
    flash = {
      t: "ok",
      m:
        after > before
          ? `Workout saved. LEVEL UP! You are now Level ${after} – ${title(after)}.`
          : "Workout saved.",
    };
  }
  S = [];
  save();
  log();
}
function cancelEdit() {
  location.href = "history.html";
}

function historyPage() {
  let h = `<h1>History</h1><p class="sub">Every workout you’ve logged.</p>`;
  if (!W.length) {
    $("#app").innerHTML =
      h +
      `<div class="panel">${emptyBlock("Nothing here yet. Your logged workouts will appear here.")}</div>`;
    return;
  }
  $("#app").innerHTML =
    h +
    `<input id="hq" type="search" placeholder="Search history…" aria-label="Search history" value="${esc(hq)}"><div id="hl" style="margin-top:14px"></div>`;
  $("#hq").oninput = (e) => {
    hq = e.target.value;
    hlist();
  };
  hlist();
}
function hlist() {
  const by = {};
  W.filter((w) => has(ex(w.exId).name, hq)).forEach((w) =>
    (by[w.date] = by[w.date] || []).push(w),
  );
  const ds = Object.keys(by).sort().reverse();
  $("#hl").innerHTML = ds.length
    ? `<div class="grid2">${ds
        .map(
          (d) =>
            `<div class="panel" style="margin:0"><span class="label">${fmtD(d)}</span>${by[
              d
            ]
              .map(
                (
                  w,
                ) => `<div class="row"><div><strong>${esc(ex(w.exId).name)}</strong><div class="meta">${w.weight} kg × ${w.sets} × ${w.reps} · ${fmtN(vol(w))} kg</div></div>
  <div class="acts"><button class="ghost sm" onclick="edit(${w.id})">Edit</button><button class="ghost sm del" onclick="del(${w.id})">${pdel === w.id ? "Confirm?" : "Delete"}</button></div></div>`,
              )
              .join("")}</div>`,
        )
        .join("")}</div>`
    : `<div class="empty"><p>No workouts match your search.</p></div>`;
}
function edit(id) {
  location.href = "log.html?edit=" + id;
}
function del(id) {
  if (pdel !== id) {
    pdel = id;
    return hlist();
  }
  W = W.filter((w) => w.id !== id);
  pdel = null;
  save();
  render();
}
function sample() {
  const plan = [
      [0, 60, 3, 8],
      [7, 80, 4, 6],
      [11, 35, 3, 8],
      [3, 100, 1, 5],
    ],
    now = new Date();
  for (let wk = 0; wk < 6; wk++)
    plan.forEach(([e, w, s, r], i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (5 - wk) * 7 - i * 2);
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      W.push({
        id: Date.now() + wk * 10 + i + Math.floor(Math.random() * 1e5),
        date: d.toISOString().slice(0, 10),
        exId: e,
        weight: w + wk * 2.5,
        sets: s,
        reps: r,
      });
    });
  save();
  render();
}

function exercises() {
  $("#app").innerHTML =
    `<h1>Exercises</h1><p class="sub">Search by name or filter by muscle group.</p>
  <input id="q" type="search" placeholder="Search exercises…" aria-label="Search exercises" value="${esc(q_())}">
  <div class="cats"><button class="ghost sm ${grp ? "" : "on"}" onclick="setG('')">All categories</button>${GROUPS.map((g) => `<button class="ghost sm ${g === grp ? "on" : ""}" onclick="setG('${g}')">${g}</button>`).join("")}</div><div id="el"></div>`;
  $("#q").oninput = (e) => {
    eq = e.target.value;
    exlist();
  };
  exlist();
}
let eq = "";
const q_ = () => eq;
const setG = (g) => {
  grp = g;
  exercises();
};
function exlist() {
  const gs = GROUPS.filter(
    (g) =>
      (!grp || g === grp) && EX.some((e) => e.group === g && has(e.name, eq)),
  );
  $("#el").innerHTML = gs.length
    ? `<div class="grid2">${gs
        .map(
          (g) =>
            `<div class="panel" style="margin:0"><span class="label">${g}</span>${EX.filter(
              (e) => e.group === g && has(e.name, eq),
            )
              .map(
                (
                  e,
                ) => `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="row" style="border:0;padding:0 0 6px"><strong>${esc(e.name)}</strong></div>
  <button class="ghost sm" style="width:100%" onclick="tg(${e.id})">${open === e.id ? "Hide guide" : "View guide & form details"}</button>${open === e.id ? demoHTML(e) : ""}</div>`,
              )
              .join("")}</div>`,
        )
        .join("")}</div>`
    : `<div class="empty"><p>No exercises match your search.</p></div>`;
  open != null ? startDemo(open) : stopDemo();
}
function tg(id) {
  open = open === id ? null : id;
  exlist();
}

/* ---- Animated workout demo with muscle highlights ---- */
const LB = {
  chest: "Chest",
  delts: "Shoulders",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Forearms",
  back: "Back & lats",
  core: "Core",
  quads: "Quads",
  hams: "Hamstrings",
  glutes: "Glutes",
  calves: "Calves",
};
const S_ = (a, e, h, k, tz = 1, ls = 1) => [a, e, a, e, h, k, h, k, tz, ls, 0];
const FL = (br, w1, w2) => [
  w1 - br,
  w2 - w1,
  br - w1,
  w1 - w2,
  0,
  0,
  0,
  0,
  1,
  1,
  br,
];
const D = (m, e, A, B, p, s = []) => ({ m, e, A, B, p, s });
const R = (t, h, s, u, f, h2 = h, s2 = s) => [t, h, s, u, f, h2, s2];
const Sd = (m, e, d, A, B, p, s = [], x = {}) => ({
  v: "side",
  m,
  e,
  d,
  A,
  B,
  p,
  s,
  ...x,
});
const DM = [
  Sd(
    "lie",
    "plate",
    "bench",
    R(90, -70, 999, -15, 180),
    R(90, -70, 999, 180, 180),
    ["chest"],
    ["delts", "triceps"],
  ),
  Sd(
    "stand",
    "plate",
    "incline",
    R(-40, 80, 5, -20, 130),
    R(-40, 80, 5, 130, 130),
    ["chest"],
    ["delts", "triceps"],
  ),
  Sd(
    "prone",
    "",
    "",
    R(0, 0, 0, 0, 0),
    R(0, 0, 0, -60, 66),
    ["chest"],
    ["triceps", "delts", "core"],
    { fx: 205 },
  ),
  Sd(
    "stand",
    "plate",
    "",
    R(60, 80, -15, -20, -20),
    R(0, 2, 0, 2, 2),
    ["back", "glutes", "hams"],
    ["core", "forearms", "quads"],
  ),
  D(
    "hang",
    "",
    S_(172, 0, 3, 0),
    S_(78, 98, 3, 0),
    ["back"],
    ["biceps", "forearms", "core"],
  ),
  Sd(
    "stand",
    "plate",
    "",
    R(65, 15, -10, -25, -25),
    R(65, 15, -10, -80, -10),
    ["back"],
    ["biceps", "delts", "forearms"],
  ),
  D(
    "stand",
    "bar",
    S_(162, 8, 6, 0),
    S_(58, 100, 6, 0),
    ["back"],
    ["biceps", "forearms"],
  ),
  Sd(
    "stand",
    "trap",
    "",
    R(0, 0, 0, -35, 160),
    R(25, 90, -45, -35, 160),
    ["quads", "glutes"],
    ["hams", "core", "calves"],
  ),
  Sd(
    "stand",
    "plate",
    "",
    R(0, 2, 0, 2, 2),
    R(65, 25, -8, -35, -35),
    ["hams", "glutes"],
    ["back", "core", "forearms"],
  ),
  Sd(
    "free",
    "",
    "press",
    R(-55, 125, 60, 30, 100),
    R(-55, 100, 95, 30, 100),
    ["quads"],
    ["glutes", "hams", "calves"],
  ),
  Sd(
    "stand",
    "",
    "",
    R(0, 0, 0, 0, 0, 0, 0),
    R(0, 85, -5, 0, 0, -15, -95),
    ["quads", "glutes"],
    ["hams", "calves", "core"],
  ),
  Sd(
    "stand",
    "plate",
    "",
    R(0, 0, 0, 30, 180),
    R(0, 0, 0, 180, 180),
    ["delts"],
    ["triceps", "chest", "core"],
  ),
  D("stand", "db", S_(6, -8, 6, 0), S_(88, -6, 6, 0), ["delts"]),
  D(
    "stand",
    "",
    S_(30, 0, 6, 0),
    S_(100, 100, 6, 0),
    ["delts", "back"],
    ["biceps"],
  ),
  Sd(
    "stand",
    "plate",
    "",
    R(0, 0, 0, 0, 0),
    R(0, 0, 0, 10, 155),
    ["biceps"],
    ["forearms"],
  ),
  Sd("stand", "cable", "", R(8, 0, 0, 5, 85), R(8, 0, 0, 5, 5), ["triceps"]),
  Sd("stand", "db", "", R(0, 0, 0, 0, 0), R(0, 0, 0, 10, 150), [
    "biceps",
    "forearms",
  ]),
  Sd(
    "prone",
    "",
    "",
    R(0, 0, 0, 0, 90),
    R(0, 0, 0, 0, 86),
    ["core"],
    ["delts", "glutes"],
  ),
  D(
    "hang",
    "",
    S_(172, 0, 3, 0),
    S_(172, 0, 3, 0, 1, 0.5),
    ["core"],
    ["forearms", "quads"],
  ),
  Sd("stand", "cable", "", R(5, 0, -90, 60, -142), R(55, 0, -90, 115, -87), [
    "core",
  ]),
];

const G = 316,
  CX = 120,
  TL0 = 86,
  SH = 36,
  HP = 13,
  UA = 42,
  FA = 40,
  TH = 62,
  SN = 60,
  BAR = 24,
  NS = "http://www.w3.org/2000/svg";
let demo = null;
const lab = (a) => a.map((k) => LB[k]).join(", ");
function demoHTML(e) {
  const P = DM[e.id];
  return `<div class="dwrap"><div id="dm"></div><div class="dleg"><div><span class="dot p"></span>Primary: ${lab(P.p)}</div>${P.s.length ? `<div><span class="dot s"></span>Secondary: ${lab(P.s)}</div>` : ""}</div>
  <div>${P.v === "side" ? "" : `<button class="ghost sm" onclick="flipV()">Flip view</button> `}<button class="ghost sm" id="pp" onclick="togP()">Pause</button></div></div><ol class="guide">${e.steps.map((s) => `<li>${s}</li>`).join("")}</ol>`;
}
function stopDemo() {
  if (demo) {
    cancelAnimationFrame(demo.raf);
    demo = null;
  }
}
function fk(px, py, a1, a2, l1, l2, s) {
  const t1 = (s * a1 * Math.PI) / 180,
    t2 = t1 + (s * a2 * Math.PI) / 180,
    ex = px - l1 * Math.sin(t1),
    ey = py + l1 * Math.cos(t1);
  return [ex, ey, ex - l2 * Math.sin(t2), ey + l2 * Math.cos(t2)];
}
const SL = (n, x1, y1, x2, y2, a = 0, b = 1) => {
  n.setAttribute("x1", x1 + (x2 - x1) * a);
  n.setAttribute("y1", y1 + (y2 - y1) * a);
  n.setAttribute("x2", x1 + (x2 - x1) * b);
  n.setAttribute("y2", y1 + (y2 - y1) * b);
};
function build(host, P) {
  host.innerHTML = `<svg viewBox="-12 0 264 330" role="img" aria-label="Animated demonstration with targeted muscles highlighted"><defs><radialGradient id="dg" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#0f4a4a"/><stop offset="1" stop-color="#040b0b"/></radialGradient></defs><rect x="-12" width="264" height="330" rx="12" fill="url(#dg)"/><line x1="-2" x2="242" y1="${G + 2}" y2="${G + 2}" stroke="#2c6b68" stroke-width="2"/>${P.m === "hang" ? `<line x1="40" x2="200" y1="${BAR}" y2="${BAR}" stroke="#ddd" stroke-width="5" stroke-linecap="round"/>` : ""}<text id="dv" x="0" y="20" fill="#7ff" font-size="11" font-weight="700"></text><g id="bd"></g></svg>`;
  const b = host.querySelector("#bd"),
    r = {
      bd: b,
      ua: [],
      fa: [],
      ds: [],
      th: [],
      sn: [],
      ub: [],
      fb: [],
      dm: [],
      tb: [],
      sb: [],
    };
  const mk = (t, a) => {
    const n = document.createElementNS(NS, t);
    for (const k in a) n.setAttribute(k, a[k]);
    b.appendChild(n);
    return n;
  };
  const lb = (w, c, f, g) => {
    const a = { "stroke-width": w, "stroke-linecap": "round", class: c };
    if (f !== undefined) {
      a["data-f"] = f;
      a["data-b"] = g;
    }
    return mk("line", a);
  };
  const mp = (f, g) => ({
    class: "m",
    "stroke-width": 3,
    "stroke-linejoin": "round",
    "data-f": f,
    "data-b": g,
  });
  [0, 1].forEach((i) => {
    r.th[i] = lb(20, "bs");
    r.sn[i] = lb(15, "bs");
  });
  r.pv = mk("ellipse", { rx: 20, ry: 11, class: "bs" });
  r.to = mk("path", {
    class: "bs",
    "stroke-width": 10,
    "stroke-linejoin": "round",
  });
  r.nk = lb(9, "bs");
  r.hd = mk("circle", { r: 13, class: "bs" });
  [0, 1].forEach((i) => {
    r.ua[i] = lb(14, "bs");
    r.fa[i] = lb(11, "bs");
    r.ds[i] = mk("circle", { r: 11, class: "bs" });
  });
  r.ch = mk("path", mp("chest", "back"));
  r.co = mk("path", mp("core", "core"));
  r.pg = mk("ellipse", {
    rx: 17,
    ry: 8,
    class: "m",
    "data-f": "",
    "data-b": "glutes",
  });
  [0, 1].forEach((i) => {
    r.dm[i] = mk("circle", {
      r: 9,
      class: "m",
      "data-f": "delts",
      "data-b": "delts",
    });
    r.ub[i] = lb(10, "m", "biceps", "triceps");
    r.fb[i] = lb(8, "m", "forearms", "forearms");
    r.tb[i] = lb(14, "m", "quads", "hams");
    r.sb[i] = lb(10, "m", "calves", "calves");
  });
  r.el = [lb(4, "eq"), lb(4, "eq")];
  r.ec = [0, 1, 2, 3].map(() => mk("circle", { r: 6, class: "eq" }));
  r.svg = host.firstChild;
  return r;
}
function setView() {
  const { r, P, view } = demo;
  r.svg.querySelectorAll("[data-f],[data-n]").forEach((n) => {
    const k =
      P.v === "side"
        ? n.dataset.n
        : view === "front"
          ? n.dataset.f
          : n.dataset.b;
    n.setAttribute(
      "class",
      "m " + (k && P.p.includes(k) ? "mp" : k && P.s.includes(k) ? "ms" : ""),
    );
  });
  r.svg.querySelector("#dv").textContent =
    view === "side"
      ? "SIDE VIEW"
      : view === "front"
        ? "FRONT VIEW"
        : "BACK VIEW";
}
function frame(r, P, t) {
  const [la, le, ra, re, lh, lk, rh, rk, tz, ls, br] = P.A.map(
    (a, i) => a + (P.B[i] - a) * t,
  );
  const hy = G - TH - SN,
    TL = TL0 * tz,
    sy = hy - TL,
    rad = (br * Math.PI) / 180;
  const A = [
    fk(CX - SH, sy, la, le, UA, FA, 1),
    fk(CX + SH, sy, ra, re, UA, FA, -1),
  ];
  const L = [
    fk(CX - HP, hy, lh, -lk, TH * ls, SN * ls, 1),
    fk(CX + HP, hy, rh, -rk, TH * ls, SN * ls, -1),
  ];
  let ty;
  if (P.m === "stand") ty = G - Math.max(L[0][3], L[1][3]);
  else if (P.m === "hang") ty = BAR - (A[0][3] + A[1][3]) / 2;
  else
    ty =
      G -
      4 -
      A.reduce(
        (s, a) =>
          s + G + (a[2] - CX) * Math.sin(rad) + (a[3] - G) * Math.cos(rad),
        0,
      ) /
        2;
  if (P.m === "floor") {
    const k = 0.8,
      wy = G - 4 - ty;
    r.bd.setAttribute(
      "transform",
      `translate(${22 - k * CX} ${G - 4 - k * wy}) scale(${k}) rotate(${br} ${CX} ${G})`,
    );
  } else
    r.bd.setAttribute(
      "transform",
      `translate(0 ${ty}) rotate(${br} ${CX} ${G})`,
    );
  const T = r.to,
    P4 = (x1, y1, x2, y2, x3, y3, x4, y4) =>
      `M${x1},${y1}L${x2},${y2}L${x3},${y3}L${x4},${y4}Z`;
  T.setAttribute("d", P4(CX - 34, sy, CX + 34, sy, CX + 17, hy, CX - 17, hy));
  r.ch.setAttribute(
    "d",
    P4(
      CX - 29,
      sy + 5,
      CX + 29,
      sy + 5,
      CX + 25,
      sy + 0.46 * TL,
      CX - 25,
      sy + 0.46 * TL,
    ),
  );
  r.co.setAttribute(
    "d",
    P4(
      CX - 12,
      sy + 0.54 * TL,
      CX + 12,
      sy + 0.54 * TL,
      CX + 10,
      hy - 3,
      CX - 10,
      hy - 3,
    ),
  );
  for (const n of [r.pv, r.pg]) {
    n.setAttribute("cx", CX);
    n.setAttribute("cy", hy + 3);
  }
  r.hd.setAttribute("cx", CX);
  r.hd.setAttribute("cy", sy - 19);
  SL(r.nk, CX, sy - 8, CX, sy + 2);
  [0, 1].forEach((i) => {
    const x = i ? CX + SH : CX - SH,
      [ex, ey, hx, hy2] = A[i];
    SL(r.ua[i], x, sy, ex, ey);
    SL(r.fa[i], ex, ey, hx, hy2);
    SL(r.ub[i], x, sy, ex, ey, 0.15, 0.85);
    SL(r.fb[i], ex, ey, hx, hy2, 0.12, 0.85);
    for (const n of [r.ds[i], r.dm[i]]) {
      n.setAttribute("cx", x);
      n.setAttribute("cy", sy + 2);
    }
    const hx2 = i ? CX + HP : CX - HP,
      [kx, ky, fx, fy] = L[i];
    SL(r.th[i], hx2, hy, kx, ky);
    SL(r.sn[i], kx, ky, fx, fy);
    SL(r.tb[i], hx2, hy, kx, ky, 0.1, 0.9);
    SL(r.sb[i], kx, ky, fx, fy, 0.15, 0.85);
  });
  const hs = [A[0].slice(2), A[1].slice(2)];
  let ln = [],
    cs = [];
  if (P.e === "bar" && P.m !== "hang") {
    ln = [[hs[0][0] - 16, hs[0][1], hs[1][0] + 16, hs[1][1]]];
    cs = [
      [hs[0][0] - 16, hs[0][1]],
      [hs[1][0] + 16, hs[1][1]],
    ];
  } else if (P.e === "db") {
    ln = hs.map((q) => [q[0] - 9, q[1], q[0] + 9, q[1]]);
    cs = hs.flatMap((q) => [
      [q[0] - 9, q[1]],
      [q[0] + 9, q[1]],
    ]);
  }
  r.el.forEach((n, i) => {
    const d = ln[i];
    n.style.display = d ? "" : "none";
    if (d) SL(n, ...d);
  });
  r.ec.forEach((n, i) => {
    const d = cs[i];
    n.style.display = d ? "" : "none";
    if (d) {
      n.setAttribute("cx", d[0]);
      n.setAttribute("cy", d[1]);
    }
  });
}
const D2 = Math.PI / 180,
  V = (o, l, a) => [o[0] + l * Math.sin(a * D2), o[1] + l * Math.cos(a * D2)];
const OS = (n, p, q, a, b, m, o) => {
  n.setAttribute("x1", p[0] + (q[0] - p[0]) * a + m[0] * o);
  n.setAttribute("y1", p[1] + (q[1] - p[1]) * a + m[1] * o);
  n.setAttribute("x2", p[0] + (q[0] - p[0]) * b + m[0] * o);
  n.setAttribute("y2", p[1] + (q[1] - p[1]) * b + m[1] * o);
};
const NM = (a) => [Math.cos(a * D2), -Math.sin(a * D2)],
  PS = (n, p, r) => {
    n.setAttribute("cx", p[0]);
    n.setAttribute("cy", p[1]);
    n.setAttribute("r", r);
    n.style.display = "";
  };
function buildS(host, P) {
  host.innerHTML = `<svg viewBox="-12 0 264 330" role="img" aria-label="Side-view demonstration with targeted muscles highlighted"><defs><radialGradient id="dg" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#0f4a4a"/><stop offset="1" stop-color="#040b0b"/></radialGradient></defs><rect x="-12" width="264" height="330" rx="12" fill="url(#dg)"/><line x1="-2" x2="242" y1="${G + 2}" y2="${G + 2}" stroke="#2c6b68" stroke-width="2"/><text id="dv" x="0" y="20" fill="#7ff" font-size="11" font-weight="700"></text><g id="bd"></g></svg>`;
  const b = host.querySelector("#bd"),
    r = { bd: b, svg: host.firstChild };
  const mk = (t, a) => {
    const n = document.createElementNS(NS, t);
    for (const k in a) n.setAttribute(k, a[k]);
    b.appendChild(n);
    return n;
  };
  const lb = (w, c, n) => {
    const e = mk("line", {
      "stroke-width": w,
      "stroke-linecap": "round",
      class: c,
    });
    if (n) e.dataset.n = n;
    return e;
  };
  const ci = (rad, c, n) => {
    const e = mk("circle", { r: rad, class: c });
    if (n) e.dataset.n = n;
    return e;
  };
  r.d1 = lb(7, "dc");
  r.d2 = lb(7, "dc");
  r.t2 = lb(19, "bs fr");
  r.s2 = lb(14, "bs fr");
  r.f2 = lb(8, "bs fr");
  r.t1 = lb(20, "bs");
  r.s1 = lb(15, "bs");
  r.f1 = lb(8, "bs");
  r.to = lb(32, "bs");
  r.nk = lb(9, "bs");
  r.hd = ci(13, "bs");
  r.ua = lb(14, "bs");
  r.fa = lb(11, "bs");
  r.co = lb(10, "m", "core");
  r.ch = lb(11, "m", "chest");
  r.bk = lb(11, "m", "back");
  r.gl = ci(12, "m", "glutes");
  r.dl = ci(9, "m", "delts");
  r.bi = lb(6, "m", "biceps");
  r.tr = lb(6, "m", "triceps");
  r.fo = lb(8, "m", "forearms");
  r.qd = lb(9, "m", "quads");
  r.hm = lb(9, "m", "hams");
  r.cf = lb(9, "m", "calves");
  r.cb = lb(2, "eq");
  r.er = ci(11, "eq2");
  r.ec = ci(3, "eq");
  return r;
}
function frameS(r, P, t) {
  const q = P.A.map((a, i) => a + (P.B[i] - a) * t);
  let [tau, th, sh, ua, fa, th2, sh2] = q;
  if (P.m === "prone") {
    const W = V(V([0, 0], UA, ua), FA, fa),
      al = Math.asin(Math.min(1, W[1] / (TL0 + TH + SN))) / D2;
    tau = 90 - al;
    th = th2 = sh = sh2 = al - 90;
  }
  const H = [0, 0],
    S = V(H, TL0, 180 - tau),
    E = V(S, UA, ua),
    Wr = V(E, FA, fa),
    hd = V(S, 22, 180 - tau * 0.9);
  const leg = (a, b) => {
    const K = V(H, TH, a);
    if (b > 900)
      b = -Math.acos(Math.max(-1, Math.min(1, (70 - K[1]) / SN))) / D2;
    return [K, V(K, SN, b)];
  };
  const [K1, F1] = leg(th, sh),
    [K2, F2] = leg(th2, sh2);
  let ox, oy;
  if (P.m === "lie") {
    ox = 110;
    oy = G - 70;
  } else if (P.m === "free") {
    ox = 60;
    oy = G - 50;
  } else {
    oy = G - Math.max(F1[1], F2[1]);
    ox = P.m === "prone" ? (P.fx ? P.fx - Wr[0] : -4 - F1[0]) : 100 - F1[0];
  }
  const xs = [H, S, hd, E, Wr, K1, F1, K2, F2]
    .map((p) => p[0])
    .concat(F1[0] + 13, F2[0] + 13);
  ox = Math.max(Math.min(ox, 236 - Math.max(...xs)), 14 - Math.min(...xs));
  r.bd.setAttribute("transform", `translate(${ox} ${oy})`);
  const nT = [Math.cos(tau * D2), Math.sin(tau * D2)],
    nb = [-nT[0], -nT[1]],
    u = [Math.sin(tau * D2), -Math.cos(tau * D2)],
    gl = G - oy;
  SL(r.t2, H[0], H[1], K2[0], K2[1]);
  SL(r.s2, K2[0], K2[1], F2[0], F2[1]);
  SL(r.f2, F2[0], F2[1], F2[0] + 13, F2[1]);
  SL(r.t1, H[0], H[1], K1[0], K1[1]);
  SL(r.s1, K1[0], K1[1], F1[0], F1[1]);
  SL(r.f1, F1[0], F1[1], F1[0] + 13, F1[1]);
  SL(r.to, 0, 0, S[0], S[1]);
  SL(r.nk, S[0], S[1], hd[0], hd[1]);
  PS(r.hd, hd, 13);
  SL(r.ua, S[0], S[1], E[0], E[1]);
  SL(r.fa, E[0], E[1], Wr[0], Wr[1]);
  OS(r.ch, H, S, 0.58, 0.95, nT, 9);
  OS(r.bk, H, S, 0.4, 0.95, nb, 9);
  OS(r.co, H, S, 0.1, 0.5, nT, 6);
  PS(r.gl, [nb[0] * 9, nb[1] * 9], 12);
  PS(r.dl, S, 9);
  OS(r.bi, S, E, 0.15, 0.85, NM(ua), 5);
  OS(r.tr, S, E, 0.15, 0.85, NM(ua), -5);
  OS(r.fo, E, Wr, 0.12, 0.88, NM(fa), 0);
  OS(r.qd, H, K1, 0.1, 0.9, NM(th), 7);
  OS(r.hm, H, K1, 0.1, 0.9, NM(th), -7);
  OS(
    r.cf,
    K1,
    F1,
    0.15,
    0.7,
    NM(Math.atan2(F1[0] - K1[0], F1[1] - K1[1]) / D2),
    -6,
  );
  [r.d1, r.d2, r.er, r.ec, r.cb].forEach((n) => (n.style.display = "none"));
  if (P.d === "bench") {
    r.d1.style.display = r.d2.style.display = "";
    SL(r.d1, -25, 17, S[0] + 45, 17);
    SL(r.d2, S[0] + 30, 17, S[0] + 30, gl);
  } else if (P.d) {
    const a = 20;
    r.d1.style.display = r.d2.style.display = "";
    SL(
      r.d1,
      nb[0] * a,
      nb[1] * a,
      S[0] + nb[0] * a + u[0] * 24,
      S[1] + nb[1] * a + u[1] * 24,
    );
    SL(r.d2, -20, 19, 50, 19);
  }
  if (P.e === "plate") {
    PS(r.er, Wr, 11);
    PS(r.ec, Wr, 3);
  } else if (P.e === "trap")
    PS(r.er, [S[0] + nb[0] * 10, S[1] + nb[1] * 10], 9);
  else if (P.e === "db") PS(r.er, Wr, 6);
  else if (P.e === "cable") {
    PS(r.er, Wr, 4);
    r.cb.style.display = "";
    SL(r.cb, Wr[0], Wr[1], Wr[0] + 10, 14 - oy);
  }
}
function loop(now) {
  if (!demo) return;
  if (!demo.paused) demo.t += now - demo.last;
  demo.last = now;
  (demo.P.v === "side" ? frameS : frame)(
    demo.r,
    demo.P,
    0.5 - 0.5 * Math.cos((demo.t / 2600) * 2 * Math.PI),
  );
  demo.raf = requestAnimationFrame(loop);
}
function startDemo(id) {
  stopDemo();
  const host = document.getElementById("dm");
  if (!host) return;
  const P = DM[id],
    bk = ["back", "hams", "glutes", "triceps"];
  demo = {
    r: (P.v === "side" ? buildS : build)(host, P),
    P,
    view:
      P.v === "side"
        ? "side"
        : P.p.filter((k) => bk.includes(k)).length > P.p.length / 2
          ? "back"
          : "front",
    t: 0,
    last: performance.now(),
    paused: matchMedia("(prefers-reduced-motion:reduce)").matches,
    raf: 0,
  };
  document.getElementById("pp").textContent = demo.paused ? "Play" : "Pause";
  setView();
  loop(performance.now());
}
function flipV() {
  if (!demo) return;
  demo.view = demo.view === "front" ? "back" : "front";
  setView();
}
function togP() {
  if (!demo) return;
  demo.paused = !demo.paused;
  document.getElementById("pp").textContent = demo.paused ? "Play" : "Pause";
}

function progressHTML() {
  const ids = [...new Set(W.map((w) => w.exId))];
  if (pex == null || !ids.includes(pex)) pex = ids[0];
  const by = {};
  W.filter((w) => w.exId === pex).forEach((w) => {
    by[w.date] = Math.max(by[w.date] || 0, w.weight);
  });
  const pts = Object.entries(by).sort((a, b) => a[0].localeCompare(b[0]));
  return `<div class="panel" id="progress"><span class="label">Progress chart</span><label for="pe">Exercise</label><select id="pe" style="max-width:320px">${ids.map((i) => `<option value="${i}" ${i === pex ? "selected" : ""}>${esc(ex(i).name)}</option>`).join("")}</select>
  <h2 style="margin:14px 0 6px">Top weight per session (kg)</h2><div class="chart">${chart(pts)}</div></div>`;
}
function bindProgress() {
  const s = $("#pe");
  if (s)
    s.onchange = (e) => {
      pex = Number(e.target.value);
      dashboard();
      $("#pe").focus();
    };
}
function chart(pts) {
  const Wd = 640,
    H = 280,
    L = 44,
    R = 16,
    T = 16,
    B = 36;
  if (pts.length < 2)
    return `<div class="empty"><p>Log this exercise on at least two different days to see a trend. Latest: ${pts[0][1]} kg.</p></div>`;
  const ys = pts.map((p) => p[1]),
    lo = Math.min(...ys),
    hi = Math.max(...ys),
    pad = (hi - lo || hi || 1) * 0.15,
    a = Math.max(0, lo - pad),
    b = hi + pad;
  const x = (i) => L + (i * (Wd - L - R)) / (pts.length - 1),
    y = (v) => T + (1 - (v - a) / (b - a)) * (H - T - B);
  let s = `<svg class="c" viewBox="0 0 ${Wd} ${H}" role="img" aria-label="Line chart of top weight per session">`;
  for (let i = 0; i <= 4; i++) {
    const v = a + ((b - a) * i) / 4,
      yy = y(v);
    s += `<line x1="${L}" x2="${Wd - R}" y1="${yy}" y2="${yy}" stroke="var(--line)"/><text x="${L - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${Math.round(v * 10) / 10}</text>`;
  }
  s += `<polyline fill="none" stroke="var(--cy)" stroke-width="3" stroke-linejoin="round" points="${pts.map((p, i) => x(i) + "," + y(p[1])).join(" ")}"/>`;
  const step = Math.ceil(pts.length / 6);
  pts.forEach((p, i) => {
    s += `<circle cx="${x(i)}" cy="${y(p[1])}" r="4.5" fill="var(--cy)"><title>${fmtD(p[0])}: ${p[1]} kg</title></circle>`;
    if (i % step === 0 || i === pts.length - 1)
      s += `<text x="${x(i)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="var(--muted)">${new Date(p[0] + "T00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" })}</text>`;
  });
  return s + `</svg>`;
}
/* Editing: history.html links to log.html?edit=<id>, which preloads that entry */
if (PAGE === "log") {
  const id = Number(new URLSearchParams(location.search).get("edit")),
    w = W.find((x) => x.id === id);
  if (w) {
    editing = id;
    S = [{ exId: w.exId, weight: w.weight, sets: w.sets, reps: w.reps }];
    sdate = w.date;
}
}
render();
