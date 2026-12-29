registerLesson(142, {
 "objectives": [
  "Document model samajhna",
  "Driver se connect karna"
 ],
 "html": "<h2>i</h2><p>MongoDB document database hai jo BSON documents rakhta hai.</p><h2>m</h2><p>JavaScript objects ke saath data aasaani se judta hai.</p><h2>p</h2><p>Database mein collections, collection mein documents. Har document ka unique _id. npm install mongodb official driver deta hai. Ek client banakar reuse karein. Code chalane ke liye local MongoDB ya Atlas chahiye.</p><h2>o</h2><p>Almari (database), folder (collection), form (document).</p><h2>r</h2><pre><code class='language-javascript'>const client = new MongoClient(uri);\nconst users = client.db(&quot;course&quot;).collection(&quot;users&quot;);</code></pre><h2>t</h2><pre><code class='language-javascript'>import { MongoClient } from &quot;mongodb&quot;;\n\nconst client = new MongoClient(process.env.MONGODB_URI);\ntry {\n  await client.connect();\n  const db = client.db(&quot;course&quot;);\n  const result = await db.command({ ping: 1 });\n  console.log(&quot;Connected:&quot;, result.ok);\n} finally {\n  await client.close();\n}</code></pre><h2> </h2><pre><code class='language-markup'>mongo-app/   (&quot;type&quot;: &quot;module&quot;; npm install mongodb)\n├── .env    (MONGODB_URI=mongodb://127.0.0.1:27017)\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>{</h2><ul><li>URI env se aati hai.</li><li>connect server se judta hai.</li><li>ping connection jaanchta hai.</li><li>finally connection band karta hai.</li></ul><h2> </h2><p>Connected: 1</p><h2>M</h2><ul><li>URI code mein likhna.</li><li>Har request par naya client.</li><li>MongoDB server chalu na karna.</li></ul><h2>o</h2><p>Apne server se connect karke database ka naam print karein.</p><h2>n</h2><ul><li>BSON kya hai?</li><li>_id kya hai?</li><li>Connection pool kya hai?</li></ul>",
 "quiz": [
  {
   "q": "MongoDB mein row jaisa?",
   "o": [
    "Document",
    "Schema",
    "Index"
   ],
   "a": 0,
   "e": "Document."
  },
  {
   "q": "Table jaisa?",
   "o": [
    "Database",
    "Collection",
    "Field"
   ],
   "a": 1,
   "e": "Collection."
  },
  {
   "q": "Default unique field?",
   "o": [
    "id only",
    "key",
    "_id"
   ],
   "a": 2,
   "e": "_id."
  },
  {
   "q": "Official Node package?",
   "o": [
    "mongodb",
    "mongo-css",
    "sqlite"
   ],
   "a": 0,
   "e": "mongodb."
  },
  {
   "q": "Client kitni baar?",
   "o": [
    "Har query",
    "Ek baar aur reuse",
    "Har route file"
   ],
   "a": 1,
   "e": "Pooling."
  }
 ]
});
