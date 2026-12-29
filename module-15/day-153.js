registerLesson(153, {
 "objectives": [
  "Registration endpoint banana",
  "Input validate aur duplicate rokna"
 ],
 "html": "<h2>i</h2><p>Registration naya user account banata hai.</p><h2>m</h2><p>Har auth system yahin se shuru hota hai.</p><h2>p</h2><p>Email normalize karein, password ki lambai jaanchein, duplicate par 409, password hamesha hash karke rakhein aur response mein hash na bhejein. Demo mein Map hai; asli app mein unique index wala database.</p><h2>o</h2><p>Naya library card banwana.</p><h2>r</h2><pre><code class='language-javascript'>POST /register { email, password }</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\nimport bcrypt from &quot;bcrypt&quot;;\n\nconst app = express();\napp.use(express.json({ limit: &quot;10kb&quot; }));\nconst users = new Map();\n\napp.post(&quot;/register&quot;, async (req, res) =&gt; {\n  const email = String(req.body?.email ?? &quot;&quot;).trim().toLowerCase();\n  const password = String(req.body?.password ?? &quot;&quot;);\n  if (!/^\\S+@\\S+\\.\\S+$/.test(email) || password.length &lt; 8 || Buffer.byteLength(password) &gt; 72) {\n    return res.status(400).json({ error: &quot;Valid email and password of 8 to 72 bytes required&quot; });\n  }\n  const passwordHash = await bcrypt.hash(password, 12);\n  if (users.has(email)) return res.status(409).json({ error: &quot;Email already used&quot; });\n  users.set(email, { email, passwordHash });\n  res.status(201).json({ email });\n});\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>auth-app/   (&quot;type&quot;: &quot;module&quot;; npm install express bcrypt)\n├── .env\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>e</h2><ul><li>email lowercase hota hai.</li><li>bcrypt 72 byte se aage nahi padhta, isliye limit.</li><li>Hash save hota hai, password nahi.</li><li>Duplicate check hash ke baad, set se theek pehle.</li></ul><h2>x</h2><p>Pehli baar 201, dobara 409, chhota password 400.</p><h2>p</h2><ul><li>Plain password save karna.</li><li>Hash response mein bhejna.</li><li>Sirf frontend validation.</li></ul><h2>r</h2><p>Mongoose model aur unique index ke saath likhein.</p><h2>e</h2><ul><li>409 kab?</li><li>Email normalize kyun?</li><li>Race condition kaise rokein?</li></ul>",
 "quiz": [
  {
   "q": "Duplicate email status?",
   "o": [
    "409",
    "200",
    "401"
   ],
   "a": 0,
   "e": "Conflict."
  },
  {
   "q": "Password kaise rakhein?",
   "o": [
    "Plain",
    "Hash",
    "Base64"
   ],
   "a": 1,
   "e": "Hash."
  },
  {
   "q": "Response mein kya na ho?",
   "o": [
    "email",
    "status",
    "passwordHash"
   ],
   "a": 2,
   "e": "Secret."
  },
  {
   "q": "Database mein duplicate rokne ko?",
   "o": [
    "Unique index",
    "CSS",
    "lean"
   ],
   "a": 0,
   "e": "Index."
  },
  {
   "q": "bcrypt ki input limit?",
   "o": [
    "8 bytes",
    "72 bytes",
    "1 MB"
   ],
   "a": 1,
   "e": "72 bytes."
  }
 ]
});
