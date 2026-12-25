registerLesson(92, {
 "objectives": [
  "Form data POST karna",
  "Double submit rokna"
 ],
 "html": "<h2>What is this concept?</h2><p>POST request server par naya resource banane ke liye hai.</p><h2>Why do we need it?</h2><p>Signup, comment aur order isi se bante hain.</p><h2>Simple Hinglish explanation</h2><p>Method POST, Content-Type header aur JSON body bhejein. Bhejte waqt button disable karein. Success par status aam taur par 201 hota hai.</p><h2>Real-world example</h2><p>Form bharkar counter par jama karna.</p><h2>Syntax</h2><pre><code class='language-jsx'>fetch(url, { method: &quot;POST&quot;, headers, body });</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nconst API = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nexport default function App() {\n  const [title, setTitle] = useState(&quot;&quot;);\n  const [msg, setMsg] = useState(&quot;&quot;);\n  const [busy, setBusy] = useState(false);\n  async function submit(e) {\n    e.preventDefault();\n    if (!title.trim()) return setMsg(&quot;Title required&quot;);\n    setBusy(true);\n    try {\n      const res = await fetch(`${API}/posts`, {\n        method: &quot;POST&quot;,\n        headers: { &quot;Content-Type&quot;: &quot;application/json&quot; },\n        body: JSON.stringify({ title })\n      });\n      if (!res.ok) throw new Error(`HTTP ${res.status}`);\n      const post = await res.json();\n      setMsg(`Created id ${post.id}`);\n      setTitle(&quot;&quot;);\n    } catch (err) {\n      setMsg(err.message);\n    } finally {\n      setBusy(false);\n    }\n  }\n  return (\n    &lt;form onSubmit={submit}&gt;\n      &lt;input value={title} onChange={e =&gt; setTitle(e.target.value)} /&gt;\n      &lt;button disabled={busy}&gt;{busy ? &quot;Saving...&quot; : &quot;Save&quot;}&lt;/button&gt;\n      &lt;p&gt;{msg}&lt;/p&gt;\n    &lt;/form&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Khali title par request nahi jaati.</li><li>busy double click rokta hai.</li><li>body JSON string hai.</li><li>finally button wapas chalu karta hai.</li></ul><h2>Expected output</h2><p>Title save karne par Created id aur naya number (practice API sach mein save nahi karti).</p><h2>Common mistakes</h2><ul><li>preventDefault bhoolna.</li><li>Content-Type na dena.</li><li>Error par busy true chhod dena.</li></ul><h2>Practical assignment</h2><p>Body field bhi jodein.</p><h2>Interview questions</h2><ul><li>POST idempotent kyun nahi?</li><li>201 kya hai?</li><li>Server validation kyun?</li></ul>",
 "quiz": [
  {
   "q": "Naya resource banane ka method?",
   "o": [
    "POST",
    "GET",
    "HEAD"
   ],
   "a": 0,
   "e": "POST."
  },
  {
   "q": "Double submit kaise rokein?",
   "o": [
    "alert se",
    "Button disable se",
    "CSS color se"
   ],
   "a": 1,
   "e": "busy state."
  },
  {
   "q": "Created status?",
   "o": [
    "200 only",
    "404",
    "201"
   ],
   "a": 2,
   "e": "201."
  },
  {
   "q": "Object body?",
   "o": [
    "JSON.stringify",
    "Seedha",
    "parse"
   ],
   "a": 0,
   "e": "Text banayein."
  },
  {
   "q": "finally ka fayda?",
   "o": [
    "Sirf success par",
    "Dono case mein chalta hai",
    "Error chhupata hai"
   ],
   "a": 1,
   "e": "Cleanup."
  }
 ]
});
