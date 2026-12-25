registerLesson(81, {
 "objectives": [
  "Link aur NavLink use karna",
  "Active link style karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Link navigation karta hai; NavLink active state bhi batata hai.</p><h2>Why do we need it?</h2><p>User ko pata chale wo kahan hai.</p><h2>Simple Hinglish explanation</h2><p>NavLink active link par active class lagata hai. end prop se / sirf exact path par active rehta hai.</p><h2>Real-world example</h2><p>Menu card par current section highlight.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;NavLink to=&quot;/&quot; end&gt;Home&lt;/NavLink&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { BrowserRouter, Routes, Route, NavLink } from &quot;react-router&quot;;\n\nexport default function App() {\n  return (\n    &lt;BrowserRouter&gt;\n      &lt;style&gt;{&quot;.active { font-weight: 700; }&quot;}&lt;/style&gt;\n      &lt;nav&gt;&lt;NavLink to=&quot;/&quot; end&gt;Home&lt;/NavLink&gt; &lt;NavLink to=&quot;/blog&quot;&gt;Blog&lt;/NavLink&gt;&lt;/nav&gt;\n      &lt;Routes&gt;\n        &lt;Route path=&quot;/&quot; element={&lt;p&gt;Welcome&lt;/p&gt;} /&gt;\n        &lt;Route path=&quot;/blog&quot; element={&lt;p&gt;Posts&lt;/p&gt;} /&gt;\n      &lt;/Routes&gt;\n    &lt;/BrowserRouter&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>router-app/   (Vite React project; npm install react-router)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>NavLink to se path leta hai.</li><li>active class apne aap lagti hai.</li><li>end Home ko /blog par active nahi rehne deta.</li></ul><h2>Expected output</h2><p>Current link bold.</p><h2>Common mistakes</h2><ul><li>href likhna, to nahi.</li><li>end bhoolna.</li><li>External site ke liye Link par bharosa.</li></ul><h2>Practical assignment</h2><p>className function se custom active style banayein.</p><h2>Interview questions</h2><ul><li>Link aur NavLink mein farq?</li><li>end kya karta hai?</li><li>Link aur a tag?</li></ul>",
 "quiz": [
  {
   "q": "Active state kaun deta hai?",
   "o": [
    "NavLink",
    "Link",
    "Route"
   ],
   "a": 0,
   "e": "NavLink."
  },
  {
   "q": "Destination prop?",
   "o": [
    "href",
    "to",
    "src"
   ],
   "a": 1,
   "e": "to."
  },
  {
   "q": "Default active class?",
   "o": [
    "selected",
    "current",
    "active"
   ],
   "a": 2,
   "e": "active."
  },
  {
   "q": "end ka kaam?",
   "o": [
    "Exact match par active",
    "Link band",
    "Scroll"
   ],
   "a": 0,
   "e": "Child paths ignore."
  },
  {
   "q": "Link reload karta hai?",
   "o": [
    "Haan",
    "Nahi",
    "Hamesha"
   ],
   "a": 1,
   "e": "Client navigation."
  }
 ]
});
