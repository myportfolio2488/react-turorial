registerLesson(68, {
 "objectives": [
  "useEffect ka maksad samajhna",
  "Bahar ke system se sync karna"
 ],
 "html": "<h2>What is this concept?</h2><p>useEffect component ko React ke bahar ki cheezon se sync karta hai.</p><h2>Why do we need it?</h2><p>Page title, timers, connections aur data fetching ke liye.</p><h2>Simple Hinglish explanation</h2><p>Effect render ke baad chalta hai. Jo kaam click se hota hai wo event handler mein rakhein, aur calculate hone wali value render mein. Effect ki zarurat tabhi jab bahar ka system ho.</p><h2>Real-world example</h2><p>Ghar ka thermostat: setting badli to AC ko khabar.</p><h2>Syntax</h2><pre><code class='language-jsx'>useEffect(() =&gt; {\n  // sync\n}, [deps]);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useEffect, useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [count, setCount] = useState(0);\n  useEffect(() =&gt; {\n    document.title = `Clicks: ${count}`;\n  }, [count]);\n  return &lt;button onClick={() =&gt; setCount(count + 1)}&gt;{count}&lt;/button&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Effect document.title badalta hai, jo React ke bahar hai.</li><li>[count] badalne par dobara chalta hai.</li><li>Button count badhata hai.</li></ul><h2>Expected output</h2><p>Button aur tab title dono mein ginti.</p><h2>Common mistakes</h2><ul><li>Har derived value ke liye Effect.</li><li>Effect mein bina condition state set karke loop.</li><li>Dependencies bhoolna.</li></ul><h2>Practical assignment</h2><p>Input ke text ko tab title banayein.</p><h2>Interview questions</h2><ul><li>useEffect kab chalta hai?</li><li>Event handler aur Effect mein farq?</li><li>StrictMode mein dobara kyun chalta hai?</li></ul>",
 "quiz": [
  {
   "q": "Effect kab chalta hai?",
   "o": [
    "Render ke baad",
    "Import se pehle",
    "Sirf unmount par"
   ],
   "a": 0,
   "e": "Commit ke baad."
  },
  {
   "q": "Total = price*qty kahan?",
   "o": [
    "useEffect",
    "Render mein",
    "localStorage"
   ],
   "a": 1,
   "e": "Derived value."
  },
  {
   "q": "document.title badalna?",
   "o": [
    "CSS",
    "Props",
    "Effect ka achha example"
   ],
   "a": 2,
   "e": "Bahar ka system."
  },
  {
   "q": "Effect mein bina deps state set?",
   "o": [
    "Loop ho sakta hai",
    "Kuchh nahi",
    "Tez hota hai"
   ],
   "a": 0,
   "e": "Har render par chalta hai."
  },
  {
   "q": "Buy click ka order bhejna?",
   "o": [
    "useEffect",
    "Event handler",
    "Render"
   ],
   "a": 1,
   "e": "User action."
  }
 ]
});
