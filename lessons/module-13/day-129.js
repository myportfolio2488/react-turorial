registerLesson(129, {
 "objectives": [
  "http module se server banana",
  "Status aur JSON bhejna"
 ],
 "html": "<h2>What is this concept?</h2><p>Server requests sunta aur responses bhejta hai.</p><h2>Why do we need it?</h2><p>Express ke neeche yahi kaam hota hai.</p><h2>Simple Hinglish explanation</h2><p>createServer har request par callback chalata hai. req.url aur req.method se route tay karein, status aur header dekar res.end karein.</p><h2>Real-world example</h2><p>Reception desk jo har aane wale ko jawab deta hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>createServer((req, res) =&gt; res.end(&quot;ok&quot;)).listen(3000);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>import { createServer } from &quot;node:http&quot;;\n\nconst server = createServer((req, res) =&gt; {\n  res.setHeader(&quot;Content-Type&quot;, &quot;application/json&quot;);\n  if (req.method === &quot;GET&quot; &amp;&amp; req.url === &quot;/health&quot;) {\n    res.statusCode = 200;\n    return res.end(JSON.stringify({ ok: true }));\n  }\n  res.statusCode = 404;\n  res.end(JSON.stringify({ error: &quot;Not found&quot; }));\n});\nserver.listen(3000, () =&gt; console.log(&quot;http://localhost:3000&quot;));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>node-app/\n├── package.json\n└── server.js</code></pre><h2>Line-by-line explanation</h2><ul><li>createServer server banata hai.</li><li>/health par 200.</li><li>Baaki par 404.</li><li>listen port kholta hai.</li></ul><h2>Expected output</h2><p>/health par {&quot;ok&quot;:true}; kisi aur path par {&quot;error&quot;:&quot;Not found&quot;}.</p><h2>Common mistakes</h2><ul><li>res.end bhoolna.</li><li>Port pehle se busy.</li><li>Ek request par do baar response.</li></ul><h2>Practical assignment</h2><p>/time route jodein.</p><h2>Interview questions</h2><ul><li>Port kya hai?</li><li>req aur res kya hain?</li><li>Status code kyun?</li></ul>",
 "quiz": [
  {
   "q": "Server banane wala?",
   "o": [
    "createServer",
    "makeApp",
    "newHttp"
   ],
   "a": 0,
   "e": "node:http."
  },
  {
   "q": "Response khatam?",
   "o": [
    "res.stop",
    "res.end",
    "req.end"
   ],
   "a": 1,
   "e": "end."
  },
  {
   "q": "Path kahan?",
   "o": [
    "res.url",
    "server.path",
    "req.url"
   ],
   "a": 2,
   "e": "Request."
  },
  {
   "q": "Not found code?",
   "o": [
    "404",
    "200",
    "201"
   ],
   "a": 0,
   "e": "404."
  },
  {
   "q": "EADDRINUSE matlab?",
   "o": [
    "Syntax error",
    "Port busy",
    "No internet"
   ],
   "a": 1,
   "e": "Port use mein."
  }
 ]
});
