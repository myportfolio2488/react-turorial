registerLesson(175, {
 "objectives": [
  "next/image use karna",
  "alt, size aur priority"
 ],
 "html": "<h2>What is this concept?</h2><p>next/image images ko optimize karne wala component hai.</p><h2>Why do we need it?</h2><p>Images aksar sabse bhaari file hoti hain.</p><h2>Simple Hinglish explanation</h2><p>width aur height (ya fill) dein taaki layout na hile. alt zaroor. Pehli badi image ke liye preload. Remote images ke liye next.config mein remotePatterns.</p><h2>Real-world example</h2><p>Photo ko frame ke naap mein chhapna.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Image src=&quot;/logo.png&quot; alt=&quot;Logo&quot; width={200} height={80} /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/page.js\nimport Image from &quot;next/image&quot;;\n\nexport default function Page() {\n  return (\n    &lt;Image\n      src=&quot;/banner.png&quot;\n      alt=&quot;Students learning together&quot;\n      width={800}\n      height={400}\n      preload\n      style={{ maxWidth: &quot;100%&quot;, height: &quot;auto&quot; }}\n    /&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>app/page.js\npublic/banner.png   (apni image yahan rakhein)</code></pre><h2>Line-by-line explanation</h2><ul><li>src public se shuru hota hai.</li><li>width/height ratio batate hain.</li><li>preload pehli image jaldi laata hai.</li><li>style responsive banata hai.</li></ul><h2>Expected output</h2><p>Responsive banner; Network mein optimized image.</p><h2>Common mistakes</h2><ul><li>alt khali chhodna jab image meaningful ho.</li><li>Har image preload.</li><li>Remote host allow na karna.</li></ul><h2>Practical assignment</h2><p>fill aur sizes ke saath card image banayein.</p><h2>Interview questions</h2><ul><li>CLS kya hai?</li><li>Lazy loading?</li><li>remotePatterns kyun?</li></ul>",
 "quiz": [
  {
   "q": "Layout shift rokne ko?",
   "o": [
    "width aur height",
    "color",
    "id"
   ],
   "a": 0,
   "e": "Jagah reserve."
  },
  {
   "q": "Accessibility text?",
   "o": [
    "title",
    "alt",
    "name"
   ],
   "a": 1,
   "e": "alt."
  },
  {
   "q": "public/a.png ka src?",
   "o": [
    "/public/a.png",
    "a",
    "/a.png"
   ],
   "a": 2,
   "e": "Root."
  },
  {
   "q": "Remote image config?",
   "o": [
    "images.remotePatterns",
    "allowAll",
    "cors.js"
   ],
   "a": 0,
   "e": "next.config."
  },
  {
   "q": "Har image preload?",
   "o": [
    "Haan",
    "Nahi, sirf zaroori",
    "Zaroori"
   ],
   "a": 1,
   "e": "Bandwidth."
  }
 ]
});
