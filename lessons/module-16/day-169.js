registerLesson(169, {
 "objectives": [
  "\"use client\" lagana",
  "Server aur client jodna"
 ],
 "html": "<h2>What is this concept?</h2><p>Client Component browser mein interactive hota hai.</p><h2>Why do we need it?</h2><p>State, events, effects aur browser APIs ke liye.</p><h2>Simple Hinglish explanation</h2><p>File ki sabse upar &quot;use client&quot;. Use chhote hisson tak rakhein. Pehla HTML server par bhi ban sakta hai. Server se serializable props dein.</p><h2>Real-world example</h2><p>Poster static, uspar lagi ghanti interactive.</p><h2>Syntax</h2><pre><code class='language-jsx'>&quot;use client&quot;;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/page.js\nimport LikeButton from &quot;@/components/LikeButton&quot;;\n\nexport default function Page() {\n  return (\n    &lt;&gt;\n      &lt;h1&gt;Article&lt;/h1&gt;\n      &lt;LikeButton start={5} /&gt;\n    &lt;/&gt;\n  );\n}\n\n// components/LikeButton.js\n&quot;use client&quot;;\nimport { useState } from &quot;react&quot;;\n\nexport default function LikeButton({ start }) {\n  const [likes, setLikes] = useState(start);\n  return &lt;button onClick={() =&gt; setLikes(likes + 1)}&gt;Likes {likes}&lt;/button&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-app/\n├── app/page.js\n└── components/LikeButton.js</code></pre><h2>Line-by-line explanation</h2><ul><li>Page server component hai.</li><li>LikeButton client hai.</li><li>start number serializable prop hai.</li><li>Click browser mein chalta hai.</li></ul><h2>Expected output</h2><p>Likes 5, click par 6.</p><h2>Common mistakes</h2><ul><li>&quot;use client&quot; neeche likhna.</li><li>Poori app ko client banana.</li><li>Function prop server se client dena.</li></ul><h2>Practical assignment</h2><p>Show more toggle component banayein.</p><h2>Interview questions</h2><ul><li>Client Component kab?</li><li>Hydration kya?</li><li>Boundary kya hai?</li></ul>",
 "quiz": [
  {
   "q": "onClick ke liye?",
   "o": [
    "use client",
    "use cache",
    "use server only"
   ],
   "a": 0,
   "e": "Client."
  },
  {
   "q": "Directive kahan?",
   "o": [
    "return ke baad",
    "File ke top par",
    "package.json"
   ],
   "a": 1,
   "e": "Top."
  },
  {
   "q": "Server se client prop?",
   "o": [
    "Koi bhi function",
    "Class instance",
    "Serializable"
   ],
   "a": 2,
   "e": "Serializable."
  },
  {
   "q": "Client boundary kaisi rakhein?",
   "o": [
    "Chhoti",
    "Poori app",
    "Random"
   ],
   "a": 0,
   "e": "Kam JS."
  },
  {
   "q": "Hydration?",
   "o": [
    "DB refresh",
    "HTML par interactivity jodna",
    "CSS load"
   ],
   "a": 1,
   "e": "React attach."
  }
 ]
});
