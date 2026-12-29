registerLesson(117, {
 "objectives": [
  "lazy se component baad mein laana",
  "Fallback dena"
 ],
 "html": "<h2>What is this concept?</h2><p>lazy component ka code pehli zarurat par load karta hai.</p><h2>Why do we need it?</h2><p>Pehla load chhota hota hai.</p><h2>Simple Hinglish explanation</h2><p>lazy top level par declare karein aur Suspense se wrap karein. Module ka default export component hona chahiye. Is demo mein network delay ki nakal ki hai.</p><h2>Real-world example</h2><p>Dessert tab banta hai jab order ho.</p><h2>Syntax</h2><pre><code class='language-jsx'>const Chart = lazy(() =&gt; import(&quot;./Chart.jsx&quot;));</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { lazy, Suspense, useState } from &quot;react&quot;;\n\nconst Report = () =&gt; &lt;p&gt;Sales report ready&lt;/p&gt;;\nconst LazyReport = lazy(() =&gt; new Promise(done =&gt; setTimeout(() =&gt; done({ default: Report }), 500)));\n\nexport default function App() {\n  const [show, setShow] = useState(false);\n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; setShow(true)}&gt;Show report&lt;/button&gt;\n      {show &amp;&amp; &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;&lt;LazyReport /&gt;&lt;/Suspense&gt;}\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-advanced/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>lazy component ek baar declare hua.</li><li>Promise default export deta hai.</li><li>Suspense loading dikhata hai.</li></ul><h2>Expected output</h2><p>Loading..., phir Sales report ready.</p><h2>Common mistakes</h2><ul><li>lazy ko component ke andar declare karna.</li><li>Suspense bhoolna.</li><li>Chhote components bhi lazy.</li></ul><h2>Practical assignment</h2><p>Report ko alag file karke import() use karein.</p><h2>Interview questions</h2><ul><li>Lazy loading kya hai?</li><li>Default export kyun?</li><li>Load fail ho to?</li></ul>",
 "quiz": [
  {
   "q": "lazy ko kya chahiye?",
   "o": [
    "Promise dene wala function",
    "String",
    "Number"
   ],
   "a": 0,
   "e": "Loader."
  },
  {
   "q": "Loading UI kaun?",
   "o": [
    "memo",
    "Suspense",
    "Ref"
   ],
   "a": 1,
   "e": "fallback."
  },
  {
   "q": "Declare kahan?",
   "o": [
    "Render ke andar",
    "Effect mein",
    "Top level"
   ],
   "a": 2,
   "e": "Warna state reset."
  },
  {
   "q": "Fayda?",
   "o": [
    "Chhota initial bundle",
    "Zyada code",
    "Secure"
   ],
   "a": 0,
   "e": "Splitting."
  },
  {
   "q": "Load error kaun pakde?",
   "o": [
    "Suspense",
    "Error Boundary",
    "memo"
   ],
   "a": 1,
   "e": "Boundary."
  }
 ]
});
