registerLesson(84, {
 "objectives": [
  "Guard component banana",
  "Redirect karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Protected route login na hone par content ki jagah redirect karta hai.</p><h2>Why do we need it?</h2><p>Dashboard jaise pages sirf logged-in users ko dikhane ke liye.</p><h2>Simple Hinglish explanation</h2><p>Guard user check karke Outlet ya Navigate lautata hai. Ye sirf UI suraksha hai; asli data ki suraksha server par zaroori hai.</p><h2>Real-world example</h2><p>Office gate par ID check.</p><h2>Syntax</h2><pre><code class='language-jsx'>return user ? &lt;Outlet /&gt; : &lt;Navigate to=&quot;/login&quot; replace /&gt;;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { BrowserRouter, Routes, Route, Link, Outlet, Navigate } from &quot;react-router&quot;;\n\nimport { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [user, setUser] = useState(null);\n  return (\n    &lt;BrowserRouter&gt;\n      &lt;Link to=&quot;/account&quot;&gt;Account&lt;/Link&gt;\n      &lt;button onClick={() =&gt; setUser(&quot;Asha&quot;)}&gt;Demo login&lt;/button&gt;\n      &lt;Routes&gt;\n        &lt;Route path=&quot;/login&quot; element={&lt;p&gt;Please log in&lt;/p&gt;} /&gt;\n        &lt;Route element={user ? &lt;Outlet /&gt; : &lt;Navigate to=&quot;/login&quot; replace /&gt;}&gt;\n          &lt;Route path=&quot;/account&quot; element={&lt;h1&gt;Welcome {user}&lt;/h1&gt;} /&gt;\n        &lt;/Route&gt;\n      &lt;/Routes&gt;\n    &lt;/BrowserRouter&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>router-app/   (Vite React project; npm install react-router)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>user state demo login hai.</li><li>Pathless Route guard hai.</li><li>Navigate redirect karta hai.</li><li>replace history mein extra entry nahi rakhta.</li></ul><h2>Expected output</h2><p>Pehle Account par Please log in; Demo login ke baad Account par Welcome Asha.</p><h2>Common mistakes</h2><ul><li>Sirf frontend guard par bharosa.</li><li>Loading ke dauraan turant redirect.</li><li>replace bhoolna.</li></ul><h2>Practical assignment</h2><p>Logout button jodein.</p><h2>Interview questions</h2><ul><li>Protected route kya hai?</li><li>Client guard kaafi kyun nahi?</li><li>Login ke baad wapas kaise bhejein?</li></ul>",
 "quiz": [
  {
   "q": "Redirect component?",
   "o": [
    "Navigate",
    "Redirect",
    "Jump"
   ],
   "a": 0,
   "e": "Navigate."
  },
  {
   "q": "Asli security kahan?",
   "o": [
    "CSS",
    "Server",
    "Link"
   ],
   "a": 1,
   "e": "Server."
  },
  {
   "q": "Guard child kaise dikhata hai?",
   "o": [
    "Link",
    "useParams",
    "Outlet"
   ],
   "a": 2,
   "e": "Outlet."
  },
  {
   "q": "replace ka kaam?",
   "o": [
    "History entry badalta hai",
    "Text badalta hai",
    "Reload"
   ],
   "a": 0,
   "e": "Back loop nahi."
  },
  {
   "q": "Demo login asli auth hai?",
   "o": [
    "Haan",
    "Nahi",
    "Server ke bina haan"
   ],
   "a": 1,
   "e": "Sirf UI demo."
  }
 ]
});
