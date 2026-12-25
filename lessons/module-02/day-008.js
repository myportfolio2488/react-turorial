registerLesson(8, {
 "objectives": [
  "var, let aur const ka farq",
  "Scope samajhna",
  "Sahi keyword chunna"
 ],
 "html": "<h2>What is this concept?</h2><p>Variable ek naam hai jo kisi value ko refer karta hai. JavaScript mein ise var, let ya const se banate hain.</p><h2>Why do we need it?</h2><p>Value ko baar-baar use aur update karne ke liye naam chahiye. Sahi keyword galti se hone wale badlav rokta hai.</p><h2>Simple Hinglish explanation</h2><p>Default const rakhein. Value badalni ho to let. var purana tareeka hai: ye block ko nahi manta, sirf function scope manta hai. const object ko dobara assign hone se rokta hai, uske andar ka data phir bhi badal sakta hai.</p><h2>Real-world example</h2><p>Score badalta rehta hai (let), aapki date of birth nahi badalti (const).</p><h2>Syntax</h2><pre><code class='language-javascript'>const name = value;\nlet count = 0;\nvar old = &quot;legacy&quot;;</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const user = { name: &quot;Asha&quot; };\nlet score = 10;\nscore = score + 5;\nuser.name = &quot;Ravi&quot;;\n\nif (true) {\n  var a = 1;\n  let b = 2;\n}\n\nconsole.log(score, user.name, a);\nconsole.log(typeof b);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-08/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>score let hai, isliye badal saka.</li><li>user const hai, par property badal sakti hai.</li><li>a var hai, block ke bahar bhi milta hai.</li><li>b let hai, bahar maujood nahi, isliye typeof &quot;undefined&quot; deta hai.</li></ul><h2>Expected output</h2><ul><li>15 Ravi 1</li><li>undefined</li></ul><h2>Common mistakes</h2><ul><li>const ko dobara assign karna.</li><li>let variable ko declare hone se pehle use karna.</li><li>Naye code mein var likhna.</li></ul><h2>Practical assignment</h2><p>Shopping bill banayein: price aur quantity const mein, total let mein. Discount lagakar total update karein.</p><h2>Interview questions</h2><ul><li>let aur var mein kya farq hai?</li><li>Kya const object badal sakta hai?</li><li>Temporal dead zone kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Block scope wale keywords?",
   "o": [
    "let aur const",
    "sirf var",
    "var aur let"
   ],
   "a": 0,
   "e": "let aur const { } ke andar hi rehte hain."
  },
  {
   "q": "const x = 1; x = 2; ka result?",
   "o": [
    "x 2 ho jaata hai",
    "TypeError aata hai",
    "x undefined hota hai"
   ],
   "a": 1,
   "e": "const reassign nahi hota."
  },
  {
   "q": "Badalne wale counter ke liye?",
   "o": [
    "const",
    "static",
    "let"
   ],
   "a": 2,
   "e": "let reassign ho sakta hai."
  },
  {
   "q": "var ka scope?",
   "o": [
    "Function ya global",
    "Sirf block",
    "Sirf file"
   ],
   "a": 0,
   "e": "var block scope nahi manta."
  },
  {
   "q": "Declare se pehle let use karne par?",
   "o": [
    "undefined",
    "ReferenceError",
    "0"
   ],
   "a": 1,
   "e": "Ise temporal dead zone kehte hain."
  }
 ]
});
