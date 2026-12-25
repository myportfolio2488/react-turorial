registerLesson(58, {
 "objectives": [
  "Updater function use karna",
  "Object aur array state badalna"
 ],
 "html": "<h2>What is this concept?</h2><p>State update nayi value dekar hota hai, purani ko badal kar nahi.</p><h2>Why do we need it?</h2><p>Galat update se UI purani reh jaati hai.</p><h2>Simple Hinglish explanation</h2><p>State ek render mein snapshot hai. Purani value par nirbhar ho to setX(prev =&gt; ...) use karein. Object aur array ki nayi copy banayein.</p><h2>Real-world example</h2><p>Ledger mein purani entry mitane ki jagah nayi likhna.</p><h2>Syntax</h2><pre><code class='language-jsx'>setCount(c =&gt; c + 1);\nsetUser(u =&gt; ({ ...u, age: 25 }));</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [count, setCount] = useState(0);\n  const [tags, setTags] = useState([&quot;js&quot;]);\n  function add() {\n    setCount(c =&gt; c + 1);\n    setCount(c =&gt; c + 1);\n    setTags(t =&gt; [...t, &quot;react&quot;]);\n  }\n  return &lt;button onClick={add}&gt;{count} | {tags.join(&quot;, &quot;)}&lt;/button&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>c =&gt; c + 1 latest value leta hai.</li><li>Do calls se count 2 badhta hai.</li><li>Spread se nayi array banti hai.</li></ul><h2>Expected output</h2><p>Shuru: 0 | js. Ek click ke baad: 2 | js, react</p><h2>Common mistakes</h2><ul><li>state.push() karna.</li><li>Set ke turant baad nayi value padhna.</li><li>Object ki baaki properties kho dena.</li></ul><h2>Practical assignment</h2><p>Profile object mein sirf city badalne wala button banayein.</p><h2>Interview questions</h2><ul><li>Updater function kab?</li><li>Immutability kyun?</li><li>Batching kya hai?</li></ul>",
 "quiz": [
  {
   "q": "setCount(count+1) do baar, ek click mein?",
   "o": [
    "1 badhega",
    "2 badhega",
    "0"
   ],
   "a": 0,
   "e": "Dono same snapshot lete hain."
  },
  {
   "q": "Array mein item jodein?",
   "o": [
    "arr.push",
    "[...arr, x]",
    "arr[0]=x"
   ],
   "a": 1,
   "e": "Nayi array."
  },
  {
   "q": "Updater ko kya milta hai?",
   "o": [
    "Event",
    "Props",
    "Pending state"
   ],
   "a": 2,
   "e": "Latest value."
  },
  {
   "q": "Set ke turant baad variable?",
   "o": [
    "Purani value",
    "Nayi value",
    "undefined"
   ],
   "a": 0,
   "e": "Snapshot."
  },
  {
   "q": "Object update?",
   "o": [
    "o.a = 1",
    "({ ...o, a: 1 })",
    "delete o"
   ],
   "a": 1,
   "e": "Copy banayein."
  }
 ]
});
