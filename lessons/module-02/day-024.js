registerLesson(24, {
 "objectives": [
  "Submit par input jaanchna",
  "Saaf error messages dikhana",
  "HTML validation aur JavaScript ko saath use karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Form validation matlab data bhejne se pehle jaanchna ki wo sahi aur poora hai.</p><h2>Why do we need it?</h2><p>Galat data jaldi pakda jaata hai aur user ko turant pata chalta hai kya theek karna hai.</p><h2>Simple Hinglish explanation</h2><p>Submit event par preventDefault karein, values trim karein, rules jaanchein aur field ke paas message dikhayein. Frontend validation suvidha hai; security ke liye backend par bhi jaanch zaroori hai.</p><h2>Real-world example</h2><p>Bank ka form: khali khaana ho to clerk wapas karke batata hai kahan bharna hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>form.addEventListener(&quot;submit&quot;, e =&gt; {\n  e.preventDefault();\n  const value = input.value.trim();\n  if (!value) error.textContent = &quot;Required&quot;;\n});</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;&lt;meta charset=&quot;UTF-8&quot;&gt;&lt;title&gt;Practice&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n&lt;form id=&quot;form&quot; novalidate&gt;\n  &lt;input id=&quot;email&quot; type=&quot;email&quot; placeholder=&quot;Email&quot;&gt;\n  &lt;input id=&quot;pass&quot; type=&quot;password&quot; placeholder=&quot;Password&quot;&gt;\n  &lt;button&gt;Register&lt;/button&gt;\n  &lt;p id=&quot;msg&quot; role=&quot;alert&quot;&gt;&lt;/p&gt;\n&lt;/form&gt;\n&lt;script&gt;\n  const form = document.getElementById(&quot;form&quot;);\n  const email = document.getElementById(&quot;email&quot;);\n  const pass = document.getElementById(&quot;pass&quot;);\n  form.addEventListener(&quot;submit&quot;, e =&gt; {\n    e.preventDefault();\n    let error = &quot;&quot;;\n    if (!email.value.trim() || !email.validity.valid) error = &quot;Enter a valid email&quot;;\n    else if (pass.value.length &lt; 8) error = &quot;Password needs 8 characters&quot;;\n    document.getElementById(&quot;msg&quot;).textContent = error || &quot;Registered&quot;;\n  });\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-24/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>novalidate browser ke popup band karta hai taaki apne message dikhein.</li><li>validity.valid email ka format jaanchta hai.</li><li>length password ki lambai deta hai.</li><li>role=&quot;alert&quot; screen reader ko message sunata hai.</li></ul><h2>Expected output</h2><p>Galat email par: Enter a valid email. Chhota password: Password needs 8 characters. Sab sahi: Registered.</p><h2>Common mistakes</h2><ul><li>preventDefault bhoolna.</li><li>Sirf spaces ko valid maan lena.</li><li>Sirf frontend validation par bharosa karna.</li></ul><h2>Practical assignment</h2><p>Confirm password field jodein aur dono match na hone par error dikhayein.</p><h2>Interview questions</h2><ul><li>Client aur server validation mein kya farq hai?</li><li>required attribute kya karta hai?</li><li>trim kyun karte hain?</li></ul><h2>Project: JavaScript Calculator</h2><h3 class='h6 fw-bold mt-3'>Requirements and features</h3><p>Do numbers par +, −, ×, ÷; divide by zero aur khali input par message.</p><h3 class='h6 fw-bold mt-3'>Folder structure</h3><p>calculator/index.html</p><h3 class='h6 fw-bold mt-3'>Setup</h3><p>Install: koi package nahi. VS Code mein folder kholein aur index.html browser mein chalayein, ya python -m http.server.</p><h3 class='h6 fw-bold mt-3'>How it works</h3><p>ops object har operator ko ek function se jodta hai, isliye eval ki zarurat nahi. Number() input ko number banata hai.</p><h3 class='h6 fw-bold mt-3'>Expected output and testing</h3><p>8 aur 2 par ÷ se 4. 5 ÷ 0 par Cannot divide by zero. Khali input par Enter both numbers.</p><h3 class='h6 fw-bold mt-3'>Deployment</h3><p>GitHub repo mein push karein aur Settings &gt; Pages se branch chunein.</p><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;&lt;meta charset=&quot;UTF-8&quot;&gt;&lt;title&gt;Practice&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n&lt;input id=&quot;a&quot; type=&quot;number&quot;&gt;\n&lt;select id=&quot;op&quot;&gt;&lt;option&gt;+&lt;/option&gt;&lt;option&gt;-&lt;/option&gt;&lt;option&gt;*&lt;/option&gt;&lt;option&gt;/&lt;/option&gt;&lt;/select&gt;\n&lt;input id=&quot;b&quot; type=&quot;number&quot;&gt;\n&lt;button id=&quot;calc&quot;&gt;=&lt;/button&gt;\n&lt;output id=&quot;res&quot;&gt;&lt;/output&gt;\n&lt;script&gt;\n  const ops = {\n    &quot;+&quot;: (x, y) =&gt; x + y,\n    &quot;-&quot;: (x, y) =&gt; x - y,\n    &quot;*&quot;: (x, y) =&gt; x * y,\n    &quot;/&quot;: (x, y) =&gt; y === 0 ? &quot;Cannot divide by zero&quot; : x / y\n  };\n  const $ = id =&gt; document.getElementById(id);\n  $(&quot;calc&quot;).addEventListener(&quot;click&quot;, () =&gt; {\n    const a = $(&quot;a&quot;).value, b = $(&quot;b&quot;).value;\n    $(&quot;res&quot;).textContent = a === &quot;&quot; || b === &quot;&quot;\n      ? &quot;Enter both numbers&quot;\n      : ops[$(&quot;op&quot;).value](Number(a), Number(b));\n  });\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>",
 "quiz": [
  {
   "q": "Submit par reload kaise rokein?",
   "o": [
    "preventDefault",
    "stopPropagation",
    "return 0"
   ],
   "a": 0,
   "e": "Default submit rukta hai."
  },
  {
   "q": "Aage-peeche ke spaces hatane wala method?",
   "o": [
    "cut",
    "trim",
    "slice"
   ],
   "a": 1,
   "e": "trim spaces hatata hai."
  },
  {
   "q": "Security ke liye validation kahan zaroori?",
   "o": [
    "CSS mein",
    "Sirf browser mein",
    "Server par bhi"
   ],
   "a": 2,
   "e": "Browser ki jaanch bypass ho sakti hai."
  },
  {
   "q": "Browser popup band karne wala attribute?",
   "o": [
    "novalidate",
    "disabled",
    "readonly"
   ],
   "a": 0,
   "e": "form par lagta hai."
  },
  {
   "q": "Email format kis se jaanchein?",
   "o": [
    "email.length",
    "email.validity.valid",
    "email.id"
   ],
   "a": 1,
   "e": "Constraint Validation API."
  }
 ]
});
