registerLesson(107, {
 "objectives": [
  "Tailwind v4 setup",
  "Utility classes likhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Tailwind utility-first CSS framework hai.</p><h2>Why do we need it?</h2><p>Custom design bina alag CSS file ke.</p><h2>Simple Hinglish explanation</h2><p>v4 mein npm install tailwindcss @tailwindcss/vite, vite.config.js mein plugin, aur CSS mein @import &quot;tailwindcss&quot;. md: prefix breakpoint ke liye. Poore class naam likhein, string jodkar nahi.</p><h2>Real-world example</h2><p>Chhote LEGO dots se apna design.</p><h2>Syntax</h2><pre><code class='language-jsx'>// vite.config.js: plugins: [react(), tailwindcss()]\n/* index.css */ @import &quot;tailwindcss&quot;;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [on, setOn] = useState(false);\n  return (\n    &lt;div className=&quot;p-4 flex flex-col md:flex-row gap-3&quot;&gt;\n      &lt;button onClick={() =&gt; setOn(!on)} className={on ? &quot;rounded-lg bg-green-600 px-4 py-2 text-white&quot; : &quot;rounded-lg bg-slate-700 px-4 py-2 text-white&quot;}&gt;\n        {on ? &quot;Active&quot; : &quot;Inactive&quot;}\n      &lt;/button&gt;\n    &lt;/div&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-ui/   (Vite React project)\n└── src/\n    ├── main.jsx\n    ├── index.css\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>p-4 padding deta hai.</li><li>md:flex-row badi screen par row.</li><li>State se poori class string chunte hain.</li></ul><h2>Expected output</h2><p>Button click par gray se green aur text Active.</p><h2>Common mistakes</h2><ul><li>bg-${color}-600 jaisi dynamic class.</li><li>Plugin bhoolna.</li><li>Purana v3 setup v4 mein lagana.</li></ul><h2>Practical assignment</h2><p>Ek responsive profile card banayein.</p><h2>Interview questions</h2><ul><li>Utility-first kya hai?</li><li>Bootstrap se farq?</li><li>Dynamic classes kyun fail?</li></ul>",
 "quiz": [
  {
   "q": "v4 CSS import?",
   "o": [
    "@import \"tailwindcss\";",
    "@tailwind old;",
    "import tw"
   ],
   "a": 0,
   "e": "v4 syntax."
  },
  {
   "q": "md: kya hai?",
   "o": [
    "Markdown",
    "Breakpoint prefix",
    "Color"
   ],
   "a": 1,
   "e": "Responsive."
  },
  {
   "q": "p-4 kya hai?",
   "o": [
    "Position",
    "Paint",
    "Padding"
   ],
   "a": 2,
   "e": "Padding."
  },
  {
   "q": "Dynamic class safe tareeka?",
   "o": [
    "Poore class naam",
    "String jodna",
    "Random"
   ],
   "a": 0,
   "e": "Scanner ko dikhne chahiye."
  },
  {
   "q": "Vite plugin?",
   "o": [
    "tailwind-loader",
    "@tailwindcss/vite",
    "postcss only zaroori"
   ],
   "a": 1,
   "e": "Official plugin."
  }
 ]
});
