registerLesson(40, {
 "objectives": [
  "React ke fayde batana",
  "Kab React zaroori nahi ye jaanna",
  "Data se UI banana"
 ],
 "html": "<h2>What is this concept?</h2><p>React chunne ki wajah: components, declarative updates aur bada ecosystem.</p><h2>Why do we need it?</h2><p>Sahi tool chunne se code maintain karna aasaan hota hai.</p><h2>Simple Hinglish explanation</h2><p>Ek component ek baar likho, alag data do. Data badle to UI khud match karta hai. Chhoti static site ke liye sada HTML kaafi hai.</p><h2>Real-world example</h2><p>Visiting card printer: design ek, naam alag.</p><h2>Syntax</h2><pre><code class='language-jsx'>{items.map(item =&gt; &lt;Card key={item.id} title={item.title} /&gt;)}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>const courses = [\n  { id: 1, title: &quot;HTML&quot; },\n  { id: 2, title: &quot;React&quot; }\n];\n\nfunction Card({ title }) {\n  return &lt;li&gt;{title}&lt;/li&gt;;\n}\n\nexport default function App() {\n  return (\n    &lt;ul&gt;\n      {courses.map(c =&gt; &lt;Card key={c.id} title={c.title} /&gt;)}\n    &lt;/ul&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (npm create vite@latest react-basics -- --template react)\n├── index.html\n├── package.json\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; phir npm install, npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>courses data hai.</li><li>Card ek item dikhata hai.</li><li>map har course se Card banata hai.</li><li>key items ko pehchanne mein madad karti hai.</li></ul><h2>Expected output</h2><p>Bullet list: HTML, React.</p><h2>Common mistakes</h2><ul><li>Har project mein React lagana.</li><li>key bhoolna.</li><li>JavaScript basics ke bina React shuru karna.</li></ul><h2>Practical assignment</h2><p>courses mein do items jodein aur Card mein level bhi dikhayein.</p><h2>Interview questions</h2><ul><li>React kyun use karte hain?</li><li>React ki limitations kya hain?</li><li>Reusability ka example dein.</li></ul>",
 "quiz": [
  {
   "q": "React ka mukhya fayda?",
   "o": [
    "Reusable components",
    "Database backup",
    "Free hosting"
   ],
   "a": 0,
   "e": "UI tukdon mein banta hai."
  },
  {
   "q": "Static ek page ke liye?",
   "o": [
    "React zaroori",
    "HTML/CSS kaafi",
    "Redux"
   ],
   "a": 1,
   "e": "Simple rakhein."
  },
  {
   "q": "List banane ka method?",
   "o": [
    "filter",
    "reduce",
    "map"
   ],
   "a": 2,
   "e": "Har item se element."
  },
  {
   "q": "key ka kaam?",
   "o": [
    "Item ki pehchaan",
    "Style dena",
    "API call"
   ],
   "a": 0,
   "e": "Reconciliation mein kaam aati hai."
  },
  {
   "q": "Data badalne par UI?",
   "o": [
    "Manually likhna padta hai",
    "React update karta hai",
    "Reload hota hai"
   ],
   "a": 1,
   "e": "State ke saath re-render."
  }
 ]
});
