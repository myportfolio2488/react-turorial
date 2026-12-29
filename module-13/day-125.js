registerLesson(125, {
 "objectives": [
  "Node LTS install karna",
  "Version verify karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Node install karne se node aur npm commands milti hain.</p><h2>Why do we need it?</h2><p>Har React aur backend project ko Node chahiye.</p><h2>Simple Hinglish explanation</h2><p>nodejs.org se latest LTS installer lein, ya version manager (nvm) use karein. Install ke baad naya terminal kholein aur version check karein.</p><h2>Real-world example</h2><p>Kaam shuru karne se pehle auzaar lagana aur jaanchna.</p><h2>Syntax</h2><pre><code class='language-bash'>node -v\nnpm -v</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const major = Number(process.versions.node.split(&quot;.&quot;)[0]);\nconsole.log(major &gt;= 20 ? &quot;Version OK&quot; : &quot;Please upgrade&quot;);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>node-app/\n├── package.json\n└── check.js</code></pre><h2>Line-by-line explanation</h2><ul><li>process.versions.node version string hai.</li><li>split major number nikalta hai.</li><li>Ternary message chunta hai.</li></ul><h2>Expected output</h2><p>Version OK (LTS install ho to).</p><h2>Common mistakes</h2><ul><li>Bahut purana version rakhna.</li><li>PATH update ke liye terminal restart na karna.</li><li>Production mein non-LTS.</li></ul><h2>Practical assignment</h2><p>Node aur npm version note karein aur .nvmrc file banayein.</p><h2>Interview questions</h2><ul><li>LTS kya hai?</li><li>nvm kyun?</li><li>PATH kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Version check?",
   "o": [
    "node -v",
    "node install",
    "npm node"
   ],
   "a": 0,
   "e": "-v."
  },
  {
   "q": "LTS matlab?",
   "o": [
    "Latest Test Script",
    "Long Term Support",
    "Light Server"
   ],
   "a": 1,
   "e": "Stable support."
  },
  {
   "q": "Node ke saath aata hai?",
   "o": [
    "MongoDB",
    "Git",
    "npm"
   ],
   "a": 2,
   "e": "npm."
  },
  {
   "q": "Kai versions sambhalna?",
   "o": [
    "nvm",
    "css",
    "dns"
   ],
   "a": 0,
   "e": "Version manager."
  },
  {
   "q": "Production ke liye?",
   "o": [
    "Koi bhi beta",
    "LTS",
    "Sabse purana"
   ],
   "a": 1,
   "e": "LTS."
  }
 ]
});
