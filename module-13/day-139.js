registerLesson(139, {
 "objectives": [
  "Sab concepts jodna",
  "Notes API banana"
 ],
 "html": "<h2>i</h2><p>Backend mini project: validation aur error handling wali Notes API.</p><h2>m</h2><p>Module 13 ki practice.</p><h2>p</h2><p>Requirements: list, create, delete, health, 404 aur errors. Setup: npm init -y, type module, npm install express, node --env-file=.env server.js. Testing: curl ya Postman se har route aur galat input. Deploy: Node host par PORT env use karein. Data memory mein hai; database Module 14 mein.</p><h2>o</h2><p>Chhoti dukaan jo poori chalti hai.</p><h2>r</h2><pre><code class='language-javascript'>GET /notes, POST /notes, DELETE /notes/:id</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\n\nconst app = express();\nconst PORT = Number(process.env.PORT) || 3000;\nconst notes = new Map();\n\napp.use(express.json({ limit: &quot;10kb&quot; }));\napp.get(&quot;/health&quot;, (req, res) =&gt; res.json({ ok: true }));\napp.get(&quot;/notes&quot;, (req, res) =&gt; res.json([...notes.values()]));\napp.post(&quot;/notes&quot;, (req, res) =&gt; {\n  const text = typeof req.body?.text === &quot;string&quot; ? req.body.text.trim() : &quot;&quot;;\n  if (!text || text.length &gt; 200) return res.status(400).json({ error: &quot;Text must be 1 to 200 characters&quot; });\n  const note = { id: crypto.randomUUID(), text };\n  notes.set(note.id, note);\n  res.status(201).json(note);\n});\napp.delete(&quot;/notes/:id&quot;, (req, res) =&gt; {\n  if (!notes.delete(req.params.id)) return res.status(404).json({ error: &quot;Note not found&quot; });\n  res.sendStatus(204);\n});\napp.use((req, res) =&gt; res.status(404).json({ error: &quot;Route not found&quot; }));\napp.use((err, req, res, next) =&gt; res.status(err.status || 500).json({ error: &quot;Request failed&quot; }));\napp.listen(PORT, () =&gt; console.log(`Notes API on ${PORT}`));</code></pre><h2> </h2><pre><code class='language-markup'>notes-api/\n├── package.json\n├── .env\n└── server.js</code></pre><h2>e</h2><ul><li>Map notes rakhta hai.</li><li>Body 10kb tak.</li><li>POST validation karta hai.</li><li>Delete na mile to 404.</li><li>Aakhir mein error handlers.</li></ul><h2>x</h2><p>Note banane par id aur text; delete par 204.</p><h2>p</h2><ul><li>Validation chhodna.</li><li>Memory ko permanent samajhna.</li><li>PORT hardcode.</li></ul><h2>r</h2><p>PATCH route aur tests jodein.</p><h2>e</h2><ul><li>Project ko layers mein kaise todenge?</li><li>Idempotency?</li><li>Rate limiting kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Restart par notes?",
   "o": [
    "Mit jaate hain",
    "Bachte hain",
    "Disk par"
   ],
   "a": 0,
   "e": "Memory."
  },
  {
   "q": "Unique id?",
   "o": [
    "Date only",
    "crypto.randomUUID()",
    "index"
   ],
   "a": 1,
   "e": "UUID."
  },
  {
   "q": "Body limit kyun?",
   "o": [
    "Design",
    "SEO",
    "Bade requests rokne ko"
   ],
   "a": 2,
   "e": "Safety."
  },
  {
   "q": "Galat delete id?",
   "o": [
    "404",
    "204",
    "201"
   ],
   "a": 0,
   "e": "Not found."
  },
  {
   "q": "Port kahan se?",
   "o": [
    "HTML",
    "process.env.PORT",
    "CSS"
   ],
   "a": 1,
   "e": "Env."
  }
 ]
});
