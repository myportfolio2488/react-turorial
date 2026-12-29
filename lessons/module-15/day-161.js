registerLesson(161, {
 "objectives": [
  "Security headers aur limits",
  "Deploy checklist"
 ],
 "html": "<h2>i</h2><p>Security best practices attack ka khatra kam karne ki aadatein hain.</p><h2>m</h2><p>Ek chhoti galti poora data khol sakti hai.</p><h2>p</h2><p>HTTPS, helmet headers, rate limit, chhoti body limit, secrets env mein, dependencies update (npm audit), generic errors, least privilege aur backup. Koi ek tool poori suraksha nahi deta.</p><h2>o</h2><p>Ghar par taala, CCTV aur insurance, sab saath.</p><h2>r</h2><pre><code class='language-javascript'>app.use(helmet());</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\nimport helmet from &quot;helmet&quot;;\nimport { rateLimit } from &quot;express-rate-limit&quot;;\n\nconst app = express();\napp.use(express.json({ limit: &quot;10kb&quot; }));\napp.disable(&quot;x-powered-by&quot;);\napp.use(helmet());\napp.use(rateLimit({ windowMs: 60 * 1000, limit: 100 }));\napp.get(&quot;/health&quot;, (req, res) =&gt; res.json({ ok: true }));\napp.use((err, req, res, next) =&gt; {\n  console.error(err.message);\n  res.status(err.status || 500).json({ error: &quot;Request failed&quot; });\n});\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>auth-app/   (&quot;type&quot;: &quot;module&quot;; npm install express helmet express-rate-limit)\n├── .env\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>e</h2><ul><li>helmet security headers jodta hai.</li><li>rateLimit ek minute mein 100 request.</li><li>Body 10kb tak.</li><li>Error ki andar ki detail nahi bhejte.</li></ul><h2>x</h2><p>/health par ok, saath mein security headers.</p><h2>p</h2><ul><li>Stack trace bhejna.</li><li>Purani dependencies.</li><li>Proxy ke peeche trust proxy par dhyan na dena.</li></ul><h2>r</h2><p>Apne project par npm audit chalakar report padhein.</p><h2>e</h2><ul><li>OWASP Top 10 kya hai?</li><li>XSS vs CSRF?</li><li>Secret rotation?</li></ul>",
 "quiz": [
  {
   "q": "Headers ke liye?",
   "o": [
    "helmet",
    "multer",
    "nodemon"
   ],
   "a": 0,
   "e": "helmet."
  },
  {
   "q": "Dependency jaanch?",
   "o": [
    "npm test-only",
    "npm audit",
    "npm ping"
   ],
   "a": 1,
   "e": "audit."
  },
  {
   "q": "Error response mein?",
   "o": [
    "Stack",
    "Secret",
    "Generic message"
   ],
   "a": 2,
   "e": "Safe."
  },
  {
   "q": "Transport security?",
   "o": [
    "HTTPS",
    "HTTP",
    "FTP"
   ],
   "a": 0,
   "e": "TLS."
  },
  {
   "q": "Ek tool se poori suraksha?",
   "o": [
    "Haan",
    "Nahi",
    "Sirf helmet se"
   ],
   "a": 1,
   "e": "Layers."
  }
 ]
});
