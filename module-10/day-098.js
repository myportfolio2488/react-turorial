registerLesson(98, {
 "objectives": [
  "State ke types pehchanna",
  "Sahi jagah chunna"
 ],
 "html": "<h2>What is this concept?</h2><p>State management tay karta hai data kahan rahe aur kaise badle.</p><h2>Why do we need it?</h2><p>Galat jagah rakha data sync aur debug karna mushkil banata hai.</p><h2>Simple Hinglish explanation</h2><p>Local state ek component ki, shared state common parent ya Context mein, global client state store mein, server data fetch/cache layer mein, aur shareable filters URL mein.</p><h2>Real-world example</h2><p>Jeb, ghar ki almari aur bank locker: har cheez ki apni jagah.</p><h2>Syntax</h2><pre><code class='language-jsx'>local -&gt; lifted -&gt; context -&gt; store</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nfunction Cart({ count }) {\n  return &lt;p&gt;Cart: {count}&lt;/p&gt;;\n}\nfunction Product({ onAdd }) {\n  const [open, setOpen] = useState(false);\n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; setOpen(!open)}&gt;Details&lt;/button&gt;\n      {open &amp;&amp; &lt;p&gt;Great pen&lt;/p&gt;}\n      &lt;button onClick={onAdd}&gt;Add&lt;/button&gt;\n    &lt;/&gt;\n  );\n}\n\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return &lt;&gt;&lt;Cart count={count} /&gt;&lt;Product onAdd={() =&gt; setCount(c =&gt; c + 1)} /&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-state/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>open sirf Product ko chahiye, isliye local.</li><li>count do siblings se juda hai, isliye parent mein.</li><li>Callback se child update maangta hai.</li></ul><h2>Expected output</h2><p>Add se Cart ginti badhti hai; Details se text khulta hai.</p><h2>Common mistakes</h2><ul><li>Sab kuchh global banana.</li><li>Derived data store karna.</li><li>Ek data ki do copies.</li></ul><h2>Practical assignment</h2><p>Apne app ke 5 data items ko categories mein baantein.</p><h2>Interview questions</h2><ul><li>State ke types?</li><li>Server state alag kyun?</li><li>Single source of truth?</li></ul>",
 "quiz": [
  {
   "q": "Dropdown open/close kahan?",
   "o": [
    "Local state",
    "Global store",
    "Database"
   ],
   "a": 0,
   "e": "Ek hi component ko chahiye."
  },
  {
   "q": "Do siblings ka data?",
   "o": [
    "Har ek mein copy",
    "Common parent",
    "CSS"
   ],
   "a": 1,
   "e": "Lift karein."
  },
  {
   "q": "Shareable search filter?",
   "o": [
    "Ref",
    "Variable",
    "URL"
   ],
   "a": 2,
   "e": "Link mein rehta hai."
  },
  {
   "q": "Server data ko kya chahiye?",
   "o": [
    "Caching aur refetch soch",
    "Sirf CSS",
    "Kuchh nahi"
   ],
   "a": 0,
   "e": "Purana ho sakta hai."
  },
  {
   "q": "Cart total?",
   "o": [
    "Alag state",
    "Items se calculate",
    "Cookie"
   ],
   "a": 1,
   "e": "Derived."
  }
 ]
});
