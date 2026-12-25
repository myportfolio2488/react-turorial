registerLesson(80, {
 "objectives": [
  "Routes aur Route likhna",
  "Catch-all samajhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Route ek path ko element se jodta hai; Routes best match chunta hai.</p><h2>Why do we need it?</h2><p>Har URL ka apna screen.</p><h2>Simple Hinglish explanation</h2><p>path aur element dein. Order se zyada specificity matter karti hai. * baaki sab paths pakadta hai.</p><h2>Real-world example</h2><p>Reception jo room number dekh kar sahi kamra batata hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Route path=&quot;/x&quot; element={&lt;X /&gt;} /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { BrowserRouter, Routes, Route, Link } from &quot;react-router&quot;;\n\nexport default function App() {\n  return (\n    &lt;BrowserRouter&gt;\n      &lt;nav&gt;&lt;Link to=&quot;/&quot;&gt;Home&lt;/Link&gt; &lt;Link to=&quot;/shop&quot;&gt;Shop&lt;/Link&gt; &lt;Link to=&quot;/abc&quot;&gt;Wrong&lt;/Link&gt;&lt;/nav&gt;\n      &lt;Routes&gt;\n        &lt;Route path=&quot;/&quot; element={&lt;h1&gt;Home&lt;/h1&gt;} /&gt;\n        &lt;Route path=&quot;/shop&quot; element={&lt;h1&gt;Shop&lt;/h1&gt;} /&gt;\n        &lt;Route path=&quot;*&quot; element={&lt;h1&gt;Not found&lt;/h1&gt;} /&gt;\n      &lt;/Routes&gt;\n    &lt;/BrowserRouter&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>router-app/   (Vite React project; npm install react-router)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Do normal routes hain.</li><li>* kisi aur path par lagta hai.</li><li>element mein JSX diya jaata hai.</li></ul><h2>Expected output</h2><p>Shop par Shop, Wrong par Not found.</p><h2>Common mistakes</h2><ul><li>element={Home} likhna.</li><li>Puraana component prop.</li><li>Spelling mismatch.</li></ul><h2>Practical assignment</h2><p>Teen routes aur 404 banayein.</p><h2>Interview questions</h2><ul><li>Routes ka kaam?</li><li>Dynamic path kya hai?</li><li>* kab match hota hai?</li></ul>",
 "quiz": [
  {
   "q": "element mein kya?",
   "o": [
    "<Home />",
    "Home()",
    "\"Home\""
   ],
   "a": 0,
   "e": "JSX element."
  },
  {
   "q": "Catch-all path?",
   "o": [
    "all",
    "*",
    "/404 only"
   ],
   "a": 1,
   "e": "Asterisk."
  },
  {
   "q": "Ek samay Routes kya chunta hai?",
   "o": [
    "Sab",
    "Aakhri hamesha",
    "Best match"
   ],
   "a": 2,
   "e": "Ranking."
  },
  {
   "q": "Home ka path?",
   "o": [
    "/",
    "home.html",
    "#"
   ],
   "a": 0,
   "e": "Root."
  },
  {
   "q": "Match na ho aur * na ho?",
   "o": [
    "404 server",
    "Kuchh render nahi",
    "Home"
   ],
   "a": 1,
   "e": "Khali."
  }
 ]
});
