registerLesson(75, {
 "objectives": [
  "Function ko stable rakhna",
  "memo ke saath use"
 ],
 "html": "<h2>What is this concept?</h2><p>useCallback function ka reference renders ke beech same rakhta hai.</p><h2>Why do we need it?</h2><p>memo wale child ko bewajah re-render se bachane ke liye.</p><h2>Simple Hinglish explanation</h2><p>useCallback(fn, deps) deps same hone par wahi function deta hai. Faayda tab jab child memo ho ya function kisi Hook ki dependency ho. Akele lagane se speed nahi badhti.</p><h2>Real-world example</h2><p>Courier ko har baar naya number dene ki jagah ek hi number.</p><h2>Syntax</h2><pre><code class='language-jsx'>const fn = useCallback(() =&gt; {}, [deps]);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { memo, useCallback, useState } from &quot;react&quot;;\n\nconst AddButton = memo(function AddButton({ onAdd }) {\n  return &lt;button onClick={onAdd}&gt;Add item&lt;/button&gt;;\n});\n\nexport default function App() {\n  const [items, setItems] = useState(0);\n  const [text, setText] = useState(&quot;&quot;);\n  const add = useCallback(() =&gt; setItems(i =&gt; i + 1), []);\n  return (\n    &lt;&gt;\n      &lt;input value={text} onChange={e =&gt; setText(e.target.value)} /&gt;\n      &lt;AddButton onAdd={add} /&gt;\n      &lt;p&gt;Items: {items}&lt;/p&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>memo same props par child skip karta hai.</li><li>add ka reference stable hai.</li><li>Updater ki wajah se deps khali.</li><li>Type karne par AddButton re-render nahi hota.</li></ul><h2>Expected output</h2><p>Add item se Items badhta hai.</p><h2>Common mistakes</h2><ul><li>memo ke bina fayde ki umeed.</li><li>Stale value ke saath [] dena.</li><li>Har function ko wrap karna.</li></ul><h2>Practical assignment</h2><p>AddButton mein console.log lagakar useCallback ke saath aur bina dekhein.</p><h2>Interview questions</h2><ul><li>useCallback aur useMemo mein farq?</li><li>memo kya karta hai?</li><li>Reference equality kya hai?</li></ul>",
 "quiz": [
  {
   "q": "useCallback kya yaad rakhta hai?",
   "o": [
    "Function",
    "DOM",
    "CSS"
   ],
   "a": 0,
   "e": "Function reference."
  },
  {
   "q": "Child skip karne wala?",
   "o": [
    "lazy",
    "memo",
    "use"
   ],
   "a": 1,
   "e": "memo."
  },
  {
   "q": "Updater se kya fayda?",
   "o": [
    "CSS",
    "Route",
    "State deps mein nahi chahiye"
   ],
   "a": 2,
   "e": "Latest value milti hai."
  },
  {
   "q": "Do {} === ?",
   "o": [
    "false",
    "true",
    "Error"
   ],
   "a": 0,
   "e": "Alag references."
  },
  {
   "q": "Har jagah lagayein?",
   "o": [
    "Haan",
    "Nahi, zarurat par",
    "Sirf forms"
   ],
   "a": 1,
   "e": "Cost bhi hai."
  }
 ]
});
