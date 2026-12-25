registerLesson(53, {
 "objectives": [
  "children prop use karna",
  "Wrapper component banana"
 ],
 "html": "<h2>What is this concept?</h2><p>children wo content hai jo opening aur closing tag ke beech likha jaata hai.</p><h2>Why do we need it?</h2><p>Card, Modal, Layout jaise wrappers banane ke liye.</p><h2>Simple Hinglish explanation</h2><p>React us content ko props.children mein deta hai; component tay karta hai kahan dikhana hai.</p><h2>Real-world example</h2><p>Gift box: box same, andar kuchh bhi.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Card&gt;{content}&lt;/Card&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>function Card({ title, children }) {\n  return &lt;div className=&quot;card&quot;&gt;&lt;h2&gt;{title}&lt;/h2&gt;{children}&lt;/div&gt;;\n}\n\nexport default function App() {\n  return (\n    &lt;Card title=&quot;Offer&quot;&gt;\n      &lt;p&gt;50% off&lt;/p&gt;\n    &lt;/Card&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Card title aur children leta hai.</li><li>{children} andar ka content dikhata hai.</li><li>App p tag andar bhejta hai.</li></ul><h2>Expected output</h2><p>Offer heading aur neeche 50% off.</p><h2>Common mistakes</h2><ul><li>{children} likhna bhoolna.</li><li>Self-closing tag se content ki umeed.</li><li>child aur children mein spelling galti.</li></ul><h2>Practical assignment</h2><p>Layout component banayein: header, children, footer.</p><h2>Interview questions</h2><ul><li>children kya hai?</li><li>Composition kya hai?</li><li>Kab use karein?</li></ul>",
 "quiz": [
  {
   "q": "Beech ka content kahan milta hai?",
   "o": [
    "children",
    "content",
    "inner"
   ],
   "a": 0,
   "e": "props.children."
  },
  {
   "q": "Dikhane ke liye?",
   "o": [
    "<children />",
    "{children}",
    "children()"
   ],
   "a": 1,
   "e": "Expression."
  },
  {
   "q": "<Card /> mein children?",
   "o": [
    "null string",
    "Khali div",
    "undefined"
   ],
   "a": 2,
   "e": "Kuchh nahi diya."
  },
  {
   "q": "Kiske liye achha?",
   "o": [
    "Wrappers",
    "Database",
    "Routing only"
   ],
   "a": 0,
   "e": "Card, Modal."
  },
  {
   "q": "children mein kya ho sakta hai?",
   "o": [
    "Sirf text",
    "Text ya elements",
    "Sirf number"
   ],
   "a": 1,
   "e": "Renderable kuchh bhi."
  }
 ]
});
