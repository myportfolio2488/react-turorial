registerLesson(144, {
 "objectives": [
  "Database aur collection banana",
  "Index lagana"
 ],
 "html": "<h2>i</h2><p>Database collections ka group aur collection documents ka group hai.</p><h2>m</h2><p>Data ko feature ke hisaab se alag rakhne ke liye.</p><h2>p</h2><p>MongoDB pehle insert par database aur collection bana deta hai. createIndex se index; unique index duplicate rokta hai. listCollections se naam dekhein.</p><h2>o</h2><p>School ke register: students, teachers.</p><h2>r</h2><pre><code class='language-javascript'>await db.collection(&quot;users&quot;).createIndex({ email: 1 }, { unique: true });</code></pre><h2>t</h2><pre><code class='language-javascript'>import { MongoClient } from &quot;mongodb&quot;;\n\nconst client = new MongoClient(process.env.MONGODB_URI);\ntry {\n  await client.connect();\n  const db = client.db(&quot;course&quot;);\n  const students = db.collection(&quot;students&quot;);\n  await students.deleteMany({});\n  await students.createIndex({ email: 1 }, { unique: true });\n  await students.insertOne({ email: &quot;a@x.com&quot; });\n  try {\n    await students.insertOne({ email: &quot;a@x.com&quot; });\n  } catch (e) {\n    console.log(&quot;Duplicate code:&quot;, e.code);\n  }\n  console.log(await students.countDocuments());\n} finally {\n  await client.close();\n}</code></pre><h2> </h2><pre><code class='language-markup'>mongo-app/   (&quot;type&quot;: &quot;module&quot;; npm install mongodb)\n├── .env    (MONGODB_URI=mongodb://127.0.0.1:27017)\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>{</h2><ul><li>deleteMany practice data saaf karta hai.</li><li>unique index banta hai.</li><li>Doosra insert fail hota hai.</li><li>countDocuments ginti deta hai.</li></ul><h2> </h2><ul><li>Duplicate code: 11000</li><li>1</li></ul><h2>M</h2><ul><li>Production par deleteMany({}).</li><li>Naam ki spelling se nayi collection.</li><li>Bekaar indexes.</li></ul><h2>o</h2><p>books collection par unique isbn index banayein.</p><h2>n</h2><ul><li>Collection kab banti hai?</li><li>Unique index kya hai?</li><li>Capped collection kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Collection kab banti hai?",
   "o": [
    "Pehle write par bhi",
    "Sirf GUI se",
    "Kabhi nahi"
   ],
   "a": 0,
   "e": "Lazy create."
  },
  {
   "q": "Duplicate key error code?",
   "o": [
    "404",
    "11000",
    "500"
   ],
   "a": 1,
   "e": "11000."
  },
  {
   "q": "Index banane wala?",
   "o": [
    "addIndexNow",
    "indexing",
    "createIndex"
   ],
   "a": 2,
   "e": "createIndex."
  },
  {
   "q": "deleteMany({}) kya karta hai?",
   "o": [
    "Saare documents hatata hai",
    "Ek hatata hai",
    "Kuchh nahi"
   ],
   "a": 0,
   "e": "Khali filter."
  },
  {
   "q": "1 ka matlab index mein?",
   "o": [
    "Unique",
    "Ascending",
    "True only"
   ],
   "a": 1,
   "e": "Order."
  }
 ]
});
