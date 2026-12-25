registerLesson(73, {
 "objectives": [
  "Reducer likhna",
  "dispatch se action bhejna"
 ],
 "html": "<h2>What is this concept?</h2><p>useReducer state update logic ko ek function mein rakhta hai.</p><h2>Why do we need it?</h2><p>Kai actions wali state samajhne aur test karne laayak banti hai.</p><h2>Simple Hinglish explanation</h2><p>reducer(state, action) nayi state lautata hai. dispatch action bhejta hai. Reducer pure hona chahiye: state ko mutate na karein, API call na karein.</p><h2>Real-world example</h2><p>Bank counter: parchi (action) do, clerk (reducer) balance nikalta hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>const [state, dispatch] = useReducer(reducer, initial);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useReducer } from &quot;react&quot;;\n\nfunction reducer(state, action) {\n  switch (action.type) {\n    case &quot;add&quot;:\n      return { count: state.count + action.by };\n    case &quot;reset&quot;:\n      return { count: 0 };\n    default:\n      throw new Error(&quot;Unknown action&quot;);\n  }\n}\n\nexport default function App() {\n  const [state, dispatch] = useReducer(reducer, { count: 0 });\n  return (\n    &lt;&gt;\n      &lt;p&gt;{state.count}&lt;/p&gt;\n      &lt;button onClick={() =&gt; dispatch({ type: &quot;add&quot;, by: 5 })}&gt;Add 5&lt;/button&gt;\n      &lt;button onClick={() =&gt; dispatch({ type: &quot;reset&quot; })}&gt;Reset&lt;/button&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>reducer action.type dekhta hai.</li><li>add nayi object lautata hai.</li><li>Anjaan action par error.</li><li>dispatch action bhejta hai.</li></ul><h2>Expected output</h2><p>Add 5 se 5, 10; Reset se 0.</p><h2>Common mistakes</h2><ul><li>state.count++ karna.</li><li>Return bhoolna.</li><li>Reducer mein side effect.</li></ul><h2>Practical assignment</h2><p>subtract action jodein jo 0 se neeche na jaaye.</p><h2>Interview questions</h2><ul><li>useState aur useReducer mein farq?</li><li>Reducer pure kyun?</li><li>Action kya hota hai?</li></ul>",
 "quiz": [
  {
   "q": "Reducer kya lautata hai?",
   "o": [
    "Nayi state",
    "Event",
    "JSX"
   ],
   "a": 0,
   "e": "State."
  },
  {
   "q": "Action bhejne ka function?",
   "o": [
    "send",
    "dispatch",
    "emit"
   ],
   "a": 1,
   "e": "dispatch."
  },
  {
   "q": "Reducer mein fetch?",
   "o": [
    "Sahi",
    "Zaroori",
    "Nahi karna chahiye"
   ],
   "a": 2,
   "e": "Pure rakhein."
  },
  {
   "q": "Kab useReducer?",
   "o": [
    "Kai related updates",
    "Sirf ek boolean",
    "CSS"
   ],
   "a": 0,
   "e": "Complex state."
  },
  {
   "q": "action.type kya batata hai?",
   "o": [
    "Style",
    "Kya karna hai",
    "URL"
   ],
   "a": 1,
   "e": "Intent."
  }
 ]
});
