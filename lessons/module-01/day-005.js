registerLesson(5, {
 "objectives": [
  "JavaScript ko page se jodna",
  "Variables aur functions ki pehli jhalak",
  "Click par page badalna"
 ],
 "html": "<h2>What is this concept?</h2><p>JavaScript programming language hai jo web page ko interactive banati hai. Ye browser mein bhi chalti hai aur Node.js se server par bhi.</p><h2>Why do we need it?</h2><p>Buttons, forms, live updates aur React, sab JavaScript par tike hain.</p><h2>Simple Hinglish explanation</h2><p>HTML dhaancha hai, CSS look hai, JavaScript behaviour hai. User kuchh karta hai, event chalta hai, aur code page ko badal deta hai.</p><h2>Real-world example</h2><p>Light ka switch: dabaya (event), circuit chala (function), bulb jala (output).</p><h2>Syntax</h2><pre><code class='language-javascript'>const name = &quot;Asha&quot;;\nfunction greet(person) {\n  return `Hello, ${person}`;\n}\nconsole.log(greet(name));</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;\n&lt;meta charset=&quot;UTF-8&quot;&gt;\n&lt;title&gt;Practice&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n&lt;p id=&quot;count&quot;&gt;0&lt;/p&gt;\n&lt;button id=&quot;add&quot;&gt;Add one&lt;/button&gt;\n&lt;script&gt;\n  let count = 0;\n  const output = document.getElementById(&quot;count&quot;);\n  document.getElementById(&quot;add&quot;).addEventListener(&quot;click&quot;, () =&gt; {\n    count += 1;\n    output.textContent = count;\n  });\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-05/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>let count badalne wali value rakhta hai.</li><li>const output element ka reference rakhta hai.</li><li>addEventListener click ka intezaar karta hai.</li><li>count += 1 value badhata hai.</li><li>textContent nayi value dikhata hai.</li></ul><h2>Expected output</h2><p>Shuru mein 0. Har click par 1, 2, 3 aur aage.</p><h2>Common mistakes</h2><ul><li>Script ko elements se pehle chalana.</li><li>Spelling ya capital letters ka farq bhoolna.</li><li>Java aur JavaScript ko ek samajhna.</li></ul><h2>Practical assignment</h2><p>Subtract aur Reset buttons jodein. Count 0 se neeche na jaaye.</p><h2>Interview questions</h2><ul><li>JavaScript kahan chalti hai?</li><li>let aur const mein kya farq hai?</li><li>Event kya hota hai?</li></ul>",
 "quiz": [
  {
   "q": "Dobara assign na hone wala variable?",
   "o": [
    "let",
    "const",
    "var"
   ],
   "a": 1,
   "e": "const ko dobara assign nahi kar sakte."
  },
  {
   "q": "Console par print karne ka tareeka?",
   "o": [
    "console.log()",
    "print.console()",
    "log.write()"
   ],
   "a": 0,
   "e": "console.log DevTools mein likhta hai."
  },
  {
   "q": "Click sunne ka method?",
   "o": [
    "listenClick",
    "onEvent",
    "addEventListener"
   ],
   "a": 2,
   "e": "Ye event par function chalata hai."
  },
  {
   "q": "Server par JavaScript kis se chalti hai?",
   "o": [
    "Node.js",
    "Bootstrap",
    "CSS"
   ],
   "a": 0,
   "e": "Node.js ek JavaScript runtime hai."
  },
  {
   "q": "Page ka behaviour kaun sambhalta hai?",
   "o": [
    "HTML",
    "JavaScript",
    "CSS"
   ],
   "a": 1,
   "e": "JavaScript interaction deti hai."
  }
 ]
});
