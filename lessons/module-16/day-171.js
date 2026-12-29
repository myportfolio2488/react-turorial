registerLesson(171, {
 "objectives": [
  "loading.js aur error.js banana",
  "reset se retry"
 ],
 "html": "<h2>What is this concept?</h2><p>loading.js intezaar ka UI aur error.js galti ka fallback hai.</p><h2>Why do we need it?</h2><p>User ko khaali ya tooti screen na dikhe.</p><h2>Simple Hinglish explanation</h2><p>Dono segment ke folder mein rakhein. error.js Client Component hona chahiye. reset() boundary ko dobara render karta hai. Demo mein error random nahi, button se hai.</p><h2>Real-world example</h2><p>Dukaan ka &#x27;thoda rukiye&#x27; aur &#x27;maaf kijiye&#x27; board.</p><h2>Syntax</h2><pre><code class='language-jsx'>export default function Error({ error, reset }) {}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/loading.js\nexport default function Loading() {\n  return &lt;p&gt;Loading...&lt;/p&gt;;\n}\n\n// app/error.js\n&quot;use client&quot;;\nexport default function Error({ reset }) {\n  return &lt;&gt;&lt;p role=&quot;alert&quot;&gt;Something went wrong&lt;/p&gt;&lt;button onClick={() =&gt; reset()}&gt;Try again&lt;/button&gt;&lt;/&gt;;\n}\n\n// app/page.js\nimport Breaker from &quot;@/components/Breaker&quot;;\nexport default function Page() {\n  return &lt;Breaker /&gt;;\n}\n\n// components/Breaker.js\n&quot;use client&quot;;\nimport { useState } from &quot;react&quot;;\nexport default function Breaker() {\n  const [broken, setBroken] = useState(false);\n  if (broken) throw new Error(&quot;Demo failure&quot;);\n  return &lt;button onClick={() =&gt; setBroken(true)}&gt;Break page&lt;/button&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>app/\n├── page.js\n├── loading.js\n└── error.js\ncomponents/Breaker.js</code></pre><h2>Line-by-line explanation</h2><ul><li>loading.js Suspense fallback banata hai.</li><li>error.js client hai.</li><li>Breaker render mein throw karta hai.</li><li>reset dobara koshish.</li></ul><h2>Expected output</h2><p>Break page par error message; Try again par button wapas.</p><h2>Common mistakes</h2><ul><li>error.js mein &quot;use client&quot; bhoolna.</li><li>Error detail user ko dikhana.</li><li>Layout ke error ko usi folder ke error.js se pakadne ki umeed.</li></ul><h2>Practical assignment</h2><p>not-found.js bhi banayein.</p><h2>Interview questions</h2><ul><li>global-error.js kya hai?</li><li>Streaming?</li><li>reset kya karta hai?</li></ul>",
 "quiz": [
  {
   "q": "Loading file?",
   "o": [
    "loading.js",
    "wait.js",
    "spinner.js"
   ],
   "a": 0,
   "e": "Convention."
  },
  {
   "q": "error.js kaisa component?",
   "o": [
    "Server",
    "Client",
    "Async only"
   ],
   "a": 1,
   "e": "Client."
  },
  {
   "q": "Retry function?",
   "o": [
    "again",
    "reload",
    "reset"
   ],
   "a": 2,
   "e": "reset."
  },
  {
   "q": "loading.js kis par bana?",
   "o": [
    "Suspense",
    "Redux",
    "Cookie"
   ],
   "a": 0,
   "e": "Boundary."
  },
  {
   "q": "404 UI file?",
   "o": [
    "404.css",
    "not-found.js",
    "missing.js"
   ],
   "a": 1,
   "e": "not-found."
  }
 ]
});
