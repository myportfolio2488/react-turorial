registerLesson(119, {
 "objectives": [
  "Dynamic import likhna",
  "Route ya feature se todna"
 ],
 "html": "<h2>What is this concept?</h2><p>Code splitting bundle ko chhote chunks mein baantta hai.</p><h2>Why do we need it?</h2><p>User sirf zaroori code download kare.</p><h2>Simple Hinglish explanation</h2><p>Vite dynamic import() dekh kar alag chunk banata hai. npm run build ke output mein files dikhti hain.</p><h2>Real-world example</h2><p>Poori library ki jagah ek kitaab.</p><h2>Syntax</h2><pre><code class='language-jsx'>const Admin = lazy(() =&gt; import(&quot;./Admin.jsx&quot;));</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { lazy, Suspense, useState } from &quot;react&quot;;\n\n// src/Admin.jsx\n// export default function Admin() { return &lt;h2&gt;Admin panel&lt;/h2&gt;; }\nconst Admin = lazy(() =&gt; import(&quot;./Admin.jsx&quot;));\n\nexport default function App() {\n  const [open, setOpen] = useState(false);\n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; setOpen(true)}&gt;Open admin&lt;/button&gt;\n      {open &amp;&amp; &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;&lt;Admin /&gt;&lt;/Suspense&gt;}\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-advanced/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)\n        src/Admin.jsx bhi banayein</code></pre><h2>Line-by-line explanation</h2><ul><li>Admin.jsx alag file hai; comment wala code usme daalein.</li><li>import() runtime par load karta hai.</li><li>Click se pehle chunk nahi aata.</li></ul><h2>Expected output</h2><p>Click par Admin panel; Network tab mein nayi file (build/preview mein).</p><h2>Common mistakes</h2><ul><li>Admin.jsx na banana.</li><li>Same file static import bhi karna.</li><li>Bahut chhote chunks.</li></ul><h2>Practical assignment</h2><p>Build karke chunk sizes dekhein.</p><h2>Interview questions</h2><ul><li>Chunk kya hai?</li><li>Route splitting?</li><li>Static aur dynamic import farq?</li></ul>",
 "quiz": [
  {
   "q": "Split trigger karta hai?",
   "o": [
    "import()",
    "require CSS",
    "export"
   ],
   "a": 0,
   "e": "Dynamic import."
  },
  {
   "q": "Build command?",
   "o": [
    "npm run dev",
    "npm run build",
    "npm split"
   ],
   "a": 1,
   "e": "build."
  },
  {
   "q": "Static import bhi ho to split?",
   "o": [
    "Zyada",
    "Same",
    "Nahi ho paata"
   ],
   "a": 2,
   "e": "Main bundle mein aa jaata hai."
  },
  {
   "q": "Achha split point?",
   "o": [
    "Routes",
    "Har button",
    "Har div"
   ],
   "a": 0,
   "e": "Route."
  },
  {
   "q": "Chunk kya hai?",
   "o": [
    "CSS rule",
    "Bundle ka tukda",
    "Test"
   ],
   "a": 1,
   "e": "File."
  }
 ]
});
