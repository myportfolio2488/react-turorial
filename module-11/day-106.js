registerLesson(106, {
 "objectives": [
  "Bootstrap install karna",
  "Grid aur utilities use karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Bootstrap ready-made CSS classes wali library hai.</p><h2>Why do we need it?</h2><p>Jaldi aur responsive UI banta hai.</p><h2>Simple Hinglish explanation</h2><p>npm install bootstrap karke main.jsx mein CSS import karein. JSX mein className likhein. DOM badalne wale Bootstrap JS ki jagah React state se behaviour sambhalein.</p><h2>Real-world example</h2><p>Ready-made furniture: jodo aur use karo.</p><h2>Syntax</h2><pre><code class='language-jsx'>import &quot;bootstrap/dist/css/bootstrap.min.css&quot;;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [n, setN] = useState(0);\n  return (\n    &lt;div className=&quot;container py-3&quot;&gt;\n      &lt;div className=&quot;row g-3&quot;&gt;\n        &lt;div className=&quot;col-12 col-md-6&quot;&gt;&lt;button className=&quot;btn btn-primary w-100&quot; onClick={() =&gt; setN(n + 1)}&gt;Likes {n}&lt;/button&gt;&lt;/div&gt;\n        &lt;div className=&quot;col-12 col-md-6&quot;&gt;&lt;div className=&quot;alert alert-info mb-0&quot;&gt;Responsive column&lt;/div&gt;&lt;/div&gt;\n      &lt;/div&gt;\n    &lt;/div&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-ui/   (Vite React project)\n└── src/\n    ├── main.jsx\n    ├── index.css\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>container width sambhalta hai.</li><li>col-md-6 medium screen par aadha.</li><li>btn classes style deti hain.</li></ul><h2>Expected output</h2><p>Desktop par do column, mobile par ek ke neeche ek.</p><h2>Common mistakes</h2><ul><li>class likhna.</li><li>CSS import bhoolna.</li><li>React ke DOM ko Bootstrap JS se badalna.</li></ul><h2>Practical assignment</h2><p>Teen pricing cards banayein.</p><h2>Interview questions</h2><ul><li>Grid ke 12 columns kya hain?</li><li>Breakpoints?</li><li>react-bootstrap kya hai?</li></ul>",
 "quiz": [
  {
   "q": "CSS import kahan?",
   "o": [
    "main.jsx",
    "package.json",
    "index.html ke title mein"
   ],
   "a": 0,
   "e": "Entry file."
  },
  {
   "q": "col-md-6 ka matlab?",
   "o": [
    "6px",
    "md se aadhi width",
    "6 rows"
   ],
   "a": 1,
   "e": "12 mein se 6."
  },
  {
   "q": "JSX mein class?",
   "o": [
    "class",
    "cssClass",
    "className"
   ],
   "a": 2,
   "e": "className."
  },
  {
   "q": "Install?",
   "o": [
    "npm install bootstrap",
    "npm bootstrap run",
    "git bootstrap"
   ],
   "a": 0,
   "e": "npm."
  },
  {
   "q": "Grid mein kul columns?",
   "o": [
    "10",
    "12",
    "16"
   ],
   "a": 1,
   "e": "12."
  }
 ]
});
