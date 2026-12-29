registerLesson(150, {
 "objectives": [
  "$match, $group, $sort use karna",
  "Report banana"
 ],
 "html": "<h2>What is this concept?</h2><p>Aggregation documents ko stages ki pipeline se process karta hai.</p><h2>Why do we need it?</h2><p>Totals, averages aur reports database mein hi ban jaate hain.</p><h2>Simple Hinglish explanation</h2><p>$match chhaanta, $group jodta, $sort kram deta, $project fields banata hai. $match pehle rakhein.</p><h2>Real-world example</h2><p>Dukaan ki category wise bikri report.</p><h2>Syntax</h2><pre><code class='language-javascript'>items.aggregate([{ $match: {} }, { $group: { _id: &quot;$type&quot; } }]);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>import { MongoClient } from &quot;mongodb&quot;;\n\nconst client = new MongoClient(process.env.MONGODB_URI);\ntry {\n  await client.connect();\n  const items = client.db(&quot;course&quot;).collection(&quot;items&quot;);\n  await items.deleteMany({});\n  await items.insertMany([\n    { name: &quot;Pen&quot;, type: &quot;stationery&quot;, price: 10, qty: 5 },\n    { name: &quot;Book&quot;, type: &quot;stationery&quot;, price: 200, qty: 2 },\n    { name: &quot;Mouse&quot;, type: &quot;tech&quot;, price: 500, qty: 1 }\n  ]);\n  const report = await items.aggregate([\n    { $match: { qty: { $gt: 0 } } },\n    { $group: { _id: &quot;$type&quot;, value: { $sum: { $multiply: [&quot;$price&quot;, &quot;$qty&quot;] } } } },\n    { $sort: { value: -1 } }\n  ]).toArray();\n  for (const row of report) console.log(row._id, row.value);\n} finally {\n  await client.close();\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>mongo-app/   (&quot;type&quot;: &quot;module&quot;; npm install mongodb)\n├── .env    (MONGODB_URI=mongodb://127.0.0.1:27017)\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>Line-by-line explanation</h2><ul><li>$match available items leta hai.</li><li>$group type ke hisaab se.</li><li>$multiply price × qty.</li><li>$sort bade value pehle.</li></ul><h2>Expected output</h2><ul><li>tech 500</li><li>stationery 450</li></ul><h2>Common mistakes</h2><ul><li>$ lagana bhoolna field reference mein.</li><li>$match ko aakhir mein rakhna.</li><li>toArray bhoolna.</li></ul><h2>Practical assignment</h2><p>Har type mein items ki ginti aur average price nikalein.</p><h2>Interview questions</h2><ul><li>Pipeline kya hai?</li><li>$lookup kya karta hai?</li><li>find vs aggregate?</li></ul>",
 "quiz": [
  {
   "q": "Grouping stage?",
   "o": [
    "$group",
    "$sum",
    "$by"
   ],
   "a": 0,
   "e": "$group."
  },
  {
   "q": "Field reference kaise?",
   "o": [
    "price",
    "\"$price\"",
    "{price}"
   ],
   "a": 1,
   "e": "$ prefix."
  },
  {
   "q": "Doosri collection jodne ko?",
   "o": [
    "$join",
    "$merge only",
    "$lookup"
   ],
   "a": 2,
   "e": "$lookup."
  },
  {
   "q": "Performance ke liye $match?",
   "o": [
    "Jaldi",
    "Aakhir mein",
    "Kabhi nahi"
   ],
   "a": 0,
   "e": "Kam data."
  },
  {
   "q": "Total jodne wala?",
   "o": [
    "$add all",
    "$sum",
    "$count only"
   ],
   "a": 1,
   "e": "$sum."
  }
 ]
});
