registerLesson(60, {
 "objectives": [
  "Event handler likhna",
  "Argument pass karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Event handler wo function hai jo user ke action par chalta hai.</p><h2>Why do we need it?</h2><p>Interaction isi se hoti hai.</p><h2>Simple Hinglish explanation</h2><p>React mein camelCase naam aur function reference dete hain. Argument dena ho to arrow function mein lapetein.</p><h2>Real-world example</h2><p>Ghanti bajne par kaun darwaza kholega ye tay karna.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;button onClick={handleClick} /&gt;\n&lt;button onClick={() =&gt; remove(id)} /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [msg, setMsg] = useState(&quot;None&quot;);\n  const pick = item =&gt; setMsg(item);\n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; pick(&quot;Tea&quot;)}&gt;Tea&lt;/button&gt;\n      &lt;button onClick={() =&gt; pick(&quot;Coffee&quot;)}&gt;Coffee&lt;/button&gt;\n      &lt;p&gt;{msg}&lt;/p&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>pick handler hai.</li><li>Arrow function argument deta hai.</li><li>msg choice dikhata hai.</li></ul><h2>Expected output</h2><p>Tea dabane par Tea, Coffee par Coffee.</p><h2>Common mistakes</h2><ul><li>onClick={pick(&quot;Tea&quot;)} likhna.</li><li>Chhote akshar mein onclick.</li><li>Handler mein state na set karke DOM badalna.</li></ul><h2>Practical assignment</h2><p>Teen color buttons se chuna hua color dikhayein.</p><h2>Interview questions</h2><ul><li>React event naam kaise?</li><li>Argument kaise dein?</li><li>Synthetic event kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Sahi prop?",
   "o": [
    "onClick",
    "onclick",
    "on-click"
   ],
   "a": 0,
   "e": "camelCase."
  },
  {
   "q": "Argument wala handler?",
   "o": [
    "{f(1)}",
    "{() => f(1)}",
    "\"f(1)\""
   ],
   "a": 1,
   "e": "Arrow function."
  },
  {
   "q": "{f} aur {f()} mein f() kab chalta hai?",
   "o": [
    "Click par",
    "Kabhi nahi",
    "Render ke waqt"
   ],
   "a": 2,
   "e": "Turant call."
  },
  {
   "q": "Handler kahan define?",
   "o": [
    "Component ke andar",
    "CSS mein",
    "HTML file mein"
   ],
   "a": 0,
   "e": "State tak pahunch."
  },
  {
   "q": "Handler ko kya milta hai?",
   "o": [
    "Props",
    "Event object",
    "State"
   ],
   "a": 1,
   "e": "e argument."
  }
 ]
});
