registerLesson(54, {
 "objectives": [
  "Condition se UI dikhana",
  "Ternary, && aur early return"
 ],
 "html": "<h2>What is this concept?</h2><p>Data ke hisaab se alag UI render karna.</p><h2>Why do we need it?</h2><p>Login, loading aur empty states ke liye.</p><h2>Simple Hinglish explanation</h2><p>Do options ho to ternary, sirf dikhana ho to &amp;&amp;, poora component badalna ho to if ke saath return. 0 &amp;&amp; ... screen par 0 dikhata hai.</p><h2>Real-world example</h2><p>Dukaan ka Open ya Closed board.</p><h2>Syntax</h2><pre><code class='language-jsx'>{ok ? &lt;A /&gt; : &lt;B /&gt;}\n{ok &amp;&amp; &lt;A /&gt;}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>function Cart({ count }) {\n  if (count &lt; 0) return null;\n  return (\n    &lt;div&gt;\n      &lt;p&gt;{count === 0 ? &quot;Empty&quot; : &quot;Items: &quot; + count}&lt;/p&gt;\n      {count &gt; 0 &amp;&amp; &lt;button&gt;Buy&lt;/button&gt;}\n    &lt;/div&gt;\n  );\n}\n\nexport default function App() {\n  return &lt;&gt;&lt;Cart count={0} /&gt;&lt;Cart count={2} /&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>null kuchh render nahi karta.</li><li>Ternary do me se ek text chunta hai.</li><li>&amp;&amp; button sirf items hone par dikhata hai.</li></ul><h2>Expected output</h2><p>Empty, phir Items: 2 aur Buy button.</p><h2>Common mistakes</h2><ul><li>{count &amp;&amp; ...} likhna.</li><li>Nested ternary.</li><li>JSX ke andar if likhna.</li></ul><h2>Practical assignment</h2><p>Loading, error aur data teen states dikhayein.</p><h2>Interview questions</h2><ul><li>Ternary aur &amp;&amp; mein farq?</li><li>null kyun lautate hain?</li><li>0 wali problem?</li></ul>",
 "quiz": [
  {
   "q": "Kuchh na dikhane ko?",
   "o": [
    "return null",
    "return 0",
    "return \"null\""
   ],
   "a": 0,
   "e": "null."
  },
  {
   "q": "{0 && <p/>} kya dikhata hai?",
   "o": [
    "Kuchh nahi",
    "0",
    "p"
   ],
   "a": 1,
   "e": "0 render hota hai."
  },
  {
   "q": "Do options ke liye?",
   "o": [
    "for",
    "&& only",
    "Ternary"
   ],
   "a": 2,
   "e": "condition ? a : b."
  },
  {
   "q": "if kahan likhein?",
   "o": [
    "return se pehle",
    "JSX ke { } mein",
    "CSS mein"
   ],
   "a": 0,
   "e": "Statement hai."
  },
  {
   "q": "{false && x}?",
   "o": [
    "false likhta hai",
    "Kuchh nahi",
    "x"
   ],
   "a": 1,
   "e": "false render nahi hota."
  }
 ]
});
