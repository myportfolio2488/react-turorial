registerLesson(123, {
 "objectives": [
  "Build aur preview chalana",
  "Env variables aur deploy"
 ],
 "html": "<h2>What is this concept?</h2><p>Production build optimized static files banata hai.</p><h2>Why do we need it?</h2><p>Users ko dev server nahi, build deploy karte hain.</p><h2>Simple Hinglish explanation</h2><p>npm run build dist banata hai; npm run preview use local check karta hai. VITE_ wale variables bundle mein dikhte hain, secrets na rakhein. SPA routes ke liye host par index.html rewrite lagayein.</p><h2>Real-world example</h2><p>Rehearsal ke baad final show.</p><h2>Syntax</h2><pre><code class='language-jsx'>npm run build\nnpm run preview</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// .env: VITE_APP_NAME=My Shop\nconst name = import.meta.env.VITE_APP_NAME ?? &quot;My App&quot;;\n\nexport default function App() {\n  return (\n    &lt;&gt;\n      &lt;h1&gt;{name}&lt;/h1&gt;\n      &lt;p&gt;Mode: {import.meta.env.MODE}&lt;/p&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-advanced/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)\n        .env (project root)</code></pre><h2>Line-by-line explanation</h2><ul><li>import.meta.env Vite ke variables deta hai.</li><li>?? fallback deta hai.</li><li>MODE dev ya production batata hai.</li></ul><h2>Expected output</h2><p>Preview mein heading aur Mode: production.</p><h2>Common mistakes</h2><ul><li>.env mein secret rakhna.</li><li>dist ko bina preview deploy.</li><li>Env badal kar rebuild na karna.</li></ul><h2>Practical assignment</h2><p>App ko build karke GitHub Pages ya kisi static host par deploy karein.</p><h2>Interview questions</h2><ul><li>Build mein kya hota hai?</li><li>VITE_ prefix kyun?</li><li>Source maps kya hain?</li></ul>",
 "quiz": [
  {
   "q": "Output folder?",
   "o": [
    "dist",
    "build-src",
    "public"
   ],
   "a": 0,
   "e": "Vite default."
  },
  {
   "q": "Local mein build check?",
   "o": [
    "npm run dev",
    "npm run preview",
    "npm open"
   ],
   "a": 1,
   "e": "preview."
  },
  {
   "q": "Client par dikhne wale env?",
   "o": [
    "Sab secret",
    "Koi nahi",
    "VITE_ wale"
   ],
   "a": 2,
   "e": "Public."
  },
  {
   "q": "API secret kahan?",
   "o": [
    "Server",
    "VITE_ variable",
    "JSX"
   ],
   "a": 0,
   "e": "Server."
  },
  {
   "q": "Env badalne par?",
   "o": [
    "Apne aap",
    "Dobara build",
    "CSS badlein"
   ],
   "a": 1,
   "e": "Build time."
  }
 ]
});
