registerLesson(50, {
 "objectives": [
  "Component ke andar component use karna",
  "Component tree samajhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Parent component child ko render karta hai.</p><h2>Why do we need it?</h2><p>Bada UI hisson mein bant jaata hai.</p><h2>Simple Hinglish explanation</h2><p>Components ko alag define karein aur parent mein tag ki tarah likhein. Isse tree banta hai.</p><h2>Real-world example</h2><p>Ghar, uske kamre, kamron mein furniture.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Parent&gt;&lt;Child /&gt;&lt;/Parent&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>const Avatar = () =&gt; &lt;span&gt;[A]&lt;/span&gt;;\nconst Profile = () =&gt; &lt;div&gt;&lt;Avatar /&gt; Asha&lt;/div&gt;;\n\nexport default function App() {\n  return &lt;section&gt;&lt;Profile /&gt;&lt;/section&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Avatar sabse andar hai.</li><li>Profile Avatar use karta hai.</li><li>App Profile render karta hai.</li></ul><h2>Expected output</h2><p>[A] Asha</p><h2>Common mistakes</h2><ul><li>Child ko parent ke andar define karna.</li><li>Bahut gehri nesting.</li><li>Import bhoolna.</li></ul><h2>Practical assignment</h2><p>PostCard mein Author aur Actions components jodein.</p><h2>Interview questions</h2><ul><li>Component tree kya hai?</li><li>Parent aur child?</li><li>Andar define kyun na karein?</li></ul>",
 "quiz": [
  {
   "q": "Jo render karta hai?",
   "o": [
    "Parent",
    "Child",
    "Prop"
   ],
   "a": 0,
   "e": "Parent."
  },
  {
   "q": "Upar ke code mein Avatar ka parent?",
   "o": [
    "App",
    "Profile",
    "section"
   ],
   "a": 1,
   "e": "Profile use karta hai."
  },
  {
   "q": "Child define kahan karein?",
   "o": [
    "Parent ke andar",
    "return mein",
    "Top level par"
   ],
   "a": 2,
   "e": "Warna har render par naya."
  },
  {
   "q": "Structure ko kya kehte hain?",
   "o": [
    "Component tree",
    "Stack trace",
    "Schema"
   ],
   "a": 0,
   "e": "Tree."
  },
  {
   "q": "Doosri file ka child?",
   "o": [
    "Seedha chalega",
    "import karna hoga",
    "Copy karna hoga"
   ],
   "a": 1,
   "e": "Export/import."
  }
 ]
});
