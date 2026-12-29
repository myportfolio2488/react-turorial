registerLesson(151, {
 "objectives": [
  "Express ko MongoDB se jodna",
  "Async CRUD routes"
 ],
 "html": "<h2>What is this concept?</h2><p>Integration mein API data database mein save karti aur padhti hai.</p><h2>Why do we need it?</h2><p>Restart ke baad bhi data bacha rahe.</p><h2>Simple Hinglish explanation</h2><p>Pehle connect karein, phir listen. Id validate karein, errors central handler mein. Input se sirf allowed fields lein.</p><h2>Real-world example</h2><p>Counter (API) aur godown (database) ka jodna.</p><h2>Syntax</h2><pre><code class='language-javascript'>await mongoose.connect(uri);\napp.listen(3000);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\nimport mongoose from &quot;mongoose&quot;;\n\nconst Note = mongoose.model(&quot;Note&quot;, new mongoose.Schema({\n  text: { type: String, required: true, trim: true, maxlength: 200 }\n}));\nconst app = express();\napp.use(express.json());\n\napp.get(&quot;/notes&quot;, async (req, res) =&gt; res.json(await Note.find().lean()));\napp.post(&quot;/notes&quot;, async (req, res) =&gt; {\n  const note = await Note.create({ text: req.body?.text });\n  res.status(201).json(note);\n});\napp.delete(&quot;/notes/:id&quot;, async (req, res) =&gt; {\n  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: &quot;Invalid id&quot; });\n  const note = await Note.findByIdAndDelete(req.params.id);\n  if (!note) return res.status(404).json({ error: &quot;Not found&quot; });\n  res.sendStatus(204);\n});\napp.use((err, req, res, next) =&gt; {\n  const bad = err.name === &quot;ValidationError&quot;;\n  res.status(bad ? 400 : 500).json({ error: bad ? err.message : &quot;Server error&quot; });\n});\n\nawait mongoose.connect(process.env.MONGODB_URI, { dbName: &quot;course&quot; });\napp.listen(3000, () =&gt; console.log(&quot;API on 3000&quot;));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>notes-api/   (npm install express mongoose)\n├── .env\n└── server.js  (node --env-file=.env server.js)</code></pre><h2>Line-by-line explanation</h2><ul><li>Schema text ko jaanchta hai.</li><li>Routes async hain.</li><li>Invalid id par 400.</li><li>Database connect ke baad listen.</li></ul><h2>Expected output</h2><p>Note banane par 201; khali text par 400; restart ke baad bhi notes bane rahte hain.</p><h2>Common mistakes</h2><ul><li>req.body poora save karna.</li><li>Invalid id na jaanchna.</li><li>Connect se pehle requests lena.</li></ul><h2>Practical assignment</h2><p>PATCH route runValidators ke saath jodein.</p><h2>Interview questions</h2><ul><li>Connection kahan rakhein?</li><li>CastError kya hai?</li><li>Graceful shutdown?</li></ul>",
 "quiz": [
  {
   "q": "listen kab?",
   "o": [
    "Connect ke baad",
    "Connect se pehle zaroori",
    "Kabhi nahi"
   ],
   "a": 0,
   "e": "DB taiyar ho."
  },
  {
   "q": "Id jaanchne wala?",
   "o": [
    "mongoose.checkId",
    "mongoose.isValidObjectId",
    "isNaN"
   ],
   "a": 1,
   "e": "isValidObjectId."
  },
  {
   "q": "Validation fail status?",
   "o": [
    "500",
    "200",
    "400"
   ],
   "a": 2,
   "e": "Client error."
  },
  {
   "q": "Delete by id?",
   "o": [
    "findByIdAndDelete",
    "removeByName",
    "dropId"
   ],
   "a": 0,
   "e": "Model method."
  },
  {
   "q": "Restart par DB data?",
   "o": [
    "Mit jaata hai",
    "Bana rehta hai",
    "HTML mein jaata hai"
   ],
   "a": 1,
   "e": "Persistent."
  }
 ]
});
