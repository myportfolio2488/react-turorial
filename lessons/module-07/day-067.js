registerLesson(67, {
 "objectives": [
  "Do niyam yaad rakhna",
  "Galti pehchanna"
 ],
 "html": "<h2>What is this concept?</h2><p>Rules of Hooks batate hain Hooks kahan aur kaise call hon.</p><h2>Why do we need it?</h2><p>React har render par Hooks ko unke order se pehchanta hai.</p><h2>Simple Hinglish explanation</h2><p>Hooks sirf top level par call karein, if, loop ya event handler ke andar nahi. Sirf React component ya custom Hook se call karein. Condition chahiye to use Hook ke andar ya JSX mein rakhein.</p><h2>Real-world example</h2><p>Roll call: order badla to attendance galat lag jaayegi.</p><h2>Syntax</h2><pre><code class='language-jsx'>// Galat\nif (ok) { useState(0); }\n// Sahi\nconst [n, setN] = useState(0);\nif (ok) { /* n use karein */ }</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [show, setShow] = useState(false);\n  const [count, setCount] = useState(0);\n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; setShow(!show)}&gt;Toggle&lt;/button&gt;\n      {show &amp;&amp; &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Count {count}&lt;/button&gt;}\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Dono Hooks top par hain.</li><li>Condition sirf JSX mein hai.</li><li>Button chhupne par bhi count bachta hai.</li></ul><h2>Expected output</h2><p>Toggle se Count button dikhta aur chhupta hai; ginti yaad rehti hai.</p><h2>Common mistakes</h2><ul><li>Early return ke baad Hook.</li><li>Loop mein useState.</li><li>Click handler mein Hook.</li></ul><h2>Practical assignment</h2><p>eslint-plugin-react-hooks ki warnings padhein aur ek galat example theek karein.</p><h2>Interview questions</h2><ul><li>Do rules kya hain?</li><li>Order kyun zaroori?</li><li>Linter kaise madad karta hai?</li></ul>",
 "quiz": [
  {
   "q": "Hook kahan call karein?",
   "o": [
    "Top level",
    "if mein",
    "for mein"
   ],
   "a": 0,
   "e": "Order stable rahe."
  },
  {
   "q": "Event handler ke andar useState?",
   "o": [
    "Sahi",
    "Galat",
    "Zaroori"
   ],
   "a": 1,
   "e": "Niyam todta hai."
  },
  {
   "q": "React Hooks ko kaise pehchanta hai?",
   "o": [
    "Variable naam",
    "File naam",
    "Call order"
   ],
   "a": 2,
   "e": "Order se."
  },
  {
   "q": "Condition wala UI kahan?",
   "o": [
    "JSX mein",
    "Hook se pehle return",
    "CSS only"
   ],
   "a": 0,
   "e": "Hooks ke baad."
  },
  {
   "q": "Custom Hook dusra Hook call kare?",
   "o": [
    "Nahi",
    "Haan",
    "Sirf useState"
   ],
   "a": 1,
   "e": "Allowed hai."
  }
 ]
});
