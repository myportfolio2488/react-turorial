const main = document.getElementById("main"), right = document.getElementById("right");
const currentDay = () => { const d = Number(location.hash.replace("#day-", "")); return LESSONS[d - 1] ? d : 0; };
const link = (l, day) => `<a class="day ${l.day === day ? "on" : ""}" href="#day-${l.day}" data-day="${l.day}"><i class="bi bi-${Store.data.done.includes(l.day) ? "check-circle-fill" : "circle"}"></i>Day ${l.day}: ${l.title}</a>`;
function sidebar(day) {
  const open = new Set([...document.querySelectorAll("#modules details[open]")].map(d => d.id));
  if (day) open.add("m" + LESSONS[day - 1].module);
  const marks = LESSONS.filter(l => Store.data.marks.includes(l.day));
  const group = (id, title, list) => `<details id="${id}" ${open.has(id) ? "open" : ""}><summary>${title}</summary>${list.map(l => link(l, day)).join("")}</details>`;
  modules.innerHTML = (marks.length ? group("bm", "Bookmarks", marks) : "") +
    MODULES.map(m => group("m" + m.id, `${m.id}. ${m.title} <small>${Store.percent(m.lessons)}%</small>`, m.lessons)).join("");
}
function dashboard() {
  const done = Store.data.done.length;
  const stats = [["Modules", MODULES.length, "grid"], ["Learning days", LESSONS.length, "calendar3"], ["Completed", done, "check2-circle"], ["Remaining", LESSONS.length - done, "hourglass-split"], ["Course progress", Store.percent(LESSONS) + "%", "graph-up"], ["Modules finished", MODULES.filter(m => Store.percent(m.lessons) === 100).length, "trophy"]];
  const next = Store.data.done.includes(Store.data.last) ? (LESSONS.find(l => l.day > Store.data.last && !Store.data.done.includes(l.day)) || LESSONS[Store.data.last - 1]).day : Store.data.last;
  const card = m => {
    const pct = Store.percent(m.lessons), go = m.lessons.find(l => !Store.data.done.includes(l.day)) || m.lessons[0];
    return `<a class="mod" href="#day-${go.day}"><small>Module ${m.id}, Days ${m.lessons[0].day} to ${m.lessons.at(-1).day}</small><strong>${m.title}</strong><div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div><small>${pct}% complete</small></a>`;
  };
  main.innerHTML = `<section class="hero"><h1>From your first web page to a deployed full stack app</h1><p>Roz ek lesson. 185 days ka clear roadmap.</p><a class="btn btn-lg" href="#day-${next}">Continue Learning: Day ${next}</a></section>
  <div class="stats">${stats.map(([k, v, i]) => `<div><i class="bi bi-${i}"></i><b>${v}</b>${k}</div>`).join("")}</div>
  <h2 class="h4 fw-bold mb-3">Your roadmap</h2><div class="mods">${MODULES.map(card).join("")}</div>`;
  right.innerHTML = "<b>Learning tip</b><p>Daily 1 lesson aur 1 practice task. Consistency sabse zaroori hai.</p>";
}
function refresh() {
  const day = currentDay(), pct = Store.percent(LESSONS) + "%";
  bar.style.width = pct; document.getElementById("pct").textContent = pct;
  sidebar(day);
  day ? renderLesson(day) : dashboard();
}
function applyTheme() { document.documentElement.dataset.bsTheme = Store.data.theme; }
theme.onclick = () => { Store.set("theme", Store.data.theme === "dark" ? "light" : "dark"); applyTheme(); };
reset.onclick = () => { if (confirm("Delete all completed lessons, bookmarks and quiz answers?")) { Store.reset(); refresh(); } };
modules.addEventListener("click", e => { if (e.target.closest(".day")) bootstrap.Offcanvas.getInstance(side)?.hide(); });
addEventListener("hashchange", () => { if (currentDay()) Store.set("last", currentDay()); refresh(); scrollTo(0, 0); });
if (currentDay()) Store.set("last", currentDay());
applyTheme(); refresh();
