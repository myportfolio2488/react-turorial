registerLesson(162, {
 "objectives": [
  "Next.js kya deta hai samajhna",
  "Pehla page padhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Next.js React par bana full stack framework hai.</p><h2>Why do we need it?</h2><p>Routing, server rendering aur build setup ready milta hai.</p><h2>Simple Hinglish explanation</h2><p>App Router mein app/ folder ke andar page.js se route banta hai. Components by default server par chalte hain.</p><h2>Real-world example</h2><p>React engine hai, Next.js poori gaadi.</p><h2>Syntax</h2><pre><code class='language-jsx'>export default function Page() {}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/page.js\nexport default function Page() {\n  return &lt;h1&gt;Hello Next.js&lt;/h1&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-app/\n├── app/\n│   ├── layout.js\n│   └── page.js\n├── next.config.mjs\n└── package.json   (npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>app/page.js home route hai.</li><li>Default export page component hai.</li><li>BrowserRouter ki zarurat nahi.</li></ul><h2>Expected output</h2><p>/ par Hello Next.js.</p><h2>Common mistakes</h2><ul><li>Next.js ko React se alag UI library samajhna.</li><li>Page ka default export bhoolna.</li><li>Purane Pages Router ke tutorials mix karna.</li></ul><h2>Practical assignment</h2><p>Heading ke saath apna intro paragraph jodein.</p><h2>Interview questions</h2><ul><li>Next.js kya hai?</li><li>App Router kya hai?</li><li>Framework ke fayde?</li></ul>",
 "quiz": [
  {
   "q": "Next.js kis par bana hai?",
   "o": [
    "React",
    "Vue",
    "Angular"
   ],
   "a": 0,
   "e": "React."
  },
  {
   "q": "Home page file?",
   "o": [
    "app/home.html",
    "app/page.js",
    "src/route.css"
   ],
   "a": 1,
   "e": "page.js."
  },
  {
   "q": "Components by default?",
   "o": [
    "Client",
    "Worker",
    "Server"
   ],
   "a": 2,
   "e": "Server Components."
  },
  {
   "q": "Router setup?",
   "o": [
    "File based",
    "Sirf manual",
    "Nahi hota"
   ],
   "a": 0,
   "e": "Folders."
  },
  {
   "q": "Backend code likh sakte hain?",
   "o": [
    "Nahi",
    "Haan",
    "Sirf CSS"
   ],
   "a": 1,
   "e": "Full stack."
  }
 ]
});
