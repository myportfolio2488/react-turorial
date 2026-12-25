registerLesson(95, {
 "objectives": [
  "Search aur category filter",
  "Derived list banana"
 ],
 "html": "<h2>What is this concept?</h2><p>Data ko user ke input ke hisaab se chhaanna.</p><h2>Why do we need it?</h2><p>Badi list mein cheez jaldi milti hai.</p><h2>Simple Hinglish explanation</h2><p>Query aur filter state mein rakhein, filtered list render mein calculate karein. Bade data ke liye server par search aur debounce use karein.</p><h2>Real-world example</h2><p>Dukaan mein rang aur size se chhaantna.</p><h2>Syntax</h2><pre><code class='language-jsx'>items.filter(i =&gt; i.name.includes(q) &amp;&amp; match(i));</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nconst API = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nconst items = [\n  { id: 1, name: &quot;React Book&quot;, type: &quot;book&quot; },\n  { id: 2, name: &quot;React Course&quot;, type: &quot;video&quot; },\n  { id: 3, name: &quot;Node Book&quot;, type: &quot;book&quot; }\n];\n\nexport default function App() {\n  const [q, setQ] = useState(&quot;&quot;);\n  const [type, setType] = useState(&quot;all&quot;);\n  const visible = items.filter(i =&gt;\n    i.name.toLowerCase().includes(q.trim().toLowerCase()) &amp;&amp; (type === &quot;all&quot; || i.type === type)\n  );\n  return (\n    &lt;&gt;\n      &lt;input value={q} onChange={e =&gt; setQ(e.target.value)} placeholder=&quot;Search&quot; /&gt;\n      &lt;select value={type} onChange={e =&gt; setType(e.target.value)}&gt;\n        &lt;option value=&quot;all&quot;&gt;All&lt;/option&gt;\n        &lt;option value=&quot;book&quot;&gt;Book&lt;/option&gt;\n        &lt;option value=&quot;video&quot;&gt;Video&lt;/option&gt;\n      &lt;/select&gt;\n      &lt;ul&gt;{visible.map(i =&gt; &lt;li key={i.id}&gt;{i.name}&lt;/li&gt;)}&lt;/ul&gt;\n      {visible.length === 0 &amp;&amp; &lt;p&gt;No results&lt;/p&gt;}\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>q aur type state hain.</li><li>filter dono condition jaanchta hai.</li><li>visible state nahi, derived hai.</li><li>No results khali case hai.</li></ul><h2>Expected output</h2><p>react aur Book chunne par sirf React Book.</p><h2>Common mistakes</h2><ul><li>Filtered list ko state mein rakhna.</li><li>Case ka dhyan na rakhna.</li><li>Har keystroke par server call.</li></ul><h2>Practical assignment</h2><p>Price sort jodein.</p><h2>Interview questions</h2><ul><li>Debounce kya hai?</li><li>Client vs server search?</li><li>Derived state kyun nahi?</li></ul>",
 "quiz": [
  {
   "q": "Filtered list kahan?",
   "o": [
    "Render mein calculate",
    "Alag database",
    "CSS"
   ],
   "a": 0,
   "e": "Derived."
  },
  {
   "q": "Case-insensitive kaise?",
   "o": [
    "==",
    "Dono toLowerCase",
    "trim only"
   ],
   "a": 1,
   "e": "Same case."
  },
  {
   "q": "Server requests kam karne ko?",
   "o": [
    "Loop",
    "alert",
    "Debounce"
   ],
   "a": 2,
   "e": "Ruk kar call."
  },
  {
   "q": "Do conditions saath?",
   "o": [
    "&&",
    ",",
    "+"
   ],
   "a": 0,
   "e": "AND."
  },
  {
   "q": "filter kya deta hai?",
   "o": [
    "Ek item",
    "Nayi array",
    "Boolean"
   ],
   "a": 1,
   "e": "Array."
  }
 ]
});
