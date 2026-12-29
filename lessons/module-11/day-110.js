registerLesson(110, {
 "objectives": [
  "Modal, tabs aur accordion banana",
  "Accessibility ka dhyan"
 ],
 "html": "<h2>What is this concept?</h2><p>Ye content ko zarurat par dikhane wale patterns hain.</p><h2>Why do we need it?</h2><p>Kam jagah mein zyada content.</p><h2>Simple Hinglish explanation</h2><p>Tabs ke liye active state, accordion ke liye native details, modal ke liye native dialog jisme focus aur Escape browser sambhalta hai.</p><h2>Real-world example</h2><p>File folder ke tabs.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;dialog ref={ref}&gt;...&lt;/dialog&gt;\nref.current.showModal();</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useRef, useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [tab, setTab] = useState(&quot;Info&quot;);\n  const ref = useRef(null);\n  return (\n    &lt;&gt;\n      {[&quot;Info&quot;, &quot;Price&quot;].map(t =&gt; &lt;button key={t} aria-pressed={tab === t} onClick={() =&gt; setTab(t)}&gt;{t}&lt;/button&gt;)}\n      &lt;p&gt;{tab === &quot;Info&quot; ? &quot;Blue pen&quot; : &quot;Rs 10&quot;}&lt;/p&gt;\n      &lt;details&gt;&lt;summary&gt;Delivery&lt;/summary&gt;&lt;p&gt;2 to 4 days&lt;/p&gt;&lt;/details&gt;\n      &lt;button onClick={() =&gt; ref.current.showModal()}&gt;Open modal&lt;/button&gt;\n      &lt;dialog ref={ref}&gt;\n        &lt;p&gt;Order confirmed&lt;/p&gt;\n        &lt;button onClick={() =&gt; ref.current.close()}&gt;Close&lt;/button&gt;\n      &lt;/dialog&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-ui/   (Vite React project)\n└── src/\n    ├── main.jsx\n    ├── index.css\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>tab state content chunta hai.</li><li>aria-pressed active batata hai.</li><li>details accordion ka kaam karta hai.</li><li>showModal dialog kholta hai.</li></ul><h2>Expected output</h2><p>Price tab par Rs 10; Delivery khulti hai; modal khul kar band hota hai.</p><h2>Common mistakes</h2><ul><li>div se modal aur focus bhoolna.</li><li>Close button na dena.</li><li>Sirf color se active batana.</li></ul><h2>Practical assignment</h2><p>FAQ accordion teen sawaalon ke saath banayein.</p><h2>Interview questions</h2><ul><li>Modal accessibility?</li><li>show vs showModal?</li><li>Tabs ka ARIA pattern?</li></ul>",
 "quiz": [
  {
   "q": "Native modal element?",
   "o": [
    "dialog",
    "modal",
    "popup"
   ],
   "a": 0,
   "e": "dialog."
  },
  {
   "q": "Background block karne wala?",
   "o": [
    "show",
    "showModal",
    "open()"
   ],
   "a": 1,
   "e": "Modal mode."
  },
  {
   "q": "Native accordion?",
   "o": [
    "tabs",
    "menu",
    "details"
   ],
   "a": 2,
   "e": "details/summary."
  },
  {
   "q": "Active tab kahan?",
   "o": [
    "State",
    "CSS file",
    "Cookie"
   ],
   "a": 0,
   "e": "useState."
  },
  {
   "q": "Modal keyboard se band?",
   "o": [
    "Kabhi nahi",
    "Escape se",
    "F5 se"
   ],
   "a": 1,
   "e": "Native dialog."
  }
 ]
});
