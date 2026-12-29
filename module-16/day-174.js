registerLesson(174, {
 "objectives": [
  "metadata export karna",
  "Title template"
 ],
 "html": "<h2>What is this concept?</h2><p>Metadata page ka title aur description hai.</p><h2>Why do we need it?</h2><p>Search results aur sharing behtar hote hain.</p><h2>Simple Hinglish explanation</h2><p>Server Component layout ya page se metadata object export karein. template se har page ka title ek jaisa. SEO sirf metadata nahi, content aur speed bhi.</p><h2>Real-world example</h2><p>Kitaab ka cover aur parichay.</p><h2>Syntax</h2><pre><code class='language-jsx'>export const metadata = { title: &quot;About&quot; };</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/layout.js\nexport const metadata = {\n  title: { default: &quot;My School&quot;, template: &quot;%s | My School&quot; },\n  description: &quot;Courses for beginners&quot;\n};\nexport default function RootLayout({ children }) {\n  return &lt;html lang=&quot;en&quot;&gt;&lt;body&gt;{children}&lt;/body&gt;&lt;/html&gt;;\n}\n\n// app/page.js\nexport default function Home() {\n  return &lt;h1&gt;Home&lt;/h1&gt;;\n}\n\n// app/about/page.js\nexport const metadata = { title: &quot;About&quot;, description: &quot;About our school&quot; };\nexport default function About() {\n  return &lt;h1&gt;About&lt;/h1&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>app/\n├── layout.js\n├── page.js\n└── about/page.js</code></pre><h2>Line-by-line explanation</h2><ul><li>default home ka title.</li><li>template %s mein page title.</li><li>about apni description deta hai.</li></ul><h2>Expected output</h2><p>/about ke tab par About | My School.</p><h2>Common mistakes</h2><ul><li>Client Component se metadata export.</li><li>Sab pages ka ek title.</li><li>lang attribute bhoolna.</li></ul><h2>Practical assignment</h2><p>Open Graph title jodein.</p><h2>Interview questions</h2><ul><li>generateMetadata?</li><li>sitemap.js?</li><li>Semantic HTML ka SEO role?</li></ul>",
 "quiz": [
  {
   "q": "Static metadata kaise?",
   "o": [
    "export const metadata",
    "useTitle",
    "head.css"
   ],
   "a": 0,
   "e": "Export."
  },
  {
   "q": "Template mein page title?",
   "o": [
    "{t}",
    "%s",
    "$1"
   ],
   "a": 1,
   "e": "%s."
  },
  {
   "q": "Kahan export nahi kar sakte?",
   "o": [
    "Server page",
    "Layout",
    "Client Component"
   ],
   "a": 2,
   "e": "Server only."
  },
  {
   "q": "Dynamic metadata?",
   "o": [
    "generateMetadata",
    "makeHead",
    "setMeta"
   ],
   "a": 0,
   "e": "Function."
  },
  {
   "q": "SEO sirf metadata se?",
   "o": [
    "Haan",
    "Nahi",
    "Hamesha"
   ],
   "a": 1,
   "e": "Content bhi."
  }
 ]
});
