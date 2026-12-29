registerLesson(147, {
 "objectives": [
  "Mongoose install aur connect karna",
  "Pehla model"
 ],
 "html": "<h2>What is this concept?</h2><p>Mongoose MongoDB ke liye object modeling library hai.</p><h2>Why do we need it?</h2><p>Schema, validation aur helpers milte hain.</p><h2>Simple Hinglish explanation</h2><p>npm install mongoose. connect ek baar karein. model se create aur find karein. lean() sada object deta hai aur padhne mein halka hai.</p><h2>Real-world example</h2><p>Form ka fixed format jo har entry ko sahi rakhta hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>await mongoose.connect(uri);\nconst User = mongoose.model(&quot;User&quot;, schema);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>import mongoose from &quot;mongoose&quot;;\n\nawait mongoose.connect(process.env.MONGODB_URI, { dbName: &quot;course&quot; });\nconst Cat = mongoose.model(&quot;Cat&quot;, new mongoose.Schema({ name: String }));\n\nawait Cat.deleteMany({});\nawait Cat.create({ name: &quot;Milo&quot; });\nconst cat = await Cat.findOne({ name: &quot;Milo&quot; }).lean();\nconsole.log(cat.name);\nawait mongoose.disconnect();</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>mongo-app/   (&quot;type&quot;: &quot;module&quot;; npm install mongoose)\n├── .env    (MONGODB_URI=mongodb://127.0.0.1:27017)\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>Line-by-line explanation</h2><ul><li>connect database se jodta hai.</li><li>model Cat collection (cats) se juda hai.</li><li>create document save karta hai.</li><li>lean sada object deta hai.</li></ul><h2>Expected output</h2><p>Milo</p><h2>Common mistakes</h2><ul><li>connect ka await bhoolna.</li><li>Har request par connect.</li><li>Model do baar define karna.</li></ul><h2>Practical assignment</h2><p>Book model banakar teen books save karein.</p><h2>Interview questions</h2><ul><li>Mongoose vs driver?</li><li>lean kya hai?</li><li>Model aur collection ka naam?</li></ul>",
 "quiz": [
  {
   "q": "Mongoose kya hai?",
   "o": [
    "ODM library",
    "Database",
    "Server"
   ],
   "a": 0,
   "e": "Object Document Mapper."
  },
  {
   "q": "Document banane ka method?",
   "o": [
    "Model.make",
    "Model.create",
    "Model.put"
   ],
   "a": 1,
   "e": "create."
  },
  {
   "q": "Sada JS object ke liye?",
   "o": [
    "raw()",
    "json()",
    "lean()"
   ],
   "a": 2,
   "e": "lean."
  },
  {
   "q": "Cat model ki default collection?",
   "o": [
    "cats",
    "Cat",
    "catList"
   ],
   "a": 0,
   "e": "Plural lowercase."
  },
  {
   "q": "connect kab?",
   "o": [
    "Har query",
    "App start par",
    "Kabhi nahi"
   ],
   "a": 1,
   "e": "Ek baar."
  }
 ]
});
