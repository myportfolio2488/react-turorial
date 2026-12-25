registerLesson(56, {
 "objectives": [
  "State ki zarurat samajhna",
  "Normal variable se farq"
 ],
 "html": "<h2>What is this concept?</h2><p>State component ki yaaddasht hai jo renders ke beech bachi rehti hai.</p><h2>Why do we need it?</h2><p>Normal variable badalne se screen update nahi hoti.</p><h2>Simple Hinglish explanation</h2><p>State set karne par React component ko dobara render karta hai aur nayi value deta hai. Har component instance ki apni state hoti hai.</p><h2>Real-world example</h2><p>Cricket scoreboard: score badla to board badla.</p><h2>Syntax</h2><pre><code class='language-jsx'>const [value, setValue] = useState(initial);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [liked, setLiked] = useState(false);\n  return &lt;button onClick={() =&gt; setLiked(true)}&gt;{liked ? &quot;Liked&quot; : &quot;Like&quot;}&lt;/button&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>liked state false se shuru.</li><li>Click par setLiked(true).</li><li>Re-render par text badalta hai.</li></ul><h2>Expected output</h2><p>Like button click par Liked ban jaata hai.</p><h2>Common mistakes</h2><ul><li>Normal let se UI badalne ki umeed.</li><li>State ko seedha assign karna.</li><li>Har cheez ko state banana.</li></ul><h2>Practical assignment</h2><p>Bulb On/Off dikhane wala component banayein.</p><h2>Interview questions</h2><ul><li>State kya hai?</li><li>Re-render kab hota hai?</li><li>Local state ka matlab?</li></ul>",
 "quiz": [
  {
   "q": "State kya hai?",
   "o": [
    "Component ki memory",
    "CSS file",
    "Server"
   ],
   "a": 0,
   "e": "Renders ke beech value."
  },
  {
   "q": "State set karne par?",
   "o": [
    "Page reload",
    "Re-render",
    "Kuchh nahi"
   ],
   "a": 1,
   "e": "React dobara render karta hai."
  },
  {
   "q": "Normal variable badalne par UI?",
   "o": [
    "Update hoti hai",
    "Reload hoti hai",
    "Update nahi hoti"
   ],
   "a": 2,
   "e": "React ko pata nahi chalta."
  },
  {
   "q": "Do instances ki state?",
   "o": [
    "Alag",
    "Same",
    "Global"
   ],
   "a": 0,
   "e": "Har ek ki apni."
  },
  {
   "q": "Initial value kahan dete hain?",
   "o": [
    "CSS mein",
    "useState( ) mein",
    "return mein"
   ],
   "a": 1,
   "e": "Argument."
  }
 ]
});
