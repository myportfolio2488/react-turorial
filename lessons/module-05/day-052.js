registerLesson(52, {
 "objectives": [
  "Props destructure karna",
  "Defaults dena"
 ],
 "html": "<h2>What is this concept?</h2><p>Props ko parameter mein hi alag variables mein nikaalna.</p><h2>Why do we need it?</h2><p>Code chhota aur saaf hota hai.</p><h2>Simple Hinglish explanation</h2><p>({ name, role = &quot;User&quot; }) likhein. Default tab lagta hai jab prop na ho ya undefined ho.</p><h2>Real-world example</h2><p>Parcel khol kar cheezein alag rakhna.</p><h2>Syntax</h2><pre><code class='language-jsx'>function C({ a, b = 1 }) {}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>function User({ name, role = &quot;Student&quot; }) {\n  return &lt;p&gt;{name}: {role}&lt;/p&gt;;\n}\n\nexport default function App() {\n  return (\n    &lt;&gt;\n      &lt;User name=&quot;Asha&quot; /&gt;\n      &lt;User name=&quot;Ravi&quot; role=&quot;Mentor&quot; /&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>{ name, role } props se values nikalta hai.</li><li>Asha ka role default se.</li><li>Ravi ka apna role.</li></ul><h2>Expected output</h2><p>Asha: Student aur Ravi: Mentor</p><h2>Common mistakes</h2><ul><li>{ } bhoolna.</li><li>null par default ki umeed.</li><li>Naam ka mismatch.</li></ul><h2>Practical assignment</h2><p>Alert component: type default &quot;info&quot; aur message.</p><h2>Interview questions</h2><ul><li>Destructuring ke fayde?</li><li>Default kab lagta hai?</li><li>...rest ka use?</li></ul>",
 "quiz": [
  {
   "q": "Sahi syntax?",
   "o": [
    "function C({ a })",
    "function C[a]",
    "function C(<a>)"
   ],
   "a": 0,
   "e": "Object destructuring."
  },
  {
   "q": "Prop na mile aur default ho?",
   "o": [
    "Error",
    "Default",
    "null"
   ],
   "a": 1,
   "e": "Default lagta hai."
  },
  {
   "q": "role={null} par default?",
   "o": [
    "Lagega",
    "Error",
    "Nahi lagega"
   ],
   "a": 2,
   "e": "Sirf undefined."
  },
  {
   "q": "Baaki props lene ko?",
   "o": [
    "...rest",
    "&rest",
    "*rest"
   ],
   "a": 0,
   "e": "Rest syntax."
  },
  {
   "q": "Destructuring kya badalta hai?",
   "o": [
    "Parent ka data",
    "Sirf padhne ka tareeka",
    "UI type"
   ],
   "a": 1,
   "e": "Behaviour same."
  }
 ]
});
