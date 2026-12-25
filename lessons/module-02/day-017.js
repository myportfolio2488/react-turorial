registerLesson(17, {
 "objectives": [
  "filter se items chunna",
  "find se ek item dhoondhna",
  "reduce se total nikalna"
 ],
 "html": "<h2>What is this concept?</h2><p>filter condition pass karne wale sab items deta hai, find pehla matching item, aur reduce poori list ko ek value mein badalta hai.</p><h2>Why do we need it?</h2><p>Search, cart total, user dhoondhna: ye har app mein hota hai.</p><h2>Simple Hinglish explanation</h2><p>filter hamesha array lautata hai, chahe khali ho. find item lautata hai, na mile to undefined. reduce mein accumulator ab tak ka jawab rakhta hai aur doosra argument uski shuruaati value hai.</p><h2>Real-world example</h2><p>filter chhalni hai, find khoya hua saaman dhoondhna hai, reduce gullak ke sikke ginna hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>list.filter(item =&gt; condition);\nlist.find(item =&gt; condition);\nlist.reduce((acc, item) =&gt; newAcc, initialValue);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const cart = [\n  { name: &quot;Pen&quot;, price: 10, qty: 3 },\n  { name: &quot;Book&quot;, price: 200, qty: 1 },\n  { name: &quot;Bag&quot;, price: 500, qty: 1 }\n];\nconst costly = cart.filter(i =&gt; i.price &gt; 100);\nconsole.log(costly.map(i =&gt; i.name).join());\nconsole.log(cart.find(i =&gt; i.name === &quot;Book&quot;).price);\nconsole.log(cart.find(i =&gt; i.name === &quot;Shoe&quot;));\nconsole.log(cart.reduce((sum, i) =&gt; sum + i.price * i.qty, 0));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-17/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>filter 100 se mehenge items rakhta hai.</li><li>find &quot;Book&quot; wala object deta hai.</li><li>&quot;Shoe&quot; nahi hai, isliye undefined.</li><li>reduce har item ka price × qty sum mein jodta hai, shuruaat 0 se.</li></ul><h2>Expected output</h2><ul><li>Book,Bag</li><li>200</li><li>undefined</li><li>730</li></ul><h2>Common mistakes</h2><ul><li>reduce mein initial value na dena.</li><li>find ke undefined result par property padhna.</li><li>filter callback mein return bhoolna.</li></ul><h2>Practical assignment</h2><p>Students list se pass students filter karein, ek roll number find karein aur reduce se average marks nikalein.</p><h2>Interview questions</h2><ul><li>filter aur find mein kya farq hai?</li><li>reduce ka accumulator kya hai?</li><li>Method chaining kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Sirf pehla match dene wala?",
   "o": [
    "find",
    "filter",
    "map"
   ],
   "a": 0,
   "e": "find milte hi ruk jaata hai."
  },
  {
   "q": "Koi match na ho to filter?",
   "o": [
    "undefined",
    "Khali array",
    "null"
   ],
   "a": 1,
   "e": "filter hamesha array deta hai."
  },
  {
   "q": "[1,2,3].reduce((a,b)=>a+b,0)?",
   "o": [
    "123",
    "3",
    "6"
   ],
   "a": 2,
   "e": "0+1+2+3 = 6."
  },
  {
   "q": "find ko kuchh na mile to?",
   "o": [
    "undefined",
    "-1",
    "Khali array"
   ],
   "a": 0,
   "e": "find undefined deta hai."
  },
  {
   "q": "reduce ka doosra argument?",
   "o": [
    "Index",
    "Initial value",
    "Length"
   ],
   "a": 1,
   "e": "Accumulator wahin se shuru hota hai."
  }
 ]
});
