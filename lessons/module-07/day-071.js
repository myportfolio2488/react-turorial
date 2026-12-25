registerLesson(71, {
 "objectives": [
  "ref se DOM pakadna",
  "Value ko bina re-render yaad rakhna"
 ],
 "html": "<h2>What is this concept?</h2><p>useRef ek object deta hai jiska current renders ke beech bana rehta hai.</p><h2>Why do we need it?</h2><p>Focus, scroll aur timer id rakhne ke liye.</p><h2>Simple Hinglish explanation</h2><p>ref.current badalne se re-render nahi hota. Jo screen par dikhana ho use state mein rakhein. Render ke dauraan ref na padhein ya likhein.</p><h2>Real-world example</h2><p>Jeb ki parchi: yaad rehti hai, par notice board par nahi.</p><h2>Syntax</h2><pre><code class='language-jsx'>const ref = useRef(initial);\nref.current;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useRef, useState } from &quot;react&quot;;\n\nexport default function App() {\n  const inputRef = useRef(null);\n  const clicks = useRef(0);\n  const [shown, setShown] = useState(0);\n  function handle() {\n    clicks.current += 1;\n    inputRef.current.focus();\n  }\n  return (\n    &lt;&gt;\n      &lt;input ref={inputRef} /&gt;\n      &lt;button onClick={handle}&gt;Focus&lt;/button&gt;\n      &lt;button onClick={() =&gt; setShown(clicks.current)}&gt;Show&lt;/button&gt;\n      &lt;p&gt;{shown}&lt;/p&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>inputRef DOM input se juda hai.</li><li>clicks badalne par render nahi.</li><li>Show state set karke ginti dikhata hai.</li></ul><h2>Expected output</h2><p>Focus do baar dabakar Show dabayein: 2.</p><h2>Common mistakes</h2><ul><li>ref badal kar UI update ki umeed.</li><li>mount se pehle current padhna.</li><li>Har DOM kaam ref se karna.</li></ul><h2>Practical assignment</h2><p>Stopwatch banayein: interval id ref mein, time state mein.</p><h2>Interview questions</h2><ul><li>ref aur state mein farq?</li><li>DOM ref kab milta hai?</li><li>Ref kab na use karein?</li></ul>",
 "quiz": [
  {
   "q": "ref badalne par re-render?",
   "o": [
    "Nahi",
    "Haan",
    "Kabhi"
   ],
   "a": 0,
   "e": "Silent update."
  },
  {
   "q": "Value kis property mein?",
   "o": [
    "value",
    "current",
    "data"
   ],
   "a": 1,
   "e": "ref.current."
  },
  {
   "q": "Screen par dikhne wala data?",
   "o": [
    "ref",
    "global",
    "state"
   ],
   "a": 2,
   "e": "Re-render chahiye."
  },
  {
   "q": "Input focus?",
   "o": [
    "ref.current.focus()",
    "ref.focus",
    "useFocus"
   ],
   "a": 0,
   "e": "DOM method."
  },
  {
   "q": "Timer id rakhne ko?",
   "o": [
    "Prop",
    "useRef",
    "CSS"
   ],
   "a": 1,
   "e": "Render nahi chahiye."
  }
 ]
});
