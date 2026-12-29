registerLesson(167, {
 "objectives": [
  "Root layout likhna",
  "Nested layout banana"
 ],
 "html": "<h2>What is this concept?</h2><p>page route ka UI hai; layout pages ke beech shared UI.</p><h2>Why do we need it?</h2><p>Header aur sidebar dohrane nahi padte.</p><h2>Simple Hinglish explanation</h2><p>Root layout zaroori hai aur html, body usi mein. Layout children dikhata hai aur navigation par state bachaye rakhta hai.</p><h2>Real-world example</h2><p>Photo frame wahi, tasveer badalti hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>export default function Layout({ children }) {}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/layout.js\nexport default function RootLayout({ children }) {\n  return (\n    &lt;html lang=&quot;en&quot;&gt;\n      &lt;body&gt;\n        &lt;header&gt;My School&lt;/header&gt;\n        {children}\n      &lt;/body&gt;\n    &lt;/html&gt;\n  );\n}\n\n// app/page.js\nexport default function Home() {\n  return &lt;h1&gt;Home&lt;/h1&gt;;\n}\n\n// app/dashboard/layout.js\nexport default function DashLayout({ children }) {\n  return &lt;section&gt;&lt;aside&gt;Menu&lt;/aside&gt;{children}&lt;/section&gt;;\n}\n\n// app/dashboard/page.js\nexport default function Dashboard() {\n  return &lt;h1&gt;Dashboard&lt;/h1&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>app/\n├── layout.js\n├── page.js\n└── dashboard/\n    ├── layout.js\n    └── page.js</code></pre><h2>Line-by-line explanation</h2><ul><li>Root layout har page par.</li><li>children current page hai.</li><li>Dashboard layout sirf /dashboard ke neeche.</li></ul><h2>Expected output</h2><p>/dashboard par My School, Menu aur Dashboard.</p><h2>Common mistakes</h2><ul><li>html/body bhoolna.</li><li>children na dikhana.</li><li>Layout mein page jaisa data maanna.</li></ul><h2>Practical assignment</h2><p>Footer aur /dashboard/settings jodein.</p><h2>Interview questions</h2><ul><li>Layout vs page?</li><li>Nested layout?</li><li>template.js kya?</li></ul>",
 "quiz": [
  {
   "q": "Zaroori layout?",
   "o": [
    "Root",
    "Blog",
    "Koi nahi"
   ],
   "a": 0,
   "e": "Root layout."
  },
  {
   "q": "Page kahan dikhta hai?",
   "o": [
    "header",
    "children",
    "aside"
   ],
   "a": 1,
   "e": "children."
  },
  {
   "q": "html aur body kahan?",
   "o": [
    "Har page",
    "package.json",
    "Root layout"
   ],
   "a": 2,
   "e": "Root."
  },
  {
   "q": "Nested layout kahan lagta hai?",
   "o": [
    "Us folder ke neeche",
    "Poori duniya",
    "Sirf home"
   ],
   "a": 0,
   "e": "Segment."
  },
  {
   "q": "Navigation par layout?",
   "o": [
    "Reload",
    "State rakhta hai",
    "Delete"
   ],
   "a": 1,
   "e": "Persist."
  }
 ]
});
