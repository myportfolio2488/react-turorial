registerLesson(63, {
 "objectives": [
  "Controlled input banana",
  "Kai fields ek state se"
 ],
 "html": "<h2>What is this concept?</h2><p>Controlled component mein input ki value React state se aati hai.</p><h2>Why do we need it?</h2><p>Value par poora control: validation aur formatting aasaan.</p><h2>Simple Hinglish explanation</h2><p>value aur onChange saath dein. Kai fields ke liye object state aur name attribute use karein. File input controlled nahi hota.</p><h2>Real-world example</h2><p>Remote se chalne wala TV: jo state kahe wahi dikhe.</p><h2>Syntax</h2><pre><code class='language-jsx'>setForm(f =&gt; ({ ...f, [name]: value }));</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [form, setForm] = useState({ city: &quot;&quot;, code: &quot;&quot; });\n  function change(e) {\n    const { name, value } = e.target;\n    setForm(f =&gt; ({ ...f, [name]: name === &quot;code&quot; ? value.toUpperCase() : value }));\n  }\n  return (\n    &lt;&gt;\n      &lt;input name=&quot;city&quot; value={form.city} onChange={change} /&gt;\n      &lt;input name=&quot;code&quot; value={form.code} onChange={change} /&gt;\n      &lt;p&gt;{form.city} {form.code}&lt;/p&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>form object dono values rakhta hai.</li><li>[name] dynamic key hai.</li><li>code apne aap capital hota hai.</li></ul><h2>Expected output</h2><p>city mein pune aur code mein ab likhne par: pune AB</p><h2>Common mistakes</h2><ul><li>value ko undefined se shuru karna.</li><li>name attribute bhoolna.</li><li>Spread bhool kar fields kho dena.</li></ul><h2>Practical assignment</h2><p>Signup form ke chaar fields ek state se banayein.</p><h2>Interview questions</h2><ul><li>Controlled aur uncontrolled mein farq?</li><li>[name] kya hai?</li><li>Uncontrolled input ki value kaise?</li></ul>",
 "quiz": [
  {
   "q": "Controlled input ki value?",
   "o": [
    "State se",
    "DOM se",
    "CSS se"
   ],
   "a": 0,
   "e": "Single source."
  },
  {
   "q": "Dynamic key syntax?",
   "o": [
    "{name: v}",
    "{[name]: v}",
    "{(name): v}"
   ],
   "a": 1,
   "e": "Computed property."
  },
  {
   "q": "Kaunsa hamesha uncontrolled?",
   "o": [
    "text",
    "email",
    "file"
   ],
   "a": 2,
   "e": "File value set nahi hoti."
  },
  {
   "q": "Text ki initial value?",
   "o": [
    "Khali string",
    "undefined",
    "null"
   ],
   "a": 0,
   "e": "Controlled se shuru."
  },
  {
   "q": "Uncontrolled value padhne ko?",
   "o": [
    "useState",
    "ref",
    "props"
   ],
   "a": 1,
   "e": "useRef."
  }
 ]
});
