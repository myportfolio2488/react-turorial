registerLesson(128, {
 "objectives": [
  "CommonJS aur ESM pehchanna",
  "Project mein ek chunna"
 ],
 "html": "<h2>What is this concept?</h2><p>Ye Node ke do module systems hain.</p><h2>Why do we need it?</h2><p>Purana aur naya code dono padhne padte hain.</p><h2>Simple Hinglish explanation</h2><p>CommonJS require aur module.exports use karta hai; ESM import aur export. .cjs hamesha CommonJS, .mjs hamesha ESM. Naye project mein ESM rakhein.</p><h2>Real-world example</h2><p>Do bhashayein, matlab ek.</p><h2>Syntax</h2><pre><code class='language-javascript'>// CommonJS\nconst x = require(&quot;./x&quot;);\nmodule.exports = x;\n// ESM\nimport x from &quot;./x.js&quot;;\nexport default x;</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>// math.cjs\nmodule.exports.add = (a, b) =&gt; a + b;\n\n// app.mjs\nimport math from &quot;./math.cjs&quot;;\nconsole.log(math.add(2, 3));\nconsole.log(typeof require);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>node-app/\n├── math.cjs\n└── app.mjs</code></pre><h2>Line-by-line explanation</h2><ul><li>math.cjs CommonJS export karta hai.</li><li>ESM use default import se le sakta hai.</li><li>ESM file mein require global nahi hota.</li></ul><h2>Expected output</h2><ul><li>5</li><li>undefined</li></ul><h2>Common mistakes</h2><ul><li>Ek file mein dono mix karna.</li><li>__dirname ko ESM mein seedha use karna.</li><li>Extension bhoolna.</li></ul><h2>Practical assignment</h2><p>math.cjs ko ESM mein badlein.</p><h2>Interview questions</h2><ul><li>Dono mein farq?</li><li>import.meta.dirname kya hai?</li><li>Named export kaise?</li></ul>",
 "quiz": [
  {
   "q": "CommonJS import?",
   "o": [
    "require",
    "import only",
    "include"
   ],
   "a": 0,
   "e": "require."
  },
  {
   "q": "ESM export?",
   "o": [
    "module.send",
    "export",
    "return"
   ],
   "a": 1,
   "e": "export."
  },
  {
   "q": ".mjs kya hai?",
   "o": [
    "CSS",
    "CommonJS",
    "ES module"
   ],
   "a": 2,
   "e": "ESM."
  },
  {
   "q": "ESM mein require?",
   "o": [
    "Global nahi hota",
    "Hamesha hota",
    "Browser deta hai"
   ],
   "a": 0,
   "e": "Nahi."
  },
  {
   "q": "Naye project mein?",
   "o": [
    "Dono har file mein",
    "ESM",
    "Koi nahi"
   ],
   "a": 1,
   "e": "Standard."
  }
 ]
});
