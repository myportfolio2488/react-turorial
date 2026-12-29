registerLesson(138, {
 "objectives": [
  "curl/Postman se test",
  "Automated API test likhna"
 ],
 "html": "<h2>i</h2><p>API testing endpoints ke status aur data jaanchna hai.</p><h2>m</h2><p>Frontend se pehle galti pakdi jaati hai.</p><h2>p</h2><p>Manual ke liye curl ya Postman; automated ke liye node:test aur supertest. App ko listen se alag export karein taaki test port ke bina chale.</p><h2>o</h2><p>Exam se pehle mock test.</p><h2>r</h2><pre><code class='language-bash'>npm install -D supertest\nnode --test</code></pre><h2>t</h2><pre><code class='language-javascript'>import test from &quot;node:test&quot;;\nimport assert from &quot;node:assert/strict&quot;;\nimport express from &quot;express&quot;;\nimport request from &quot;supertest&quot;;\n\nconst app = express();\napp.get(&quot;/health&quot;, (req, res) =&gt; res.json({ ok: true }));\n\ntest(&quot;GET /health returns ok&quot;, async () =&gt; {\n  const res = await request(app).get(&quot;/health&quot;);\n  assert.equal(res.status, 200);\n  assert.deepEqual(res.body, { ok: true });\n});</code></pre><h2> </h2><pre><code class='language-markup'>node-app/   (npm install express; npm install -D supertest)\n└── health.test.js</code></pre><h2>e</h2><ul><li>node:test built-in runner hai.</li><li>supertest app ko bina listen bulata hai.</li><li>assert status aur body jaanchta hai.</li></ul><h2>x</h2><p>node --test par 1 test pass.</p><h2>p</h2><ul><li>Sirf success case test karna.</li><li>Production data par test.</li><li>await bhoolna.</li></ul><h2>r</h2><p>404 aur 400 cases ke tests likhein.</p><h2>e</h2><ul><li>Integration test kya hai?</li><li>Status kyun jaanchein?</li><li>Test data kaise sambhalein?</li></ul>",
 "quiz": [
  {
   "q": "Built-in runner command?",
   "o": [
    "node --test",
    "npm check node",
    "node -t css"
   ],
   "a": 0,
   "e": "--test."
  },
  {
   "q": "supertest kya karta hai?",
   "o": [
    "DB banata hai",
    "HTTP requests test karta hai",
    "Build"
   ],
   "a": 1,
   "e": "API test."
  },
  {
   "q": "Equality jaanch?",
   "o": [
    "log",
    "print",
    "assert"
   ],
   "a": 2,
   "e": "assert."
  },
  {
   "q": "Test mein listen zaroori?",
   "o": [
    "Nahi, supertest sambhalta hai",
    "Haan",
    "Do baar"
   ],
   "a": 0,
   "e": "Nahi."
  },
  {
   "q": "Kya test karein?",
   "o": [
    "Sirf success",
    "Success aur failure",
    "Kuchh nahi"
   ],
   "a": 1,
   "e": "Dono."
  }
 ]
});
