registerLesson(163, {
 "objectives": [
  "React (Vite) aur Next.js ka farq",
  "CSR aur server rendering"
 ],
 "html": "<h2>What is this concept?</h2><p>React UI library hai; Next.js us par framework.</p><h2>Why do we need it?</h2><p>Project ke liye sahi tool chunne ke liye.</p><h2>Simple Hinglish explanation</h2><p>Vite SPA mein routing alag lagti hai aur render zyadatar browser mein. Next.js mein file routing aur server rendering built-in. SEO wali sites mein Next.js, internal tools mein Vite bhi theek.</p><h2>Real-world example</h2><p>Khud khana banana banaam full kitchen service.</p><h2>Syntax</h2><pre><code class='language-jsx'>// Vite: &lt;Route path=&quot;/about&quot; /&gt;\n// Next: app/about/page.js</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/page.js\nimport Link from &quot;next/link&quot;;\n\nexport default function Page() {\n  return &lt;Link href=&quot;/about&quot;&gt;About us&lt;/Link&gt;;\n}\n\n// app/about/page.js\nexport default function About() {\n  return &lt;h1&gt;About us&lt;/h1&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-app/\n└── app/\n    ├── layout.js\n    ├── page.js\n    └── about/page.js</code></pre><h2>Line-by-line explanation</h2><ul><li>next/link client navigation deta hai.</li><li>about folder se /about banta hai.</li><li>Koi Routes component nahi.</li></ul><h2>Expected output</h2><p>Link click par /about.</p><h2>Common mistakes</h2><ul><li>Next mein react-router lagana.</li><li>Link ko react-router se import karna.</li><li>Har app ko SSR ki zarurat maanna.</li></ul><h2>Practical assignment</h2><p>/contact page aur link jodein.</p><h2>Interview questions</h2><ul><li>CSR vs SSR?</li><li>File routing ke fayde?</li><li>Kab Vite chunenge?</li></ul>",
 "quiz": [
  {
   "q": "/about kaise banta hai?",
   "o": [
    "app/about/page.js",
    "app/about.css",
    "routes.json"
   ],
   "a": 0,
   "e": "Folder + page."
  },
  {
   "q": "Link kahan se?",
   "o": [
    "react-router",
    "next/link",
    "react"
   ],
   "a": 1,
   "e": "next/link."
  },
  {
   "q": "Link ka prop?",
   "o": [
    "to",
    "path",
    "href"
   ],
   "a": 2,
   "e": "href."
  },
  {
   "q": "SEO blog ke liye?",
   "o": [
    "Next.js",
    "Sirf JSON",
    "Git"
   ],
   "a": 0,
   "e": "Server HTML."
  },
  {
   "q": "React kya hai?",
   "o": [
    "Framework with server",
    "UI library",
    "Database"
   ],
   "a": 1,
   "e": "Library."
  }
 ]
});
