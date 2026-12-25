registerLesson(76, {
 "objectives": [
  "Apna Hook banana",
  "Logic share karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Custom Hook use se shuru hone wala function hai jo doosre Hooks use karta hai.</p><h2>Why do we need it?</h2><p>Ek jaisa stateful logic kai components mein dohrana nahi padta.</p><h2>Simple Hinglish explanation</h2><p>Logic nikaal kar useSomething banayein aur value lautayein. Har call ki state alag hoti hai; logic share hota hai, state nahi.</p><h2>Real-world example</h2><p>Recipe share hoti hai, har ghar ka khana alag.</p><h2>Syntax</h2><pre><code class='language-jsx'>function useToggle() {\n  return [on, toggle];\n}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nfunction useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  const toggle = () =&gt; setOn(v =&gt; !v);\n  return [on, toggle];\n}\n\nfunction Switch({ label }) {\n  const [on, toggle] = useToggle();\n  return &lt;button onClick={toggle}&gt;{label}: {on ? &quot;On&quot; : &quot;Off&quot;}&lt;/button&gt;;\n}\n\nexport default function App() {\n  return &lt;&gt;&lt;Switch label=&quot;Wifi&quot; /&gt;&lt;Switch label=&quot;Sound&quot; /&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>useToggle state aur action deta hai.</li><li>Switch use karta hai.</li><li>Dono switches ki state alag.</li></ul><h2>Expected output</h2><p>Wifi dabane par sirf Wifi On.</p><h2>Common mistakes</h2><ul><li>use prefix na lagana.</li><li>State shared samajhna.</li><li>Har chhoti cheez ka Hook.</li></ul><h2>Practical assignment</h2><p>useLocalStorage Hook banayein, JSON aur error handling ke saath.</p><h2>Interview questions</h2><ul><li>Custom Hook kya hai?</li><li>HOC se farq?</li><li>State share hoti hai?</li></ul>",
 "quiz": [
  {
   "q": "Naam kaise?",
   "o": [
    "useX",
    "hookX",
    "X_hook"
   ],
   "a": 0,
   "e": "use prefix."
  },
  {
   "q": "Do calls ki state?",
   "o": [
    "Shared",
    "Alag",
    "Global"
   ],
   "a": 1,
   "e": "Har call apni."
  },
  {
   "q": "Custom Hook kya share karta hai?",
   "o": [
    "DOM",
    "CSS",
    "Logic"
   ],
   "a": 2,
   "e": "Stateful logic."
  },
  {
   "q": "Andar doosre Hooks?",
   "o": [
    "Use kar sakte hain",
    "Mana hai",
    "Sirf ek"
   ],
   "a": 0,
   "e": "Allowed."
  },
  {
   "q": "Kya JSX lautana zaroori?",
   "o": [
    "Haan",
    "Nahi",
    "Hamesha"
   ],
   "a": 1,
   "e": "Koi bhi value."
  }
 ]
});
