registerLesson(16, {
 "objectives": [
  "map se naya array banana",
  "forEach se kaam chalana",
  "Dono mein farq samajhna"
 ],
 "html": "<h2>What is this concept?</h2><p>map aur forEach array ke har item par callback function chalate hain.</p><h2>Why do we need it?</h2><p>Loop ka code chhota aur saaf ho jaata hai. React mein list dikhane ke liye map sabse zyada use hota hai.</p><h2>Simple Hinglish explanation</h2><p>map har item ko badal kar naya array lautata hai. forEach kuchh nahi lautata (undefined), wo sirf kaam karne ke liye hai, jaise print karna. Callback ko item aur index milta hai.</p><h2>Real-world example</h2><p>map factory line hai: har kachcha item andar gaya, naya item bahar aaya. forEach postman hai: har ghar par chitthi di, wapas kuchh nahi laaya.</p><h2>Syntax</h2><pre><code class='language-javascript'>const result = list.map((item, index) =&gt; newItem);\nlist.forEach((item, index) =&gt; { /* kaam */ });</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const prices = [100, 200, 300];\nconst discounted = prices.map(p =&gt; p * 0.9);\nconsole.log(discounted.join());\nconsole.log(prices.join());\n\nconst names = [&quot;asha&quot;, &quot;ravi&quot;];\nnames.forEach((name, i) =&gt; console.log(i + 1 + &quot;. &quot; + name.toUpperCase()));\n\nconst nothing = prices.forEach(p =&gt; p);\nconsole.log(nothing);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-16/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>map har price ka 90% nikal kar naya array banata hai.</li><li>Original prices waisa hi rehta hai.</li><li>forEach naam ko index ke saath print karta hai.</li><li>forEach ka return hamesha undefined hai.</li></ul><h2>Expected output</h2><ul><li>90,180,270</li><li>100,200,300</li><li>1. ASHA</li><li>2. RAVI</li><li>undefined</li></ul><h2>Common mistakes</h2><ul><li>map ke callback mein return bhoolna.</li><li>forEach se naya array expect karna.</li><li>forEach mein break use karne ki koshish.</li></ul><h2>Practical assignment</h2><p>Products array se sirf naamon ka array banayein, phir unhe numbered list ki tarah print karein.</p><h2>Interview questions</h2><ul><li>map aur forEach mein kya farq hai?</li><li>Callback function kya hai?</li><li>Kya map original array badalta hai?</li></ul>",
 "quiz": [
  {
   "q": "Naya array kaun lautata hai?",
   "o": [
    "map",
    "forEach",
    "push"
   ],
   "a": 0,
   "e": "map har result ko naye array mein rakhta hai."
  },
  {
   "q": "forEach ka return value?",
   "o": [
    "Naya array",
    "undefined",
    "Count"
   ],
   "a": 1,
   "e": "forEach kuchh nahi lautata."
  },
  {
   "q": "[1,2].map(x => x * 2) kya hai?",
   "o": [
    "[1,2]",
    "[3,4]",
    "[2,4]"
   ],
   "a": 2,
   "e": "Har item double hota hai."
  },
  {
   "q": "Callback ka doosra argument?",
   "o": [
    "index",
    "length",
    "sum"
   ],
   "a": 0,
   "e": "Pehla item, doosra index."
  },
  {
   "q": "Sirf print karne ke liye behtar?",
   "o": [
    "map",
    "forEach",
    "reduce"
   ],
   "a": 1,
   "e": "Naya array nahi chahiye."
  }
 ]
});
