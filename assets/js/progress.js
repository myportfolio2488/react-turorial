const Store = (() => {
  const KEY = "rfs-course";
  const blank = () => ({done: [], marks: [], quiz: {}, last: 1, theme: "light"});
  let s = blank();
  try { s = {...s, ...JSON.parse(localStorage.getItem(KEY))}; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
  return {
    get data() { return s; },
    toggle(key, day) { s[key] = s[key].includes(day) ? s[key].filter(d => d !== day) : [...s[key], day]; save(); },
    set(key, value) { s[key] = value; save(); },
    answer(day, i, j) { s.quiz[day] = {...s.quiz[day], [i]: j}; save(); },
    clearQuiz(day) { delete s.quiz[day]; save(); },
    reset() { s = {...blank(), theme: s.theme}; save(); },
    percent(list) { return Math.round(list.filter(l => s.done.includes(l.day)).length / list.length * 100); }
  };
})();
