registerLesson(79, {
 "objectives": [
  "Package install karna",
  "App ko router se wrap karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Project mein React Router lagana aur configure karna.</p><h2>Why do we need it?</h2><p>Bina setup ke routing hooks error dete hain.</p><h2>Simple Hinglish explanation</h2><p>npm install react-router chalayein. BrowserRouter ek baar app ke bahar lagayein. Ye declarative mode hai. v8 ko naya Node (22.22+) aur React 19.2.7+ chahiye.</p><h2>Real-world example</h2><p>Naye ghar mein pehle bijli ka main connection.</p><h2>Syntax</h2><pre><code class='language-jsx'>npm install react-router</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { BrowserRouter, Routes, Route } from &quot;react-router&quot;;\n\nexport default function App() {\n  return (\n    &lt;BrowserRouter&gt;\n      &lt;header&gt;My App&lt;/header&gt;\n      &lt;Routes&gt;\n        &lt;Route path=&quot;/&quot; element={&lt;p&gt;Router ready&lt;/p&gt;} /&gt;\n      &lt;/Routes&gt;\n    &lt;/BrowserRouter&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>router-app/   (Vite React project; npm install react-router)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>package se teen components import hue.</li><li>header har route par rehta hai.</li><li>Route / par paragraph dikhata hai.</li></ul><h2>Expected output</h2><p>My App aur Router ready.</p><h2>Common mistakes</h2><ul><li>Do BrowserRouter lagana.</li><li>Purana Node version.</li><li>Routes ke bina Route.</li></ul><h2>Practical assignment</h2><p>Naya Vite project banakar router lagayein.</p><h2>Interview questions</h2><ul><li>Router kahan lagate hain?</li><li>Declarative mode kya hai?</li><li>Deploy par fallback kyun?</li></ul>",
 "quiz": [
  {
   "q": "Install command?",
   "o": [
    "npm install react-router",
    "npm add router-dom-old",
    "git install router"
   ],
   "a": 0,
   "e": "react-router."
  },
  {
   "q": "BrowserRouter kitni baar?",
   "o": [
    "Har page",
    "App ke bahar ek baar",
    "Kabhi nahi"
   ],
   "a": 1,
   "e": "Ek."
  },
  {
   "q": "Route kiske andar?",
   "o": [
    "div only",
    "Link",
    "Routes"
   ],
   "a": 2,
   "e": "Routes."
  },
  {
   "q": "Routes ke bahar wala header?",
   "o": [
    "Har URL par dikhta",
    "Sirf / par",
    "Kabhi nahi"
   ],
   "a": 0,
   "e": "Route ka hissa nahi."
  },
  {
   "q": "Hooks router ke bahar?",
   "o": [
    "Chalte hain",
    "Error dete hain",
    "Ignore"
   ],
   "a": 1,
   "e": "Context chahiye."
  }
 ]
});
