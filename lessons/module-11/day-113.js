registerLesson(113, {
 "objectives": [
  "Dashboard layout banana",
  "Cards, filter aur table jodna"
 ],
 "html": "<h2>What is this concept?</h2><p>UI Dashboard project: stats, search aur orders table.</p><h2>Why do we need it?</h2><p>Module ke patterns ek screen par.</p><h2>Simple Hinglish explanation</h2><p>Requirements: 3 stat cards, search, status filter, table aur empty state. Setup: npm create vite@latest ui-dashboard -- --template react, npm install, npm run dev. Testing: search, filter, mobile width. Deploy: npm run build, dist host karein.</p><h2>Real-world example</h2><p>Manager ki ek nazar wali report.</p><h2>Syntax</h2><pre><code class='language-jsx'>data -&gt; filter -&gt; cards + table</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nconst orders = [\n  { id: 1, name: &quot;Asha&quot;, amount: 500, status: &quot;Paid&quot; },\n  { id: 2, name: &quot;Ravi&quot;, amount: 300, status: &quot;Pending&quot; },\n  { id: 3, name: &quot;Neha&quot;, amount: 700, status: &quot;Paid&quot; }\n];\nconst css = `.dash{font-family:system-ui;padding:1rem}.cards{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.cards div{border:1px solid #999;border-radius:8px;padding:1rem}.wrap{overflow-x:auto}table{width:100%;text-align:left}`;\n\nexport default function App() {\n  const [q, setQ] = useState(&quot;&quot;);\n  const [status, setStatus] = useState(&quot;All&quot;);\n  const rows = orders.filter(o =&gt; o.name.toLowerCase().includes(q.toLowerCase()) &amp;&amp; (status === &quot;All&quot; || o.status === status));\n  const total = rows.reduce((t, o) =&gt; t + o.amount, 0);\n  const cards = [[&quot;Orders&quot;, rows.length], [&quot;Revenue&quot;, &quot;Rs &quot; + total], [&quot;Pending&quot;, rows.filter(o =&gt; o.status === &quot;Pending&quot;).length]];\n  return (\n    &lt;main className=&quot;dash&quot;&gt;\n      &lt;style&gt;{css}&lt;/style&gt;\n      &lt;div className=&quot;cards&quot;&gt;{cards.map(([k, v]) =&gt; &lt;div key={k}&gt;{k}&lt;h2&gt;{v}&lt;/h2&gt;&lt;/div&gt;)}&lt;/div&gt;\n      &lt;input value={q} onChange={e =&gt; setQ(e.target.value)} placeholder=&quot;Search name&quot; /&gt;\n      &lt;select value={status} onChange={e =&gt; setStatus(e.target.value)}&gt;&lt;option&gt;All&lt;/option&gt;&lt;option&gt;Paid&lt;/option&gt;&lt;option&gt;Pending&lt;/option&gt;&lt;/select&gt;\n      {rows.length === 0 ? &lt;p&gt;No orders&lt;/p&gt; : (\n        &lt;div className=&quot;wrap&quot;&gt;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;Name&lt;/th&gt;&lt;th&gt;Amount&lt;/th&gt;&lt;th&gt;Status&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;\n          &lt;tbody&gt;{rows.map(o =&gt; &lt;tr key={o.id}&gt;&lt;td&gt;{o.name}&lt;/td&gt;&lt;td&gt;Rs {o.amount}&lt;/td&gt;&lt;td&gt;{o.status}&lt;/td&gt;&lt;/tr&gt;)}&lt;/tbody&gt;\n        &lt;/table&gt;&lt;/div&gt;\n      )}\n    &lt;/main&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-ui/   (Vite React project)\n└── src/\n    ├── main.jsx\n    ├── index.css\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>rows filtered data hai.</li><li>total aur cards derived hain.</li><li>Table wrapper mobile par scroll deta hai.</li><li>Empty state alag hai.</li></ul><h2>Expected output</h2><p>Shuru mein 3 orders, Rs 1500; Paid chunne par 2 orders, Rs 1200.</p><h2>Common mistakes</h2><ul><li>Stats ko alag state mein rakhna.</li><li>Mobile par table overflow.</li><li>Empty state bhoolna.</li></ul><h2>Practical assignment</h2><p>Sort by amount aur dark mode jodein.</p><h2>Interview questions</h2><ul><li>Derived state?</li><li>Bade tables kaise sambhalein?</li><li>Components mein kaise todenge?</li></ul>",
 "quiz": [
  {
   "q": "Revenue kaise nikla?",
   "o": [
    "reduce",
    "map",
    "find"
   ],
   "a": 0,
   "e": "Sum."
  },
  {
   "q": "Filtered rows state honi chahiye?",
   "o": [
    "Haan",
    "Nahi, derived",
    "Sirf ref"
   ],
   "a": 1,
   "e": "Render mein."
  },
  {
   "q": "Mobile table hal?",
   "o": [
    "font 2px",
    "Hata dein",
    "overflow-x: auto"
   ],
   "a": 2,
   "e": "Scroll."
  },
  {
   "q": "Row ki key?",
   "o": [
    "o.id",
    "Math.random()",
    "status"
   ],
   "a": 0,
   "e": "Unique."
  },
  {
   "q": "Paid filter par revenue?",
   "o": [
    "1500",
    "1200",
    "800"
   ],
   "a": 1,
   "e": "500 + 700."
  }
 ]
});
