registerLesson(164, {
 "objectives": [
  "create-next-app se project banana",
  "Dev, build aur start"
 ],
 "html": "<h2>What is this concept?</h2><p>create-next-app official project generator hai.</p><h2>Why do we need it?</h2><p>Sahi setup ek command mein.</p><h2>Simple Hinglish explanation</h2><p>Node 20.9 ya naya chahiye, latest LTS rakhein. Ye course JavaScript use karta hai, isliye --js. npm run dev development, npm run build aur npm start production.</p><h2>Real-world example</h2><p>Flat jisme bijli paani pehle se laga ho.</p><h2>Syntax</h2><pre><code class='language-jsx'>npx create-next-app@latest my-app --js --app</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/page.js\nexport default function Page() {\n  return (\n    &lt;main&gt;\n      &lt;h1&gt;Setup complete&lt;/h1&gt;\n      &lt;p&gt;Edit app/page.js and save.&lt;/p&gt;\n    &lt;/main&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-app/\n├── app/\n│   ├── layout.js\n│   └── page.js\n├── next.config.mjs\n└── package.json   (npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Terminal: cd my-app, phir npm run dev.</li><li>page.js badalte hi browser update.</li><li>main semantic tag hai.</li></ul><h2>Expected output</h2><p>http://localhost:3000 par Setup complete.</p><h2>Common mistakes</h2><ul><li>Purana Node.</li><li>Galat folder mein command.</li><li>Production mein npm run dev.</li></ul><h2>Practical assignment</h2><p>Project banakar build aur start chalayein.</p><h2>Interview questions</h2><ul><li>dev vs start?</li><li>Turbopack kya hai?</li><li>next.config kya?</li></ul>",
 "quiz": [
  {
   "q": "Project command?",
   "o": [
    "npx create-next-app@latest",
    "npm new next",
    "git next"
   ],
   "a": 0,
   "e": "Official CLI."
  },
  {
   "q": "Default dev port?",
   "o": [
    "5173",
    "3000",
    "8000"
   ],
   "a": 1,
   "e": "3000."
  },
  {
   "q": "Production server?",
   "o": [
    "npm run dev",
    "npm test",
    "npm start"
   ],
   "a": 2,
   "e": "build ke baad."
  },
  {
   "q": "Latest patch kyun?",
   "o": [
    "Security fixes",
    "Color",
    "Size only"
   ],
   "a": 0,
   "e": "Security."
  },
  {
   "q": "JS project flag?",
   "o": [
    "--ts",
    "--js",
    "--jsx-only"
   ],
   "a": 1,
   "e": "--js."
  }
 ]
});
