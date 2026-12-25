registerLesson(51, {
 "objectives": [
  "Props bhejna aur padhna",
  "Alag types dena"
 ],
 "html": "<h2>What is this concept?</h2><p>Props parent se child ko diya gaya data hai.</p><h2>Why do we need it?</h2><p>Component ko dynamic banata hai.</p><h2>Simple Hinglish explanation</h2><p>Props ek object mein aate hain aur read-only hote hain. String quotes mein, baaki values { } mein.</p><h2>Real-world example</h2><p>Function ke arguments jaisa.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;User name=&quot;Asha&quot; age={24} /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>function User(props) {\n  return &lt;p&gt;{props.name} is {props.age}&lt;/p&gt;;\n}\n\nexport default function App() {\n  return &lt;User name=&quot;Asha&quot; age={24} /&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>App name aur age bhejta hai.</li><li>User ko props object milta hai.</li><li>props.name se value padhi.</li></ul><h2>Expected output</h2><p>Asha is 24</p><h2>Common mistakes</h2><ul><li>Props badalne ki koshish.</li><li>Number ko quotes mein dena.</li><li>Spelling alag likhna.</li></ul><h2>Practical assignment</h2><p>ProductCard ko title, price aur inStock bhejein.</p><h2>Interview questions</h2><ul><li>Props kya hain?</li><li>Read-only kyun?</li><li>Child parent ko data kaise de?</li></ul>",
 "quiz": [
  {
   "q": "Props ki disha?",
   "o": [
    "Parent se child",
    "Child se parent",
    "Random"
   ],
   "a": 0,
   "e": "Neeche ki taraf."
  },
  {
   "q": "Number kaise bhejein?",
   "o": [
    "a=\"5\"",
    "a={5}",
    "a=5"
   ],
   "a": 1,
   "e": "Braces."
  },
  {
   "q": "Child props badal sakta hai?",
   "o": [
    "Haan",
    "Kabhi kabhi",
    "Nahi"
   ],
   "a": 2,
   "e": "Read-only."
  },
  {
   "q": "props ka type?",
   "o": [
    "Object",
    "String",
    "Array"
   ],
   "a": 0,
   "e": "Object."
  },
  {
   "q": "<X ok /> mein ok?",
   "o": [
    "false",
    "true",
    "undefined"
   ],
   "a": 1,
   "e": "Sirf naam ka matlab true."
  }
 ]
});
