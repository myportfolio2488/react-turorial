registerLesson(86, {
 "objectives": [
  "API, endpoint aur JSON samajhna",
  "Request aur response pehchanna"
 ],
 "html": "<h2>What is this concept?</h2><p>API do programs ke beech baat karne ka tay tareeka hai.</p><h2>Why do we need it?</h2><p>React app server ka data API se hi leta hai.</p><h2>Simple Hinglish explanation</h2><p>Client endpoint par request bhejta hai; server status code aur data (aam taur par JSON) lautata hai. Secret keys frontend mein na rakhein.</p><h2>Real-world example</h2><p>Waiter: aap order dete ho, kitchen se khana aata hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>GET https://api.example.com/users/1</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nconst URL = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nexport default function App() {\n  const [out, setOut] = useState(&quot;&quot;);\n  async function load() {\n    try {\n      const res = await fetch(`${URL}/users/1`);\n      if (!res.ok) throw new Error(`HTTP ${res.status}`);\n      const user = await res.json();\n      setOut(user.name);\n    } catch (e) {\n      setOut(e.message);\n    }\n  }\n  return &lt;&gt;&lt;button onClick={load}&gt;Run&lt;/button&gt;&lt;p&gt;{out}&lt;/p&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>URL API ka base hai.</li><li>/users/1 endpoint hai.</li><li>res.ok status jaanchta hai.</li><li>json() data deta hai.</li></ul><h2>Expected output</h2><p>Run dabane par user ka naam.</p><h2>Common mistakes</h2><ul><li>API ko database samajhna.</li><li>Status na jaanchna.</li><li>Secret key code mein rakhna.</li></ul><h2>Practical assignment</h2><p>/posts/1 ka title dikhayein.</p><h2>Interview questions</h2><ul><li>API kya hai?</li><li>Endpoint kya hai?</li><li>JSON kyun?</li></ul>",
 "quiz": [
  {
   "q": "API ka kaam?",
   "o": [
    "Programs ko jodna",
    "Page rangna",
    "Code compile karna"
   ],
   "a": 0,
   "e": "Communication."
  },
  {
   "q": "Endpoint kya hai?",
   "o": [
    "CSS class",
    "API ka URL address",
    "Database table hi"
   ],
   "a": 1,
   "e": "URL path."
  },
  {
   "q": "Common data format?",
   "o": [
    "PSD",
    "EXE",
    "JSON"
   ],
   "a": 2,
   "e": "JSON."
  },
  {
   "q": "Response mein kya hota hai?",
   "o": [
    "Status aur data",
    "Sirf CSS",
    "Sirf URL"
   ],
   "a": 0,
   "e": "Dono."
  },
  {
   "q": "Secret key kahan?",
   "o": [
    "React code",
    "Server",
    "HTML"
   ],
   "a": 1,
   "e": "Server par."
  }
 ]
});
