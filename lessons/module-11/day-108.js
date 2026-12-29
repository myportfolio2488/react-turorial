registerLesson(108, {
 "objectives": [
  "Mobile-first sochna",
  "CSS Grid se responsive layout"
 ],
 "html": "<h2>What is this concept?</h2><p>Responsive design har screen par kaam karne wala layout hai.</p><h2>Why do we need it?</h2><p>Users phone, tablet aur desktop sab use karte hain.</p><h2>Simple Hinglish explanation</h2><p>Pehle chhoti screen style karein, phir min-width media query se badhayein. auto-fit aur minmax se cards apne aap column lete hain.</p><h2>Real-world example</h2><p>Paani bartan ka aakaar le leta hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>const css = `\n.grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); }\n.card { border: 1px solid #999; padding: 1rem; }\n@media (min-width: 768px) { .card { padding: 2rem; } }\n`;\n\nexport default function App() {\n  return (\n    &lt;&gt;\n      &lt;style&gt;{css}&lt;/style&gt;\n      &lt;div className=&quot;grid&quot;&gt;{[&quot;HTML&quot;, &quot;CSS&quot;, &quot;React&quot;].map(t =&gt; &lt;div className=&quot;card&quot; key={t}&gt;{t}&lt;/div&gt;)}&lt;/div&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-ui/   (Vite React project)\n└── src/\n    ├── main.jsx\n    ├── index.css\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>auto-fit jagah ke hisaab se column banata hai.</li><li>min() chhoti screen par overflow rokta hai.</li><li>Media query padding badhati hai.</li></ul><h2>Expected output</h2><p>Chaudi screen par teen cards line mein, phone par ek column.</p><h2>Common mistakes</h2><ul><li>Fixed pixel width.</li><li>Viewport meta bhoolna.</li><li>Sirf desktop par test.</li></ul><h2>Practical assignment</h2><p>Sidebar layout banayein jo mobile par upar aa jaaye.</p><h2>Interview questions</h2><ul><li>Mobile-first kya hai?</li><li>Flexbox vs Grid?</li><li>rem vs px?</li></ul>",
 "quiz": [
  {
   "q": "Mobile-first mein query?",
   "o": [
    "min-width",
    "max-height",
    "print"
   ],
   "a": 0,
   "e": "Upar ki taraf badhte hain."
  },
  {
   "q": "2D layout ke liye?",
   "o": [
    "float",
    "Grid",
    "br"
   ],
   "a": 1,
   "e": "Rows aur columns."
  },
  {
   "q": "Fluid image?",
   "o": [
    "width: 2000px",
    "height: 100vh",
    "max-width: 100%"
   ],
   "a": 2,
   "e": "Container ke andar."
  },
  {
   "q": "Mobile test kahan?",
   "o": [
    "DevTools device mode",
    "Git",
    "npm"
   ],
   "a": 0,
   "e": "Aur asli phone."
  },
  {
   "q": "Viewport meta kyun?",
   "o": [
    "SEO only",
    "Sahi mobile width",
    "Color"
   ],
   "a": 1,
   "e": "Scaling."
  }
 ]
});
