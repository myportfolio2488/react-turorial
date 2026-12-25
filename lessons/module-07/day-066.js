registerLesson(66, {
 "objectives": [
  "Hook ka matlab samajhna",
  "Common Hooks pehchanna"
 ],
 "html": "<h2>What is this concept?</h2><p>Hooks wo functions hain jo function component ko state aur doosre React features dete hain.</p><h2>Why do we need it?</h2><p>Class likhe bina state, effects aur reusable logic mil jaata hai.</p><h2>Simple Hinglish explanation</h2><p>Hook ka naam use se shuru hota hai. useState state, useEffect bahar ki cheezon se sync, useRef yaad rakhne wala box aur useContext shared data deta hai.</p><h2>Real-world example</h2><p>Toolbox: har kaam ka alag auzaar.</p><h2>Syntax</h2><pre><code class='language-jsx'>const [state, setState] = useState(0);\nconst ref = useRef(null);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useRef, useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [name, setName] = useState(&quot;&quot;);\n  const inputRef = useRef(null);\n  return (\n    &lt;&gt;\n      &lt;input ref={inputRef} value={name} onChange={e =&gt; setName(e.target.value)} /&gt;\n      &lt;button onClick={() =&gt; inputRef.current.focus()}&gt;Focus&lt;/button&gt;\n      &lt;p&gt;Hello {name}&lt;/p&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>useState input ka text rakhta hai.</li><li>useRef input element ko pakadta hai.</li><li>focus() button se chalta hai.</li></ul><h2>Expected output</h2><p>Type karne par greeting badalti hai; Focus input par cursor laata hai.</p><h2>Common mistakes</h2><ul><li>Hook ko normal function mein call karna.</li><li>Har value ke liye useEffect.</li><li>import bhoolna.</li></ul><h2>Practical assignment</h2><p>Is code mein character count jodein.</p><h2>Interview questions</h2><ul><li>Hooks kya hain?</li><li>Hooks se pehle state kaise hoti thi?</li><li>Custom Hook kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Hook ka naam kis se shuru?",
   "o": [
    "use",
    "hook",
    "get"
   ],
   "a": 0,
   "e": "use prefix."
  },
  {
   "q": "State wala Hook?",
   "o": [
    "useRef",
    "useState",
    "useId"
   ],
   "a": 1,
   "e": "useState."
  },
  {
   "q": "Hooks kahan chalte hain?",
   "o": [
    "Kisi bhi JS mein",
    "CSS mein",
    "Components aur custom Hooks mein"
   ],
   "a": 2,
   "e": "React ka niyam."
  },
  {
   "q": "DOM element pakadne wala?",
   "o": [
    "useRef",
    "useMemo",
    "useReducer"
   ],
   "a": 0,
   "e": "ref."
  },
  {
   "q": "Hooks ke liye class chahiye?",
   "o": [
    "Haan",
    "Nahi",
    "Kabhi"
   ],
   "a": 1,
   "e": "Function components."
  }
 ]
});
