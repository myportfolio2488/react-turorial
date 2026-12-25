registerLesson(88, {
 "objectives": [
  "GET, POST, PUT, PATCH, DELETE ka farq",
  "Idempotent samajhna"
 ],
 "html": "<h2>What is this concept?</h2><p>HTTP method batata hai resource ke saath kya karna hai.</p><h2>Why do we need it?</h2><p>Sahi method se API samajhne laayak aur surakshit rehti hai.</p><h2>Simple Hinglish explanation</h2><p>GET padhta, POST banata, PUT poora badalta, PATCH kuchh hissa badalta, DELETE hatata hai. GET, PUT, DELETE idempotent hain; POST aam taur par nahi.</p><h2>Real-world example</h2><p>Register: padhna, nayi entry, sudhaar aur katna.</p><h2>Syntax</h2><pre><code class='language-jsx'>fetch(url, { method: &quot;DELETE&quot; });</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nconst URL = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nexport default function App() {\n  const [out, setOut] = useState(&quot;&quot;);\n  async function load() {\n    try {\n      const res = await fetch(`${URL}/posts/1`, {\n        method: &quot;PATCH&quot;,\n        headers: { &quot;Content-Type&quot;: &quot;application/json&quot; },\n        body: JSON.stringify({ title: &quot;Updated&quot; })\n      });\n      if (!res.ok) throw new Error(`HTTP ${res.status}`);\n      const post = await res.json();\n      setOut(post.title);\n    } catch (e) {\n      setOut(e.message);\n    }\n  }\n  return &lt;&gt;&lt;button onClick={load}&gt;Run&lt;/button&gt;&lt;p&gt;{out}&lt;/p&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>method PATCH hai.</li><li>header JSON batata hai.</li><li>body sirf badalne wala field bhejti hai.</li></ul><h2>Expected output</h2><p>Updated (practice API sach mein save nahi karti).</p><h2>Common mistakes</h2><ul><li>GET se data delete karna.</li><li>PUT mein adhoora object bhejna.</li><li>Content-Type bhoolna.</li></ul><h2>Practical assignment</h2><p>DELETE request wala button banayein.</p><h2>Interview questions</h2><ul><li>PUT aur PATCH mein farq?</li><li>Idempotent kya hai?</li><li>201 kab aata hai?</li></ul>",
 "quiz": [
  {
   "q": "Naya resource?",
   "o": [
    "POST",
    "GET",
    "DELETE"
   ],
   "a": 0,
   "e": "POST."
  },
  {
   "q": "Kuchh fields update?",
   "o": [
    "PUT",
    "PATCH",
    "GET"
   ],
   "a": 1,
   "e": "PATCH."
  },
  {
   "q": "Data padhna?",
   "o": [
    "POST",
    "DELETE",
    "GET"
   ],
   "a": 2,
   "e": "GET."
  },
  {
   "q": "Idempotent nahi (aam taur par)?",
   "o": [
    "POST",
    "PUT",
    "DELETE"
   ],
   "a": 0,
   "e": "Dobara se duplicate."
  },
  {
   "q": "Poora replace?",
   "o": [
    "PATCH",
    "PUT",
    "GET"
   ],
   "a": 1,
   "e": "PUT."
  }
 ]
});
