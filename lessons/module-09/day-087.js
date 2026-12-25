registerLesson(87, {
 "objectives": [
  "REST ke resources samajhna",
  "URL design karna"
 ],
 "html": "<h2>What is this concept?</h2><p>REST API design ka style hai jisme resources URL se pehchane jaate hain.</p><h2>Why do we need it?</h2><p>Saaf aur andaaza lagane laayak APIs banti hain.</p><h2>Simple Hinglish explanation</h2><p>Noun wale URL: /posts, /posts/5. Kaam HTTP method batata hai. Har request apne aap mein poori (stateless) hoti hai.</p><h2>Real-world example</h2><p>Library catalogue: har kitaab ka apna number.</p><h2>Syntax</h2><pre><code class='language-jsx'>GET /posts\nGET /posts/5\nGET /users/1/posts</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nconst URL = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nexport default function App() {\n  const [out, setOut] = useState(&quot;&quot;);\n  async function load() {\n    try {\n      const res = await fetch(`${URL}/users/1/posts`);\n      if (!res.ok) throw new Error(`HTTP ${res.status}`);\n      const posts = await res.json();\n      setOut(`${posts.length} posts`);\n    } catch (e) {\n      setOut(e.message);\n    }\n  }\n  return &lt;&gt;&lt;button onClick={load}&gt;Run&lt;/button&gt;&lt;p&gt;{out}&lt;/p&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-api/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>/users/1/posts user 1 ke posts maangta hai.</li><li>Response array hai.</li><li>length ginti deta hai.</li></ul><h2>Expected output</h2><p>Practice API par: 10 posts</p><h2>Common mistakes</h2><ul><li>URL mein verbs jaise /getPosts.</li><li>Har error par status 200.</li><li>Server par session maan lena.</li></ul><h2>Practical assignment</h2><p>Shop ke products aur orders ke URL design karein.</p><h2>Interview questions</h2><ul><li>REST kya hai?</li><li>Stateless ka matlab?</li><li>Resource kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Achha REST URL?",
   "o": [
    "/posts/5",
    "/getPostNumber5",
    "/do?post"
   ],
   "a": 0,
   "e": "Noun + id."
  },
  {
   "q": "Stateless matlab?",
   "o": [
    "Data nahi hota",
    "Har request khud poori",
    "Server band"
   ],
   "a": 1,
   "e": "Context saath aata hai."
  },
  {
   "q": "Kaam kaun batata hai?",
   "o": [
    "File name",
    "CSS",
    "HTTP method"
   ],
   "a": 2,
   "e": "Verb method hai."
  },
  {
   "q": "User 1 ke posts?",
   "o": [
    "/users/1/posts",
    "/posts/users",
    "/1"
   ],
   "a": 0,
   "e": "Nested resource."
  },
  {
   "q": "Not found status?",
   "o": [
    "200",
    "404",
    "201"
   ],
   "a": 1,
   "e": "404."
  }
 ]
});
