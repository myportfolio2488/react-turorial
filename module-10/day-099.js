registerLesson(99, {
 "objectives": [
  "Prop drilling pehchanna",
  "Composition se kam karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Prop drilling mein data beech ke components se sirf aage bhejne ke liye guzarta hai.</p><h2>Why do we need it?</h2><p>Zyada drilling se code badalna mushkil hota hai.</p><h2>Simple Hinglish explanation</h2><p>Do-teen level theek hain. Hal: children composition, state neeche rakhna, ya Context.</p><h2>Real-world example</h2><p>Message teen logon se hokar chauthe tak pahunchana.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Layout&gt;&lt;Profile user={user} /&gt;&lt;/Layout&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>function Layout({ children }) {\n  return &lt;section&gt;&lt;h1&gt;Dashboard&lt;/h1&gt;{children}&lt;/section&gt;;\n}\nfunction Profile({ user }) {\n  return &lt;p&gt;Hello {user}&lt;/p&gt;;\n}\n\nexport default function App() {\n  const user = &quot;Asha&quot;;\n  return (\n    &lt;Layout&gt;\n      &lt;Profile user={user} /&gt;\n    &lt;/Layout&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-state/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Layout ko user ka pata nahi.</li><li>children slot content dikhata hai.</li><li>App seedha Profile ko data deta hai.</li></ul><h2>Expected output</h2><p>Dashboard aur Hello Asha.</p><h2>Common mistakes</h2><ul><li>Har prop passing ko problem maanna.</li><li>Turant Redux lagana.</li><li>Poora object bewajah bhejna.</li></ul><h2>Practical assignment</h2><p>Teen level drilling wala code composition se badlein.</p><h2>Interview questions</h2><ul><li>Prop drilling kya hai?</li><li>Composition kaise madad karta hai?</li><li>Context kab?</li></ul>",
 "quiz": [
  {
   "q": "Drilling kya hai?",
   "o": [
    "Beech se props guzaarna",
    "API call",
    "CSS nesting"
   ],
   "a": 0,
   "e": "Unused forwarding."
  },
  {
   "q": "Bina Context ka hal?",
   "o": [
    "eval",
    "Composition",
    "var"
   ],
   "a": 1,
   "e": "children."
  },
  {
   "q": "Ek level prop?",
   "o": [
    "Galat",
    "Error",
    "Bilkul theek"
   ],
   "a": 2,
   "e": "Normal React."
  },
  {
   "q": "Layout mein content kahan?",
   "o": [
    "children",
    "props.url",
    "state"
   ],
   "a": 0,
   "e": "Slot."
  },
  {
   "q": "Drilling ka nuksaan?",
   "o": [
    "App band",
    "Refactor mushkil",
    "CSS toot-ta"
   ],
   "a": 1,
   "e": "Kai files badalni padti hain."
  }
 ]
});
