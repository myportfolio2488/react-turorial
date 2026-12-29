registerLesson(118, {
 "objectives": [
  "Suspense boundaries rakhna",
  "use se Promise padhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Suspense content taiyar hone tak fallback dikhata hai.</p><h2>Why do we need it?</h2><p>Loading UI ek jagah declare hota hai.</p><h2>Simple Hinglish explanation</h2><p>lazy code aur use() se padhe cached Promise par Suspense kaam karta hai. Effect ke andar ka fetch ise trigger nahi karta. Promise render mein har baar naya na banayein.</p><h2>Real-world example</h2><p>Parde ke peeche taiyari, saamne notice.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Suspense fallback={&lt;Spinner /&gt;}&gt;\n  &lt;Data /&gt;\n&lt;/Suspense&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { Suspense, use } from &quot;react&quot;;\n\nconst message = new Promise(done =&gt; setTimeout(() =&gt; done(&quot;Profile loaded&quot;), 500));\n\nfunction Profile() {\n  return &lt;p&gt;{use(message)}&lt;/p&gt;;\n}\n\nexport default function App() {\n  return (\n    &lt;&gt;\n      &lt;h1&gt;Account&lt;/h1&gt;\n      &lt;Suspense fallback={&lt;p&gt;Loading profile...&lt;/p&gt;}&gt;\n        &lt;Profile /&gt;\n      &lt;/Suspense&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-advanced/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Promise component ke bahar bana, isliye stable.</li><li>use value padhta hai.</li><li>Sirf boundary ka hissa fallback dikhata hai.</li></ul><h2>Expected output</h2><p>Account turant, profile thodi der baad.</p><h2>Common mistakes</h2><ul><li>Render mein new Promise.</li><li>Effect fetch se Suspense ki umeed.</li><li>Poori app par ek boundary.</li></ul><h2>Practical assignment</h2><p>Do alag boundaries banayein.</p><h2>Interview questions</h2><ul><li>Suspense kya karta hai?</li><li>use() kya hai?</li><li>Reject hone par?</li></ul>",
 "quiz": [
  {
   "q": "Intezaar mein kya dikhta hai?",
   "o": [
    "fallback",
    "error",
    "null hamesha"
   ],
   "a": 0,
   "e": "fallback."
  },
  {
   "q": "Effect fetch Suspense chalata hai?",
   "o": [
    "Haan",
    "Nahi",
    "Hamesha"
   ],
   "a": 1,
   "e": "Nahi."
  },
  {
   "q": "Promise kahan banayein?",
   "o": [
    "Har render mein",
    "JSX mein",
    "Cache ya bahar"
   ],
   "a": 2,
   "e": "Stable rahe."
  },
  {
   "q": "Promise padhne wala API?",
   "o": [
    "use",
    "read",
    "await in JSX"
   ],
   "a": 0,
   "e": "use()."
  },
  {
   "q": "Boundaries ka fayda?",
   "o": [
    "Kam CSS",
    "Hisson mein loading",
    "Security"
   ],
   "a": 1,
   "e": "Granular."
  }
 ]
});
