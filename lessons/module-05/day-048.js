registerLesson(48, {
 "objectives": [
  "Functional component likhna",
  "Export aur import karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Function jo JSX lautata hai.</p><h2>Why do we need it?</h2><p>UI ko naam wale tukdon mein baantta hai.</p><h2>Simple Hinglish explanation</h2><p>Naam capital se shuru karein. return ke saath ( ) multi-line JSX ke liye. Component ko tag ki tarah use karein, function ki tarah call na karein.</p><h2>Real-world example</h2><p>Stamp: ek baar banao, kai jagah lagao.</p><h2>Syntax</h2><pre><code class='language-jsx'>function Title() { return &lt;h1&gt;Hi&lt;/h1&gt;; }</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>function Header() {\n  return &lt;header&gt;&lt;h1&gt;My Shop&lt;/h1&gt;&lt;/header&gt;;\n}\nconst Footer = () =&gt; &lt;footer&gt;Thanks&lt;/footer&gt;;\n\nexport default function App() {\n  return (\n    &lt;&gt;\n      &lt;Header /&gt;\n      &lt;Footer /&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Header normal function component hai.</li><li>Footer arrow component hai.</li><li>App dono ko jodta hai.</li></ul><h2>Expected output</h2><p>My Shop heading aur neeche Thanks.</p><h2>Common mistakes</h2><ul><li>Chhota naam rakhna.</li><li>return bhoolna.</li><li>Ek component ke andar doosra define karna.</li></ul><h2>Practical assignment</h2><p>Navbar, Hero aur Footer components banayein.</p><h2>Interview questions</h2><ul><li>Functional component kya hai?</li><li>Default aur named export?</li><li>&lt;A /&gt; aur A() mein farq?</li></ul>",
 "quiz": [
  {
   "q": "Component ka naam?",
   "o": [
    "Capital",
    "lowercase",
    "_ se"
   ],
   "a": 0,
   "e": "Capital se."
  },
  {
   "q": "Component kya lautata hai?",
   "o": [
    "SQL",
    "JSX",
    "CSS file"
   ],
   "a": 1,
   "e": "UI."
  },
  {
   "q": "Use kaise karein?",
   "o": [
    "Header()",
    "{Header}",
    "<Header />"
   ],
   "a": 2,
   "e": "Tag syntax."
  },
  {
   "q": "Default export kitne per file?",
   "o": [
    "Ek",
    "Do",
    "Kai"
   ],
   "a": 0,
   "e": "Sirf ek."
  },
  {
   "q": "return bhoolne par { } arrow?",
   "o": [
    "Error hi aata hai",
    "Kuchh nahi dikhta",
    "Do baar dikhta"
   ],
   "a": 1,
   "e": "undefined render nahi hota."
  }
 ]
});
