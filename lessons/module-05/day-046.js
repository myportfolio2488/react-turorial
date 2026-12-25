registerLesson(46, {
 "objectives": [
  "JSX pehchanna",
  "JavaScript values jodna"
 ],
 "html": "<h2>What is this concept?</h2><p>JSX JavaScript ke andar markup likhne ka syntax hai.</p><h2>Why do we need it?</h2><p>UI ka dhaancha aur logic saath padhne mein aata hai.</p><h2>Simple Hinglish explanation</h2><p>Build tool JSX ko JavaScript calls mein badalta hai. { } mein expression likhte hain.</p><h2>Real-world example</h2><p>Form letter jisme khali jagah par data bharta hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;h1&gt;{value}&lt;/h1&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>export default function App() {\n  const name = &quot;Asha&quot;;\n  return &lt;h1&gt;Hi {name.toUpperCase()}, {2 + 3}&lt;/h1&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>name variable data rakhta hai.</li><li>{name.toUpperCase()} expression chalata hai.</li><li>{2 + 3} ka result dikhta hai.</li></ul><h2>Expected output</h2><p>Hi ASHA, 5</p><h2>Common mistakes</h2><ul><li>{ } mein if statement likhna.</li><li>Object ko seedha render karna.</li><li>JSX ko HTML string samajhna.</li></ul><h2>Practical assignment</h2><p>Naam, city aur saal dikhane wala profile heading banayein.</p><h2>Interview questions</h2><ul><li>JSX kya hai?</li><li>Kya JSX zaroori hai?</li><li>{ } mein kya likh sakte hain?</li></ul>",
 "quiz": [
  {
   "q": "JSX kya hai?",
   "o": [
    "Syntax extension",
    "Database",
    "Server"
   ],
   "a": 0,
   "e": "JavaScript ka extension."
  },
  {
   "q": "Value daalne ka tareeka?",
   "o": [
    "${x}",
    "{x}",
    "[x]"
   ],
   "a": 1,
   "e": "Curly braces."
  },
  {
   "q": "{ } mein kya chalega?",
   "o": [
    "for statement",
    "if statement",
    "Expression"
   ],
   "a": 2,
   "e": "Value dene wala code."
  },
  {
   "q": "JSX browser mein seedha chalta hai?",
   "o": [
    "Nahi, compile hota hai",
    "Haan",
    "Sirf Chrome mein"
   ],
   "a": 0,
   "e": "Build tool badalta hai."
  },
  {
   "q": "{2*4} kya dikhata hai?",
   "o": [
    "2*4",
    "8",
    "{8}"
   ],
   "a": 1,
   "e": "Expression calculate hota hai."
  }
 ]
});
