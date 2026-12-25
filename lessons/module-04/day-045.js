registerLesson(45, {
 "objectives": [
  "Vite se React project banana",
  "Folder structure samajhna",
  "Dev server chalana"
 ],
 "html": "<h2>What is this concept?</h2><p>Vite ek build tool hai jo React project ka dev server aur production build deta hai.</p><h2>Why do we need it?</h2><p>JSX ko browser ke liye JavaScript mein badalna padta hai.</p><h2>Simple Hinglish explanation</h2><p>Pehle Node.js ka latest LTS install karein. Command se project banayein, dependencies install karein aur dev server chalayein. index.html mein root div hai, main.jsx App ko usme render karta hai.</p><h2>Real-world example</h2><p>Ready-made workshop: auzaar lage hue, aap sirf banana shuru karein.</p><h2>Syntax</h2><pre><code class='language-bash'>npm create vite@latest my-app -- --template react\ncd my-app\nnpm install\nnpm run dev\nnpm run build</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// src/main.jsx\n//   createRoot(document.getElementById(&quot;root&quot;)).render(&lt;App /&gt;);\n\n// src/App.jsx\nexport default function App() {\n  return &lt;h1&gt;My first Vite app&lt;/h1&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-app/\n├── index.html\n├── package.json\n├── vite.config.js\n├── public/\n└── src/\n    ├── main.jsx\n    ├── App.jsx\n    └── index.css</code></pre><h2>Line-by-line explanation</h2><ul><li>createRoot root div ko React se jodta hai.</li><li>render App dikhata hai.</li><li>App ek heading lautata hai.</li><li>npm run build dist/ folder banata hai.</li></ul><h2>Expected output</h2><p>Terminal mein local URL (aam taur par http://localhost:5173) aur browser mein heading: My first Vite app.</p><h2>Common mistakes</h2><ul><li>Purana Node version use karna.</li><li>npm install bhoolna.</li><li>node_modules ko Git mein daalna.</li></ul><h2>Practical assignment</h2><p>Naya project banayein, heading badlein aur components folder mein Header.jsx jodein.</p><h2>Interview questions</h2><ul><li>Vite kya karta hai?</li><li>main.jsx ka kaam?</li><li>dev aur build mein kya farq hai?</li></ul>",
 "quiz": [
  {
   "q": "Dev server ki command?",
   "o": [
    "npm run dev",
    "npm build dev",
    "vite install"
   ],
   "a": 0,
   "e": "package.json ka dev script."
  },
  {
   "q": "App ko DOM mein kaun render karta hai?",
   "o": [
    "package.json",
    "main.jsx",
    "public"
   ],
   "a": 1,
   "e": "createRoot wahan hai."
  },
  {
   "q": "Production output folder?",
   "o": [
    "src",
    "public",
    "dist"
   ],
   "a": 2,
   "e": "build dist banata hai."
  },
  {
   "q": "Dependencies install?",
   "o": [
    "npm install",
    "npm init-only",
    "git install"
   ],
   "a": 0,
   "e": "package.json se."
  },
  {
   "q": "Git mein kya na daalein?",
   "o": [
    "src",
    "node_modules",
    "package.json"
   ],
   "a": 1,
   "e": "Dobara install ho sakta hai."
  }
 ]
});
