registerLesson(134, {
 "objectives": [
  "CRUD endpoints banana",
  "Input validate karna"
 ],
 "html": "<h2>i</h2><p>REST API resources par create, read, update, delete deta hai.</p><h2>m</h2><p>React frontend isi se baat karta hai.</p><h2>p</h2><p>GET list, POST create (201), PATCH update, DELETE (204). Input hamesha jaanchein. Yahan data memory mein hai, restart par mit jaata hai.</p><h2>o</h2><p>Register jisme entry jodna, dekhna, sudhaarna, katna.</p><h2>r</h2><pre><code class='language-javascript'>app.post(&quot;/tasks&quot;, (req, res) =&gt; res.status(201).json(task));</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\n\nconst app = express();\napp.use(express.json());\nlet tasks = [];\nlet nextId = 1;\nconst clean = v =&gt; (typeof v === &quot;string&quot; ? v.trim() : &quot;&quot;);\n\napp.get(&quot;/tasks&quot;, (req, res) =&gt; res.json(tasks));\napp.post(&quot;/tasks&quot;, (req, res) =&gt; {\n  const title = clean(req.body?.title);\n  if (!title) return res.status(400).json({ error: &quot;Title required&quot; });\n  const task = { id: nextId++, title, done: false };\n  tasks.push(task);\n  res.status(201).json(task);\n});\napp.patch(&quot;/tasks/:id&quot;, (req, res) =&gt; {\n  const task = tasks.find(t =&gt; t.id === Number(req.params.id));\n  if (!task) return res.sendStatus(404);\n  if (typeof req.body?.done === &quot;boolean&quot;) task.done = req.body.done;\n  res.json(task);\n});\napp.delete(&quot;/tasks/:id&quot;, (req, res) =&gt; {\n  tasks = tasks.filter(t =&gt; t.id !== Number(req.params.id));\n  res.sendStatus(204);\n});\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>node-app/   (&quot;type&quot;: &quot;module&quot;; npm install express)\n└── app.js</code></pre><h2>e</h2><ul><li>clean input ko safe string banata hai.</li><li>POST 400 ya 201 deta hai.</li><li>PATCH sirf boolean done badalta hai.</li><li>DELETE 204 bina body.</li></ul><h2>x</h2><p>POST {&quot;title&quot;:&quot;Learn&quot;} par id 1 wala task; khali title par 400.</p><h2>p</h2><ul><li>req.body par bharosa.</li><li>Poora body object save karna.</li><li>Har case mein 200.</li></ul><h2>r</h2><p>GET /tasks/:id jodein.</p><h2>e</h2><ul><li>REST constraints?</li><li>201 aur 204?</li><li>Validation kahan?</li></ul>",
 "quiz": [
  {
   "q": "Create ka status?",
   "o": [
    "201",
    "204",
    "302"
   ],
   "a": 0,
   "e": "Created."
  },
  {
   "q": "Galat input?",
   "o": [
    "500",
    "400",
    "201"
   ],
   "a": 1,
   "e": "Bad request."
  },
  {
   "q": "204 mein body?",
   "o": [
    "JSON",
    "HTML",
    "Khali"
   ],
   "a": 2,
   "e": "No content."
  },
  {
   "q": "Memory data restart par?",
   "o": [
    "Mit jaata hai",
    "Bachta hai",
    "DB mein jaata hai"
   ],
   "a": 0,
   "e": "RAM."
  },
  {
   "q": "Kuchh update?",
   "o": [
    "GET",
    "PATCH",
    "HEAD"
   ],
   "a": 1,
   "e": "PATCH."
  }
 ]
});
