registerLesson(124, {
 "objectives": [
  "Node.js runtime samajhna",
  "Browser aur Node ka farq"
 ],
 "html": "<h2>What is this concept?</h2><p>Node.js JavaScript ko browser ke bahar chalane wala runtime hai.</p><h2>Why do we need it?</h2><p>Isse server, CLI tools aur build tools JavaScript mein bante hain.</p><h2>Simple Hinglish explanation</h2><p>Node V8 engine aur I/O libraries se bana hai. I/O non-blocking hota hai, isliye ek process kai requests sambhal sakta hai. Yahan window ya document nahi hote; process aur file system hote hain.</p><h2>Real-world example</h2><p>Ek tez waiter jo order dekar rukta nahi, doosri table par chala jaata hai.</p><h2>Syntax</h2><pre><code class='language-bash'>node app.js</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>console.log(typeof window);\nconsole.log(typeof process.version);\nsetTimeout(() =&gt; console.log(&quot;Timer done&quot;), 100);\nconsole.log(&quot;Not blocked&quot;);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>node-app/\n├── package.json\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>window Node mein nahi hota.</li><li>process.version Node ka version string hai.</li><li>setTimeout baad mein chalta hai.</li><li>Aakhri line pehle print hoti hai.</li></ul><h2>Expected output</h2><ul><li>undefined</li><li>string</li><li>Not blocked</li><li>Timer done</li></ul><h2>Common mistakes</h2><ul><li>Node ko language ya framework samajhna.</li><li>DOM code chalane ki koshish.</li><li>Bhaari loop se event loop rokna.</li></ul><h2>Practical assignment</h2><p>process.platform aur process.argv print karein.</p><h2>Interview questions</h2><ul><li>Node.js kya hai?</li><li>Non-blocking I/O kya hai?</li><li>Event loop kya karta hai?</li></ul>",
 "quiz": [
  {
   "q": "Node.js kya hai?",
   "o": [
    "JavaScript runtime",
    "Database",
    "CSS framework"
   ],
   "a": 0,
   "e": "Runtime."
  },
  {
   "q": "Node mein window?",
   "o": [
    "Object",
    "undefined",
    "DOM"
   ],
   "a": 1,
   "e": "Browser nahi hai."
  },
  {
   "q": "Engine?",
   "o": [
    "SpiderMonkey only",
    "JVM",
    "V8"
   ],
   "a": 2,
   "e": "Chrome ka V8."
  },
  {
   "q": "I/O model?",
   "o": [
    "Non-blocking",
    "Sirf blocking",
    "Manual threads"
   ],
   "a": 0,
   "e": "Async."
  },
  {
   "q": "File run command?",
   "o": [
    "npm app.js",
    "node app.js",
    "run app"
   ],
   "a": 1,
   "e": "node."
  }
 ]
});
