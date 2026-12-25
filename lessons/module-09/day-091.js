registerLesson(91, {
 "objectives": [
  "Query parameters ke saath GET",
  "Id badalne par dobara laana"
 ],
 "html": "<h2>What is this concept?</h2><p>GET request server se data padhti hai.</p><h2>Why do we need it?</h2><p>List, detail aur filtered data ke liye.</p><h2>Simple Hinglish explanation</h2><p>URLSearchParams se query banayein. Effect ki dependency mein id rakhein taaki badalne par naya data aaye, aur purani request abort ho.</p><h2>Real-world example</h2><p>Catalogue se chuni hui category maangna.</p><h2>Syntax</h2><pre><code class='language-jsx'>const q = new URLSearchParams({ userId: 1, _limit: 3 });</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useEffect, useState } from &quot;react&quot;;\n\nconst URL = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nexport default function App() {\n  const [userId, setUserId] = useState(1);\n  const [posts, setPosts] = useState([]);\n  const [error, setError] = useState(&quot;&quot;);\n  useEffect(() =&gt; {\n    const c = new AbortController();\n    const q = new URLSearchParams({ userId, _limit: 3 });\n    setError(&quot;&quot;);\n    fetch(`${URL}/posts?${q}`, { signal: c.signal })\n      .then(res =&gt; {\n        if (!res.ok) throw new Error(`HTTP ${res.status}`);\n        return res.json();\n      })\n      .then(setPosts)\n      .catch(e =&gt; e.name !== &quot;AbortError&quot; &amp;&amp; setError(e.message));\n    return () =&gt; c.abort();\n  }, [userId]);\n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; setUserId(id =&gt; id + 1)}&gt;Next user&lt;/button&gt;\n      &lt;p&gt;User {userId} {error}&lt;/p&gt;\n      &lt;ul&gt;{posts.map(p =&gt; &lt;li key={p.id}&gt;{p.title}&lt;/li&gt;)}&lt;/ul&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>URLSearchParams query banata hai.</li><li>[userId] badalne par dobara fetch.</li><li>abort purana response rokta hai.</li><li>error screen par dikhta hai.</li></ul><h2>Expected output</h2><p>Teen post titles; Next user par doosre user ke.</p><h2>Common mistakes</h2><ul><li>Dependency mein id bhoolna.</li><li>Query string haath se bina encode.</li><li>GET mein body bhejna.</li></ul><h2>Practical assignment</h2><p>Previous button jodein jo 1 se neeche na jaaye.</p><h2>Interview questions</h2><ul><li>Query params kya hain?</li><li>Stale response kaise rokein?</li><li>GET cache kyun hota hai?</li></ul>",
 "quiz": [
  {
   "q": "Query kahan shuru?",
   "o": [
    "?",
    "#",
    ":"
   ],
   "a": 0,
   "e": "? ke baad."
  },
  {
   "q": "Id badalne par refetch?",
   "o": [
    "[]",
    "[userId]",
    "Array nahi"
   ],
   "a": 1,
   "e": "Dependency."
  },
  {
   "q": "Params banane wala?",
   "o": [
    "FormData",
    "JSON",
    "URLSearchParams"
   ],
   "a": 2,
   "e": "Encode karta hai."
  },
  {
   "q": "GET ka maksad?",
   "o": [
    "Data padhna",
    "Data hatana",
    "Login hamesha"
   ],
   "a": 0,
   "e": "Read."
  },
  {
   "q": "Purana response rokna?",
   "o": [
    "reload",
    "abort",
    "alert"
   ],
   "a": 1,
   "e": "AbortController."
  }
 ]
});
