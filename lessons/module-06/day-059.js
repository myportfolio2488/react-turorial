registerLesson(59, {
 "objectives": [
  "State aur props ka farq",
  "Kab kya use karein"
 ],
 "html": "<h2>What is this concept?</h2><p>Props bahar se milte hain; state component khud sambhalta hai.</p><h2>Why do we need it?</h2><p>Data kahan rahe ye tay karna design ka aadhaar hai.</p><h2>Simple Hinglish explanation</h2><p>Props read-only hain. State setter se badalti hai. Parent apni state child ko prop bana kar de sakta hai. Jo calculate ho sakta hai use state mein na rakhein.</p><h2>Real-world example</h2><p>Props school se mila ID card, state aapki diary.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Child value={parentState} /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nfunction Total({ price, qty }) {\n  return &lt;p&gt;Total: {price * qty}&lt;/p&gt;;\n}\n\nexport default function App() {\n  const [qty, setQty] = useState(1);\n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; setQty(qty + 1)}&gt;More&lt;/button&gt;\n      &lt;Total price={50} qty={qty} /&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>qty App ki state hai.</li><li>Total ko price aur qty props milte hain.</li><li>Total calculate hota hai, state nahi.</li></ul><h2>Expected output</h2><p>Total: 50, More ke baad Total: 100</p><h2>Common mistakes</h2><ul><li>Prop ko badalna.</li><li>Prop ko bewajah state mein copy karna.</li><li>Derived value ko state banana.</li></ul><h2>Practical assignment</h2><p>Temperature state ko Display child mein Celsius aur Fahrenheit dikhayein.</p><h2>Interview questions</h2><ul><li>State aur props mein farq?</li><li>Derived data kya hai?</li><li>Kya prop badalne par re-render hota hai?</li></ul>",
 "quiz": [
  {
   "q": "Read-only kaun?",
   "o": [
    "Props",
    "State",
    "Dono nahi"
   ],
   "a": 0,
   "e": "Child badal nahi sakta."
  },
  {
   "q": "State kaun sambhalta hai?",
   "o": [
    "Child ka child",
    "Jo component use banata hai",
    "Browser"
   ],
   "a": 1,
   "e": "Owner."
  },
  {
   "q": "price*qty kahan rakhein?",
   "o": [
    "Nayi state",
    "localStorage",
    "Render mein calculate"
   ],
   "a": 2,
   "e": "Derived value."
  },
  {
   "q": "Parent state child ko kaise?",
   "o": [
    "Props se",
    "CSS se",
    "URL se"
   ],
   "a": 0,
   "e": "Prop banakar."
  },
  {
   "q": "Parent state badle to child?",
   "o": [
    "Purana rehta",
    "Naye props se render",
    "Delete hota"
   ],
   "a": 1,
   "e": "Re-render."
  }
 ]
});
