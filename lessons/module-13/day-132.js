registerLesson(132, {
 "objectives": [
  "Middleware likhna",
  "next() ka role",
  "Order samajhna"
 ],
 "html": "<h2>i</h2><p>Middleware wo function hai jo request aur response ke beech chalta hai.</p><h2>m</h2><p>Logging, parsing aur auth jaise common kaam ek jagah hote hain.</p><h2>p</h2><p>Middleware (req, res, next) leta hai. Ya response bhejta hai ya next() bulata hai. Jis order mein likhoge usi order mein chalega.</p><h2>o</h2><p>Airport ke security checkpoints.</p><h2>r</h2><pre><code class='language-javascript'>app.use((req, res, next) =&gt; { next(); });</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\n\nconst app = express();\napp.use(express.json());\napp.use((req, res, next) =&gt; {\n  console.log(req.method, req.url);\n  next();\n});\nconst needKey = (req, res, next) =&gt; {\n  if (req.get(&quot;x-demo-key&quot;) !== &quot;learn&quot;) return res.status(401).json({ error: &quot;Key required&quot; });\n  next();\n};\napp.get(&quot;/open&quot;, (req, res) =&gt; res.json({ ok: true }));\napp.get(&quot;/private&quot;, needKey, (req, res) =&gt; res.json({ secret: 42 }));\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>node-app/   (&quot;type&quot;: &quot;module&quot;; npm install express)\n└── app.js</code></pre><h2>e</h2><ul><li>express.json JSON body padhta hai.</li><li>Logger har request print karta hai.</li><li>needKey header jaanchta hai.</li><li>Sirf /private par laga. Ye demo hai, asli auth nahi.</li></ul><h2>x</h2><p>/open par ok; /private bina header 401.</p><h2>p</h2><ul><li>next() bhoolna.</li><li>Response ke baad next().</li><li>express.json routes ke baad lagana.</li></ul><h2>r</h2><p>Response time log karne wala middleware banayein.</p><h2>e</h2><ul><li>Middleware kya hai?</li><li>Application vs route middleware?</li><li>Order kyun matter karta hai?</li></ul>",
 "quiz": [
  {
   "q": "Aage badhne ke liye?",
   "o": [
    "next()",
    "skip()",
    "go()"
   ],
   "a": 0,
   "e": "next."
  },
  {
   "q": "JSON body parser?",
   "o": [
    "express.body",
    "express.json",
    "express.read"
   ],
   "a": 1,
   "e": "json."
  },
  {
   "q": "Na response na next?",
   "o": [
    "Error turant",
    "404",
    "Request latak jaati hai"
   ],
   "a": 2,
   "e": "Hang."
  },
  {
   "q": "Route middleware kahan?",
   "o": [
    "Handler se pehle argument",
    "listen mein",
    "package.json"
   ],
   "a": 0,
   "e": "Beech mein."
  },
  {
   "q": "401 ka matlab?",
   "o": [
    "Not found",
    "Unauthenticated",
    "Created"
   ],
   "a": 1,
   "e": "Pehchaan chahiye."
  }
 ]
});
