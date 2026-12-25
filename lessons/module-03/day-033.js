registerLesson(33, {
 "objectives": [
  "Function ko argument banana",
  "Synchronous aur asynchronous callback",
  "Error-first pattern samajhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Callback wo function hai jo doosre function ko diya jaata hai taaki wo use call kare.</p><h2>Why do we need it?</h2><p>Events, timers aur array methods sab callbacks par chalte hain.</p><h2>Simple Hinglish explanation</h2><p>map ka callback turant (synchronous) chalta hai. setTimeout ka callback baad mein (asynchronous), jab current code khatam ho jaaye. Ek ke andar ek kai callbacks ko callback hell kehte hain, jise Promises theek karte hain.</p><h2>Real-world example</h2><p>Dukaan par number dena: saaman aaye to call karna.</p><h2>Syntax</h2><pre><code class='language-javascript'>function run(task, callback) {\n  callback(task);\n}</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>function calculate(a, b, operation) {\n  return operation(a, b);\n}\nconsole.log(calculate(6, 3, (x, y) =&gt; x * y));\n\nfunction getUser(id, done) {\n  setTimeout(() =&gt; {\n    if (id &lt;= 0) return done(new Error(&quot;Invalid id&quot;));\n    done(null, { id, name: &quot;Asha&quot; });\n  }, 100);\n}\ngetUser(1, (error, user) =&gt; console.log(error ? error.message : user.name));\ngetUser(0, (error, user) =&gt; console.log(error ? error.message : user.name));\nconsole.log(&quot;Waiting...&quot;);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-33/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>calculate ko operation function milta hai.</li><li>setTimeout kaam baad ke liye rakhta hai.</li><li>Error ho to done ka pehla argument bharta hai.</li><li>Waiting... timers se pehle print hota hai.</li></ul><h2>Expected output</h2><ul><li>18</li><li>Waiting...</li><li>Asha</li><li>Invalid id</li></ul><h2>Common mistakes</h2><ul><li>fn pass karne ki jagah fn() likhna.</li><li>Async result ko return se paane ki koshish.</li><li>Error argument ko ignore karna.</li></ul><h2>Practical assignment</h2><p>delayedSum(a, b, callback) likhein jo 1 second baad jawab de.</p><h2>Interview questions</h2><ul><li>Callback kya hai?</li><li>Callback hell kya hai?</li><li>Event loop ka basic kaam kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Callback kya hota hai?",
   "o": [
    "Argument mein diya function",
    "Loop",
    "Class"
   ],
   "a": 0,
   "e": "Doosra function use call karta hai."
  },
  {
   "q": "setTimeout(fn, 0) ka fn kab chalta hai?",
   "o": [
    "Turant",
    "Current code ke baad",
    "Kabhi nahi"
   ],
   "a": 1,
   "e": "Queue mein jaata hai."
  },
  {
   "q": "map ka callback kaisa hai?",
   "o": [
    "Asynchronous",
    "Optional",
    "Synchronous"
   ],
   "a": 2,
   "e": "Turant chalta hai."
  },
  {
   "q": "Error-first callback ka pehla argument?",
   "o": [
    "error",
    "data",
    "id"
   ],
   "a": 0,
   "e": "Node ka common pattern."
  },
  {
   "q": "setTimeout(save(), 100) mein kya galat?",
   "o": [
    "100 chhota hai",
    "save turant chal jaata hai",
    "Kuchh nahi"
   ],
   "a": 1,
   "e": "Reference save dena chahiye."
  }
 ]
});
