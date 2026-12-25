registerLesson(78, {
 "objectives": [
  "Client-side routing samajhna",
  "SPA ka matlab"
 ],
 "html": "<h2>What is this concept?</h2><p>React Router URL ke hisaab se alag UI dikhane wali library hai.</p><h2>Why do we need it?</h2><p>Ek page wale app mein alag screens, back button aur shareable links chahiye.</p><h2>Simple Hinglish explanation</h2><p>URL badalta hai par poora page reload nahi hota; router matching component dikhata hai. v8 mein imports react-router se hote hain.</p><h2>Real-world example</h2><p>Mall: entry ek, andar alag dukaanein.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;BrowserRouter&gt;\n  &lt;Routes&gt;...&lt;/Routes&gt;\n&lt;/BrowserRouter&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { BrowserRouter, Routes, Route, Link } from &quot;react-router&quot;;\n\nexport default function App() {\n  return (\n    &lt;BrowserRouter&gt;\n      &lt;nav&gt;&lt;Link to=&quot;/&quot;&gt;Home&lt;/Link&gt; &lt;Link to=&quot;/about&quot;&gt;About&lt;/Link&gt;&lt;/nav&gt;\n      &lt;Routes&gt;\n        &lt;Route path=&quot;/&quot; element={&lt;h1&gt;Home page&lt;/h1&gt;} /&gt;\n        &lt;Route path=&quot;/about&quot; element={&lt;h1&gt;About page&lt;/h1&gt;} /&gt;\n      &lt;/Routes&gt;\n    &lt;/BrowserRouter&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>router-app/   (Vite React project; npm install react-router)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>BrowserRouter URL par nazar rakhta hai.</li><li>Routes match chunta hai.</li><li>Link bina reload navigate karta hai.</li></ul><h2>Expected output</h2><p>About click par URL /about aur About page.</p><h2>Common mistakes</h2><ul><li>Internal link ke liye &lt;a href&gt;.</li><li>Router ke bahar Link.</li><li>Purana react-router-dom install karna.</li></ul><h2>Practical assignment</h2><p>Contact page jodein.</p><h2>Interview questions</h2><ul><li>SPA kya hai?</li><li>Client-side routing ke fayde?</li><li>Server par refresh kyun toot sakta hai?</li></ul>",
 "quiz": [
  {
   "q": "SPA navigation mein?",
   "o": [
    "Page reload nahi hota",
    "Har baar reload",
    "Naya tab"
   ],
   "a": 0,
   "e": "JS UI badalta hai."
  },
  {
   "q": "v8 mein import kahan se?",
   "o": [
    "react-router-dom",
    "react-router",
    "react"
   ],
   "a": 1,
   "e": "Package react-router."
  },
  {
   "q": "Router ka aadhaar?",
   "o": [
    "CSS",
    "Database",
    "URL"
   ],
   "a": 2,
   "e": "Path match."
  },
  {
   "q": "Bahar wrap karne wala?",
   "o": [
    "BrowserRouter",
    "Route",
    "Link"
   ],
   "a": 0,
   "e": "Context deta hai."
  },
  {
   "q": "Internal navigation?",
   "o": [
    "window.open",
    "Link",
    "form only"
   ],
   "a": 1,
   "e": "Link."
  }
 ]
});
