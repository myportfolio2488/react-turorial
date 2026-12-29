registerLesson(152, {
 "objectives": [
  "Authentication aur authorization ka farq",
  "401 aur 403"
 ],
 "html": "<h2>i</h2><p>Authentication pehchaan jaanchna hai; authorization permission jaanchna.</p><h2>m</h2><p>Dono ke bina koi bhi kisi ka data dekh sakta hai.</p><h2>p</h2><p>Pehle aap kaun ho (401 agar pata nahi), phir kya kar sakte ho (403 agar ijazat nahi). Resource ka maalik bhi server par jaanchein.</p><h2>o</h2><p>Office mein ID card authentication, cabin ki chaabi authorization.</p><h2>r</h2><pre><code class='language-javascript'>if (!user) return 401;\nif (!allowed) return 403;</code></pre><h2>t</h2><pre><code class='language-javascript'>const users = { asha: { role: &quot;admin&quot; }, ravi: { role: &quot;user&quot; } };\n\nfunction check(name) {\n  const user = users[name];\n  if (!user) return 401;\n  if (user.role !== &quot;admin&quot;) return 403;\n  return 200;\n}\nconsole.log(check(&quot;guest&quot;), check(&quot;ravi&quot;), check(&quot;asha&quot;));</code></pre><h2> </h2><pre><code class='language-markup'>auth-app/   (&quot;type&quot;: &quot;module&quot;; npm install koi nahi)\n├── .env\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>e</h2><ul><li>users demo data hai.</li><li>User na mile to 401.</li><li>Role galat ho to 403.</li><li>Sab theek to 200. Naam bhejna asli login nahi hai.</li></ul><h2>x</h2><p>401 403 200</p><h2>p</h2><ul><li>401 aur 403 ulta karna.</li><li>Sirf UI mein button chhupana.</li><li>Ownership na jaanchna.</li></ul><h2>r</h2><p>Post sirf uska maalik ya admin delete kare, aisa function likhein.</p><h2>e</h2><ul><li>AuthN vs AuthZ?</li><li>401 vs 403?</li><li>RBAC kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Pehchaan jaanchna?",
   "o": [
    "Authentication",
    "Authorization",
    "Validation"
   ],
   "a": 0,
   "e": "AuthN."
  },
  {
   "q": "Login hai par ijazat nahi?",
   "o": [
    "401",
    "403",
    "404"
   ],
   "a": 1,
   "e": "Forbidden."
  },
  {
   "q": "Login hi nahi?",
   "o": [
    "200",
    "500",
    "401"
   ],
   "a": 2,
   "e": "Unauthenticated."
  },
  {
   "q": "Permission kahan lagu ho?",
   "o": [
    "Server",
    "Sirf React",
    "CSS"
   ],
   "a": 0,
   "e": "Server."
  },
  {
   "q": "Ownership check kyun?",
   "o": [
    "Design",
    "Doosre ka data bachane ko",
    "Speed"
   ],
   "a": 1,
   "e": "IDOR rokna."
  }
 ]
});
