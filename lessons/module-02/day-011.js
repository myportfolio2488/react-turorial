registerLesson(11, {
 "objectives": [
  "if, else if, else likhna",
  "switch use karna",
  "Truthy aur falsy samajhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Conditional statement condition ke hisaab se alag code chalata hai.</p><h2>Why do we need it?</h2><p>Login, grading, discount: har faisle ke liye condition chahiye.</p><h2>Simple Hinglish explanation</h2><p>if ki condition sach ho to uska block chalta hai, warna agla check hota hai. switch ek value ko kai cases se === se milata hai. Falsy values: false, 0, -0, 0n, &quot;&quot;, null, undefined, NaN.</p><h2>Real-world example</h2><p>Traffic light: red par ruko, yellow par dheere, green par chalo.</p><h2>Syntax</h2><pre><code class='language-javascript'>if (condition) {\n} else if (other) {\n} else {\n}\n\nswitch (value) {\n  case &quot;a&quot;:\n    break;\n  default:\n}</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>function grade(marks) {\n  if (marks &lt; 0 || marks &gt; 100) return &quot;Invalid&quot;;\n  if (marks &gt;= 80) return &quot;A&quot;;\n  else if (marks &gt;= 60) return &quot;B&quot;;\n  else return &quot;C&quot;;\n}\n\nconst day = &quot;Sun&quot;;\nswitch (day) {\n  case &quot;Sat&quot;:\n  case &quot;Sun&quot;:\n    console.log(&quot;Weekend&quot;);\n    break;\n  default:\n    console.log(&quot;Weekday&quot;);\n}\nconsole.log(grade(85), grade(60), grade(120));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-11/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>Pehli line galat marks ko turant lautati hai.</li><li>Conditions upar se neeche jaanchi jaati hain.</li><li>Sat aur Sun ek hi code share karte hain.</li><li>break switch se bahar nikalta hai.</li></ul><h2>Expected output</h2><ul><li>Weekend</li><li>A B Invalid</li></ul><h2>Common mistakes</h2><ul><li>switch mein break bhoolna.</li><li>Chhoti condition ko bade se pehle rakhna.</li><li>0 ko valid value hone par bhi if (value) se jaanchna.</li></ul><h2>Practical assignment</h2><p>Bill amount ke hisaab se 0%, 10% ya 20% discount dene wala function likhein.</p><h2>Interview questions</h2><ul><li>Falsy values kaunsi hain?</li><li>switch kab behtar hai?</li><li>Guard clause kya hota hai?</li></ul>",
 "quiz": [
  {
   "q": "Inmein se falsy?",
   "o": [
    "\"0\"",
    "[]",
    "0"
   ],
   "a": 2,
   "e": "Number 0 falsy hai."
  },
  {
   "q": "break na ho to?",
   "o": [
    "Agla case bhi chalta hai",
    "Error aata hai",
    "switch dobara chalta hai"
   ],
   "a": 0,
   "e": "Ise fall-through kehte hain."
  },
  {
   "q": "switch kaise compare karta hai?",
   "o": [
    "==",
    "===",
    "typeof"
   ],
   "a": 1,
   "e": "Strict comparison hota hai."
  },
  {
   "q": "grade(80) upar ke code mein?",
   "o": [
    "B",
    "C",
    "A"
   ],
   "a": 2,
   "e": "80 >= 80 sach hai."
  },
  {
   "q": "Koi case match na ho to?",
   "o": [
    "default",
    "else",
    "finally"
   ],
   "a": 0,
   "e": "default block chalta hai."
  }
 ]
});
