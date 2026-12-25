registerLesson(90, {
 "objectives": [
  "Axios install karna",
  "Instance banana",
  "Errors padhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Axios Promise based HTTP client library hai.</p><h2>Why do we need it?</h2><p>JSON parsing, base URL aur status errors mein suvidha.</p><h2>Simple Hinglish explanation</h2><p>npm install axios. axios response.data deta hai aur 2xx ke bahar status par reject karta hai. create() se common base URL aur timeout set hote hain.</p><h2>Real-world example</h2><p>Speed dial: baar-baar poora number nahi.</p><h2>Syntax</h2><pre><code class='language-jsx'>const api = axios.create({ baseURL });\nconst { data } = await api.get(&quot;/users&quot;);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\nimport axios from &quot;axios&quot;;\n\nconst api = axios.create({ baseURL: &quot;https://jsonplaceholder.typicode.com&quot;, timeout: 8000 });\nexport default function App() {\n  const [out, setOut] = useState(&quot;&quot;);\n  async function load() {\n    try {\n      const { data } = await api.get(&quot;/users/2&quot;);\n      setOut(data.name);\n    } catch (e) {\n      setOut(e.message);\n    }\n  }\n  return &lt;&gt;&lt;button onClick={load}&gt;Run&lt;/button&gt;&lt;p&gt;{out}&lt;/p&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>api instance base URL rakhta hai.</li><li>get request bhejta hai.</li><li>data seedha milta hai.</li><li>404 par catch chalta hai.</li></ul><h2>Expected output</h2><p>Run par doosre user ka naam.</p><h2>Common mistakes</h2><ul><li>res.json() call karna.</li><li>data ke bajay poora response dikhana.</li><li>Instance har render mein banana.</li></ul><h2>Practical assignment</h2><p>Interceptor se request log karein.</p><h2>Interview questions</h2><ul><li>Axios aur fetch mein farq?</li><li>Interceptor kya hai?</li><li>Timeout kyun?</li></ul>",
 "quiz": [
  {
   "q": "Response data kahan?",
   "o": [
    "response.data",
    "response.body()",
    "response.json"
   ],
   "a": 0,
   "e": "data."
  },
  {
   "q": "404 par Axios?",
   "o": [
    "Resolve",
    "Reject",
    "Ignore"
   ],
   "a": 1,
   "e": "Reject."
  },
  {
   "q": "Common base URL?",
   "o": [
    "axios.base",
    "axios.url",
    "axios.create"
   ],
   "a": 2,
   "e": "Instance."
  },
  {
   "q": "Install command?",
   "o": [
    "npm install axios",
    "npm axios new",
    "git axios"
   ],
   "a": 0,
   "e": "npm."
  },
  {
   "q": "Object body bhejte waqt?",
   "o": [
    "stringify zaroori",
    "Axios JSON bana deta hai",
    "Possible nahi"
   ],
   "a": 1,
   "e": "Automatic."
  }
 ]
});
