registerLesson(30, {
 "objectives": [
  "Parameters ko default value dena",
  "Default kab lagta hai ye samajhna",
  "Object parameter ke defaults likhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Default parameter wo value hai jo argument na milne par use hoti hai.</p><h2>Why do we need it?</h2><p>Baar-baar undefined jaanchne ka code nahi likhna padta.</p><h2>Simple Hinglish explanation</h2><p>Parameter ke aage = value likhein. Default sirf tab lagta hai jab argument na ho ya undefined ho. null, 0 aur khali string par nahi lagta. Baad wala default pehle wale parameter ko use kar sakta hai.</p><h2>Real-world example</h2><p>Chai order: cheeni na batayein to normal cheeni.</p><h2>Syntax</h2><pre><code class='language-javascript'>function fn(a, b = 10) {}\nfunction card({ title = &quot;Untitled&quot; } = {}) {}</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>function greet(name = &quot;Guest&quot;, message = `Welcome ${name}`) {\n  return message;\n}\nfunction card({ title = &quot;Untitled&quot;, stars = 0 } = {}) {\n  return `${title} (${stars})`;\n}\nconst show = (value = 5) =&gt; value;\n\nconsole.log(greet());\nconsole.log(greet(&quot;Asha&quot;));\nconsole.log(card());\nconsole.log(card({ title: &quot;React&quot;, stars: 5 }));\nconsole.log(show(undefined), show(null), show(0));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-30/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>name na mile to Guest.</li><li>message ka default name ko use karta hai.</li><li>= {} ki wajah se card() bina object ke bhi chalta hai.</li><li>undefined par default lagta hai, null aur 0 par nahi.</li></ul><h2>Expected output</h2><ul><li>Welcome Guest</li><li>Welcome Asha</li><li>Untitled (0)</li><li>React (5)</li><li>5 null 0</li></ul><h2>Common mistakes</h2><ul><li>null par default ki umeed karna.</li><li>Object parameter par = {} bhoolna.</li><li>Default wale parameter ko zaroori parameter se pehle rakhna.</li></ul><h2>Practical assignment</h2><p>price, tax = 18 aur discount = 0 lene wala final price function likhein.</p><h2>Interview questions</h2><ul><li>Default parameter kab lagta hai?</li><li>|| se default dene mein kya problem hai?</li><li>Kya default expression har call par chalta hai?</li></ul>",
 "quiz": [
  {
   "q": "f(x = 1) mein f(null) par x?",
   "o": [
    "null",
    "1",
    "undefined"
   ],
   "a": 0,
   "e": "null ek di hui value hai."
  },
  {
   "q": "f(x = 1) mein f() par x?",
   "o": [
    "0",
    "1",
    "null"
   ],
   "a": 1,
   "e": "Argument nahi mila."
  },
  {
   "q": "Default kab lagta hai?",
   "o": [
    "Har falsy value par",
    "Sirf null par",
    "Missing ya undefined par"
   ],
   "a": 2,
   "e": "Sirf undefined."
  },
  {
   "q": "card({a} = {}) mein = {} kyun?",
   "o": [
    "Bina argument call ke liye",
    "Speed ke liye",
    "Copy ke liye"
   ],
   "a": 0,
   "e": "Warna undefined destructure hoga."
  },
  {
   "q": "Default mein kya likh sakte hain?",
   "o": [
    "Sirf number",
    "Koi bhi expression",
    "Sirf string"
   ],
   "a": 1,
   "e": "Function call bhi chalta hai."
  }
 ]
});
