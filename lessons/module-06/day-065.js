registerLesson(65, {
 "objectives": [
  "State ko common parent mein le jaana",
  "Child se parent ko data dena"
 ],
 "html": "<h2>What is this concept?</h2><p>Lifting state up matlab shared state ko nazdeeki common parent mein rakhna.</p><h2>Why do we need it?</h2><p>Do siblings ek hi data par sync rahein.</p><h2>Simple Hinglish explanation</h2><p>Parent state rakhta hai; child ko value aur badalne wala function props mein milta hai.</p><h2>Real-world example</h2><p>Do bhai ek hi family calendar dekhte hain.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Input value={q} onChange={setQ} /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nconst items = [&quot;React&quot;, &quot;Redux&quot;, &quot;Node&quot;];\n\nfunction Search({ value, onChange }) {\n  return &lt;input value={value} onChange={e =&gt; onChange(e.target.value)} /&gt;;\n}\nfunction List({ query }) {\n  return &lt;ul&gt;{items.filter(i =&gt; i.toLowerCase().includes(query.toLowerCase())).map(i =&gt; &lt;li key={i}&gt;{i}&lt;/li&gt;)}&lt;/ul&gt;;\n}\n\nexport default function App() {\n  const [query, setQuery] = useState(&quot;&quot;);\n  return (\n    &lt;&gt;\n      &lt;Search value={query} onChange={setQuery} /&gt;\n      &lt;List query={query} /&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>query App mein hai.</li><li>Search value aur setter leta hai.</li><li>List query se filter karti hai.</li></ul><h2>Expected output</h2><p>re type karne par React aur Redux dikhte hain.</p><h2>Common mistakes</h2><ul><li>Dono siblings mein alag copy rakhna.</li><li>Zarurat se upar state le jaana.</li><li>Callback prop bhoolna.</li></ul><h2>Practical assignment</h2><p>Celsius aur Fahrenheit ke do synced inputs banayein.</p><h2>Interview questions</h2><ul><li>Lifting state up kya hai?</li><li>Single source of truth?</li><li>Child parent ko kaise batata hai?</li></ul>",
 "quiz": [
  {
   "q": "Shared state kahan?",
   "o": [
    "Nazdeeki common parent",
    "Har child",
    "CSS"
   ],
   "a": 0,
   "e": "Single source."
  },
  {
   "q": "Child parent ko data kaise?",
   "o": [
    "Prop badal kar",
    "Callback prop call karke",
    "Global var"
   ],
   "a": 1,
   "e": "Function prop."
  },
  {
   "q": "Siblings seedha state share?",
   "o": [
    "Haan",
    "Sirf refs se",
    "Nahi, parent se"
   ],
   "a": 2,
   "e": "Data neeche behta hai."
  },
  {
   "q": "Iska fayda?",
   "o": [
    "Data sync rehta hai",
    "CSS chhoti",
    "Build tez"
   ],
   "a": 0,
   "e": "Ek hi copy."
  },
  {
   "q": "filter original array badalta hai?",
   "o": [
    "Haan",
    "Nahi",
    "Kabhi"
   ],
   "a": 1,
   "e": "Nayi array."
  }
 ]
});
