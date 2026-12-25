const CONTENT = {};
function registerLesson(day, data) { CONTENT[day] = data; }
function loadLesson(day) {
  if (CONTENT[day]) return Promise.resolve(CONTENT[day]);
  return new Promise(resolve => {
    const s = document.createElement("script");
    const m = String(LESSONS[day - 1].module).padStart(2, "0");
    s.src = `lessons/module-${m}/day-${String(day).padStart(3, "0")}.js`;
    s.onload = () => resolve(CONTENT[day]);
    s.onerror = () => { s.remove(); resolve(null); };
    document.head.append(s);
  });
}
async function renderLesson(day) {
  const lesson = LESSONS[day - 1], data = await loadLesson(day);
  if (location.hash !== `#day-${day}`) return;
  const done = Store.data.done.includes(day), marked = Store.data.marks.includes(day);
  const nav = (d, label) => LESSONS[d - 1] ? `<a class="btn btn-outline-secondary" href="#day-${d}">${label}: Day ${d}</a>` : "<span></span>";
  main.innerHTML = `<p class="text-secondary mb-1">Day ${day}, ${MODULES[lesson.module - 1].title}</p><h1>${lesson.title}</h1>
  <button id="mark" class="btn btn-outline-secondary btn-sm"><i class="bi bi-bookmark${marked ? "-fill" : ""}"></i> ${marked ? "Bookmarked" : "Bookmark"}</button>
  <div class="body mt-3">${data ? `<h2>Learning objectives</h2><ul>${data.objectives.map(o => `<li>${o}</li>`).join("")}</ul>${data.html}<h2>Quiz</h2><div id="quiz"></div>` : `<div class="alert alert-info">The tutorial for this day has not been written yet. It arrives with its module's stage.</div>`}</div>
  <button id="complete" class="btn btn-primary my-3" ${data ? "" : "disabled"}>${done ? "Completed (click to undo)" : "Mark as Complete"}</button>
  <div class="d-flex justify-content-between">${nav(day - 1, "Previous")}${nav(day + 1, "Next")}</div>`;
  document.getElementById("mark").onclick = () => { Store.toggle("marks", day); refresh(); };
  document.getElementById("complete").onclick = () => { Store.toggle("done", day); refresh(); };
  if (data) renderQuiz(document.getElementById("quiz"), data.quiz, day);
  main.querySelectorAll("pre").forEach(pre => {
    const wrap = document.createElement("div"), b = document.createElement("button");
    wrap.className = "code"; b.className = "btn btn-sm btn-light"; b.textContent = "Copy";
    b.onclick = () => navigator.clipboard.writeText(pre.textContent).then(() => b.textContent = "Copied", () => b.textContent = "Copy failed");
    pre.replaceWith(wrap); wrap.append(pre, b);
  });
  Prism.highlightAllUnder(main);
  const heads = [...main.querySelectorAll(".body h2")];
  right.innerHTML = "<b>On this page</b><div id='toc'></div>" +
    (data ? `<hr><b>What you will learn</b><ul>${data.objectives.map(o => `<li>${o}</li>`).join("")}</ul>` : "") +
    `<hr><b>Related lessons</b>${LESSONS.filter(l => l.module === lesson.module && l.day !== day && Math.abs(l.day - day) < 4).map(l => `<a class="d-block" href="#day-${l.day}">Day ${l.day}: ${l.title}</a>`).join("")}<hr><b>Learning tip</b><p>Code khud type karo, phir ek line badal kar output dekho.</p>`;
  heads.forEach(h => {
    const b = document.createElement("button");
    b.className = "btn btn-link btn-sm d-block p-0 text-start"; b.textContent = h.textContent;
    b.onclick = () => h.scrollIntoView({block: "center"});
    document.getElementById("toc").append(b);
  });
}
