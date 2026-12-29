registerLesson(154, {
 "objectives": [
  "Login verify karna",
  "Account enumeration aur brute force rokna"
 ],
 "html": "<h2>i</h2><p>Login credentials jaanch kar user ko pehchanta hai.</p><h2>m</h2><p>Sirf sahi user andar aaye.</p><h2>p</h2><p>Email se user dhoondein aur bcrypt.compare karein. Email galat ho ya password, ek hi message dein. Login par rate limit lagayein. Success par token ya session dete hain (agle lessons).</p><h2>o</h2><p>Guard naam aur ID dono milata hai.</p><h2>r</h2><pre><code class='language-javascript'>await bcrypt.compare(password, user.passwordHash);</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\nimport bcrypt from &quot;bcrypt&quot;;\nimport { rateLimit } from &quot;express-rate-limit&quot;;\n\nconst app = express();\napp.use(express.json({ limit: &quot;10kb&quot; }));\nconst users = new Map([[&quot;asha@x.com&quot;, await bcrypt.hash(&quot;secret123&quot;, 12)]]);\nconst dummy = await bcrypt.hash(&quot;not-a-real-password&quot;, 12);\nconst limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 });\n\napp.post(&quot;/login&quot;, limiter, async (req, res) =&gt; {\n  const email = String(req.body?.email ?? &quot;&quot;).trim().toLowerCase();\n  const hash = users.get(email);\n  const ok = await bcrypt.compare(String(req.body?.password ?? &quot;&quot;), hash ?? dummy);\n  if (!hash || !ok) return res.status(401).json({ error: &quot;Invalid email or password&quot; });\n  res.json({ message: &quot;Login verified&quot; });\n});\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>auth-app/   (&quot;type&quot;: &quot;module&quot;; npm install express bcrypt express-rate-limit)\n├── .env\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>e</h2><ul><li>Demo user startup par banta hai.</li><li>dummy hash se timing ek jaisi rehti hai.</li><li>limiter 15 minute mein 10 koshish.</li><li>Dono galtiyon par same message.</li></ul><h2>x</h2><p>Sahi password par Login verified, warna 401.</p><h2>p</h2><ul><li>Email not found alag batana.</li><li>Rate limit na lagana.</li><li>Password log karna.</li></ul><h2>r</h2><p>Failed attempts ka log (bina password) jodein.</p><h2>e</h2><ul><li>Enumeration kya hai?</li><li>Brute force kaise rokein?</li><li>HTTPS kyun?</li></ul>",
 "quiz": [
  {
   "q": "Password milane ka method?",
   "o": [
    "bcrypt.compare",
    "===",
    "bcrypt.decrypt"
   ],
   "a": 0,
   "e": "compare."
  },
  {
   "q": "Galat email par message?",
   "o": [
    "User not found",
    "Invalid email or password",
    "Hash bhejein"
   ],
   "a": 1,
   "e": "Generic."
  },
  {
   "q": "Brute force rokne ko?",
   "o": [
    "CORS",
    "gzip",
    "Rate limit"
   ],
   "a": 2,
   "e": "Limit."
  },
  {
   "q": "Login kis par bhejein?",
   "o": [
    "HTTPS",
    "HTTP",
    "Email"
   ],
   "a": 0,
   "e": "Encrypted."
  },
  {
   "q": "Login status fail par?",
   "o": [
    "200",
    "401",
    "301"
   ],
   "a": 1,
   "e": "401."
  }
 ]
});
