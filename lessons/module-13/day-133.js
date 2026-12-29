registerLesson(133, {
 "objectives": [
  "Controller alag karna",
  "Routes ko patla rakhna"
 ],
 "html": "<h2>i</h2><p>Controller request sambhalne wale functions hain.</p><h2>m</h2><p>Routes, logic aur data alag hon to code badhne par bhi saaf rehta hai.</p><h2>p</h2><p>Route sirf URL aur method jodta hai; controller input padhkar response deta hai. Database logic service ya model mein rakhein.</p><h2>o</h2><p>Restaurant: order lene wala aur pakane wala alag.</p><h2>r</h2><pre><code class='language-javascript'>router.get(&quot;/&quot;, listUsers);</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\n\nconst app = express();\nconst users = [{ id: 1, name: &quot;Asha&quot; }];\n\n// controllers/users.js\nfunction listUsers(req, res) {\n  res.json(users);\n}\nfunction getUser(req, res) {\n  const user = users.find(u =&gt; u.id === Number(req.params.id));\n  if (!user) return res.status(404).json({ error: &quot;User not found&quot; });\n  res.json(user);\n}\n\n// routes/users.js\nconst router = express.Router();\nrouter.get(&quot;/&quot;, listUsers);\nrouter.get(&quot;/:id&quot;, getUser);\napp.use(&quot;/users&quot;, router);\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>node-app/\n├── app.js\n├── routes/users.js\n└── controllers/users.js\n(Seekhne ke liye code ek file mein hai; comments batate hain kya kahan jaayega.)</code></pre><h2>e</h2><ul><li>listUsers aur getUser controllers hain.</li><li>router sirf mapping karta hai.</li><li>app.use prefix deta hai.</li></ul><h2>x</h2><p>/users par list; /users/9 par User not found.</p><h2>p</h2><ul><li>Saara logic route file mein.</li><li>Controller se do response.</li><li>Import path galat.</li></ul><h2>r</h2><p>Code ko teen files mein todein.</p><h2>e</h2><ul><li>Controller kya hai?</li><li>MVC kya hai?</li><li>Service layer kyun?</li></ul>",
 "quiz": [
  {
   "q": "Controller ka kaam?",
   "o": [
    "Request sambhalna",
    "CSS",
    "Build"
   ],
   "a": 0,
   "e": "Handler logic."
  },
  {
   "q": "URL mapping kahan?",
   "o": [
    "Model",
    "Router",
    ".env"
   ],
   "a": 1,
   "e": "Routes."
  },
  {
   "q": "MVC mein M?",
   "o": [
    "Module",
    "Method",
    "Model"
   ],
   "a": 2,
   "e": "Model."
  },
  {
   "q": "Alag karne ka fayda?",
   "o": [
    "Maintain aur test aasaan",
    "Speed double",
    "Kam RAM"
   ],
   "a": 0,
   "e": "Separation."
  },
  {
   "q": "Not found par?",
   "o": [
    "200",
    "404",
    "301"
   ],
   "a": 1,
   "e": "404."
  }
 ]
});
