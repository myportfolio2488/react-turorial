registerLesson(64, {
 "objectives": [
  "Validation rules likhna",
  "Errors dikhana"
 ],
 "html": "<h2>What is this concept?</h2><p>React form validation state ke data ko jaanchna hai.</p><h2>Why do we need it?</h2><p>User ko sahi data dene mein madad.</p><h2>Simple Hinglish explanation</h2><p>Errors ko values se calculate karein. Submit ke baad ya touch hone par dikhayein. Server par bhi validation zaroori hai.</p><h2>Real-world example</h2><p>Exam form ki jaanch.</p><h2>Syntax</h2><pre><code class='language-jsx'>const error = !email.includes(&quot;@&quot;) ? &quot;Invalid&quot; : &quot;&quot;;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [email, setEmail] = useState(&quot;&quot;);\n  const [submitted, setSubmitted] = useState(false);\n  const error = /^\\S+@\\S+\\.\\S+$/.test(email) ? &quot;&quot; : &quot;Enter a valid email&quot;;\n  return (\n    &lt;form noValidate onSubmit={e =&gt; { e.preventDefault(); setSubmitted(true); }}&gt;\n      &lt;input type=&quot;email&quot; value={email} onChange={e =&gt; setEmail(e.target.value)} /&gt;\n      &lt;button&gt;Join&lt;/button&gt;\n      {submitted &amp;&amp; &lt;p role=&quot;alert&quot;&gt;{error || &quot;Joined&quot;}&lt;/p&gt;}\n    &lt;/form&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>error har render par calculate hota hai.</li><li>Regex basic email format jaanchta hai.</li><li>submitted ke baad hi message.</li><li>noValidate browser popup rokta hai.</li></ul><h2>Expected output</h2><p>Galat email par Enter a valid email, sahi par Joined.</p><h2>Common mistakes</h2><ul><li>Error ko alag state mein sync karna.</li><li>Pehle keystroke par error dikhana.</li><li>Sirf client validation.</li></ul><h2>Practical assignment</h2><p>Password aur confirm password ki jaanch jodein.</p><h2>Interview questions</h2><ul><li>Derived error kyun?</li><li>noValidate kya karta hai?</li><li>Form libraries kab?</li></ul>",
 "quiz": [
  {
   "q": "error ko kaise rakhein?",
   "o": [
    "Values se calculate",
    "Alag database",
    "CSS se"
   ],
   "a": 0,
   "e": "Derived."
  },
  {
   "q": "Browser popup band?",
   "o": [
    "noValidate",
    "disabled",
    "required"
   ],
   "a": 0,
   "e": "JSX mein noValidate."
  },
  {
   "q": "Error screen reader ko sunane ka role?",
   "o": [
    "button",
    "alert",
    "img"
   ],
   "a": 1,
   "e": "role=alert."
  },
  {
   "q": "Server validation?",
   "o": [
    "Zaroori nahi",
    "Optional hamesha",
    "Zaroori"
   ],
   "a": 2,
   "e": "Client bypass ho sakta hai."
  },
  {
   "q": "Regex ka method jo boolean de?",
   "o": [
    "test",
    "split",
    "join"
   ],
   "a": 0,
   "e": "regex.test()."
  }
 ]
});
