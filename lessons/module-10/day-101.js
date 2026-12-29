registerLesson(101, {
 "objectives": [
  "Reducer aur Context jodna",
  "State aur dispatch alag rakhna"
 ],
 "html": "<h2>What is this concept?</h2><p>useReducer logic sambhalta hai aur Context use door ke components tak le jaata hai.</p><h2>Why do we need it?</h2><p>Beech ka solution jab library ki zarurat na ho.</p><h2>Simple Hinglish explanation</h2><p>State aur dispatch ke do context banayein. dispatch stable rehta hai.</p><h2>Real-world example</h2><p>Ek register (reducer) aur sabke liye intercom (context).</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;State value={state}&gt;&lt;Dispatch value={dispatch}&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { createContext, useContext, useReducer } from &quot;react&quot;;\n\nconst CartState = createContext([]);\nconst CartDispatch = createContext(null);\nconst reducer = (items, a) =&gt; (a.type === &quot;add&quot; ? [...items, a.item] : a.type === &quot;clear&quot; ? [] : items);\n\nfunction Shop() {\n  const dispatch = useContext(CartDispatch);\n  return &lt;button onClick={() =&gt; dispatch({ type: &quot;add&quot;, item: &quot;Pen&quot; })}&gt;Add pen&lt;/button&gt;;\n}\nfunction Cart() {\n  const items = useContext(CartState);\n  const dispatch = useContext(CartDispatch);\n  return &lt;&gt;&lt;p&gt;Items: {items.length}&lt;/p&gt;&lt;button onClick={() =&gt; dispatch({ type: &quot;clear&quot; })}&gt;Clear&lt;/button&gt;&lt;/&gt;;\n}\n\nexport default function App() {\n  const [items, dispatch] = useReducer(reducer, []);\n  return (\n    &lt;CartState value={items}&gt;\n      &lt;CartDispatch value={dispatch}&gt;\n        &lt;Shop /&gt;\n        &lt;Cart /&gt;\n      &lt;/CartDispatch&gt;\n    &lt;/CartState&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-state/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>reducer add aur clear sambhalta hai.</li><li>Shop sirf dispatch padhta hai.</li><li>Cart state aur dispatch dono.</li></ul><h2>Expected output</h2><p>Add pen se Items badhta hai; Clear se 0.</p><h2>Common mistakes</h2><ul><li>Reducer mein push.</li><li>Provider order se bahar component.</li><li>Bade changing state ko ek context mein daalna.</li></ul><h2>Practical assignment</h2><p>remove action jodein.</p><h2>Interview questions</h2><ul><li>Do context kyun?</li><li>Redux se farq?</li><li>dispatch stable kyun hai?</li></ul>",
 "quiz": [
  {
   "q": "Logic kaun sambhalta hai?",
   "o": [
    "Reducer",
    "Context",
    "CSS"
   ],
   "a": 0,
   "e": "Reducer."
  },
  {
   "q": "Door tak kaun le jaata hai?",
   "o": [
    "Ref",
    "Context",
    "Key"
   ],
   "a": 1,
   "e": "Context."
  },
  {
   "q": "Array mein add?",
   "o": [
    "push",
    "assign",
    "spread"
   ],
   "a": 2,
   "e": "Nayi array."
  },
  {
   "q": "dispatch ka reference?",
   "o": [
    "Stable",
    "Har render naya",
    "null"
   ],
   "a": 0,
   "e": "React guarantee."
  },
  {
   "q": "Ye Redux hai?",
   "o": [
    "Haan",
    "Nahi, React ke built-ins",
    "Sirf naam alag"
   ],
   "a": 1,
   "e": "Koi library nahi."
  }
 ]
});
