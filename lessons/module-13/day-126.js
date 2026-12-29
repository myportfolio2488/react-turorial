registerLesson(126, {
 "objectives": [
  "npm se packages lagana",
  "scripts aur npx"
 ],
 "html": "<h2>What is this concept?</h2><p>npm package manager hai; npx package ki command chalata hai.</p><h2>Why do we need it?</h2><p>Dusron ka code aur tools aasani se use hote hain.</p><h2>Simple Hinglish explanation</h2><p>npm init -y package.json banata hai. dependencies app ko chahiye, devDependencies sirf development ko. package-lock.json commit karein. Package ka naam dhyan se likhein.</p><h2>Real-world example</h2><p>Kirana list: kya aur kaunsa version.</p><h2>Syntax</h2><pre><code class='language-bash'>npm init -y\nnpm install express\nnpm install -D nodemon\nnpx nodemon app.js</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>// package.json mein: &quot;scripts&quot;: { &quot;start&quot;: &quot;node app.js&quot; }\nconsole.log(&quot;Started by npm:&quot;, process.env.npm_lifecycle_event ?? &quot;direct&quot;);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>node-app/\n├── package.json\n└── app.js\n    (npm start)</code></pre><h2>Line-by-line explanation</h2><ul><li>scripts command ko naam deta hai.</li><li>npm start wahi chalata hai.</li><li>npm_lifecycle_event script ka naam hai.</li><li>?? direct run ka fallback hai.</li></ul><h2>Expected output</h2><p>npm start par: Started by npm: start. node app.js par: Started by npm: direct.</p><h2>Common mistakes</h2><ul><li>node_modules commit karna.</li><li>Anjaan package bina jaanche lagana.</li><li>Lock file delete karte rehna.</li></ul><h2>Practical assignment</h2><p>dev script jodein aur npm run dev chalayein.</p><h2>Interview questions</h2><ul><li>npm aur npx farq?</li><li>devDependencies kya?</li><li>Semantic versioning?</li></ul>",
 "quiz": [
  {
   "q": "package.json banane ki command?",
   "o": [
    "npm init -y",
    "npm new",
    "npx make"
   ],
   "a": 0,
   "e": "init."
  },
  {
   "q": "Dev only install?",
   "o": [
    "-g",
    "-D",
    "-x"
   ],
   "a": 1,
   "e": "--save-dev."
  },
  {
   "q": "Custom script chalana?",
   "o": [
    "npm dev",
    "node run",
    "npm run dev"
   ],
   "a": 2,
   "e": "run."
  },
  {
   "q": "Exact versions kahan?",
   "o": [
    "package-lock.json",
    "README",
    ".env"
   ],
   "a": 0,
   "e": "Lock file."
  },
  {
   "q": "Git mein na daalein?",
   "o": [
    "package.json",
    "node_modules",
    "lock file"
   ],
   "a": 1,
   "e": "Reinstall ho sakta hai."
  }
 ]
});
