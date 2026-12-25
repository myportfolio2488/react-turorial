registerLesson(83, {
 "objectives": [
  "Nested routes banana",
  "Outlet aur index route"
 ],
 "html": "<h2>What is this concept?</h2><p>Child routes parent layout ke andar render hote hain.</p><h2>Why do we need it?</h2><p>Common sidebar ya header dohrana nahi padta.</p><h2>Simple Hinglish explanation</h2><p>Parent Route ke andar child Route likhein. Parent mein &lt;Outlet /&gt; child ki jagah hai. index route parent URL par dikhta hai.</p><h2>Real-world example</h2><p>TV ka frame same, channel andar badalta hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Route path=&quot;/dash&quot; element={&lt;Layout /&gt;}&gt;\n  &lt;Route index element={&lt;Home /&gt;} /&gt;\n&lt;/Route&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { BrowserRouter, Routes, Route, Link, Outlet } from &quot;react-router&quot;;\n\nfunction Layout() {\n  return &lt;&gt;&lt;nav&gt;&lt;Link to=&quot;/dash/settings&quot;&gt;Settings&lt;/Link&gt;&lt;/nav&gt;&lt;Outlet /&gt;&lt;/&gt;;\n}\nexport default function App() {\n  return (\n    &lt;BrowserRouter&gt;\n      &lt;Link to=&quot;/dash&quot;&gt;Dashboard&lt;/Link&gt;\n      &lt;Routes&gt;\n        &lt;Route path=&quot;/dash&quot; element={&lt;Layout /&gt;}&gt;\n          &lt;Route index element={&lt;p&gt;Overview&lt;/p&gt;} /&gt;\n          &lt;Route path=&quot;settings&quot; element={&lt;p&gt;Settings panel&lt;/p&gt;} /&gt;\n        &lt;/Route&gt;\n      &lt;/Routes&gt;\n    &lt;/BrowserRouter&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>router-app/   (Vite React project; npm install react-router)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Layout parent hai.</li><li>Outlet child dikhata hai.</li><li>index /dash par.</li><li>settings relative path hai.</li></ul><h2>Expected output</h2><p>Dashboard par Overview, Settings par Settings panel.</p><h2>Common mistakes</h2><ul><li>Outlet bhoolna.</li><li>Child path mein shuru ka slash galat lagana.</li><li>index ko path dena.</li></ul><h2>Practical assignment</h2><p>Profile child route jodein.</p><h2>Interview questions</h2><ul><li>Outlet kya hai?</li><li>Index route kya hai?</li><li>Layout route ke fayde?</li></ul>",
 "quiz": [
  {
   "q": "Child kahan render?",
   "o": [
    "Outlet",
    "children only",
    "Link"
   ],
   "a": 0,
   "e": "Outlet."
  },
  {
   "q": "Parent URL ka default child?",
   "o": [
    "default",
    "index",
    "home"
   ],
   "a": 1,
   "e": "index."
  },
  {
   "q": "/dash ke andar path settings ka URL?",
   "o": [
    "/settings",
    "/dash.settings",
    "/dash/settings"
   ],
   "a": 2,
   "e": "Relative."
  },
  {
   "q": "Layout ka fayda?",
   "o": [
    "Shared UI",
    "Database",
    "SEO only"
   ],
   "a": 0,
   "e": "Common hissa."
  },
  {
   "q": "Outlet na ho to?",
   "o": [
    "Error page",
    "Child dikhta nahi",
    "Parent gayab"
   ],
   "a": 1,
   "e": "Jagah nahi."
  }
 ]
});
