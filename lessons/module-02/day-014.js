registerLesson(14, {
 "objectives": [
  "Arrow syntax likhna",
  "Implicit return samajhna",
  "this ka farq jaanna"
 ],
 "html": "<h2>What is this concept?</h2><p>Arrow function, function likhne ka chhota tareeka hai jo =&gt; use karta hai.</p><h2>Why do we need it?</h2><p>React mein event handlers aur list rendering mein ye har jagah dikhta hai.</p><h2>Simple Hinglish explanation</h2><p>Ek expression ho to { } aur return dono hata sakte hain. Object lautana ho to use ( ) mein lapetein. Arrow function ka apna this nahi hota, wo bahar wala this leta hai.</p><h2>Real-world example</h2><p>Poora letter likhne ki jagah chhota note: matlab wahi, likhna kam.</p><h2>Syntax</h2><pre><code class='language-javascript'>const fn = (a, b) =&gt; a + b;\nconst one = x =&gt; x * 2;\nconst obj = () =&gt; ({ ok: true });</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const square = n =&gt; n * n;\nconst add = (a, b) =&gt; a + b;\nconst makeUser = name =&gt; ({ name, active: true });\nconst wrong = n =&gt; { n * n; };\n\nconsole.log(square(4), add(2, 3));\nconsole.log(makeUser(&quot;Asha&quot;).name);\nconsole.log(wrong(3));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-14/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>square mein return apne aap hota hai.</li><li>add do parameters leta hai, isliye brackets zaroori hain.</li><li>makeUser ( ) ke andar object lautata hai.</li><li>wrong mein { } hai par return nahi, isliye undefined.</li></ul><h2>Expected output</h2><ul><li>16 5</li><li>Asha</li><li>undefined</li></ul><h2>Common mistakes</h2><ul><li>{ } lagakar return bhoolna.</li><li>Object ko ( ) ke bina lautana.</li><li>Object method ko arrow banakar this expect karna.</li></ul><h2>Practical assignment</h2><p>Day 13 ke teeno functions ko arrow functions mein badlein.</p><h2>Interview questions</h2><ul><li>Arrow aur normal function mein kya farq hai?</li><li>Implicit return kya hai?</li><li>Kya arrow function new ke saath chal sakta hai?</li></ul>",
 "quiz": [
  {
   "q": "x => x + 1 kya lautata hai?",
   "o": [
    "x + 1",
    "undefined",
    "x"
   ],
   "a": 0,
   "e": "Implicit return hai."
  },
  {
   "q": "Object implicit return kaise karein?",
   "o": [
    "{ a: 1 }",
    "({ a: 1 })",
    "[ a: 1 ]"
   ],
   "a": 1,
   "e": "Brackets block se alag karte hain."
  },
  {
   "q": "Arrow function ka apna this?",
   "o": [
    "Hamesha",
    "Sirf loop mein",
    "Nahi hota"
   ],
   "a": 2,
   "e": "Wo lexical this leta hai."
  },
  {
   "q": "Zero parameter ka syntax?",
   "o": [
    "() => 1",
    "=> 1",
    "{} => 1"
   ],
   "a": 0,
   "e": "Khali brackets zaroori hain."
  },
  {
   "q": "{ } wale arrow mein value lautane ko?",
   "o": [
    "Kuchh nahi",
    "return",
    "yield"
   ],
   "a": 1,
   "e": "Block body mein return likhna padta hai."
  }
 ]
});
