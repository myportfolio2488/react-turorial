registerLesson(32, {
 "objectives": [
  "Code ko modules mein baantna",
  "Named aur default export",
  "Browser mein module chalana"
 ],
 "html": "<h2>What is this concept?</h2><p>Module ek alag JavaScript file hai jo export se cheezein deti hai aur import se leti hai.</p><h2>Why do we need it?</h2><p>Bada code chhoti files mein saaf rehta hai. React ka har component isi tarah import hota hai.</p><h2>Simple Hinglish explanation</h2><p>Named export kai ho sakte hain aur { } mein usi naam se import hote hain. Default export ek file mein ek hi hota hai aur koi bhi naam de sakte hain. Browser mein script par type=&quot;module&quot; lagayein aur server se chalayein.</p><h2>Real-world example</h2><p>Library: har kitaab (module) alag, jo chahiye wahi issue karein.</p><h2>Syntax</h2><pre><code class='language-javascript'>export const a = 1;\nexport default function main() {}\nimport main, { a } from &quot;./file.js&quot;;</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>// math.js\nexport const add = (a, b) =&gt; a + b;\nexport default function square(n) {\n  return n * n;\n}\n\n// app.js\nimport square, { add } from &quot;./math.js&quot;;\nconsole.log(add(2, 3));\nconsole.log(square(4));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-32/\n├── index.html   (&lt;script type=&quot;module&quot; src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n├── app.js\n└── math.js</code></pre><h2>Line-by-line explanation</h2><ul><li>math.js do cheezein export karta hai.</li><li>square default import hai, bina { }.</li><li>add named import hai, { } mein.</li><li>./ batata hai file isi folder mein hai.</li></ul><h2>Expected output</h2><ul><li>5</li><li>16</li></ul><h2>Common mistakes</h2><ul><li>file:// se module kholna.</li><li>type=&quot;module&quot; bhoolna.</li><li>Named import bina { } ke karna.</li></ul><h2>Practical assignment</h2><p>string-utils.js mein capitalize (default) aur countWords (named) banakar app.js mein use karein.</p><h2>Interview questions</h2><ul><li>Named aur default export mein kya farq hai?</li><li>as keyword kya karta hai?</li><li>Dynamic import kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Ek file mein default export kitne?",
   "o": [
    "Ek",
    "Do",
    "Kitne bhi"
   ],
   "a": 0,
   "e": "Sirf ek default."
  },
  {
   "q": "Named import ka syntax?",
   "o": [
    "import a from",
    "import { a } from",
    "import (a) from"
   ],
   "a": 1,
   "e": "Curly braces."
  },
  {
   "q": "Browser script par kya lagayein?",
   "o": [
    "defer=\"es6\"",
    "lang=\"module\"",
    "type=\"module\""
   ],
   "a": 2,
   "e": "Tabhi import chalta hai."
  },
  {
   "q": "Named import ka naam badalna?",
   "o": [
    "as",
    "to",
    "is"
   ],
   "a": 0,
   "e": "import { add as sum }."
  },
  {
   "q": "Module ke variables by default?",
   "o": [
    "Global",
    "Module ke andar private",
    "window par"
   ],
   "a": 1,
   "e": "Export kiye bina bahar nahi."
  }
 ]
});
