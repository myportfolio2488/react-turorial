registerLesson(97, {
 "objectives": [
  "CRUD aur search ko jodna",
  "Product list project"
 ],
 "html": "<h2>What is this concept?</h2><p>API Product Explorer: list, search, pagination, loading aur error ek app mein.</p><h2>Why do we need it?</h2><p>Module ke concepts saath practice karne ke liye.</p><h2>Simple Hinglish explanation</h2><p>Requirements: products dikhana, search, page badalna, retry. Setup: npm create vite@latest product-explorer -- --template react, npm install, npm run dev. API: dummyjson.com. Testing: search, pages, internet band karke Retry. Deploy: npm run build, dist host karein.</p><h2>Real-world example</h2><p>Online store ka catalogue.</p><h2>Syntax</h2><pre><code class='language-jsx'>/products/search?q=phone&amp;limit=6&amp;skip=0</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useEffect, useState } from &quot;react&quot;;\n\nconst API = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nexport default function App() {\n  const [query, setQuery] = useState(&quot;&quot;);\n  const [page, setPage] = useState(0);\n  const [result, setResult] = useState({ products: [], total: 0 });\n  const [status, setStatus] = useState(&quot;loading&quot;);\n  const [attempt, setAttempt] = useState(0);\n  useEffect(() =&gt; {\n    const c = new AbortController();\n    const timer = setTimeout(async () =&gt; {\n      setStatus(&quot;loading&quot;);\n      try {\n        const params = new URLSearchParams({ q: query, limit: 6, skip: page * 6 });\n        const res = await fetch(`https://dummyjson.com/products/search?${params}`, { signal: c.signal });\n        if (!res.ok) throw new Error(res.status);\n        setResult(await res.json());\n        setStatus(&quot;ready&quot;);\n      } catch (e) {\n        if (e.name !== &quot;AbortError&quot;) setStatus(&quot;error&quot;);\n      }\n    }, 300);\n    return () =&gt; { clearTimeout(timer); c.abort(); };\n  }, [query, page, attempt]);\n  return (\n    &lt;&gt;\n      &lt;input value={query} placeholder=&quot;Search products&quot; onChange={e =&gt; { setQuery(e.target.value); setPage(0); }} /&gt;\n      {status === &quot;loading&quot; &amp;&amp; &lt;p&gt;Loading...&lt;/p&gt;}\n      {status === &quot;error&quot; &amp;&amp; &lt;button onClick={() =&gt; setAttempt(a =&gt; a + 1)}&gt;Retry&lt;/button&gt;}\n      {status === &quot;ready&quot; &amp;&amp; result.total === 0 &amp;&amp; &lt;p&gt;No products&lt;/p&gt;}\n      &lt;ul&gt;{status === &quot;ready&quot; &amp;&amp; result.products.map(p =&gt; &lt;li key={p.id}&gt;{p.title}: ${p.price}&lt;/li&gt;)}&lt;/ul&gt;\n      &lt;button disabled={page === 0} onClick={() =&gt; setPage(p =&gt; p - 1)}&gt;Prev&lt;/button&gt;\n      &lt;button disabled={(page + 1) * 6 &gt;= result.total} onClick={() =&gt; setPage(p =&gt; p + 1)}&gt;Next&lt;/button&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Timer 300ms debounce hai.</li><li>Cleanup timer aur request dono rokta hai.</li><li>skip page se banta hai.</li><li>Search badalne par page 0.</li></ul><h2>Expected output</h2><p>Products price ke saath; search aur Prev/Next chalte hain.</p><h2>Common mistakes</h2><ul><li>Debounce na karna.</li><li>Page reset bhoolna.</li><li>Loading aur error chhodna.</li></ul><h2>Practical assignment</h2><p>Category filter aur product detail view jodein.</p><h2>Interview questions</h2><ul><li>Debounce cleanup se kaise hua?</li><li>skip kya hai?</li><li>SPA kaise deploy karein?</li></ul>",
 "quiz": [
  {
   "q": "Debounce yahan kis se?",
   "o": [
    "setTimeout aur clearTimeout",
    "CSS",
    "reload"
   ],
   "a": 0,
   "e": "Cleanup purana timer hatata hai."
  },
  {
   "q": "page 2 (0 se) par skip?",
   "o": [
    "2",
    "12",
    "6"
   ],
   "a": 1,
   "e": "2*6."
  },
  {
   "q": "Search badalne par?",
   "o": [
    "page badhao",
    "page = 0",
    "kuchh nahi"
   ],
   "a": 1,
   "e": "Pehle page se."
  },
  {
   "q": "Retry kya badalta hai?",
   "o": [
    "query",
    "URL bar",
    "attempt"
   ],
   "a": 2,
   "e": "Effect dobara."
  },
  {
   "q": "Production folder?",
   "o": [
    "dist",
    "src",
    "node_modules"
   ],
   "a": 0,
   "e": "Vite dist."
  }
 ]
});
