registerLesson(9, {
 "objectives": [
  "Primitive aur reference types pehchanna",
  "typeof use karna",
  "Type conversion karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Data type batata hai ki value kis tarah ki hai. Primitives: string, number, bigint, boolean, undefined, null, symbol. Baaki sab object hai.</p><h2>Why do we need it?</h2><p>Galat type se galat result aata hai, jaise &quot;5&quot; + 1 ka 51 ban jaana.</p><h2>Simple Hinglish explanation</h2><p>Primitive copy karne par value copy hoti hai. Object copy karne par sirf reference copy hota hai, isliye dono naam ek hi object ko dikhate hain.</p><h2>Real-world example</h2><p>Photocopy (primitive) par likhne se original nahi badalta; shared document ka link (object) sabke liye badalta hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>typeof value;\nNumber(&quot;42&quot;);\nString(42);\nBoolean(&quot;&quot;);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>console.log(typeof &quot;Hi&quot;, typeof 25, typeof true);\nconsole.log(typeof null, typeof [], Array.isArray([]));\nconsole.log(&quot;5&quot; + 1, Number(&quot;5&quot;) + 1);\n\nconst a = { marks: 50 };\nconst b = a;\nb.marks = 90;\nconsole.log(a.marks);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-09/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>typeof value ka type string mein deta hai.</li><li>typeof null ka &quot;object&quot; aana JavaScript ki purani galti hai.</li><li>Array.isArray array ki sahi jaanch hai.</li><li>Number() string ko number banata hai.</li><li>b aur a ek hi object hain.</li></ul><h2>Expected output</h2><ul><li>string number boolean</li><li>object object true</li><li>51 6</li><li>90</li></ul><h2>Common mistakes</h2><ul><li>null aur undefined ko same samajhna.</li><li>Form input ko seedha number maanna; wo string hota hai.</li><li>Number(&quot;abc&quot;) ke NaN ko na jaanchna.</li></ul><h2>Practical assignment</h2><p>Do input values ko jodne wala code likhein aur Number.isNaN se galat input pakdein.</p><h2>Interview questions</h2><ul><li>null aur undefined mein kya farq hai?</li><li>Primitive aur reference type mein kya farq hai?</li><li>NaN kya hai?</li></ul>",
 "quiz": [
  {
   "q": "typeof null kya deta hai?",
   "o": [
    "null",
    "object",
    "undefined"
   ],
   "a": 1,
   "e": "Ye purana bug hai."
  },
  {
   "q": "\"5\" + 1 ka result?",
   "o": [
    "6",
    "NaN",
    "\"51\""
   ],
   "a": 2,
   "e": "+ string ke saath jodta hai."
  },
  {
   "q": "Array jaanchne ka tareeka?",
   "o": [
    "Array.isArray(x)",
    "typeof x",
    "x.isArray"
   ],
   "a": 0,
   "e": "typeof array ko object kehta hai."
  },
  {
   "q": "Primitive kaunsa nahi?",
   "o": [
    "string",
    "array",
    "boolean"
   ],
   "a": 1,
   "e": "Array object hai."
  },
  {
   "q": "Boolean(\"\") kya hai?",
   "o": [
    "true",
    "undefined",
    "false"
   ],
   "a": 2,
   "e": "Khali string falsy hai."
  }
 ]
});
