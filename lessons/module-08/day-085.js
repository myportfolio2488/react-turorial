registerLesson(85, {
 "objectives": [
  "404 page banana",
  "Routing project banana"
 ],
 "html": "<h2>What is this concept?</h2><p>404 page anjaan URL ke liye screen hai. Saath mein mini blog routing project.</p><h2>Why do we need it?</h2><p>User ko raasta mile aur module ki cheezein ek saath practice hon.</p><h2>Simple Hinglish explanation</h2><p>Project requirements: Home, post list, post detail, galat id ka message aur 404. Testing: har link, refresh aur galat URL. Deploy: npm run build ke baad dist host karein aur sab paths index.html par rewrite karein, warna refresh par 404 aa sakta hai.</p><h2>Real-world example</h2><p>Kitaab ki index aur galat page number par soochna.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Route path=&quot;*&quot; element={&lt;NotFound /&gt;} /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { BrowserRouter, Routes, Route, Link, useParams } from &quot;react-router&quot;;\n\nconst posts = [\n  { id: &quot;1&quot;, title: &quot;Hello Router&quot;, body: &quot;First post&quot; },\n  { id: &quot;2&quot;, title: &quot;Nested routes&quot;, body: &quot;Second post&quot; }\n];\nfunction Posts() {\n  return &lt;ul&gt;{posts.map(p =&gt; &lt;li key={p.id}&gt;&lt;Link to={`/posts/${p.id}`}&gt;{p.title}&lt;/Link&gt;&lt;/li&gt;)}&lt;/ul&gt;;\n}\nfunction Post() {\n  const { id } = useParams();\n  const post = posts.find(p =&gt; p.id === id);\n  return post ? &lt;&gt;&lt;h1&gt;{post.title}&lt;/h1&gt;&lt;p&gt;{post.body}&lt;/p&gt;&lt;/&gt; : &lt;p&gt;Post not found&lt;/p&gt;;\n}\nexport default function App() {\n  return (\n    &lt;BrowserRouter&gt;\n      &lt;nav&gt;&lt;Link to=&quot;/&quot;&gt;Home&lt;/Link&gt; &lt;Link to=&quot;/posts&quot;&gt;Posts&lt;/Link&gt; &lt;Link to=&quot;/nope&quot;&gt;Broken link&lt;/Link&gt;&lt;/nav&gt;\n      &lt;Routes&gt;\n        &lt;Route path=&quot;/&quot; element={&lt;h1&gt;My Blog&lt;/h1&gt;} /&gt;\n        &lt;Route path=&quot;/posts&quot; element={&lt;Posts /&gt;} /&gt;\n        &lt;Route path=&quot;/posts/:id&quot; element={&lt;Post /&gt;} /&gt;\n        &lt;Route path=&quot;*&quot; element={&lt;h1&gt;404: Page not found&lt;/h1&gt;} /&gt;\n      &lt;/Routes&gt;\n    &lt;/BrowserRouter&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>router-app/   (Vite React project; npm install react-router)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>posts local data hai.</li><li>Posts har title ka link banata hai.</li><li>Post id se data dhoondta hai.</li><li>* 404 dikhata hai.</li></ul><h2>Expected output</h2><p>Posts se title click par detail; Broken link par 404.</p><h2>Common mistakes</h2><ul><li>* route bhoolna.</li><li>Galat id handle na karna.</li><li>Hosting rewrite bhoolna.</li></ul><h2>Practical assignment</h2><p>Search box aur About page jodein, phir deploy karein.</p><h2>Interview questions</h2><ul><li>404 route kaise banate hain?</li><li>Invalid id kaise sambhalein?</li><li>SPA deploy mein rewrite kyun?</li></ul>",
 "quiz": [
  {
   "q": "404 ka path?",
   "o": [
    "*",
    "404",
    "/error only"
   ],
   "a": 0,
   "e": "Catch-all."
  },
  {
   "q": "Galat post id?",
   "o": [
    "Crash",
    "Friendly message",
    "Reload"
   ],
   "a": 1,
   "e": "Handle karein."
  },
  {
   "q": "Production build command?",
   "o": [
    "npm run dev",
    "npm test",
    "npm run build"
   ],
   "a": 2,
   "e": "dist."
  },
  {
   "q": "SPA refresh 404 ka ilaaj?",
   "o": [
    "index.html rewrite",
    "CSS",
    "Naya key"
   ],
   "a": 0,
   "e": "Server fallback."
  },
  {
   "q": "Detail route?",
   "o": [
    "/posts",
    "/posts/:id",
    "/id"
   ],
   "a": 1,
   "e": "Dynamic."
  }
 ]
});
