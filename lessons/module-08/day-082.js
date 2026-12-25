registerLesson(82, {
 "objectives": [
  "URL parameter padhna",
  "Code se navigate karna"
 ],
 "html": "<h2>What is this concept?</h2><p>useParams URL ke dynamic hisse deta hai; useNavigate code se route badalta hai.</p><h2>Why do we need it?</h2><p>Detail pages aur submit ke baad redirect.</p><h2>Simple Hinglish explanation</h2><p>path mein :id likhein. useParams string deta hai. navigate(&#x27;/x&#x27;) aage le jaata hai, navigate(-1) peeche.</p><h2>Real-world example</h2><p>Courier tracking number URL mein; button se wapas.</p><h2>Syntax</h2><pre><code class='language-jsx'>const { id } = useParams();\nconst navigate = useNavigate();</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from &quot;react-router&quot;;\n\nfunction Product() {\n  const { id } = useParams();\n  const navigate = useNavigate();\n  return &lt;&gt;&lt;h1&gt;Product {id}&lt;/h1&gt;&lt;button onClick={() =&gt; navigate(&quot;/&quot;)}&gt;Back home&lt;/button&gt;&lt;/&gt;;\n}\nexport default function App() {\n  return (\n    &lt;BrowserRouter&gt;\n      &lt;Link to=&quot;/product/7&quot;&gt;Product 7&lt;/Link&gt;\n      &lt;Routes&gt;\n        &lt;Route path=&quot;/&quot; element={&lt;p&gt;Pick one&lt;/p&gt;} /&gt;\n        &lt;Route path=&quot;/product/:id&quot; element={&lt;Product /&gt;} /&gt;\n      &lt;/Routes&gt;\n    &lt;/BrowserRouter&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>router-app/   (Vite React project; npm install react-router)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>:id dynamic segment hai.</li><li>useParams se id mili.</li><li>navigate button se home le jaata hai.</li></ul><h2>Expected output</h2><p>Product 7 heading; Back home se Pick one.</p><h2>Common mistakes</h2><ul><li>id ko number maanna.</li><li>Render ke dauraan navigate call.</li><li>Param naam mismatch.</li></ul><h2>Practical assignment</h2><p>User list se /users/:userId page banayein.</p><h2>Interview questions</h2><ul><li>useParams kya deta hai?</li><li>replace option kya hai?</li><li>Query string kaise padhein?</li></ul>",
 "quiz": [
  {
   "q": "Dynamic segment?",
   "o": [
    ":id",
    "{id}",
    "$id"
   ],
   "a": 0,
   "e": "Colon."
  },
  {
   "q": "Param ka type?",
   "o": [
    "Number",
    "String",
    "Object"
   ],
   "a": 1,
   "e": "String."
  },
  {
   "q": "Code se navigate?",
   "o": [
    "useParams",
    "useRef",
    "useNavigate"
   ],
   "a": 2,
   "e": "Hook."
  },
  {
   "q": "navigate(-1)?",
   "o": [
    "Ek page peeche",
    "Home",
    "Reload"
   ],
   "a": 0,
   "e": "History."
  },
  {
   "q": "Query string ka Hook?",
   "o": [
    "useQuery",
    "useSearchParams",
    "useState"
   ],
   "a": 1,
   "e": "useSearchParams."
  }
 ]
});
