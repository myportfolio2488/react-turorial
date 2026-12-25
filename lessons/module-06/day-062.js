registerLesson(62, {
 "objectives": [
  "onSubmit handle karna",
  "preventDefault"
 ],
 "html": "<h2>What is this concept?</h2><p>onSubmit form submit hone par chalta hai.</p><h2>Why do we need it?</h2><p>Enter aur button dono ek jagah sambhalte hain.</p><h2>Simple Hinglish explanation</h2><p>Handler form par lagayein, e.preventDefault() se reload rokein, phir data use karein.</p><h2>Real-world example</h2><p>Form counter par jama karna.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;form onSubmit={handleSubmit}&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [name, setName] = useState(&quot;&quot;);\n  const [sent, setSent] = useState(&quot;&quot;);\n  function handleSubmit(e) {\n    e.preventDefault();\n    if (!name.trim()) return;\n    setSent(name.trim());\n    setName(&quot;&quot;);\n  }\n  return (\n    &lt;form onSubmit={handleSubmit}&gt;\n      &lt;input value={name} onChange={e =&gt; setName(e.target.value)} /&gt;\n      &lt;button&gt;Send&lt;/button&gt;\n      &lt;p&gt;{sent}&lt;/p&gt;\n    &lt;/form&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>preventDefault reload rokta hai.</li><li>Khali naam par return.</li><li>sent dikhata aur input khali karta hai.</li></ul><h2>Expected output</h2><p>Naam likh kar Send ya Enter: naam neeche, input khali.</p><h2>Common mistakes</h2><ul><li>preventDefault bhoolna.</li><li>Sirf button ke onClick par bharosa.</li><li>Khali data bhejna.</li></ul><h2>Practical assignment</h2><p>Todo add form banayein jo list mein item jode.</p><h2>Interview questions</h2><ul><li>onSubmit kyun behtar?</li><li>preventDefault kya karta hai?</li><li>Form reset kaise?</li></ul>",
 "quiz": [
  {
   "q": "onSubmit kis par lagta hai?",
   "o": [
    "form",
    "input",
    "p"
   ],
   "a": 0,
   "e": "Form element."
  },
  {
   "q": "Reload rokna?",
   "o": [
    "stop()",
    "e.preventDefault()",
    "return true"
   ],
   "a": 1,
   "e": "Default rukta hai."
  },
  {
   "q": "Form mein button ka default type?",
   "o": [
    "button",
    "reset",
    "submit"
   ],
   "a": 2,
   "e": "Submit karta hai."
  },
  {
   "q": "Enter dabane par?",
   "o": [
    "Submit hota hai",
    "Kuchh nahi",
    "Clear hota hai"
   ],
   "a": 0,
   "e": "Native behaviour."
  },
  {
   "q": "Input khali karne ka tareeka?",
   "o": [
    "DOM reload",
    "setName(\"\")",
    "name = \"\""
   ],
   "a": 1,
   "e": "State badlein."
  }
 ]
});
