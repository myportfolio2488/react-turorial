registerLesson(130, {
 "objectives": [
  "Express app banana",
  "Pehla route chalana"
 ],
 "html": "<h2>What is this concept?</h2><p>Express Node ka minimal web framework hai.</p><h2>Why do we need it?</h2><p>Routing aur middleware aasaan ho jaate hain.</p><h2>Simple Hinglish explanation</h2><p>npm install express. app banayein, route jodein, listen karein. res.json object ko JSON bana deta hai.</p><h2>Real-world example</h2><p>Node engine hai, Express steering aur gear.</p><h2>Syntax</h2><pre><code class='language-javascript'>const app = express();\napp.get(&quot;/&quot;, (req, res) =&gt; res.send(&quot;Hi&quot;));\napp.listen(3000);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\n\nconst app = express();\napp.get(&quot;/&quot;, (req, res) =&gt; res.send(&quot;Hello Express&quot;));\napp.get(&quot;/api/status&quot;, (req, res) =&gt; res.json({ status: &quot;up&quot; }));\napp.listen(3000, () =&gt; console.log(&quot;Server on 3000&quot;));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>node-app/\n├── package.json\n└── server.js\n    (npm install express)</code></pre><h2>Line-by-line explanation</h2><ul><li>express() app banata hai.</li><li>GET / text bhejta hai.</li><li>res.json object bhejta hai.</li><li>listen server chalata hai.</li></ul><h2>Expected output</h2><p>/ par Hello Express, /api/status par {&quot;status&quot;:&quot;up&quot;}.</p><h2>Common mistakes</h2><ul><li>express install na karna.</li><li>&quot;type&quot;: &quot;module&quot; bhoolna.</li><li>Response na bhejna.</li></ul><h2>Practical assignment</h2><p>/api/about route jodein.</p><h2>Interview questions</h2><ul><li>Express kyun?</li><li>res.send vs res.json?</li><li>Express 5 mein async errors?</li></ul>",
 "quiz": [
  {
   "q": "Express kya hai?",
   "o": [
    "Web framework",
    "Database",
    "Editor"
   ],
   "a": 0,
   "e": "Framework."
  },
  {
   "q": "JSON bhejne ka method?",
   "o": [
    "res.print",
    "res.json",
    "req.json"
   ],
   "a": 1,
   "e": "json."
  },
  {
   "q": "GET route?",
   "o": [
    "app.fetch",
    "app.read",
    "app.get"
   ],
   "a": 2,
   "e": "get."
  },
  {
   "q": "Server chalu?",
   "o": [
    "app.listen",
    "app.run",
    "app.open"
   ],
   "a": 0,
   "e": "listen."
  },
  {
   "q": "Install?",
   "o": [
    "npm express run",
    "npm install express",
    "node express"
   ],
   "a": 1,
   "e": "npm."
  }
 ]
});
