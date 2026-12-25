registerLesson(39, {
 "objectives": [
  "React ka matlab samajhna",
  "Component aur declarative UI pehchanna",
  "Pehla component padhna"
 ],
 "html": "<h2>What is this concept?</h2><p>React UI banane ki JavaScript library hai. UI ko chhote reusable components mein baanta jaata hai.</p><h2>Why do we need it?</h2><p>Bade interfaces mein har DOM badlav haath se karna mushkil hota hai.</p><h2>Simple Hinglish explanation</h2><p>Aap batate hain ki data ke hisaab se UI kaisa dikhe; DOM update React karta hai. Component ek function hai jo JSX lautata hai.</p><h2>Real-world example</h2><p>LEGO blocks: ek block baar-baar lagakar badi cheez banti hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>function Name() {\n  return &lt;h1&gt;Hello&lt;/h1&gt;;\n}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>function Welcome() {\n  return &lt;h2&gt;Welcome to React&lt;/h2&gt;;\n}\n\nexport default function App() {\n  return (\n    &lt;main&gt;\n      &lt;Welcome /&gt;\n      &lt;Welcome /&gt;\n    &lt;/main&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (npm create vite@latest react-basics -- --template react)\n├── index.html\n├── package.json\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; phir npm install, npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Welcome ek component hai.</li><li>return JSX lautata hai.</li><li>&lt;Welcome /&gt; use dikhata hai, do baar.</li><li>export default App ko main.jsx ke liye deta hai.</li></ul><h2>Expected output</h2><p>Welcome to React heading do baar.</p><h2>Common mistakes</h2><ul><li>Component ka naam chhote akshar se rakhna.</li><li>React ko poora framework samajhna.</li><li>Do sibling elements bina wrapper ke lautana.</li></ul><h2>Practical assignment</h2><p>Header, Content aur Footer components banakar App mein jodein.</p><h2>Interview questions</h2><ul><li>React kya hai?</li><li>Component kya hai?</li><li>Declarative UI ka matlab?</li></ul>",
 "quiz": [
  {
   "q": "React kya hai?",
   "o": [
    "UI library",
    "Database",
    "Server"
   ],
   "a": 0,
   "e": "Ye interface banata hai."
  },
  {
   "q": "Component basically kya hai?",
   "o": [
    "CSS file",
    "Function jo UI lautata hai",
    "API"
   ],
   "a": 1,
   "e": "JSX return karta hai."
  },
  {
   "q": "Component ka naam?",
   "o": [
    "Chhote akshar se",
    "Number se",
    "Capital akshar se"
   ],
   "a": 2,
   "e": "Warna HTML tag maana jaata hai."
  },
  {
   "q": "Declarative ka matlab?",
   "o": [
    "UI kaisa ho ye batana",
    "Har DOM step likhna",
    "CSS likhna"
   ],
   "a": 0,
   "e": "Kaise update ho, React sambhalta hai."
  },
  {
   "q": "Component dobara use ho sakta hai?",
   "o": [
    "Nahi",
    "Haan",
    "Sirf ek baar"
   ],
   "a": 1,
   "e": "Reusability iska fayda hai."
  }
 ]
});
