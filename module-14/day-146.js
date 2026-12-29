registerLesson(146, {
 "objectives": [
  "Query operators use karna",
  "Sort, limit aur projection"
 ],
 "html": "<h2>What is this concept?</h2><p>Query filter batata hai kaunse documents chahiye.</p><h2>Why do we need it?</h2><p>Poora data laakar JavaScript mein chhaanna dheema hai.</p><h2>Simple Hinglish explanation</h2><p>$gt, $lt, $in, $or jaise operators. projection sirf zaroori fields deta hai. sort, skip aur limit se pages. User input ko seedha filter mein na daalein.</p><h2>Real-world example</h2><p>Dukaan mein: 100 se mehenga, sasta pehle.</p><h2>Syntax</h2><pre><code class='language-javascript'>items.find({ price: { $gt: 100 } }).sort({ price: 1 }).limit(5);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>import { MongoClient } from &quot;mongodb&quot;;\n\nconst client = new MongoClient(process.env.MONGODB_URI);\ntry {\n  await client.connect();\n  const items = client.db(&quot;course&quot;).collection(&quot;items&quot;);\n  await items.deleteMany({});\n  await items.insertMany([\n    { name: &quot;Pen&quot;, type: &quot;stationery&quot;, price: 10, qty: 5 },\n    { name: &quot;Book&quot;, type: &quot;stationery&quot;, price: 200, qty: 2 },\n    { name: &quot;Mouse&quot;, type: &quot;tech&quot;, price: 500, qty: 1 }\n  ]);\n  const list = await items\n    .find({ price: { $gt: 50 } }, { projection: { _id: 0, name: 1 } })\n    .sort({ price: -1 })\n    .limit(2)\n    .toArray();\n  console.log(list.map(i =&gt; i.name).join());\n  console.log(await items.countDocuments({ type: { $in: [&quot;tech&quot;] } }));\n} finally {\n  await client.close();\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>mongo-app/   (&quot;type&quot;: &quot;module&quot;; npm install mongodb)\n├── .env    (MONGODB_URI=mongodb://127.0.0.1:27017)\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>Line-by-line explanation</h2><ul><li>insertMany practice data daalta hai.</li><li>$gt 50 se mehenge chunta hai.</li><li>projection sirf name deta hai.</li><li>sort -1 mehenga pehle.</li></ul><h2>Expected output</h2><ul><li>Mouse,Book</li><li>1</li></ul><h2>Common mistakes</h2><ul><li>toArray bhoolna.</li><li>User object ko filter banana (injection).</li><li>Bina index badi search.</li></ul><h2>Practical assignment</h2><p>Price 10 se 300 ke beech wale items nikalein.</p><h2>Interview questions</h2><ul><li>$in aur $or mein farq?</li><li>Projection kyun?</li><li>skip kab dheema?</li></ul>",
 "quiz": [
  {
   "q": "Greater than operator?",
   "o": [
    "$gt",
    "$lt",
    "$eq"
   ],
   "a": 0,
   "e": "$gt."
  },
  {
   "q": "Sort descending?",
   "o": [
    "1",
    "-1",
    "0"
   ],
   "a": 1,
   "e": "-1."
  },
  {
   "q": "Results seemit karne ko?",
   "o": [
    "stop",
    "max",
    "limit"
   ],
   "a": 2,
   "e": "limit."
  },
  {
   "q": "Cursor se array?",
   "o": [
    "toArray()",
    "toList()",
    "array()"
   ],
   "a": 0,
   "e": "toArray."
  },
  {
   "q": "Projection kya karta hai?",
   "o": [
    "Data delete",
    "Fields chunta hai",
    "Index banata hai"
   ],
   "a": 1,
   "e": "Fields."
  }
 ]
});
