q.addEventListener("input", () => {
  const term = q.value.trim().toLowerCase();
  const hits = term ? LESSONS.filter(l => `day ${l.day} ${l.title} ${MODULES[l.module - 1].title}`.toLowerCase().includes(term)) : [];
  results.innerHTML = hits.map(l => `<a class="list-group-item list-group-item-action" href="#day-${l.day}">Day ${l.day}: ${l.title}</a>`).join("") ||
    (term ? "<div class='list-group-item'>No lesson matches. Try a topic such as “props”.</div>" : "");
});
results.addEventListener("click", () => { q.value = ""; results.innerHTML = ""; });
