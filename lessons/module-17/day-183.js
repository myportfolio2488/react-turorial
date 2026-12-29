registerLesson(183, {
 "objectives": [
  "Static/React build deploy karna",
  "SPA rewrite samajhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Frontend deployment build files ko internet par rakhna hai.</p><h2>Why do we need it?</h2><p>Users tak app pahunchta hai.</p><h2>Simple Hinglish explanation</h2><p>npm run build karein aur dist kisi static host (Netlify, Vercel, GitHub Pages) par rakhein. SPA ko rewrite chahiye. GitHub Pages project site par Vite ka base repo naam hona chahiye. Free plans ki sharten badalti hain, host ke page par dekhein.</p><h2>Real-world example</h2><p>Dukaan ka shutter uthana.</p><h2>Syntax</h2><pre><code class='language-bash'>npm run build</code></pre><h2>Complete working code</h2><pre><code class='language-bash'>npm ci\nnpm run build\nnpm run preview\n# vite.config.js (GitHub Pages project site):\n#   base: &quot;/my-project/&quot;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-project/\n├── dist/          (build output)\n└── vite.config.js</code></pre><h2>Line-by-line explanation</h2><ul><li>npm ci lock file se exact install.</li><li>build dist banata hai.</li><li>preview local check.</li><li>base asset path theek karta hai.</li></ul><h2>Expected output</h2><p>Public URL par app; assets 404 nahi.</p><h2>Common mistakes</h2><ul><li>Dev server ko production samajhna.</li><li>base bhoolna.</li><li>VITE_ mein secret.</li></ul><h2>Practical assignment</h2><p>Ek React project deploy karke URL README mein likhein.</p><h2>Interview questions</h2><ul><li>CI/CD kya?</li><li>CDN kya?</li><li>Refresh par 404 kyun?</li></ul>",
 "quiz": [
  {
   "q": "Vite ka output?",
   "o": [
    "dist",
    "src",
    "public only"
   ],
   "a": 0,
   "e": "dist."
  },
  {
   "q": "Lock file se exact install?",
   "o": [
    "npm i -g",
    "npm ci",
    "npx i"
   ],
   "a": 1,
   "e": "ci."
  },
  {
   "q": "Assets 404 project site par?",
   "o": [
    "RAM",
    "CSS",
    "base config"
   ],
   "a": 2,
   "e": "Path."
  },
  {
   "q": "Static host ko kya dein?",
   "o": [
    "Build output",
    "node_modules",
    ".env"
   ],
   "a": 0,
   "e": "dist."
  },
  {
   "q": "Deploy se pehle?",
   "o": [
    "Kuchh nahi",
    "preview se check",
    "Git delete"
   ],
   "a": 1,
   "e": "Verify."
  }
 ]
});
