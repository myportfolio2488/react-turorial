registerLesson(160, {
 "objectives": [
  "CORS sahi set karna",
  "Schema se input validate karna"
 ],
 "html": "<h2>i</h2><p>CORS browser ko batata hai kaunsa origin response padh sakta hai. Validation input jaanchta hai.</p><h2>m</h2><p>Galat origin aur galat data dono se bachav.</p><h2>p</h2><p>CORS auth nahi hai; curl par laagu nahi. Allowed origin ki list dein. zod se body parse karein; anjaan fields hat jaate hain.</p><h2>o</h2><p>Guest list aur bag check.</p><h2>r</h2><pre><code class='language-javascript'>app.use(cors({ origin: [&quot;http://localhost:5173&quot;] }));</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\nimport cors from &quot;cors&quot;;\nimport { z } from &quot;zod&quot;;\n\nconst app = express();\napp.use(express.json({ limit: &quot;10kb&quot; }));\napp.use(cors({ origin: [&quot;http://localhost:5173&quot;] }));\nconst schema = z.object({ name: z.string().trim().min(2).max(50), age: z.number().int().min(13) });\n\napp.post(&quot;/profile&quot;, (req, res) =&gt; {\n  const result = schema.safeParse(req.body);\n  if (!result.success) return res.status(400).json({ fields: result.error.issues.map(i =&gt; i.path.join(&quot;.&quot;)) });\n  res.json(result.data);\n});\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>auth-app/   (&quot;type&quot;: &quot;module&quot;; npm install express cors zod)\n├── .env\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>e</h2><ul><li>cors sirf Vite origin allow karta hai.</li><li>schema rules deta hai.</li><li>safeParse throw nahi karta.</li><li>Galat fields ke naam lautte hain.</li></ul><h2>x</h2><p>Sahi body par saaf data; galat par 400 aur field names.</p><h2>p</h2><ul><li>Credentials ke saath origin *.</li><li>CORS ko security wall samajhna.</li><li>Query object bina jaanche database ko dena.</li></ul><h2>r</h2><p>Login body ka schema banayein.</p><h2>e</h2><ul><li>CORS preflight?</li><li>Sanitize vs validate?</li><li>NoSQL injection?</li></ul>",
 "quiz": [
  {
   "q": "CORS kaun lagu karta hai?",
   "o": [
    "Browser",
    "Database",
    "npm"
   ],
   "a": 0,
   "e": "Browser."
  },
  {
   "q": "curl par CORS?",
   "o": [
    "Lagta hai",
    "Nahi lagta",
    "Error"
   ],
   "a": 1,
   "e": "Sirf browser."
  },
  {
   "q": "zod ka bina throw method?",
   "o": [
    "check",
    "run",
    "safeParse"
   ],
   "a": 2,
   "e": "safeParse."
  },
  {
   "q": "Vite dev origin default?",
   "o": [
    "http://localhost:5173",
    "http://vite",
    "file://"
   ],
   "a": 0,
   "e": "5173."
  },
  {
   "q": "Validation kahan zaroori?",
   "o": [
    "Sirf client",
    "Server",
    "CSS"
   ],
   "a": 1,
   "e": "Server."
  }
 ]
});
