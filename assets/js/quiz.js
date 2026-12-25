function renderQuiz(box, quiz, day) {
  const saved = () => Store.data.quiz[day] || {};
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), {className: cls, textContent: text || ""});
  function draw() {
    const ans = saved(), count = Object.keys(ans).length;
    const score = quiz.filter((item, i) => ans[i] === item.a).length;
    box.replaceChildren();
    const status = el("div", "quiz-status");
    status.setAttribute("role", "status");
    status.append(el("strong", "", `${count} of ${quiz.length} answered, ${score} correct`));
    const chips = el("div", "chips");
    quiz.forEach((item, i) => {
      const state = !(i in ans) ? "" : ans[i] === item.a ? "right" : "wrong";
      const chip = el("button", "chip " + state, `Q${i + 1} ${state === "right" ? "✓" : state === "wrong" ? "✗" : "–"}`);
      chip.onclick = () => box.querySelectorAll("fieldset")[i].scrollIntoView({block: "center"});
      chips.append(chip);
    });
    status.append(chips);
    box.append(status);
    quiz.forEach((item, i) => {
      const set = el("fieldset", "mb-4");
      set.append(el("p", "fw-semibold mb-2", `${i + 1}. ${item.q}`));
      item.o.forEach((text, j) => {
        const b = el("button", "opt", text);
        if (i in ans) {
          b.disabled = true;
          if (j === item.a) { b.classList.add("right"); b.textContent = `✓ ${text} (correct answer)`; }
          else if (j === ans[i]) { b.classList.add("wrong"); b.textContent = `✗ ${text} (your answer)`; }
        }
        b.onclick = () => { Store.answer(day, i, j); draw(); };
        set.append(b);
      });
      if (i in ans) set.append(el("p", "note " + (ans[i] === item.a ? "right" : "wrong"), `${ans[i] === item.a ? "Sahi jawab." : "Galat jawab."} ${item.e}`));
      box.append(set);
    });
    if (count) {
      const retry = el("button", "btn btn-outline-secondary btn-sm", "Retry quiz");
      retry.onclick = () => { Store.clearQuiz(day); draw(); };
      box.append(retry);
    }
  }
  draw();
}
