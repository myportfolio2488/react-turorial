registerLesson(100, {
 "objectives": [
  "Context provider banana",
  "Custom Hook se padhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Context API tree mein data bina har level prop diye pahunchati hai.</p><h2>Why do we need it?</h2><p>Theme, language aur current user jaise data ke liye.</p><h2>Simple Hinglish explanation</h2><p>createContext, provider component aur custom Hook banayein. Context khud state manager nahi; value useState se aati hai.</p><h2>Real-world example</h2><p>Society notice board sabko dikhta hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Ctx value={value}&gt;{children}&lt;/Ctx&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { createContext, useContext, useState } from &quot;react&quot;;\n\nconst Auth = createContext(null);\n\nfunction AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n  return &lt;Auth value={{ user, setUser }}&gt;{children}&lt;/Auth&gt;;\n}\nfunction useAuth() {\n  const value = useContext(Auth);\n  if (!value) throw new Error(&quot;AuthProvider missing&quot;);\n  return value;\n}\nfunction Bar() {\n  const { user, setUser } = useAuth();\n  return &lt;button onClick={() =&gt; setUser(user ? null : &quot;Asha&quot;)}&gt;{user ? &quot;Logout &quot; + user : &quot;Demo login&quot;}&lt;/button&gt;;\n}\n\nexport default function App() {\n  return &lt;AuthProvider&gt;&lt;Bar /&gt;&lt;/AuthProvider&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-state/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>AuthProvider state rakhta hai.</li><li>useAuth missing provider pakadta hai.</li><li>Bar seedha value padhta hai.</li><li>Ye UI demo hai, asli auth nahi.</li></ul><h2>Expected output</h2><p>Demo login se Logout Asha.</p><h2>Common mistakes</h2><ul><li>Sab data ek context mein.</li><li>Provider bhoolna.</li><li>Frontend login ko security maanna.</li></ul><h2>Practical assignment</h2><p>Language context banayein (Hindi/English).</p><h2>Interview questions</h2><ul><li>Context aur state mein farq?</li><li>Re-render kab?</li><li>Contexts kaise baantein?</li></ul>",
 "quiz": [
  {
   "q": "Context ka kaam?",
   "o": [
    "Data pahunchana",
    "Server chalana",
    "Build karna"
   ],
   "a": 0,
   "e": "Tree mein share."
  },
  {
   "q": "State kahan se?",
   "o": [
    "CSS",
    "useState ya useReducer",
    "HTML"
   ],
   "a": 1,
   "e": "Context sirf transport."
  },
  {
   "q": "Value badle to?",
   "o": [
    "Sab app restart",
    "Kuchh nahi",
    "Consumers re-render"
   ],
   "a": 2,
   "e": "Padhne wale."
  },
  {
   "q": "Custom Hook ka fayda?",
   "o": [
    "Saaf access aur check",
    "Tez internet",
    "SEO"
   ],
   "a": 0,
   "e": "Ek jagah."
  },
  {
   "q": "Theme ke liye theek?",
   "o": [
    "Nahi",
    "Haan",
    "Sirf Redux"
   ],
   "a": 1,
   "e": "Common use."
  }
 ]
});
