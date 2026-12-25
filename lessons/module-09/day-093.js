registerLesson(93, {
 "objectives": [
  "Update aur delete karna",
  "UI state sync rakhna"
 ],
 "html": "<h2>What is this concept?</h2><p>PUT poora replace, PATCH kuchh hissa update aur DELETE hatata hai.</p><h2>Why do we need it?</h2><p>CRUD app mein edit aur delete zaroori hai.</p><h2>Simple Hinglish explanation</h2><p>Server success de tabhi local state badlein: update ke liye map, delete ke liye filter.</p><h2>Real-world example</h2><p>Contact list mein number sudhaarna ya contact mitana.</p><h2>Syntax</h2><pre><code class='language-jsx'>await fetch(`${API}/posts/1`, { method: &quot;DELETE&quot; });</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nconst API = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nexport default function App() {\n  const [posts, setPosts] = useState([{ id: 1, title: &quot;Draft&quot; }, { id: 2, title: &quot;Old&quot; }]);\n  const [error, setError] = useState(&quot;&quot;);\n  async function send(id, options, change) {\n    try {\n      const res = await fetch(`${API}/posts/${id}`, options);\n      if (!res.ok) throw new Error(`HTTP ${res.status}`);\n      setPosts(change);\n    } catch (e) {\n      setError(e.message);\n    }\n  }\n  const rename = id =&gt; send(id, {\n    method: &quot;PATCH&quot;,\n    headers: { &quot;Content-Type&quot;: &quot;application/json&quot; },\n    body: JSON.stringify({ title: &quot;Published&quot; })\n  }, list =&gt; list.map(p =&gt; (p.id === id ? { ...p, title: &quot;Published&quot; } : p)));\n  const remove = id =&gt; send(id, { method: &quot;DELETE&quot; }, list =&gt; list.filter(p =&gt; p.id !== id));\n  return (\n    &lt;&gt;\n      &lt;p&gt;{error}&lt;/p&gt;\n      &lt;ul&gt;{posts.map(p =&gt; (\n        &lt;li key={p.id}&gt;{p.title} &lt;button onClick={() =&gt; rename(p.id)}&gt;Publish&lt;/button&gt; &lt;button onClick={() =&gt; remove(p.id)}&gt;Delete&lt;/button&gt;&lt;/li&gt;\n      ))}&lt;/ul&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>send common helper hai.</li><li>PATCH sirf title bhejta hai.</li><li>map ek item badalta hai.</li><li>filter item hatata hai.</li></ul><h2>Expected output</h2><p>Publish se title Published; Delete se item hat jaata hai.</p><h2>Common mistakes</h2><ul><li>Response fail par bhi UI badalna.</li><li>State mutate karna.</li><li>Delete ka confirm na lena.</li></ul><h2>Practical assignment</h2><p>PUT se poora object update karein.</p><h2>Interview questions</h2><ul><li>PUT vs PATCH?</li><li>Optimistic update kya hai?</li><li>Delete ke baad status?</li></ul>",
 "quiz": [
  {
   "q": "Ek field update?",
   "o": [
    "PATCH",
    "GET",
    "POST"
   ],
   "a": 0,
   "e": "PATCH."
  },
  {
   "q": "State se item hatana?",
   "o": [
    "splice state par",
    "filter",
    "push"
   ],
   "a": 1,
   "e": "Nayi array."
  },
  {
   "q": "Ek item badalna?",
   "o": [
    "forEach",
    "reduce only",
    "map"
   ],
   "a": 2,
   "e": "map."
  },
  {
   "q": "Body ke bina success status?",
   "o": [
    "204",
    "500",
    "301"
   ],
   "a": 0,
   "e": "No Content."
  },
  {
   "q": "UI kab badlein (simple tareeka)?",
   "o": [
    "Request se pehle hamesha",
    "Success ke baad",
    "Kabhi nahi"
   ],
   "a": 1,
   "e": "Sync rahe."
  }
 ]
});
