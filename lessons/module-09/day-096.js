registerLesson(96, {
 "objectives": [
  "Page wise data laana",
  "Next aur Prev banana"
 ],
 "html": "<h2>What is this concept?</h2><p>Pagination data ko chhote pages mein baantna hai.</p><h2>Why do we need it?</h2><p>Hazaron records ek saath laana dheema hai.</p><h2>Simple Hinglish explanation</h2><p>Server ko page aur limit bhejein. Page badalne par Effect dobara chalta hai. Parameter ke naam har API mein alag hote hain.</p><h2>Real-world example</h2><p>Kitaab ke panne.</p><h2>Syntax</h2><pre><code class='language-jsx'>`${API}/posts?_page=${page}&amp;_limit=5`</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useEffect, useState } from &quot;react&quot;;\n\nconst API = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nexport default function App() {\n  const [page, setPage] = useState(1);\n  const [posts, setPosts] = useState([]);\n  const [error, setError] = useState(&quot;&quot;);\n  useEffect(() =&gt; {\n    const c = new AbortController();\n    setError(&quot;&quot;);\n    fetch(`${API}/posts?_page=${page}&amp;_limit=5`, { signal: c.signal })\n      .then(res =&gt; {\n        if (!res.ok) throw new Error(res.status);\n        return res.json();\n      })\n      .then(setPosts)\n      .catch(e =&gt; e.name !== &quot;AbortError&quot; &amp;&amp; setError(&quot;Could not load&quot;));\n    return () =&gt; c.abort();\n  }, [page]);\n  return (\n    &lt;&gt;\n      &lt;p&gt;{error}&lt;/p&gt;\n      &lt;ol&gt;{posts.map(p =&gt; &lt;li key={p.id}&gt;{p.title}&lt;/li&gt;)}&lt;/ol&gt;\n      &lt;button disabled={page === 1} onClick={() =&gt; setPage(p =&gt; p - 1)}&gt;Prev&lt;/button&gt;\n      &lt;span&gt; Page {page} &lt;/span&gt;\n      &lt;button disabled={posts.length &lt; 5} onClick={() =&gt; setPage(p =&gt; p + 1)}&gt;Next&lt;/button&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>_page aur _limit practice API ke params hain.</li><li>[page] par naya data.</li><li>Page 1 par Prev band.</li><li>5 se kam items par Next band.</li></ul><h2>Expected output</h2><p>Paanch posts; Next par agle paanch.</p><h2>Common mistakes</h2><ul><li>Page 0 par jaana.</li><li>Search badalne par page reset na karna.</li><li>Abort bhoolna.</li></ul><h2>Practical assignment</h2><p>Page number buttons banayein.</p><h2>Interview questions</h2><ul><li>Offset vs cursor pagination?</li><li>Total pages kaise pata?</li><li>Infinite scroll kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Page badalne par refetch?",
   "o": [
    "page dependency",
    "[] dependency",
    "CSS"
   ],
   "a": 0,
   "e": "[page]."
  },
  {
   "q": "Page 1 par Prev?",
   "o": [
    "Chalu",
    "Disabled",
    "Gayab data"
   ],
   "a": 1,
   "e": "Peeche kuchh nahi."
  },
  {
   "q": "Limit ka matlab?",
   "o": [
    "Total users",
    "Page number",
    "Ek page ke items"
   ],
   "a": 2,
   "e": "Page size."
  },
  {
   "q": "Search badle to?",
   "o": [
    "Page 1 par jaayein",
    "Page badhayein",
    "Kuchh nahi"
   ],
   "a": 0,
   "e": "Warna khali page."
  },
  {
   "q": "Lambi list ek saath?",
   "o": [
    "Tez",
    "Dheemi",
    "Free"
   ],
   "a": 1,
   "e": "Isliye pages."
  }
 ]
});
