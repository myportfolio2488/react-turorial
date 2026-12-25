registerLesson(74, {
 "objectives": [
  "Mehengi calculation cache karna",
  "Kab use na karein"
 ],
 "html": "<h2>What is this concept?</h2><p>useMemo calculation ke result ko renders ke beech yaad rakhta hai.</p><h2>Why do we need it?</h2><p>Bhaari kaam har render par dobara na ho.</p><h2>Simple Hinglish explanation</h2><p>useMemo(fn, deps) deps badalne par hi fn chalata hai. Ye performance ke liye hai, sahi behaviour is par nirbhar na ho. Pehle measure karein. React Compiler use ho to manual memo ki zarurat kam padti hai.</p><h2>Real-world example</h2><p>Lamba jod ek baar karke parchi par likh lena.</p><h2>Syntax</h2><pre><code class='language-jsx'>const value = useMemo(() =&gt; compute(a), [a]);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useMemo, useState } from &quot;react&quot;;\n\nconst items = [&quot;React&quot;, &quot;Redux&quot;, &quot;Node&quot;, &quot;Next&quot;];\n\nexport default function App() {\n  const [query, setQuery] = useState(&quot;&quot;);\n  const [n, setN] = useState(0);\n  const visible = useMemo(\n    () =&gt; items.filter(i =&gt; i.toLowerCase().includes(query.toLowerCase())),\n    [query]\n  );\n  return (\n    &lt;&gt;\n      &lt;input value={query} onChange={e =&gt; setQuery(e.target.value)} /&gt;\n      &lt;button onClick={() =&gt; setN(n + 1)}&gt;{n}&lt;/button&gt;\n      &lt;ul&gt;{visible.map(i =&gt; &lt;li key={i}&gt;{i}&lt;/li&gt;)}&lt;/ul&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>visible filtered list hai.</li><li>[query] badalne par hi filter.</li><li>Button click par purana result use hota hai.</li><li>Chhoti list sirf demo hai.</li></ul><h2>Expected output</h2><p>re type karne par React aur Redux.</p><h2>Common mistakes</h2><ul><li>Har value par useMemo.</li><li>Dependency bhoolna.</li><li>useMemo mein side effect.</li></ul><h2>Practical assignment</h2><p>Badi number list ka sum useMemo se nikalein.</p><h2>Interview questions</h2><ul><li>useMemo kya cache karta hai?</li><li>useMemo aur useEffect mein farq?</li><li>Kab bekaar hai?</li></ul>",
 "quiz": [
  {
   "q": "useMemo kya lautata hai?",
   "o": [
    "Cached value",
    "Ref",
    "Setter"
   ],
   "a": 0,
   "e": "Result."
  },
  {
   "q": "Dobara kab calculate?",
   "o": [
    "Har click",
    "Deps badalne par",
    "Kabhi nahi"
   ],
   "a": 1,
   "e": "Dependencies."
  },
  {
   "q": "Maksad?",
   "o": [
    "Data fetch",
    "Routing",
    "Performance"
   ],
   "a": 2,
   "e": "Optimization."
  },
  {
   "q": "Sabse pehle?",
   "o": [
    "Measure karein",
    "Sab memo karein",
    "State hatayein"
   ],
   "a": 0,
   "e": "Profile."
  },
  {
   "q": "fn kab chalta hai?",
   "o": [
    "Effect ke baad",
    "Render ke dauraan",
    "Unmount par"
   ],
   "a": 1,
   "e": "Render mein."
  }
 ]
});
