registerLesson(165, {
 "objectives": [
  "Folder se route banana",
  "Special files pehchanna"
 ],
 "html": "<h2>What is this concept?</h2><p>App Router file system based router hai.</p><h2>Why do we need it?</h2><p>URL aur code ka rishta saaf rehta hai.</p><h2>Simple Hinglish explanation</h2><p>Folder URL segment hai; page.js use public banata hai. layout.js, loading.js, error.js, not-found.js special files hain. (group) URL mein nahi aata.</p><h2>Real-world example</h2><p>Building ke floor aur room number.</p><h2>Syntax</h2><pre><code class='language-jsx'>app/blog/page.js  -&gt;  /blog</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/page.js\nexport default function Home() {\n  return &lt;h1&gt;Home&lt;/h1&gt;;\n}\n\n// app/blog/page.js\nexport default function Blog() {\n  return &lt;h1&gt;Blog&lt;/h1&gt;;\n}\n\n// app/(shop)/cart/page.js\nexport default function Cart() {\n  return &lt;h1&gt;Cart&lt;/h1&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>app/\n├── layout.js\n├── page.js\n├── blog/page.js\n└── (shop)/cart/page.js</code></pre><h2>Line-by-line explanation</h2><ul><li>blog folder /blog banata hai.</li><li>(shop) sirf grouping hai.</li><li>Cart ka URL /cart hai.</li></ul><h2>Expected output</h2><p>/, /blog aur /cart teen routes.</p><h2>Common mistakes</h2><ul><li>page.js ki jagah blog.js.</li><li>Group naam URL mein expect karna.</li><li>Do groups mein same URL.</li></ul><h2>Practical assignment</h2><p>/blog/archive route banayein.</p><h2>Interview questions</h2><ul><li>Segment kya hai?</li><li>Route group kyun?</li><li>Special files?</li></ul>",
 "quiz": [
  {
   "q": "Route public karne wali file?",
   "o": [
    "page.js",
    "index.css",
    "view.js"
   ],
   "a": 0,
   "e": "page.js."
  },
  {
   "q": "app/(shop)/cart ka URL?",
   "o": [
    "/shop/cart",
    "/cart",
    "/(shop)"
   ],
   "a": 1,
   "e": "Group hidden."
  },
  {
   "q": "Shared UI file?",
   "o": [
    "shared.js",
    "base.js",
    "layout.js"
   ],
   "a": 2,
   "e": "layout."
  },
  {
   "q": "Loading UI file?",
   "o": [
    "loading.js",
    "spin.js",
    "wait.js"
   ],
   "a": 0,
   "e": "loading.js."
  },
  {
   "q": "app/blog/page.js ka URL?",
   "o": [
    "/app/blog",
    "/blog",
    "/page"
   ],
   "a": 1,
   "e": "/blog."
  }
 ]
});
