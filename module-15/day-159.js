registerLesson(159, {
 "objectives": [
  "Roles se access rokna",
  "Reusable authorize middleware"
 ],
 "html": "<h2>i</h2><p>RBAC role ke hisaab se permission deta hai.</p><h2>m</h2><p>Admin ke kaam aam user na kar sake.</p><h2>p</h2><p>requireAuth ke baad authorize(&quot;admin&quot;) lagayein. Role server ke bharosemand data se aaye. Default deny rakhein.</p><h2>o</h2><p>Staff, manager aur owner ki alag chaabiyan.</p><h2>r</h2><pre><code class='language-javascript'>const authorize = (...roles) =&gt; (req, res, next) =&gt; {};</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\nconst app = express();\napp.use(express.json({ limit: &quot;10kb&quot; }));\n// Demo: asli app mein req.user requireAuth verified token se set karta hai\nconst demoUsers = { a1: { role: &quot;admin&quot; }, u1: { role: &quot;user&quot; } };\napp.use((req, res, next) =&gt; {\n  req.user = demoUsers[req.get(&quot;x-demo-user&quot;)];\n  next();\n});\nconst authorize = (...roles) =&gt; (req, res, next) =&gt; {\n  if (!req.user) return res.sendStatus(401);\n  if (!roles.includes(req.user.role)) return res.sendStatus(403);\n  next();\n};\napp.delete(&quot;/users/:id&quot;, authorize(&quot;admin&quot;), (req, res) =&gt; res.sendStatus(204));\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>auth-app/   (&quot;type&quot;: &quot;module&quot;; npm install express)\n├── .env\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>e</h2><ul><li>Demo header sirf seekhne ke liye; production mein kabhi nahi.</li><li>authorize roles leta hai.</li><li>401 aur 403 alag.</li><li>Admin ko 204.</li></ul><h2>x</h2><p>a1 se DELETE par 204, u1 se 403, bina header 401.</p><h2>p</h2><ul><li>Role client body se lena.</li><li>Default allow.</li><li>Sirf UI chhupana.</li></ul><h2>r</h2><p>editor role aur PATCH route jodein.</p><h2>e</h2><ul><li>RBAC vs ABAC?</li><li>Least privilege?</li><li>Role badle to token?</li></ul>",
 "quiz": [
  {
   "q": "authorize kis ke baad?",
   "o": [
    "requireAuth",
    "listen",
    "static"
   ],
   "a": 0,
   "e": "Pehle pehchaan."
  },
  {
   "q": "Role galat ho?",
   "o": [
    "401",
    "403",
    "200"
   ],
   "a": 1,
   "e": "Forbidden."
  },
  {
   "q": "Role kahan se?",
   "o": [
    "Client input",
    "URL",
    "Server ka bharosemand data"
   ],
   "a": 2,
   "e": "Trusted."
  },
  {
   "q": "Default policy?",
   "o": [
    "Deny",
    "Allow",
    "Random"
   ],
   "a": 0,
   "e": "Deny."
  },
  {
   "q": "Least privilege?",
   "o": [
    "Sab admin",
    "Sirf zaroori permission",
    "Koi nahi login"
   ],
   "a": 1,
   "e": "Minimum."
  }
 ]
});
