registerLesson(114, {
 "objectives": [
  "Mount, update, unmount samajhna",
  "Effect se jodna"
 ],
 "html": "<h2>What is this concept?</h2><p>Component screen par aata hai (mount), dobara render hota hai (update) aur hatta hai (unmount).</p><h2>Why do we need it?</h2><p>Timers aur subscriptions sahi waqt par shuru aur band karne ke liye.</p><h2>Simple Hinglish explanation</h2><p>Function components mein lifecycle methods ki jagah Effects se sochte hain: setup aur cleanup. StrictMode development mein setup ko ek extra baar chalakar galti pakadta hai.</p><h2>Real-world example</h2><p>Dukaan kholna, chalana aur band karna.</p><h2>Syntax</h2><pre><code class='language-jsx'>useEffect(() =&gt; { setup(); return cleanup; }, [dep]);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useEffect, useState } from &quot;react&quot;;\n\nfunction Box() {\n  const [n, setN] = useState(0);\n  useEffect(() =&gt; {\n    console.log(&quot;mounted&quot;);\n    return () =&gt; console.log(&quot;unmounted&quot;);\n  }, []);\n  return &lt;button onClick={() =&gt; setN(n + 1)}&gt;Updates {n}&lt;/button&gt;;\n}\n\nexport default function App() {\n  const [show, setShow] = useState(true);\n  return &lt;&gt;&lt;button onClick={() =&gt; setShow(!show)}&gt;Toggle&lt;/button&gt;{show &amp;&amp; &lt;Box /&gt;}&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-advanced/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Effect mount par log karta hai.</li><li>Cleanup unmount par.</li><li>Button update karata hai.</li><li>Toggle Box hatata hai.</li></ul><h2>Expected output</h2><p>Console mein mounted, Toggle par unmounted.</p><h2>Common mistakes</h2><ul><li>Effect ko sirf lifecycle method samajhna.</li><li>Cleanup bhoolna.</li><li>Render mein side effect.</li></ul><h2>Practical assignment</h2><p>Mount time se seconds ginne wala component banayein.</p><h2>Interview questions</h2><ul><li>Lifecycle ke teen phase?</li><li>StrictMode kya karta hai?</li><li>Class methods ke equivalents?</li></ul>",
 "quiz": [
  {
   "q": "Screen se hatna?",
   "o": [
    "Unmount",
    "Mount",
    "Hydrate"
   ],
   "a": 0,
   "e": "Unmount."
  },
  {
   "q": "Cleanup kab chalta hai?",
   "o": [
    "Sirf mount par",
    "Unmount par bhi",
    "Kabhi nahi"
   ],
   "a": 1,
   "e": "Aur re-run se pehle."
  },
  {
   "q": "State badalne par?",
   "o": [
    "Unmount",
    "Reload",
    "Update render"
   ],
   "a": 2,
   "e": "Re-render."
  },
  {
   "q": "[] wala Effect?",
   "o": [
    "Mount par setup",
    "Har render",
    "Sirf click"
   ],
   "a": 0,
   "e": "Mount."
  },
  {
   "q": "StrictMode production mein double chalata hai?",
   "o": [
    "Haan",
    "Nahi",
    "Kabhi"
   ],
   "a": 1,
   "e": "Sirf development."
  }
 ]
});
