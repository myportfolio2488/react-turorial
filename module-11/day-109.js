registerLesson(109, {
 "objectives": [
  "Variant wala Button banana",
  "Props aage bhejna"
 ],
 "html": "<h2>What is this concept?</h2><p>Reusable UI component ek consistent, configurable tukda hai.</p><h2>Why do we need it?</h2><p>Poore app mein ek jaisa look aur kam code.</p><h2>Simple Hinglish explanation</h2><p>variant, children aur ...props lein. Native button ke attributes aage bhejein taaki disabled aur onClick chalte rahein.</p><h2>Real-world example</h2><p>Ek uniform design, alag size.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;Button variant=&quot;danger&quot; onClick={fn}&gt;Delete&lt;/Button&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nconst styles = {\n  primary: { background: &quot;#1d4ed8&quot;, color: &quot;#fff&quot; },\n  danger: { background: &quot;#b91c1c&quot;, color: &quot;#fff&quot; }\n};\nfunction Button({ variant = &quot;primary&quot;, children, ...props }) {\n  return &lt;button type=&quot;button&quot; style={styles[variant]} {...props}&gt;{children}&lt;/button&gt;;\n}\n\nexport default function App() {\n  const [msg, setMsg] = useState(&quot;&quot;);\n  return (\n    &lt;&gt;\n      &lt;Button onClick={() =&gt; setMsg(&quot;Saved&quot;)}&gt;Save&lt;/Button&gt;\n      &lt;Button variant=&quot;danger&quot; onClick={() =&gt; setMsg(&quot;Deleted&quot;)}&gt;Delete&lt;/Button&gt;\n      &lt;p&gt;{msg}&lt;/p&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-ui/   (Vite React project)\n└── src/\n    ├── main.jsx\n    ├── index.css\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>styles variant map hai.</li><li>...props baaki attributes leta hai.</li><li>type=button galti se submit rokta hai.</li></ul><h2>Expected output</h2><p>Save par Saved, Delete par Deleted.</p><h2>Common mistakes</h2><ul><li>Har jagah alag button copy.</li><li>Props aage na bhejna.</li><li>div ko button banana.</li></ul><h2>Practical assignment</h2><p>size variant jodein.</p><h2>Interview questions</h2><ul><li>Composition vs props?</li><li>...props ka fayda?</li><li>Accessible component kya?</li></ul>",
 "quiz": [
  {
   "q": "Default variant kaise?",
   "o": [
    "Parameter default",
    "CSS only",
    "key"
   ],
   "a": 0,
   "e": "= primary."
  },
  {
   "q": "Baaki attributes?",
   "o": [
    "children",
    "{...props}",
    "ref only"
   ],
   "a": 1,
   "e": "Spread."
  },
  {
   "q": "Clickable element?",
   "o": [
    "div",
    "span",
    "button"
   ],
   "a": 2,
   "e": "Accessibility."
  },
  {
   "q": "Andar ka label?",
   "o": [
    "children",
    "label only",
    "text"
   ],
   "a": 0,
   "e": "children."
  },
  {
   "q": "type default form ke andar?",
   "o": [
    "button",
    "submit",
    "reset"
   ],
   "a": 1,
   "e": "Isliye type likha."
  }
 ]
});
