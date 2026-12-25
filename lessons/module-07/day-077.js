registerLesson(77, {
 "objectives": [
  "Hooks ko ek project mein jodna",
  "Todo app banana"
 ],
 "html": "<h2>What is this concept?</h2><p>Hooks Todo: useReducer, useContext, useMemo, useRef, useEffect aur custom Hook ek saath.</p><h2>Why do we need it?</h2><p>Alag-alag seekhi cheezein saath kaise chalti hain ye samajhne ke liye.</p><h2>Simple Hinglish explanation</h2><p>Requirements: task jodna, tick karna, delete, baaki ginti aur reload ke baad data. Setup: npm create vite@latest hooks-todo -- --template react, npm install, npm run dev. Testing: jodein, tick, delete, reload. Deploy: npm run build ke baad dist folder host karein.</p><h2>Real-world example</h2><p>Ek dukaan jahan har karmchari ka apna kaam hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>reducer + Context + custom Hook</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { createContext, useContext, useEffect, useMemo, useReducer, useRef } from &quot;react&quot;;\n\nconst Dispatch = createContext(null);\n\nfunction reducer(todos, a) {\n  if (a.type === &quot;add&quot;) return [...todos, { id: crypto.randomUUID(), text: a.text, done: false }];\n  if (a.type === &quot;toggle&quot;) return todos.map(t =&gt; (t.id === a.id ? { ...t, done: !t.done } : t));\n  if (a.type === &quot;delete&quot;) return todos.filter(t =&gt; t.id !== a.id);\n  return todos;\n}\n\nfunction load() {\n  try { return JSON.parse(localStorage.getItem(&quot;todos&quot;)) || []; } catch { return []; }\n}\n\nfunction useTodos() {\n  const [todos, dispatch] = useReducer(reducer, null, load);\n  useEffect(() =&gt; {\n    try { localStorage.setItem(&quot;todos&quot;, JSON.stringify(todos)); } catch {}\n  }, [todos]);\n  return [todos, dispatch];\n}\n\nfunction Item({ todo }) {\n  const dispatch = useContext(Dispatch);\n  return (\n    &lt;li&gt;\n      &lt;input type=&quot;checkbox&quot; checked={todo.done} onChange={() =&gt; dispatch({ type: &quot;toggle&quot;, id: todo.id })} /&gt;\n      {todo.text}\n      &lt;button onClick={() =&gt; dispatch({ type: &quot;delete&quot;, id: todo.id })}&gt;Delete&lt;/button&gt;\n    &lt;/li&gt;\n  );\n}\n\nexport default function App() {\n  const [todos, dispatch] = useTodos();\n  const inputRef = useRef(null);\n  const left = useMemo(() =&gt; todos.filter(t =&gt; !t.done).length, [todos]);\n  function add(e) {\n    e.preventDefault();\n    const text = inputRef.current.value.trim();\n    if (text) dispatch({ type: &quot;add&quot;, text });\n    e.target.reset();\n  }\n  return (\n    &lt;Dispatch value={dispatch}&gt;\n      &lt;form onSubmit={add}&gt;\n        &lt;input ref={inputRef} placeholder=&quot;New task&quot; /&gt;\n        &lt;button&gt;Add&lt;/button&gt;\n      &lt;/form&gt;\n      &lt;p&gt;{left} left&lt;/p&gt;\n      &lt;ul&gt;{todos.map(t =&gt; &lt;Item key={t.id} todo={t} /&gt;)}&lt;/ul&gt;\n    &lt;/Dispatch&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>reducer teen actions sambhalta hai.</li><li>useTodos storage sync karta hai.</li><li>Context se Item ko dispatch milta hai.</li><li>ref se input padha, useMemo se ginti.</li></ul><h2>Expected output</h2><p>Task jodne par 1 left; tick par 0 left; reload par list bani rehti hai.</p><h2>Common mistakes</h2><ul><li>State mutate karna.</li><li>Index ko key banana.</li><li>Storage error ignore na sambhalna.</li></ul><h2>Practical assignment</h2><p>All, Active aur Done filter jodein.</p><h2>Interview questions</h2><ul><li>Context mein dispatch kyun?</li><li>Lazy initializer kya hai?</li><li>Kaunsa Hook kyun laga?</li></ul>",
 "quiz": [
  {
   "q": "useReducer ka teesra argument?",
   "o": [
    "Lazy initializer",
    "Cleanup",
    "Ref"
   ],
   "a": 0,
   "e": "load pehli baar chalta hai."
  },
  {
   "q": "Storage save kahan?",
   "o": [
    "Render mein",
    "useEffect",
    "JSX"
   ],
   "a": 1,
   "e": "Bahar ka system."
  },
  {
   "q": "Unique id?",
   "o": [
    "index",
    "Math.round",
    "crypto.randomUUID"
   ],
   "a": 2,
   "e": "Unique string."
  },
  {
   "q": "Item ko dispatch kaise mila?",
   "o": [
    "Context",
    "URL",
    "CSS"
   ],
   "a": 0,
   "e": "useContext."
  },
  {
   "q": "left kya hai?",
   "o": [
    "State",
    "Derived value",
    "Ref"
   ],
   "a": 1,
   "e": "todos se nikalta hai."
  }
 ]
});
