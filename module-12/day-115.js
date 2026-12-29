registerLesson(115, {
 "objectives": [
  "Position aur type se state",
  "key se reset"
 ],
 "html": "<h2>What is this concept?</h2><p>Reconciliation mein React decide karta hai kaunsa component bacha rahe aur kaunsa naya bane.</p><h2>Why do we need it?</h2><p>State ka galti se bachna ya reset hona samajh aata hai.</p><h2>Simple Hinglish explanation</h2><p>Same jagah aur same type ho to state bachti hai. key badalne par React naya instance banata hai aur state reset hoti hai.</p><h2>Real-world example</h2><p>Seat wahi, par naya ticket to naya yaatri.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Form key={userId} /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nfunction Draft() {\n  const [text, setText] = useState(&quot;&quot;);\n  return &lt;input value={text} onChange={e =&gt; setText(e.target.value)} placeholder=&quot;Message&quot; /&gt;;\n}\n\nexport default function App() {\n  const [user, setUser] = useState(&quot;Asha&quot;);\n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; setUser(user === &quot;Asha&quot; ? &quot;Ravi&quot; : &quot;Asha&quot;)}&gt;Chat: {user}&lt;/button&gt;\n      &lt;Draft key={user} /&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-advanced/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Draft apni text state rakhta hai.</li><li>key user se juda hai.</li><li>User badalte hi naya Draft.</li></ul><h2>Expected output</h2><p>Message likh kar chat badlein: input khali.</p><h2>Common mistakes</h2><ul><li>Random key dena.</li><li>Component ko doosre ke andar define karna.</li><li>Index key se state mix hona.</li></ul><h2>Practical assignment</h2><p>key hata kar farq dekhein.</p><h2>Interview questions</h2><ul><li>State kab bachti hai?</li><li>key se reset kyun?</li><li>Diffing kya hai?</li></ul>",
 "quiz": [
  {
   "q": "State reset karne ka tareeka?",
   "o": [
    "key badlein",
    "CSS badlein",
    "reload hi"
   ],
   "a": 0,
   "e": "Naya instance."
  },
  {
   "q": "Same type, same position?",
   "o": [
    "State reset",
    "State bachti hai",
    "Error"
   ],
   "a": 1,
   "e": "Preserve."
  },
  {
   "q": "Type div se section ho to andar ki state?",
   "o": [
    "Bachti hai",
    "Global banti hai",
    "Reset"
   ],
   "a": 2,
   "e": "Naya subtree."
  },
  {
   "q": "Har render random key?",
   "o": [
    "Baar-baar remount",
    "Tez",
    "Koi asar nahi"
   ],
   "a": 0,
   "e": "State khoti hai."
  },
  {
   "q": "key kahan unique?",
   "o": [
    "Poori app",
    "Siblings mein",
    "Kahin nahi"
   ],
   "a": 1,
   "e": "Siblings."
  }
 ]
});
