registerLesson(61, {
 "objectives": [
  "onClick aur onChange use karna",
  "Input ki value padhna"
 ],
 "html": "<h2>What is this concept?</h2><p>onClick click par, onChange input badalne par chalta hai.</p><h2>Why do we need it?</h2><p>Search, forms aur filters ke liye.</p><h2>Simple Hinglish explanation</h2><p>onChange mein e.target.value se text aur checkbox mein e.target.checked se boolean milta hai. React mein onChange har keystroke par chalta hai.</p><h2>Real-world example</h2><p>Typing ke saath live preview.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;input onChange={e =&gt; setText(e.target.value)} /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [text, setText] = useState(&quot;&quot;);\n  return (\n    &lt;&gt;\n      &lt;input value={text} onChange={e =&gt; setText(e.target.value)} /&gt;\n      &lt;button onClick={() =&gt; setText(&quot;&quot;)}&gt;Clear&lt;/button&gt;\n      &lt;p&gt;{text.length} characters&lt;/p&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>value input ko state se jodta hai.</li><li>onChange state update karta hai.</li><li>onClick input khali karta hai.</li><li>length live ginti deta hai.</li></ul><h2>Expected output</h2><p>Type karne par ginti badhti hai; Clear par 0.</p><h2>Common mistakes</h2><ul><li>value dena par onChange na dena.</li><li>checkbox mein value padhna.</li><li>e ko bhool jaana.</li></ul><h2>Practical assignment</h2><p>Checkbox se terms accept hone par hi button enable karein.</p><h2>Interview questions</h2><ul><li>onChange kab chalta hai?</li><li>e.target kya hai?</li><li>checkbox ki value kaise?</li></ul>",
 "quiz": [
  {
   "q": "Input text kahan milta hai?",
   "o": [
    "e.target.value",
    "e.value",
    "this.text"
   ],
   "a": 0,
   "e": "target.value."
  },
  {
   "q": "Checkbox state?",
   "o": [
    "value",
    "checked",
    "selected"
   ],
   "a": 1,
   "e": "e.target.checked."
  },
  {
   "q": "React onChange kab?",
   "o": [
    "Sirf blur par",
    "Submit par",
    "Har badlav par"
   ],
   "a": 2,
   "e": "Keystroke par bhi."
  },
  {
   "q": "value hai, onChange nahi?",
   "o": [
    "Input likha nahi ja sakega",
    "Kuchh nahi",
    "Submit hoga"
   ],
   "a": 0,
   "e": "Read-only jaisa."
  },
  {
   "q": "Click ka prop?",
   "o": [
    "onPress",
    "onClick",
    "onTap"
   ],
   "a": 1,
   "e": "onClick."
  }
 ]
});
