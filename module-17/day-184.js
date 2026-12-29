registerLesson(184, {
 "objectives": [
  "Express API deploy karna",
  "Atlas jodna"
 ],
 "html": "<h2>What is this concept?</h2><p>Backend deployment server ko hamesha chalne wale host par rakhna hai.</p><h2>Why do we need it?</h2><p>Frontend ko live API chahiye.</p><h2>Simple Hinglish explanation</h2><p>Host process.env.PORT deta hai, use sunein. Start command npm start. MONGODB_URI aur JWT_SECRET host ke env settings mein rakhein. Atlas mein host ke outbound IP allow karein. CORS mein live frontend URL.</p><h2>Real-world example</h2><p>Kitchen ko dukaan mein shift karna.</p><h2>Syntax</h2><pre><code class='language-bash'>app.listen(process.env.PORT || 3000);</code></pre><h2>Complete working code</h2><pre><code class='language-bash'># package.json: &quot;scripts&quot;: { &quot;start&quot;: &quot;node server.js&quot; }\n# Host settings\nBuild command:  npm ci\nStart command:  npm start\nEnvironment:    MONGODB_URI, JWT_SECRET, CLIENT_URL\n# Check\ncurl https://YOUR-API.example.com/health</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>api/\n├── package.json\n├── package-lock.json\n└── server.js</code></pre><h2>Line-by-line explanation</h2><ul><li>start script server chalata hai.</li><li>env values dashboard mein.</li><li>/health se jaanch.</li><li>URL apna daalein.</li></ul><h2>Expected output</h2><p>/health par {&quot;ok&quot;:true} (agar route bana hai).</p><h2>Common mistakes</h2><ul><li>PORT hardcode.</li><li>.env upload.</li><li>Atlas IP allow bhoolna.</li><li>Uploads local disk par rakhna.</li></ul><h2>Practical assignment</h2><p>Notes API deploy karke curl se test karein.</p><h2>Interview questions</h2><ul><li>PORT env kyun?</li><li>Health check?</li><li>Logs kahan dekhein?</li></ul>",
 "quiz": [
  {
   "q": "Port kahan se?",
   "o": [
    "process.env.PORT",
    "Hamesha 80",
    "HTML"
   ],
   "a": 0,
   "e": "Host deta hai."
  },
  {
   "q": "Secrets kahan?",
   "o": [
    "Git",
    "Host env settings",
    "Frontend"
   ],
   "a": 1,
   "e": "Env."
  },
  {
   "q": "Health check route?",
   "o": [
    "/admin",
    "/password",
    "/health"
   ],
   "a": 2,
   "e": "Simple status."
  },
  {
   "q": "DB connect timeout ka aam kaaran?",
   "o": [
    "IP allow list",
    "CSS",
    "Favicon"
   ],
   "a": 0,
   "e": "Network access."
  },
  {
   "q": "CORS origin?",
   "o": [
    "Koi bhi ke saath cookies",
    "Live frontend URL",
    "localhost only"
   ],
   "a": 1,
   "e": "Exact origin."
  }
 ]
});
