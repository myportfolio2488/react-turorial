registerLesson(166, {
 "objectives": [
  "Project structure samajhna",
  "Components aur lib alag rakhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Folder structure code ko tarteeb dene ka tareeka hai.</p><h2>Why do we need it?</h2><p>Bada project bikharta nahi.</p><h2>Simple Hinglish explanation</h2><p>app/ routes, components/ reusable UI, lib/ helper aur data functions, public/ static files. @/ alias project root ko dikhata hai.</p><h2>Real-world example</h2><p>Almari ke alag khaane.</p><h2>Syntax</h2><pre><code class='language-jsx'>import Card from &quot;@/components/Card&quot;;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// lib/courses.js\nexport const courses = [&quot;React&quot;, &quot;Next.js&quot;];\n\n// components/Card.js\nexport default function Card({ title }) {\n  return &lt;li&gt;{title}&lt;/li&gt;;\n}\n\n// app/page.js\nimport Card from &quot;@/components/Card&quot;;\nimport { courses } from &quot;@/lib/courses&quot;;\n\nexport default function Page() {\n  return &lt;ul&gt;{courses.map(c =&gt; &lt;Card key={c} title={c} /&gt;)}&lt;/ul&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-app/\n├── app/page.js\n├── components/Card.js\n├── lib/courses.js\n├── public/\n└── jsconfig.json</code></pre><h2>Line-by-line explanation</h2><ul><li>lib data rakhta hai.</li><li>Card reusable component.</li><li>@/ se saaf import path.</li><li>Page dono ko jodta hai.</li></ul><h2>Expected output</h2><p>List: React, Next.js.</p><h2>Common mistakes</h2><ul><li>public file ko /public/... se maangna.</li><li>Secrets public/ mein.</li><li>Alias config hata dena.</li></ul><h2>Practical assignment</h2><p>Header component aur public/logo jodein.</p><h2>Interview questions</h2><ul><li>lib folder kyun?</li><li>@ alias kya?</li><li>Colocation kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Routes kahan?",
   "o": [
    "app/",
    "lib/",
    "public/"
   ],
   "a": 0,
   "e": "app."
  },
  {
   "q": "public/logo.png ka URL?",
   "o": [
    "/public/logo.png",
    "/logo.png",
    "/app/logo.png"
   ],
   "a": 1,
   "e": "Root se."
  },
  {
   "q": "@/ kya hai?",
   "o": [
    "npm package",
    "CSS",
    "Import alias"
   ],
   "a": 2,
   "e": "jsconfig."
  },
  {
   "q": "Reusable UI?",
   "o": [
    "components/",
    "node_modules/",
    ".next/"
   ],
   "a": 0,
   "e": "components."
  },
  {
   "q": ".next folder?",
   "o": [
    "Source",
    "Build output",
    "Secrets"
   ],
   "a": 1,
   "e": "Generated."
  }
 ]
});
