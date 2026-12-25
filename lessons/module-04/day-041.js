registerLesson(41, {
 "objectives": [
  "Imperative aur declarative ka farq",
  "Same kaam dono tarah samajhna",
  "React aur JavaScript ka rishta"
 ],
 "html": "<h2>What is this concept?</h2><p>React, JavaScript ka vikalp nahi; ye JavaScript mein likhi library hai.</p><h2>Why do we need it?</h2><p>Farq samajhne se pata chalta hai React kaunsa kaam aasaan karta hai.</p><h2>Simple Hinglish explanation</h2><p>Vanilla JavaScript mein aap element dhoondte aur badalte hain (imperative). React mein state badalte hain aur UI usi se banta hai (declarative). State Module 06 mein detail se aayegi.</p><h2>Real-world example</h2><p>Taxi mein har mod batana (imperative) banaam sirf manzil batana (declarative).</p><h2>Syntax</h2><pre><code class='language-jsx'>// Vanilla JS\nel.textContent = count;\n\n// React\n&lt;p&gt;{count}&lt;/p&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return (\n    &lt;button onClick={() =&gt; setCount(count + 1)}&gt;\n      Clicked {count}\n    &lt;/button&gt;\n  );\n}\n\n// Vanilla JS mein yahi kaam:\n// let count = 0;\n// btn.addEventListener(&quot;click&quot;, () =&gt; btn.textContent = &quot;Clicked &quot; + ++count);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (npm create vite@latest react-basics -- --template react)\n├── index.html\n├── package.json\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; phir npm install, npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>useState count yaad rakhta hai.</li><li>onClick click sunta hai.</li><li>setCount nayi value deta hai.</li><li>{count} UI mein value dikhata hai.</li></ul><h2>Expected output</h2><p>Button: Clicked 0. Har click par ginti badhti hai.</p><h2>Common mistakes</h2><ul><li>count = count + 1 seedha karna.</li><li>React mein querySelector se UI badalna.</li><li>JavaScript chhod kar React seekhna.</li></ul><h2>Practical assignment</h2><p>Is counter mein Reset button jodein.</p><h2>Interview questions</h2><ul><li>React aur JavaScript mein kya rishta hai?</li><li>Imperative aur declarative kya hain?</li><li>State kya hai?</li></ul>",
 "quiz": [
  {
   "q": "React kis language ki library hai?",
   "o": [
    "JavaScript",
    "Python",
    "Java"
   ],
   "a": 0,
   "e": "JavaScript library."
  },
  {
   "q": "State badalne ka sahi tareeka?",
   "o": [
    "count++",
    "setCount",
    "DOM likhna"
   ],
   "a": 1,
   "e": "Setter re-render karata hai."
  },
  {
   "q": "Vanilla DOM code ka style?",
   "o": [
    "Declarative",
    "Functional only",
    "Imperative"
   ],
   "a": 2,
   "e": "Har step likhte hain."
  },
  {
   "q": "useState kahan se aata hai?",
   "o": [
    "react",
    "react-css",
    "node"
   ],
   "a": 0,
   "e": "react package se."
  },
  {
   "q": "JSX mein value dikhane ka syntax?",
   "o": [
    "${count}",
    "{count}",
    "<<count>>"
   ],
   "a": 1,
   "e": "Curly braces."
  }
 ]
});
