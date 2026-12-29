registerLesson(168, {
 "objectives": [
  "Server Component likhna",
  "Server par data lana"
 ],
 "html": "<h2>What is this concept?</h2><p>Server Component server par render hota hai aur uska code browser ko nahi jaata.</p><h2>Why do we need it?</h2><p>Database aur secrets surakshit, JavaScript kam.</p><h2>Simple Hinglish explanation</h2><p>App Router mein default. async ho sakta hai. useState aur onClick nahi. Cache Components on ho to data ko &quot;use cache&quot; se cache karein ya Suspense mein rakhein.</p><h2>Real-world example</h2><p>Kitchen mein pakta hai, table par sirf plate aati hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>async function getData() {\n  &quot;use cache&quot;;\n}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/page.js\nasync function getProducts() {\n  &quot;use cache&quot;;\n  return [{ id: 1, name: &quot;Pen&quot; }, { id: 2, name: &quot;Book&quot; }];\n}\n\nexport default async function Page() {\n  const products = await getProducts();\n  console.log(&quot;Rendering on the server&quot;);\n  return &lt;ul&gt;{products.map(p =&gt; &lt;li key={p.id}&gt;{p.name}&lt;/li&gt;)}&lt;/ul&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-app/\n├── app/\n│   ├── layout.js\n│   └── page.js\n├── next.config.mjs\n└── package.json   (npm run dev)\n\nnext.config.mjs: export default { cacheComponents: true };</code></pre><h2>Line-by-line explanation</h2><ul><li>&quot;use cache&quot; result cache karta hai.</li><li>Page async hai.</li><li>await data laata hai.</li><li>log server terminal mein aata hai.</li></ul><h2>Expected output</h2><p>Pen aur Book ki list.</p><h2>Common mistakes</h2><ul><li>Server Component mein useState.</li><li>Secret ko client component ko prop banana.</li><li>&quot;use cache&quot; bina cacheComponents config ke.</li></ul><h2>Practical assignment</h2><p>lib/products.js mein function le jaayein.</p><h2>Interview questions</h2><ul><li>Server Component ke fayde?</li><li>&quot;use cache&quot; kya hai?</li><li>Streaming kya hai?</li></ul>",
 "quiz": [
  {
   "q": "App Router default?",
   "o": [
    "Server Component",
    "Client Component",
    "HTML only"
   ],
   "a": 0,
   "e": "Server."
  },
  {
   "q": "Server Component mein useState?",
   "o": [
    "Haan",
    "Nahi",
    "Zaroori"
   ],
   "a": 1,
   "e": "Nahi."
  },
  {
   "q": "JS browser ko jaata hai?",
   "o": [
    "Poora",
    "Double",
    "Component ka nahi"
   ],
   "a": 2,
   "e": "Kam bundle."
  },
  {
   "q": "Database query kahan safe?",
   "o": [
    "Server Component",
    "onClick",
    "CSS"
   ],
   "a": 0,
   "e": "Server."
  },
  {
   "q": "Result cache directive?",
   "o": [
    "use client",
    "use cache",
    "use strict"
   ],
   "a": 1,
   "e": "use cache."
  }
 ]
});
