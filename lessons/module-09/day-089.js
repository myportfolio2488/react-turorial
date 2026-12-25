registerLesson(89, {
 "objectives": [
  "useEffect mein fetch karna",
  "Purani request cancel karna",
  "Loading aur error dikhana"
 ],
 "html": "<h2>What is this concept?</h2><p>React mein API data lekar state mein rakhna.</p><h2>Why do we need it?</h2><p>Screen khulte hi data dikhane ke liye.</p><h2>Simple Hinglish explanation</h2><p>Effect mein fetch karein, AbortController se cleanup karein, aur loading, error, data teeno sambhalein. Bade apps mein framework ya data library behtar rehti hai.</p><h2>Real-world example</h2><p>Order dekar wait, aur mann badle to cancel.</p><h2>Syntax</h2><pre><code class='language-jsx'>const c = new AbortController();\nfetch(url, { signal: c.signal });\nreturn () =&gt; c.abort();</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useEffect, useState } from &quot;react&quot;;\n\nconst URL = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nexport default function App() {\n  const [users, setUsers] = useState([]);\n  const [status, setStatus] = useState(&quot;Loading...&quot;);\n  useEffect(() =&gt; {\n    const controller = new AbortController();\n    async function load() {\n      try {\n        const res = await fetch(`${URL}/users`, { signal: controller.signal });\n        if (!res.ok) throw new Error(`HTTP ${res.status}`);\n        setUsers(await res.json());\n        setStatus(&quot;&quot;);\n      } catch (e) {\n        if (e.name !== &quot;AbortError&quot;) setStatus(e.message);\n      }\n    }\n    load();\n    return () =&gt; controller.abort();\n  }, []);\n  return &lt;&gt;&lt;p&gt;{status}&lt;/p&gt;&lt;ul&gt;{users.map(u =&gt; &lt;li key={u.id}&gt;{u.name}&lt;/li&gt;)}&lt;/ul&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Effect mount par chalta hai.</li><li>Andar async function banaya.</li><li>abort cleanup hai.</li><li>AbortError ko ignore kiya.</li></ul><h2>Expected output</h2><p>Loading..., phir users ki list.</p><h2>Common mistakes</h2><ul><li>useEffect callback ko async banana.</li><li>Render mein fetch.</li><li>Cleanup bhoolna.</li></ul><h2>Practical assignment</h2><p>Retry button jodein.</p><h2>Interview questions</h2><ul><li>Effect callback async kyun nahi?</li><li>Race condition kya hai?</li><li>AbortController kya karta hai?</li></ul>",
 "quiz": [
  {
   "q": "Initial fetch kahan?",
   "o": [
    "useEffect",
    "JSX",
    "CSS"
   ],
   "a": 0,
   "e": "Effect."
  },
  {
   "q": "Cancel karne wala?",
   "o": [
    "clearFetch",
    "AbortController",
    "stop"
   ],
   "a": 1,
   "e": "abort."
  },
  {
   "q": "Effect callback async?",
   "o": [
    "Zaroor",
    "Sirf loop mein",
    "Nahi, andar function banayein"
   ],
   "a": 2,
   "e": "Cleanup return chahiye."
  },
  {
   "q": "Teen UI states?",
   "o": [
    "Loading, error, data",
    "Red, green, blue",
    "GET, POST, PUT"
   ],
   "a": 0,
   "e": "Sab sambhalein."
  },
  {
   "q": "404 par fetch reject?",
   "o": [
    "Haan",
    "Nahi, ok jaanchein",
    "Hamesha"
   ],
   "a": 1,
   "e": "ok false."
  }
 ]
});
