registerLesson(116, {
 "objectives": [
  "memo se render skip karna",
  "Props ki equality"
 ],
 "html": "<h2>What is this concept?</h2><p>memo component ko same props par re-render skip karne deta hai.</p><h2>Why do we need it?</h2><p>Bhaari child parent ke har render par na chale.</p><h2>Simple Hinglish explanation</h2><p>Props Object.is se compare hote hain. Naya object ya function har baar memo ko bekaar karta hai. Pehle Profiler se measure karein.</p><h2>Real-world example</h2><p>Wahi sawaal dobara aaye to purana jawab.</p><h2>Syntax</h2><pre><code class='language-jsx'>const Fast = memo(Component);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { memo, useState } from &quot;react&quot;;\n\nconst Title = memo(function Title({ text }) {\n  console.log(&quot;Title render&quot;);\n  return &lt;h2&gt;{text}&lt;/h2&gt;;\n});\n\nexport default function App() {\n  const [n, setN] = useState(0);\n  return &lt;&gt;&lt;Title text=&quot;Report&quot; /&gt;&lt;button onClick={() =&gt; setN(n + 1)}&gt;{n}&lt;/button&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-advanced/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>memo Title ko wrap karta hai.</li><li>text same rehta hai.</li><li>Parent update par Title skip.</li></ul><h2>Expected output</h2><p>Click par number badhta hai; Title render log dobara nahi aata.</p><h2>Common mistakes</h2><ul><li>Har component memo karna.</li><li>Inline object prop dena.</li><li>Bina measure optimize.</li></ul><h2>Practical assignment</h2><p>text ko n se badlein aur log dekhein.</p><h2>Interview questions</h2><ul><li>memo aur useMemo farq?</li><li>Shallow compare?</li><li>Context badle to?</li></ul>",
 "quiz": [
  {
   "q": "memo kya compare karta hai?",
   "o": [
    "Props",
    "CSS",
    "DOM"
   ],
   "a": 0,
   "e": "Props."
  },
  {
   "q": "Inline {} prop?",
   "o": [
    "Same",
    "Har baar naya",
    "Error"
   ],
   "a": 1,
   "e": "Naya reference."
  },
  {
   "q": "Apni state badle to memo?",
   "o": [
    "Skip",
    "Error",
    "Render hota hai"
   ],
   "a": 2,
   "e": "State alag."
  },
  {
   "q": "Pehle kya karein?",
   "o": [
    "Profile",
    "Sab memo",
    "Rewrite"
   ],
   "a": 0,
   "e": "Measure."
  },
  {
   "q": "memo guarantee hai?",
   "o": [
    "Haan",
    "Nahi, optimization",
    "Sirf prod"
   ],
   "a": 1,
   "e": "Sahi code is par nirbhar na ho."
  }
 ]
});
