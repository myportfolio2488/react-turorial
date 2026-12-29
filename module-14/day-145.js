registerLesson(145, {
 "objectives": [
  "Insert, find, update, delete",
  "Result padhna"
 ],
 "html": "<h2>i</h2><p>CRUD documents par chaar basic operations hain.</p><h2>m</h2><p>Har app ka data kaam yahi hai.</p><h2>p</h2><p>insertOne, find/findOne, updateOne ($set ke saath), deleteOne. _id ObjectId hota hai, string se ObjectId banana padta hai.</p><h2>o</h2><p>Contact diary.</p><h2>r</h2><pre><code class='language-javascript'>updateOne({ _id }, { $set: { age: 25 } });</code></pre><h2>t</h2><pre><code class='language-javascript'>import { MongoClient } from &quot;mongodb&quot;;\n\nconst client = new MongoClient(process.env.MONGODB_URI);\ntry {\n  await client.connect();\n  const db = client.db(&quot;course&quot;);\n  const users = db.collection(&quot;users&quot;);\n  await users.deleteMany({});\n  const { insertedId } = await users.insertOne({ name: &quot;Asha&quot;, age: 24 });\n  await users.updateOne({ _id: insertedId }, { $set: { age: 25 } });\n  const user = await users.findOne({ _id: insertedId });\n  console.log(user.name, user.age);\n  const { deletedCount } = await users.deleteOne({ _id: insertedId });\n  console.log(deletedCount);\n} finally {\n  await client.close();\n}</code></pre><h2> </h2><pre><code class='language-markup'>mongo-app/   (&quot;type&quot;: &quot;module&quot;; npm install mongodb)\n├── .env    (MONGODB_URI=mongodb://127.0.0.1:27017)\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>{</h2><ul><li>insertOne id lautata hai.</li><li>$set sirf age badalta hai.</li><li>findOne document deta hai.</li><li>deletedCount batata hai kitne hate.</li></ul><h2> </h2><ul><li>Asha 25</li><li>1</li></ul><h2>M</h2><ul><li>$set bhoolna.</li><li>_id ko string se compare.</li><li>User ka poora object filter banana.</li></ul><h2>o</h2><p>insertMany se teen users jodkar list karein.</p><h2>n</h2><ul><li>updateOne vs replaceOne?</li><li>ObjectId kya hai?</li><li>find kya lautata hai?</li></ul>",
 "quiz": [
  {
   "q": "Ek document jodna?",
   "o": [
    "insertOne",
    "addOne",
    "putOne"
   ],
   "a": 0,
   "e": "insertOne."
  },
  {
   "q": "Field badalne ka operator?",
   "o": [
    "$put",
    "$set",
    "$new"
   ],
   "a": 1,
   "e": "$set."
  },
  {
   "q": "find kya deta hai?",
   "o": [
    "Ek object",
    "String",
    "Cursor"
   ],
   "a": 2,
   "e": "toArray se list."
  },
  {
   "q": "findOne na mile to?",
   "o": [
    "null",
    "undefined",
    "[]"
   ],
   "a": 0,
   "e": "null."
  },
  {
   "q": "Id string ko?",
   "o": [
    "Number",
    "new ObjectId(id)",
    "JSON"
   ],
   "a": 1,
   "e": "ObjectId."
  }
 ]
});
