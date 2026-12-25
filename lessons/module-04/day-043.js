registerLesson(43, {
 "objectives": [
  "React aur Next.js ka rishta",
  "Client aur server rendering samajhna",
  "Kab kya chunna"
 ],
 "html": "<h2>What is this concept?</h2><p>Next.js React par bana framework hai jo routing, server rendering aur build features deta hai.</p><h2>Why do we need it?</h2><p>SEO, pehla load aur full stack features ke liye framework madad karta hai.</p><h2>Simple Hinglish explanation</h2><p>Vite se bani app usually browser mein render hoti hai (CSR). Next.js server par ya build ke waqt HTML bana sakta hai. React ke components dono mein chalte hain.</p><h2>Real-world example</h2><p>React engine hai, Next.js poori gaadi.</p><h2>Syntax</h2><pre><code class='language-jsx'>// Next.js App Router: app/about/page.jsx\nexport default function About() {\n  return &lt;h1&gt;About&lt;/h1&gt;;\n}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>const rows = [\n  [&quot;Routing&quot;, &quot;Alag package&quot;, &quot;File-based&quot;],\n  [&quot;Server rendering&quot;, &quot;Khud setup&quot;, &quot;Built-in&quot;]\n];\n\nexport default function App() {\n  return (\n    &lt;ul&gt;\n      {rows.map(([feature, vite, next]) =&gt; (\n        &lt;li key={feature}&gt;{feature}: React + Vite = {vite}, Next.js = {next}&lt;/li&gt;\n      ))}\n    &lt;/ul&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (npm create vite@latest react-basics -- --template react)\n├── index.html\n├── package.json\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; phir npm install, npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>rows mein har feature ki teen values hain.</li><li>Array destructuring unhe naam deta hai.</li><li>map har row ko li banata hai.</li><li>Syntax wala page.jsx Next.js project ka hai, Vite ka nahi.</li></ul><h2>Expected output</h2><p>Do points: Routing aur Server rendering ki tulna.</p><h2>Common mistakes</h2><ul><li>Next.js ko React ka replacement samajhna.</li><li>Dono ke routing code ko mix karna.</li><li>Har app ko SSR ki zarurat maanna.</li></ul><h2>Practical assignment</h2><p>Portfolio, admin dashboard aur blog ke liye tool chunein aur wajah likhein.</p><h2>Interview questions</h2><ul><li>Next.js kya hai?</li><li>CSR aur SSR mein kya farq hai?</li><li>File-based routing kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Next.js kis par bana hai?",
   "o": [
    "React",
    "Angular",
    "Vue"
   ],
   "a": 0,
   "e": "React framework."
  },
  {
   "q": "CSR mein render kahan?",
   "o": [
    "Database",
    "Browser",
    "DNS"
   ],
   "a": 1,
   "e": "Client side."
  },
  {
   "q": "Next.js routing?",
   "o": [
    "Sirf manual",
    "Nahi hoti",
    "File-based"
   ],
   "a": 2,
   "e": "Folders se routes."
  },
  {
   "q": "SEO blog ke liye achha?",
   "o": [
    "Next.js",
    "Sirf CSS",
    "Git"
   ],
   "a": 0,
   "e": "Pehle se HTML milta hai."
  },
  {
   "q": "Next.js seekhne se pehle?",
   "o": [
    "Kuchh nahi",
    "React basics",
    "Sirf MongoDB"
   ],
   "a": 1,
   "e": "Wahi buniyaad hai."
  }
 ]
});
