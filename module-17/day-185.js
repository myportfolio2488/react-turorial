registerLesson(185, {
 "objectives": [
  "Domain aur env jodna",
  "Production bug dhoondna"
 ],
 "html": "<h2>What is this concept?</h2><p>Launch ke baad domain, config aur debugging sambhalna.</p><h2>Why do we need it?</h2><p>Live app mein galti jaldi pakadni hoti hai.</p><h2>Simple Hinglish explanation</h2><p>Domain provider mein host ke bataye DNS records lagayein; HTTPS chalu rakhein. Har environment ki alag env values. Bug par: browser Console aur Network, phir server logs, phir env aur database. Secrets log na karein. Rollback ka raasta rakhein.</p><h2>Real-world example</h2><p>Ghar ka pata (domain) aur meter jaanch (logs).</p><h2>Syntax</h2><pre><code class='language-bash'>dig / nslookup / curl -I</code></pre><h2>Complete working code</h2><pre><code class='language-bash'>nslookup example.com\ncurl -I https://example.com\ncurl -s -o /dev/null -w &quot;%{http_code}\\n&quot; https://example.com</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>production-checklist.md</code></pre><h2>Line-by-line explanation</h2><ul><li>nslookup DNS jaanchta hai.</li><li>curl -I sirf headers laata hai.</li><li>Aakhri command status code deti hai.</li></ul><h2>Expected output</h2><p>IP address, response headers aur 200 (site theek ho to).</p><h2>Common mistakes</h2><ul><li>DNS badlav turant maan lena.</li><li>Frontend env badal kar rebuild na karna.</li><li>Production data par testing.</li></ul><h2>Practical assignment</h2><p>Apne live project ki launch checklist banayein.</p><h2>Interview questions</h2><ul><li>CNAME vs A record?</li><li>500 kaise debug karenge?</li><li>Rollback kya?</li></ul>",
 "quiz": [
  {
   "q": "Domain ko IP se jodne wala record?",
   "o": [
    "A",
    "MX",
    "TXT only"
   ],
   "a": 0,
   "e": "A record."
  },
  {
   "q": "500 error par pehle?",
   "o": [
    "CSS",
    "Server logs",
    "Favicon"
   ],
   "a": 1,
   "e": "Server side."
  },
  {
   "q": "Sirf headers laane ko?",
   "o": [
    "curl -X",
    "curl -d",
    "curl -I"
   ],
   "a": 2,
   "e": "HEAD."
  },
  {
   "q": "HTTPS kyun?",
   "o": [
    "Encryption",
    "Color",
    "SEO file"
   ],
   "a": 0,
   "e": "TLS."
  },
  {
   "q": "Kharab release par?",
   "o": [
    "Database delete",
    "Rollback",
    "Ignore"
   ],
   "a": 1,
   "e": "Pichhla version."
  }
 ]
});
