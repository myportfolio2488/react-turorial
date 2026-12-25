registerLesson(55, {
 "objectives": [
  "map se list dikhana",
  "Stable key dena",
  "Fragment use karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Array ko map se elements mein badalte hain; key pehchaan hai.</p><h2>Why do we need it?</h2><p>Products, todos aur tables ke liye.</p><h2>Simple Hinglish explanation</h2><p>key siblings mein unique aur stable ho, aam taur par data ki id. Ek item se kai elements ho to &lt;Fragment key&gt; use karein; short &lt;&gt; key nahi leta.</p><h2>Real-world example</h2><p>Roll number se student pehchanna.</p><h2>Syntax</h2><pre><code class='language-jsx'>{list.map(x =&gt; &lt;li key={x.id}&gt;{x.name}&lt;/li&gt;)}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { Fragment } from &quot;react&quot;;\n\nconst terms = [\n  { id: 1, word: &quot;JSX&quot;, meaning: &quot;Syntax&quot; },\n  { id: 2, word: &quot;Prop&quot;, meaning: &quot;Input&quot; }\n];\n\nexport default function App() {\n  return (\n    &lt;dl&gt;\n      {terms.map(t =&gt; (\n        &lt;Fragment key={t.id}&gt;\n          &lt;dt&gt;{t.word}&lt;/dt&gt;\n          &lt;dd&gt;{t.meaning}&lt;/dd&gt;\n        &lt;/Fragment&gt;\n      ))}\n    &lt;/dl&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Fragment import kiya.</li><li>map har term se dt aur dd banata hai.</li><li>key Fragment par lagi.</li></ul><h2>Expected output</h2><p>JSX: Syntax aur Prop: Input ki list.</p><h2>Common mistakes</h2><ul><li>key bhoolna.</li><li>Math.random() key.</li><li>map mein return bhoolna.</li></ul><h2>Practical assignment</h2><p>Todo list banayein, khali hone par message dikhayein.</p><h2>Interview questions</h2><ul><li>key kyun?</li><li>Index key kab problem?</li><li>Fragment ka fayda?</li></ul>",
 "quiz": [
  {
   "q": "Best key?",
   "o": [
    "Data ki id",
    "Math.random()",
    "Date.now()"
   ],
   "a": 0,
   "e": "Stable."
  },
  {
   "q": "key kahan lagti hai?",
   "o": [
    "Andar ke child par",
    "map se lautne wale bahar element par",
    "ul par"
   ],
   "a": 1,
   "e": "Outermost."
  },
  {
   "q": "Short <> mein key?",
   "o": [
    "Haan",
    "Sirf string",
    "Nahi"
   ],
   "a": 2,
   "e": "Fragment likhein."
  },
  {
   "q": "Index key kab risky?",
   "o": [
    "List reorder ho",
    "Static list",
    "Ek item"
   ],
   "a": 0,
   "e": "Pehchaan badalti hai."
  },
  {
   "q": "Child ko key prop milta hai?",
   "o": [
    "Haan",
    "Nahi",
    "Kabhi"
   ],
   "a": 1,
   "e": "React ke liye hai."
  }
 ]
});
