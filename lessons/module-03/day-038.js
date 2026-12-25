registerLesson(38, {
 "objectives": [
  "Scope samajhna",
  "Hoisting ka behaviour jaanna",
  "Closure banana"
 ],
 "html": "<h2>What is this concept?</h2><p>Scope batata hai variable kahan dikhega. Hoisting mein declarations code chalne se pehle register hoti hain. Closure wo function hai jo apne bahar ke variables yaad rakhta hai.</p><h2>Why do we need it?</h2><p>React hooks aur private data closures par tike hain.</p><h2>Simple Hinglish explanation</h2><p>Andar ka function bahar ke variables padh sakta hai, ulta nahi. Function declarations pehle se call ho sakti hain. var undefined hota hai, let aur const declare line tak access nahi hote.</p><h2>Real-world example</h2><p>Closure ek bag jaisa hai jo function ke saath jaata hai, usme banate waqt ke variables hain.</p><h2>Syntax</h2><pre><code class='language-javascript'>function outer() {\n  let secret = 0;\n  return () =&gt; ++secret;\n}</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>console.log(hello());\nconsole.log(a);\nvar a = 5;\nfunction hello() {\n  return &quot;Hello&quot;;\n}\n\nfunction createCounter() {\n  let count = 0;\n  return () =&gt; ++count;\n}\nconst one = createCounter();\nconst two = createCounter();\nconsole.log(one(), one(), two());\nconsole.log(typeof count);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-38/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>hello declaration hoist hui.</li><li>a declare hai par value abhi nahi.</li><li>Har createCounter call ka apna count hai.</li><li>count bahar se dikhta nahi.</li></ul><h2>Expected output</h2><ul><li>Hello</li><li>undefined</li><li>1 2 1</li><li>undefined</li></ul><h2>Common mistakes</h2><ul><li>let ko declare se pehle use karna.</li><li>Har closure ka data shared samajhna.</li><li>Bewajah global variables banana.</li></ul><h2>Practical assignment</h2><p>deposit aur getBalance wala wallet banayein jisme balance private ho.</p><h2>Interview questions</h2><ul><li>Closure kya hai?</li><li>Hoisting kya hai?</li><li>Temporal dead zone kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Closure kya yaad rakhta hai?",
   "o": [
    "Bahar ke variables",
    "Sirf arguments",
    "HTML"
   ],
   "a": 0,
   "e": "Lexical scope saath rehta hai."
  },
  {
   "q": "var x declare se pehle?",
   "o": [
    "ReferenceError",
    "undefined",
    "null"
   ],
   "a": 1,
   "e": "var hoist hota hai."
  },
  {
   "q": "let declare se pehle?",
   "o": [
    "undefined",
    "0",
    "ReferenceError"
   ],
   "a": 2,
   "e": "TDZ mein hota hai."
  },
  {
   "q": "Do counters ka count?",
   "o": [
    "Alag-alag",
    "Ek hi",
    "Global"
   ],
   "a": 0,
   "e": "Har call naya scope banata hai."
  },
  {
   "q": "Poora hoist hone wala?",
   "o": [
    "Arrow function const",
    "Function declaration",
    "let variable"
   ],
   "a": 1,
   "e": "Pehle call ho sakta hai."
  }
 ]
});
