registerLesson(158, {
 "objectives": [
  "Auth middleware banana",
  "Bearer token padhna"
 ],
 "html": "<h2>i</h2><p>Protected route sirf valid token wale request ko allow karta hai.</p><h2>m</h2><p>Private data ko bachane ke liye.</p><h2>p</h2><p>Authorization: Bearer &lt;token&gt; padhein, verify karein, req.user set karein. Data query mein user id token se lein, body se nahi.</p><h2>o</h2><p>Show ke gate par ticket check.</p><h2>r</h2><pre><code class='language-javascript'>app.get(&quot;/me&quot;, requireAuth, handler);</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\nimport jwt from &quot;jsonwebtoken&quot;;\n\nconst app = express();\napp.use(express.json({ limit: &quot;10kb&quot; }));\nconst secret = process.env.JWT_SECRET;\nif (!secret) throw new Error(&quot;JWT_SECRET missing&quot;);\n\nfunction requireAuth(req, res, next) {\n  const [type, token] = (req.get(&quot;authorization&quot;) ?? &quot;&quot;).split(&quot; &quot;);\n  if (type !== &quot;Bearer&quot; || !token) return res.status(401).json({ error: &quot;Login required&quot; });\n  try {\n    req.user = jwt.verify(token, secret, { algorithms: [&quot;HS256&quot;] });\n    next();\n  } catch {\n    res.status(401).json({ error: &quot;Invalid or expired token&quot; });\n  }\n}\napp.get(&quot;/me&quot;, requireAuth, (req, res) =&gt; res.json({ id: req.user.sub }));\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>auth-app/   (&quot;type&quot;: &quot;module&quot;; npm install express jsonwebtoken)\n├── .env\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>e</h2><ul><li>Secret na ho to app shuru hi nahi.</li><li>Header se type aur token.</li><li>verify fail par 401.</li><li>req.user handler tak jaata hai.</li></ul><h2>x</h2><p>Bina token 401; sahi token par id.</p><h2>p</h2><ul><li>Token verify ki jagah decode.</li><li>Body ke userId par bharosa.</li><li>next() ke baad response.</li></ul><h2>r</h2><p>/my-notes banayein jo sirf apne notes de.</p><h2>e</h2><ul><li>Bearer kya hai?</li><li>req.user kyun?</li><li>Cookie vs header?</li></ul>",
 "quiz": [
  {
   "q": "Header ka naam?",
   "o": [
    "Authorization",
    "Auth-Type",
    "Token-Id"
   ],
   "a": 0,
   "e": "Standard."
  },
  {
   "q": "Token ke pehle shabd?",
   "o": [
    "Basic",
    "Bearer",
    "Key"
   ],
   "a": 1,
   "e": "Bearer."
  },
  {
   "q": "User id kahan se lein?",
   "o": [
    "Body",
    "Query",
    "Verified token"
   ],
   "a": 2,
   "e": "Trusted."
  },
  {
   "q": "Fail status?",
   "o": [
    "401",
    "201",
    "302"
   ],
   "a": 0,
   "e": "401."
  },
  {
   "q": "Frontend route guard kaafi?",
   "o": [
    "Haan",
    "Nahi",
    "Hamesha"
   ],
   "a": 1,
   "e": "Server zaroori."
  }
 ]
});
