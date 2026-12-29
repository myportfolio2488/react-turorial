registerLesson(136, {
 "objectives": [
  "Central error handler",
  "404 handler"
 ],
 "html": "<h2>i</h2><p>Error handling galtiyon ko ek jagah sambhalna hai.</p><h2>m</h2><p>Server crash na ho aur client ko saaf jawab mile.</p><h2>p</h2><p>Error middleware ke chaar arguments hote hain aur sabse aakhir mein lagta hai. Express 5 async handler ki rejection apne aap wahan bhejta hai.</p><h2>o</h2><p>Company ka complaint desk.</p><h2>r</h2><pre><code class='language-javascript'>app.use((err, req, res, next) =&gt; {});</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\n\nconst app = express();\nclass HttpError extends Error {\n  constructor(status, message) {\n    super(message);\n    this.status = status;\n  }\n}\napp.get(&quot;/bad&quot;, async () =&gt; { throw new HttpError(400, &quot;Bad input&quot;); });\napp.get(&quot;/crash&quot;, async () =&gt; { throw new Error(&quot;db password wrong&quot;); });\napp.use((req, res) =&gt; res.status(404).json({ error: &quot;Route not found&quot; }));\napp.use((err, req, res, next) =&gt; {\n  console.error(err.message);\n  const status = err.status || 500;\n  res.status(status).json({ error: status &lt; 500 ? err.message : &quot;Something went wrong&quot; });\n});\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>node-app/   (&quot;type&quot;: &quot;module&quot;; npm install express)\n└── app.js</code></pre><h2>e</h2><ul><li>HttpError status rakhta hai.</li><li>Async throw handler tak jaata hai.</li><li>404 handler routes ke baad.</li><li>500 ki andar ki jaankari chhupayi.</li></ul><h2>x</h2><p>/bad par Bad input; /crash par Something went wrong.</p><h2>p</h2><ul><li>Handler mein 3 arguments.</li><li>Stack trace client ko dena.</li><li>Handler routes se pehle.</li></ul><h2>r</h2><p>Galat JSON body par error dekhein.</p><h2>e</h2><ul><li>Operational vs programmer error?</li><li>async errors?</li><li>Production logging?</li></ul>",
 "quiz": [
  {
   "q": "Error middleware arguments?",
   "o": [
    "4",
    "2",
    "3"
   ],
   "a": 0,
   "e": "err, req, res, next."
  },
  {
   "q": "Kahan lagayein?",
   "o": [
    "Sabse pehle",
    "Aakhir mein",
    "listen ke andar"
   ],
   "a": 1,
   "e": "End."
  },
  {
   "q": "500 par client ko?",
   "o": [
    "Stack trace",
    "Password",
    "Generic message"
   ],
   "a": 2,
   "e": "Safe."
  },
  {
   "q": "Express 5 async rejection?",
   "o": [
    "Handler tak jaati hai",
    "Ignore",
    "Hamesha crash"
   ],
   "a": 0,
   "e": "Forward."
  },
  {
   "q": "Bad input status?",
   "o": [
    "500",
    "400",
    "200"
   ],
   "a": 1,
   "e": "400."
  }
 ]
});
