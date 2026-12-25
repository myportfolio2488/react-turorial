registerLesson(57, {
 "objectives": [
  "useState syntax likhna",
  "Alag types ki state"
 ],
 "html": "<h2>What is this concept?</h2><p>useState ek Hook hai jo state value aur setter deta hai.</p><h2>Why do we need it?</h2><p>Functional component mein state isi se aati hai.</p><h2>Simple Hinglish explanation</h2><p>Array destructuring se [value, setValue] lete hain. Initial value sirf pehle render par use hoti hai. Hook component ke top level par likhein.</p><h2>Real-world example</h2><p>Locker: andar ki cheez aur badalne ki chaabi.</p><h2>Syntax</h2><pre><code class='language-jsx'>const [count, setCount] = useState(0);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [count, setCount] = useState(0);\n  const [name] = useState(&quot;Asha&quot;);\n  return (\n    &lt;&gt;\n      &lt;p&gt;{name}: {count}&lt;/p&gt;\n      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Add&lt;/button&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>useState import kiya.</li><li>count number state hai.</li><li>name string state hai.</li><li>setCount nayi value set karta hai.</li></ul><h2>Expected output</h2><p>Asha: 0, Add dabane par Asha: 1</p><h2>Common mistakes</h2><ul><li>useState ko if ke andar likhna.</li><li>import bhoolna.</li><li>onClick={setCount(1)} likhna.</li></ul><h2>Practical assignment</h2><p>Add, Subtract aur Reset wala counter banayein.</p><h2>Interview questions</h2><ul><li>useState kya lautata hai?</li><li>Hooks ke niyam?</li><li>Initial value kab use hoti hai?</li></ul>",
 "quiz": [
  {
   "q": "useState kya deta hai?",
   "o": [
    "Value aur setter",
    "Sirf value",
    "Promise"
   ],
   "a": 0,
   "e": "Do item ka array."
  },
  {
   "q": "Kahan se import?",
   "o": [
    "react-dom",
    "react",
    "vite"
   ],
   "a": 1,
   "e": "react package."
  },
  {
   "q": "Hook kahan likhein?",
   "o": [
    "Loop mein",
    "if mein",
    "Top level par"
   ],
   "a": 2,
   "e": "Order same rehna chahiye."
  },
  {
   "q": "Initial value dobara lagti hai?",
   "o": [
    "Nahi",
    "Har click par",
    "Har render par"
   ],
   "a": 0,
   "e": "Sirf pehli baar."
  },
  {
   "q": "Setter ka common naam?",
   "o": [
    "getX",
    "setX",
    "newX"
   ],
   "a": 1,
   "e": "Convention."
  }
 ]
});
