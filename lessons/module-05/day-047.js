registerLesson(47, {
 "objectives": [
  "Single parent rule",
  "className aur camelCase",
  "Tags band karna"
 ],
 "html": "<h2>What is this concept?</h2><p>JSX ke syntax niyam.</p><h2>Why do we need it?</h2><p>Niyam todne par build error aata hai.</p><h2>Simple Hinglish explanation</h2><p>Ek hi root lautayein (ya Fragment). class ki jagah className, for ki jagah htmlFor. Har tag band karein. style object hota hai.</p><h2>Real-world example</h2><p>Grammar: galat ho to matlab nahi banta.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;label htmlFor=&quot;id&quot; className=&quot;x&quot; /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>export default function App() {\n  return (\n    &lt;&gt;\n      &lt;label htmlFor=&quot;email&quot; className=&quot;label&quot;&gt;Email&lt;/label&gt;\n      &lt;input id=&quot;email&quot; /&gt;\n      &lt;p style={{ fontSize: 14 }}&gt;Required&lt;/p&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>&lt;&gt; &lt;/&gt; Fragment root deta hai.</li><li>htmlFor label ko input se jodta hai.</li><li>input self-close hai.</li><li>style mein bahar wale { } JSX ke, andar wale object ke.</li></ul><h2>Expected output</h2><p>Email label, input aur chhota Required text.</p><h2>Common mistakes</h2><ul><li>class likhna.</li><li>&lt;br&gt; ko band na karna.</li><li>style ko string dena.</li></ul><h2>Practical assignment</h2><p>Ek HTML contact form ko JSX mein badlein.</p><h2>Interview questions</h2><ul><li>className kyun?</li><li>Fragment kya hai?</li><li>style kaise dete hain?</li></ul>",
 "quiz": [
  {
   "q": "CSS class attribute?",
   "o": [
    "className",
    "class-name",
    "cssClass"
   ],
   "a": 0,
   "e": "class reserved word hai."
  },
  {
   "q": "input sahi kaise?",
   "o": [
    "<input>",
    "<input />",
    "</input>"
   ],
   "a": 1,
   "e": "Self-closing."
  },
  {
   "q": "style ka type?",
   "o": [
    "String",
    "Array",
    "Object"
   ],
   "a": 2,
   "e": "camelCase object."
  },
  {
   "q": "label ke liye?",
   "o": [
    "htmlFor",
    "for",
    "labelFor"
   ],
   "a": 0,
   "e": "htmlFor."
  },
  {
   "q": "Do siblings lautane ko?",
   "o": [
    "Comma",
    "Fragment",
    "Do return"
   ],
   "a": 1,
   "e": "Ek root chahiye."
  }
 ]
});
