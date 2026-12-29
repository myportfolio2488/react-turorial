registerLesson(131, {
 "objectives": [
  "Route params aur query padhna",
  "Router se routes baantna"
 ],
 "html": "<h2>What is this concept?</h2><p>Route method aur path ko handler se jodta hai.</p><h2>Why do we need it?</h2><p>API ke har resource ke alag raaste.</p><h2>Simple Hinglish explanation</h2><p>req.params path ke hisse, req.query ? wali values, express.json() ke baad req.body. express.Router() se related routes alag karein.</p><h2>Real-world example</h2><p>Office ke counters: har kaam ki alag khidki.</p><h2>Syntax</h2><pre><code class='language-javascript'>router.get(&quot;/:id&quot;, handler);\napp.use(&quot;/api/books&quot;, router);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\n\nconst app = express();\nconst router = express.Router();\nconst books = [{ id: 1, title: &quot;Node&quot; }, { id: 2, title: &quot;React&quot; }];\n\nrouter.get(&quot;/&quot;, (req, res) =&gt; {\n  const q = String(req.query.q ?? &quot;&quot;).toLowerCase();\n  res.json(books.filter(b =&gt; b.title.toLowerCase().includes(q)));\n});\nrouter.get(&quot;/:id&quot;, (req, res) =&gt; {\n  const book = books.find(b =&gt; b.id === Number(req.params.id));\n  if (!book) return res.status(404).json({ error: &quot;Not found&quot; });\n  res.json(book);\n});\napp.use(&quot;/api/books&quot;, router);\napp.listen(3000);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>node-app/\n├── package.json\n└── server.js</code></pre><h2>Line-by-line explanation</h2><ul><li>router books ke routes rakhta hai.</li><li>query se filter.</li><li>:id param string hai, Number banaya.</li><li>Na mile to 404.</li></ul><h2>Expected output</h2><p>/api/books?q=re par React; /api/books/1 par Node; /api/books/9 par 404.</p><h2>Common mistakes</h2><ul><li>Param ko number samajhna.</li><li>return bhool kar do response.</li><li>Express 4 wala app.get(&quot;*&quot;) v5 mein.</li></ul><h2>Practical assignment</h2><p>authors router banayein.</p><h2>Interview questions</h2><ul><li>params vs query?</li><li>Router ka fayda?</li><li>Express 5 mein wildcard kaise?</li></ul>",
 "quiz": [
  {
   "q": "/books/:id ki value?",
   "o": [
    "req.params.id",
    "req.query.id",
    "req.id"
   ],
   "a": 0,
   "e": "params."
  },
  {
   "q": "?q=a kahan?",
   "o": [
    "req.body",
    "req.query",
    "req.head"
   ],
   "a": 1,
   "e": "query."
  },
  {
   "q": "Routes alag karne ko?",
   "o": [
    "express.Split",
    "app.group",
    "express.Router"
   ],
   "a": 2,
   "e": "Router."
  },
  {
   "q": "Status ke saath JSON?",
   "o": [
    "res.status(404).json()",
    "res.json.404",
    "res(404)"
   ],
   "a": 0,
   "e": "Chain."
  },
  {
   "q": "Param ka type?",
   "o": [
    "Number",
    "String",
    "Boolean"
   ],
   "a": 1,
   "e": "String."
  }
 ]
});
