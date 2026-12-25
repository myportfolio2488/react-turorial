registerLesson(69, {
 "objectives": [
  "Dependency array ke teen roop",
  "Sahi dependencies dena"
 ],
 "html": "<h2>What is this concept?</h2><p>Dependencies batati hain Effect kab dobara chale.</p><h2>Why do we need it?</h2><p>Galat list se purana data ya infinite loop aata hai.</p><h2>Simple Hinglish explanation</h2><p>Array na ho to har render par; [] ho to mount par; [a] ho to a badalne par. Effect mein use hone wali har reactive value list mein honi chahiye. Development StrictMode setup ko ek extra baar chalata hai.</p><h2>Real-world example</h2><p>Alarm sirf us din bajta hai jo aapne chuna.</p><h2>Syntax</h2><pre><code class='language-jsx'>useEffect(fn);\nuseEffect(fn, []);\nuseEffect(fn, [query]);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useEffect, useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [name, setName] = useState(&quot;Asha&quot;);\n  const [n, setN] = useState(0);\n  const [log, setLog] = useState(&quot;&quot;);\n  useEffect(() =&gt; {\n    setLog(`Synced ${name}`);\n  }, [name]);\n  return (\n    &lt;&gt;\n      &lt;input value={name} onChange={e =&gt; setName(e.target.value)} /&gt;\n      &lt;button onClick={() =&gt; setN(n + 1)}&gt;{n}&lt;/button&gt;\n      &lt;p&gt;{log}&lt;/p&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Effect name par nirbhar hai.</li><li>n badalne par Effect nahi chalta.</li><li>Demo ke liye log state hai; asli app mein ye value render mein banayein.</li></ul><h2>Expected output</h2><p>Naam badalne par Synced message badalta hai.</p><h2>Common mistakes</h2><ul><li>Dependency chhupana.</li><li>Har render par naya object deps mein dena.</li><li>Linter warning band karna.</li></ul><h2>Practical assignment</h2><p>Teeno roop mein console.log lagakar farq dekhein.</p><h2>Interview questions</h2><ul><li>[] ka matlab?</li><li>Object dependency mein kya dikkat?</li><li>Stale value kya hai?</li></ul>",
 "quiz": [
  {
   "q": "[] ka matlab?",
   "o": [
    "Mount par setup",
    "Har render",
    "Kabhi nahi"
   ],
   "a": 0,
   "e": "Koi reactive dependency nahi."
  },
  {
   "q": "Array na dein to?",
   "o": [
    "Ek baar",
    "Har render ke baad",
    "Error"
   ],
   "a": 1,
   "e": "Har commit."
  },
  {
   "q": "[query] kab chalta hai?",
   "o": [
    "Har click",
    "Sirf unmount",
    "query badalne par"
   ],
   "a": 2,
   "e": "Aur mount par."
  },
  {
   "q": "Dependency compare?",
   "o": [
    "Object.is",
    "JSON.stringify",
    "=="
   ],
   "a": 0,
   "e": "Reference compare."
  },
  {
   "q": "Effect mein use ki prop?",
   "o": [
    "Chhod dein",
    "Deps mein dein",
    "CSS mein"
   ],
   "a": 1,
   "e": "Warna stale."
  }
 ]
});
