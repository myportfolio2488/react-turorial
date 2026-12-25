registerLesson(72, {
 "objectives": [
  "Context banana",
  "useContext se value padhna"
 ],
 "html": "<h2>What is this concept?</h2><p>useContext component ko kisi bhi gehrai par shared value padhne deta hai.</p><h2>Why do we need it?</h2><p>Props ko beech ke har component se guzarna nahi padta.</p><h2>Simple Hinglish explanation</h2><p>createContext se context banayein, value wala provider upar lagayein aur useContext se padhein. React 19 mein &lt;ThemeContext value={...}&gt; seedha provider hai. Value badalne par padhne wale components re-render hote hain.</p><h2>Real-world example</h2><p>Building ka PA system: har kamre tak message seedha.</p><h2>Syntax</h2><pre><code class='language-jsx'>const Ctx = createContext(default);\n&lt;Ctx value={v}&gt;...&lt;/Ctx&gt;\nconst v = useContext(Ctx);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { createContext, useContext, useState } from &quot;react&quot;;\n\nconst Theme = createContext(&quot;light&quot;);\n\nfunction Label() {\n  return &lt;p&gt;Theme: {useContext(Theme)}&lt;/p&gt;;\n}\nconst Panel = () =&gt; &lt;Label /&gt;;\n\nexport default function App() {\n  const [theme, setTheme] = useState(&quot;light&quot;);\n  return (\n    &lt;Theme value={theme}&gt;\n      &lt;button onClick={() =&gt; setTheme(t =&gt; (t === &quot;light&quot; ? &quot;dark&quot; : &quot;light&quot;))}&gt;Toggle&lt;/button&gt;\n      &lt;Panel /&gt;\n    &lt;/Theme&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>createContext context banata hai.</li><li>Theme value deta hai.</li><li>Panel kuchh pass nahi karta.</li><li>Label seedha value padhta hai.</li></ul><h2>Expected output</h2><p>Toggle par Theme: light aur dark badalta hai.</p><h2>Common mistakes</h2><ul><li>Provider ke bahar padhna.</li><li>Har value context mein daalna.</li><li>Har render naya object value dena.</li></ul><h2>Practical assignment</h2><p>Logged-in user name context se dikhayein.</p><h2>Interview questions</h2><ul><li>Context kya hai?</li><li>Default value kab milti hai?</li><li>Context ke nuksaan?</li></ul>",
 "quiz": [
  {
   "q": "Context kis problem ka hal?",
   "o": [
    "Prop drilling",
    "CSS",
    "Routing"
   ],
   "a": 0,
   "e": "Beech ke props bachte hain."
  },
  {
   "q": "Value padhne wala Hook?",
   "o": [
    "useRef",
    "useContext",
    "useMemo"
   ],
   "a": 1,
   "e": "useContext."
  },
  {
   "q": "Provider na ho to?",
   "o": [
    "Error",
    "null",
    "createContext ka default"
   ],
   "a": 2,
   "e": "Default."
  },
  {
   "q": "Value badle to consumers?",
   "o": [
    "Re-render",
    "Kuchh nahi",
    "Unmount"
   ],
   "a": 0,
   "e": "Update milta hai."
  },
  {
   "q": "Context banane ka function?",
   "o": [
    "useContext",
    "createContext",
    "newContext"
   ],
   "a": 1,
   "e": "createContext."
  }
 ]
});
