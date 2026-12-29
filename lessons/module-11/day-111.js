registerLesson(111, {
 "objectives": [
  "FormData se form padhna",
  "Field errors dikhana"
 ],
 "html": "<h2>What is this concept?</h2><p>Form user se structured data leta hai.</p><h2>Why do we need it?</h2><p>Signup, checkout aur contact har app mein.</p><h2>Simple Hinglish explanation</h2><p>FormData se name wale fields ek saath milte hain. Errors object se har field ke paas message dikhayein. Server par dobara validate karein.</p><h2>Real-world example</h2><p>Admission form.</p><h2>Syntax</h2><pre><code class='language-jsx'>const data = Object.fromEntries(new FormData(form));</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [errors, setErrors] = useState({});\n  const [done, setDone] = useState(&quot;&quot;);\n  function submit(e) {\n    e.preventDefault();\n    const data = Object.fromEntries(new FormData(e.target));\n    const next = {};\n    if (data.name.trim().length &lt; 2) next.name = &quot;Name is too short&quot;;\n    if (!data.city) next.city = &quot;Choose a city&quot;;\n    setErrors(next);\n    setDone(Object.keys(next).length ? &quot;&quot; : `Saved ${data.name}`);\n  }\n  return (\n    &lt;form onSubmit={submit} noValidate&gt;\n      &lt;label&gt;Name &lt;input name=&quot;name&quot; /&gt;&lt;/label&gt; &lt;span role=&quot;alert&quot;&gt;{errors.name}&lt;/span&gt;\n      &lt;label&gt;City &lt;select name=&quot;city&quot;&gt;&lt;option value=&quot;&quot;&gt;Select&lt;/option&gt;&lt;option&gt;Pune&lt;/option&gt;&lt;/select&gt;&lt;/label&gt; &lt;span role=&quot;alert&quot;&gt;{errors.city}&lt;/span&gt;\n      &lt;button&gt;Save&lt;/button&gt;\n      &lt;p&gt;{done}&lt;/p&gt;\n    &lt;/form&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-ui/   (Vite React project)\n└── src/\n    ├── main.jsx\n    ├── index.css\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>FormData inputs padhta hai.</li><li>name attribute key banta hai.</li><li>next object errors ikattha karta hai.</li><li>Sab theek ho to success.</li></ul><h2>Expected output</h2><p>Khali submit par do errors; sahi data par Saved aur naam.</p><h2>Common mistakes</h2><ul><li>name attribute bhoolna.</li><li>Label na dena.</li><li>Sirf ek common error.</li></ul><h2>Practical assignment</h2><p>Terms checkbox ki validation jodein.</p><h2>Interview questions</h2><ul><li>Controlled vs FormData?</li><li>Schema validation kya hai?</li><li>Accessible errors kaise?</li></ul>",
 "quiz": [
  {
   "q": "FormData ki key?",
   "o": [
    "name",
    "id",
    "class"
   ],
   "a": 0,
   "e": "name."
  },
  {
   "q": "Object banane wala?",
   "o": [
    "Object.values",
    "Object.fromEntries",
    "JSON.parse"
   ],
   "a": 1,
   "e": "Entries se."
  },
  {
   "q": "Field error kahan?",
   "o": [
    "Console",
    "Alert only",
    "Field ke paas"
   ],
   "a": 2,
   "e": "User ko dikhe."
  },
  {
   "q": "Label ka fayda?",
   "o": [
    "Accessibility",
    "Speed",
    "Security"
   ],
   "a": 0,
   "e": "Screen reader."
  },
  {
   "q": "Server validation?",
   "o": [
    "Optional",
    "Zaroori",
    "Galat"
   ],
   "a": 1,
   "e": "Zaroori."
  }
 ]
});
