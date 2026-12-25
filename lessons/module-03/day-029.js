registerLesson(29, {
 "objectives": [
  "Rest parameters likhna",
  "Rest aur spread mein farq",
  "Destructuring mein rest"
 ],
 "html": "<h2>What is this concept?</h2><p>Rest syntax (...) bache hue arguments ya items ko ek array ya object mein ikattha karta hai.</p><h2>Why do we need it?</h2><p>Function ko kitne bhi inputs dene ho sakte hain.</p><h2>Simple Hinglish explanation</h2><p>...numbers parameter saare arguments ko asli array banata hai, isliye reduce chalta hai. Rest hamesha aakhri hona chahiye. Spread phailata hai, rest sametta hai.</p><h2>Real-world example</h2><p>Class monitor: pehle do naam alag likhe, baaki sab ek list mein.</p><h2>Syntax</h2><pre><code class='language-javascript'>function fn(first, ...others) {}\nconst [head, ...tail] = array;\nconst { id, ...rest } = object;</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>function sum(...numbers) {\n  return numbers.reduce((t, n) =&gt; t + n, 0);\n}\nfunction team(leader, ...members) {\n  return `${leader}: ${members.length} members`;\n}\nconst { password, ...safeUser } = { name: &quot;Asha&quot;, password: &quot;x1&quot;, city: &quot;Pune&quot; };\n\nconsole.log(sum(1, 2, 3), sum());\nconsole.log(team(&quot;Asha&quot;, &quot;Ravi&quot;, &quot;Neha&quot;));\nconsole.log(Object.keys(safeUser).join());</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-29/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>numbers saare arguments ka array hai.</li><li>sum() par khali array aur initial value 0.</li><li>leader pehla argument leta hai.</li><li>safeUser mein password ke alawa sab hai.</li></ul><h2>Expected output</h2><ul><li>6 0</li><li>Asha: 2 members</li><li>name,city</li></ul><h2>Common mistakes</h2><ul><li>Rest ko beech mein likhna.</li><li>Rest aur spread ko ek samajhna.</li><li>reduce mein initial value bhoolna.</li></ul><h2>Practical assignment</h2><p>average(...marks) function likhein jo koi input na hone par 0 de.</p><h2>Interview questions</h2><ul><li>Rest aur spread mein kya farq hai?</li><li>arguments object se rest kaise behtar hai?</li><li>Object se ek property hataane ka tareeka?</li></ul>",
 "quiz": [
  {
   "q": "Rest parameter kahan hota hai?",
   "o": [
    "Aakhir mein",
    "Shuru mein",
    "Kahin bhi"
   ],
   "a": 0,
   "e": "Baaki sab wahi sametta hai."
  },
  {
   "q": "Rest ka type?",
   "o": [
    "String",
    "Array",
    "Number"
   ],
   "a": 1,
   "e": "Function parameters mein array banta hai."
  },
  {
   "q": "f(a, ...b) mein f(1) par b?",
   "o": [
    "undefined",
    "null",
    "Khali array"
   ],
   "a": 2,
   "e": "Kuchh bacha nahi."
  },
  {
   "q": "const [x, ...y] = [1,2,3]; y?",
   "o": [
    "[2,3]",
    "[1,2]",
    "3"
   ],
   "a": 0,
   "e": "Bache items y mein."
  },
  {
   "q": "... ka kaam parameters mein?",
   "o": [
    "Phailana",
    "Ikattha karna",
    "Copy delete karna"
   ],
   "a": 1,
   "e": "Ise rest kehte hain."
  }
 ]
});
