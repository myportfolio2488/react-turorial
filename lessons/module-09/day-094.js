registerLesson(94, {
 "objectives": [
  "Loading, error aur empty states",
  "Retry dena"
 ],
 "html": "<h2>What is this concept?</h2><p>Request ke har haal ke liye alag UI dikhana.</p><h2>Why do we need it?</h2><p>Khali screen se user confuse hota hai.</p><h2>Simple Hinglish explanation</h2><p>status state rakhein: loading, error, ready. Retry ke liye attempt number badal kar Effect dobara chalayein.</p><h2>Real-world example</h2><p>Train board: chal rahi, late ya pahunch gayi.</p><h2>Syntax</h2><pre><code class='language-jsx'>const [status, setStatus] = useState(&quot;loading&quot;);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useEffect, useState } from &quot;react&quot;;\n\nconst API = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nexport default function App() {\n  const [status, setStatus] = useState(&quot;loading&quot;);\n  const [users, setUsers] = useState([]);\n  const [attempt, setAttempt] = useState(0);\n  useEffect(() =&gt; {\n    const c = new AbortController();\n    setStatus(&quot;loading&quot;);\n    fetch(`${API}/users`, { signal: c.signal })\n      .then(res =&gt; {\n        if (!res.ok) throw new Error(res.status);\n        return res.json();\n      })\n      .then(data =&gt; { setUsers(data); setStatus(&quot;ready&quot;); })\n      .catch(e =&gt; e.name !== &quot;AbortError&quot; &amp;&amp; setStatus(&quot;error&quot;));\n    return () =&gt; c.abort();\n  }, [attempt]);\n  if (status === &quot;loading&quot;) return &lt;p&gt;Loading...&lt;/p&gt;;\n  if (status === &quot;error&quot;) return &lt;button onClick={() =&gt; setAttempt(a =&gt; a + 1)}&gt;Retry&lt;/button&gt;;\n  if (users.length === 0) return &lt;p&gt;No users yet&lt;/p&gt;;\n  return &lt;ul&gt;{users.map(u =&gt; &lt;li key={u.id}&gt;{u.name}&lt;/li&gt;)}&lt;/ul&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>status UI chunta hai.</li><li>attempt badalne par dobara request.</li><li>Empty list alag sambhali.</li><li>AbortError ko error nahi maana.</li></ul><h2>Expected output</h2><p>Loading..., phir names; fail hone par Retry button.</p><h2>Common mistakes</h2><ul><li>Kai boolean flags jo takraayein.</li><li>Raw error user ko dikhana.</li><li>Empty state bhoolna.</li></ul><h2>Practical assignment</h2><p>Loading skeleton banayein.</p><h2>Interview questions</h2><ul><li>Error boundary fetch error pakadta hai?</li><li>Retry kaise?</li><li>Empty aur error mein farq?</li></ul>",
 "quiz": [
  {
   "q": "Fail hone par kya dein?",
   "o": [
    "Message aur retry",
    "Khali screen",
    "Reload loop"
   ],
   "a": 0,
   "e": "User ko raasta."
  },
  {
   "q": "Retry kaise chala?",
   "o": [
    "window.close",
    "attempt dependency badli",
    "CSS"
   ],
   "a": 1,
   "e": "Effect dobara."
  },
  {
   "q": "[] data ka matlab?",
   "o": [
    "Error",
    "Loading",
    "Empty state"
   ],
   "a": 2,
   "e": "Success par bhi khali."
  },
  {
   "q": "500 par fetch?",
   "o": [
    "Resolve, ok false",
    "Reject",
    "Ruk jaata hai"
   ],
   "a": 0,
   "e": "ok jaanchein."
  },
  {
   "q": "Abort par error dikhayein?",
   "o": [
    "Haan",
    "Nahi",
    "Hamesha"
   ],
   "a": 1,
   "e": "Ye jaan-boojh kar hai."
  }
 ]
});
