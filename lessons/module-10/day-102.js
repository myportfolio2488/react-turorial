registerLesson(102, {
 "objectives": [
  "Store, action, reducer samajhna",
  "Ek-tarfa data flow"
 ],
 "html": "<h2>What is this concept?</h2><p>Redux predictable state container hai: ek store, actions aur pure reducers.</p><h2>Why do we need it?</h2><p>Badlav track karna aur debug karna aasaan hota hai.</p><h2>Simple Hinglish explanation</h2><p>UI action dispatch karta hai, reducer nayi state banata hai, store subscribers ko batata hai. Neeche samajhne ke liye chhota store khud likha hai; asli app mein Redux Toolkit use karein.</p><h2>Real-world example</h2><p>Bank passbook: har badlav ek entry se.</p><h2>Syntax</h2><pre><code class='language-jsx'>UI -&gt; dispatch(action) -&gt; reducer -&gt; store -&gt; UI</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useSyncExternalStore } from &quot;react&quot;;\n\nfunction makeStore(reducer) {\n  let state = reducer(undefined, { type: &quot;init&quot; });\n  const listeners = new Set();\n  return {\n    getState: () =&gt; state,\n    dispatch(action) { state = reducer(state, action); listeners.forEach(l =&gt; l()); },\n    subscribe(l) { listeners.add(l); return () =&gt; listeners.delete(l); }\n  };\n}\nconst store = makeStore((state = 0, action) =&gt; (action.type === &quot;inc&quot; ? state + 1 : state));\n\nexport default function App() {\n  const count = useSyncExternalStore(store.subscribe, store.getState);\n  return &lt;button onClick={() =&gt; store.dispatch({ type: &quot;inc&quot; })}&gt;{count}&lt;/button&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-state/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>makeStore state private rakhta hai.</li><li>dispatch reducer chalakar listeners bulata hai.</li><li>useSyncExternalStore React ko store se jodta hai.</li></ul><h2>Expected output</h2><p>Button 0 se har click par badhta hai.</p><h2>Common mistakes</h2><ul><li>Reducer mein state mutate.</li><li>Naye code mein purana createStore.</li><li>API call reducer mein.</li></ul><h2>Practical assignment</h2><p>dec action jodein.</p><h2>Interview questions</h2><ul><li>Redux ke teen principles?</li><li>Pure reducer kya hai?</li><li>Action kya hai?</li></ul>",
 "quiz": [
  {
   "q": "State badalne ka tareeka?",
   "o": [
    "Action dispatch",
    "Seedha assign",
    "CSS"
   ],
   "a": 0,
   "e": "Dispatch."
  },
  {
   "q": "Reducer kya deta hai?",
   "o": [
    "Promise",
    "Nayi state",
    "DOM"
   ],
   "a": 1,
   "e": "State."
  },
  {
   "q": "Store kya rakhta hai?",
   "o": [
    "Sirf UI",
    "HTML",
    "App state"
   ],
   "a": 2,
   "e": "Container."
  },
  {
   "q": "Naya Redux code kis se?",
   "o": [
    "Redux Toolkit",
    "Haath se hi",
    "jQuery"
   ],
   "a": 0,
   "e": "Official recommendation."
  },
  {
   "q": "Reducer mein fetch?",
   "o": [
    "Haan",
    "Nahi",
    "Kabhi kabhi zaroori"
   ],
   "a": 1,
   "e": "Pure rahe."
  }
 ]
});
