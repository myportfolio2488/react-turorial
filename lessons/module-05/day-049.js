registerLesson(49, {
 "objectives": [
  "Ek component kai baar use karna",
  "Alag data dena"
 ],
 "html": "<h2>What is this concept?</h2><p>Reusability matlab ek component ko kai jagah use karna.</p><h2>Why do we need it?</h2><p>Code dohrana band hota hai.</p><h2>Simple Hinglish explanation</h2><p>Jo cheez badalti hai use prop banayein, jo same hai use component mein rakhein.</p><h2>Real-world example</h2><p>Cookie cutter: shape ek, cookies kai.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Button label=&quot;Save&quot; /&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>function Button({ label }) {\n  return &lt;button className=&quot;btn&quot;&gt;{label}&lt;/button&gt;;\n}\n\nexport default function App() {\n  return (\n    &lt;&gt;\n      &lt;Button label=&quot;Save&quot; /&gt;\n      &lt;Button label=&quot;Cancel&quot; /&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Button label prop leta hai.</li><li>className dono mein same.</li><li>Har use alag text deta hai.</li></ul><h2>Expected output</h2><p>Save aur Cancel buttons.</p><h2>Common mistakes</h2><ul><li>Har variation ke liye naya component.</li><li>Text hardcode karna.</li><li>Bahut zyada props bharna.</li></ul><h2>Practical assignment</h2><p>Reusable Badge banayein jo text aur color le.</p><h2>Interview questions</h2><ul><li>Reusability ka fayda?</li><li>Kab naya component banayein?</li><li>DRY kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Reuse mein badalta data kaise dein?",
   "o": [
    "Props",
    "CSS",
    "Git"
   ],
   "a": 0,
   "e": "Props."
  },
  {
   "q": "Button do baar use?",
   "o": [
    "Error",
    "Do buttons",
    "Ek button"
   ],
   "a": 1,
   "e": "Har tag ek instance."
  },
  {
   "q": "DRY ka matlab?",
   "o": [
    "Data Run Yearly",
    "Do React Yourself",
    "Don't Repeat Yourself"
   ],
   "a": 2,
   "e": "Dohrao mat."
  },
  {
   "q": "Common style kahan?",
   "o": [
    "Component ke andar",
    "Har use par copy",
    "Database"
   ],
   "a": 0,
   "e": "Ek jagah."
  },
  {
   "q": "Har instance ka data?",
   "o": [
    "Hamesha same",
    "Alag ho sakta hai",
    "Global"
   ],
   "a": 1,
   "e": "Props alag."
  }
 ]
});
