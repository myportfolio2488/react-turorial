registerLesson(42, {
 "objectives": [
  "Teeno ko compare karna",
  "Library aur framework ka farq",
  "Project ke hisaab se chunna"
 ],
 "html": "<h2>What is this concept?</h2><p>React UI library hai, Angular poora framework hai aur Vue progressive framework hai.</p><h2>Why do we need it?</h2><p>Team aur project ke hisaab se faisla lena padta hai.</p><h2>Simple Hinglish explanation</h2><p>React JSX use karta hai aur routing jaise kaam ke liye alag packages ya framework leta hai. Angular TypeScript ke saath bahut kuchh built-in deta hai. Vue templates deta hai aur dheere-dheere apnaya ja sakta hai. Koi ek sabke liye best nahi.</p><h2>Real-world example</h2><p>React apni marzi ka kitchen setup, Angular ready modular kitchen, Vue beech ka raasta.</p><h2>Syntax</h2><pre><code class='language-jsx'>// React\n&lt;p&gt;{name}&lt;/p&gt;\n// Vue template\n&lt;p&gt;{{ name }}&lt;/p&gt;\n// Angular template\n&lt;p&gt;{{ name }}&lt;/p&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>const tools = [\n  { name: &quot;React&quot;, type: &quot;Library&quot; },\n  { name: &quot;Angular&quot;, type: &quot;Framework&quot; },\n  { name: &quot;Vue&quot;, type: &quot;Progressive framework&quot; }\n];\n\nexport default function App() {\n  return (\n    &lt;table&gt;\n      &lt;tbody&gt;\n        {tools.map(t =&gt; (\n          &lt;tr key={t.name}&gt;&lt;th&gt;{t.name}&lt;/th&gt;&lt;td&gt;{t.type}&lt;/td&gt;&lt;/tr&gt;\n        ))}\n      &lt;/tbody&gt;\n    &lt;/table&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (npm create vite@latest react-basics -- --template react)\n├── index.html\n├── package.json\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; phir npm install, npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>tools array comparison data hai.</li><li>map har tool ki row banata hai.</li><li>key name se di gayi hai.</li><li>th naam aur td type dikhata hai.</li></ul><h2>Expected output</h2><p>Teen rows ki table: React Library, Angular Framework, Vue Progressive framework.</p><h2>Common mistakes</h2><ul><li>Popularity ko hi quality maanna.</li><li>Teeno ek saath seekhna.</li><li>React ko Angular jaisa all-in-one samajhna.</li></ul><h2>Practical assignment</h2><p>Table mein syntax style ka column jodein.</p><h2>Interview questions</h2><ul><li>Library aur framework mein kya farq hai?</li><li>Angular kab chunenge?</li><li>Vue progressive kyun kehlata hai?</li></ul>",
 "quiz": [
  {
   "q": "Poora framework kaunsa?",
   "o": [
    "Angular",
    "React",
    "JSX"
   ],
   "a": 0,
   "e": "Built-in features bahut hain."
  },
  {
   "q": "React ka UI syntax?",
   "o": [
    "Sirf XML file",
    "JSX",
    "SQL"
   ],
   "a": 1,
   "e": "JavaScript mein markup."
  },
  {
   "q": "Angular ki mukhya language?",
   "o": [
    "PHP",
    "Ruby",
    "TypeScript"
   ],
   "a": 2,
   "e": "TypeScript based."
  },
  {
   "q": "Vue kaisa hai?",
   "o": [
    "Progressive framework",
    "Database",
    "CSS library"
   ],
   "a": 0,
   "e": "Dheere apna sakte hain."
  },
  {
   "q": "Best framework?",
   "o": [
    "Hamesha React",
    "Zarurat par nirbhar",
    "Hamesha Angular"
   ],
   "a": 1,
   "e": "Project dekh kar chunein."
  }
 ]
});
