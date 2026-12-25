registerLesson(10, {
 "objectives": [
  "Arithmetic, comparison aur logical operators samajhna",
  "=== aur == ka farq",
  "Ternary likhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Operator values par kaam karne wala symbol hai, jaise +, ===, &amp;&amp; aur ?:.</p><h2>Why do we need it?</h2><p>Calculation, comparison aur conditions operators se hi banti hain.</p><h2>Simple Hinglish explanation</h2><p>=== value aur type dono milata hai. == pehle type badal sakta hai, isliye === use karein. &amp;&amp; mein dono sach hone chahiye, || mein koi ek. % remainder deta hai.</p><h2>Real-world example</h2><p>Cinema entry: age 18 ya zyada ho aur ticket bhi ho, tabhi andar.</p><h2>Syntax</h2><pre><code class='language-javascript'>a + b;\na === b;\nx &amp;&amp; y;\ncondition ? ifTrue : ifFalse;</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const age = 20;\nconst hasTicket = true;\n\nconsole.log(17 % 5, 2 ** 3);\nconsole.log(5 == &quot;5&quot;, 5 === &quot;5&quot;);\nconsole.log(age &gt;= 18 &amp;&amp; hasTicket);\nconsole.log(age % 2 === 0 ? &quot;Even&quot; : &quot;Odd&quot;);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-10/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>% bhaag ke baad bacha hissa deta hai.</li><li>** power nikalta hai.</li><li>== string &quot;5&quot; ko number bana deta hai, === nahi.</li><li>&amp;&amp; dono conditions jaanchta hai.</li><li>Ternary chhota if-else hai.</li></ul><h2>Expected output</h2><ul><li>2 8</li><li>true false</li><li>true</li><li>Even</li></ul><h2>Common mistakes</h2><ul><li>= (assign) aur === (compare) mein gadbad.</li><li>== par bharosa karna.</li><li>Brackets ke bina lambi conditions likhna.</li></ul><h2>Practical assignment</h2><p>Teen subjects ke marks ka average nikalein aur ternary se Pass ya Fail dikhayein.</p><h2>Interview questions</h2><ul><li>== aur === mein kya farq hai?</li><li>Short-circuit evaluation kya hai?</li><li>++x aur x++ mein kya farq hai?</li></ul>",
 "quiz": [
  {
   "q": "10 % 3 kya hai?",
   "o": [
    "1",
    "3",
    "0"
   ],
   "a": 0,
   "e": "10 = 3×3 + 1."
  },
  {
   "q": "5 === \"5\" ka result?",
   "o": [
    "true",
    "false",
    "Error"
   ],
   "a": 1,
   "e": "Type alag hain."
  },
  {
   "q": "Dono sach hone par hi true dene wala operator?",
   "o": [
    "OR",
    "NOT",
    "&&"
   ],
   "a": 2,
   "e": "&& AND operator hai."
  },
  {
   "q": "2 ** 4 kya hai?",
   "o": [
    "16",
    "8",
    "6"
   ],
   "a": 0,
   "e": "2 ki power 4."
  },
  {
   "q": "false || \"Guest\" kya deta hai?",
   "o": [
    "false",
    "\"Guest\"",
    "true"
   ],
   "a": 1,
   "e": "|| pehli truthy value deta hai."
  }
 ]
});
