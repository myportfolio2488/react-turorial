registerLesson(18, {
 "objectives": [
  "Object banana aur padhna",
  "Property jodna, badalna, hatana",
  "Keys par loop chalana"
 ],
 "html": "<h2>What is this concept?</h2><p>Object key-value pairs ka collection hai.</p><h2>Why do we need it?</h2><p>Ek cheez ki kai jaankari (naam, age, email) saath rakhne ke liye. API ka data isi shakal mein aata hai.</p><h2>Simple Hinglish explanation</h2><p>Dot notation tab jab key ka naam pata ho: user.name. Bracket notation tab jab key variable mein ho: user[key]. Object.keys, values aur entries se list banti hai.</p><h2>Real-world example</h2><p>ID card: har label (key) ke saamne ek jaankari (value).</p><h2>Syntax</h2><pre><code class='language-javascript'>const obj = { key: value };\nobj.key;\nobj[&quot;key&quot;];\ndelete obj.key;</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const user = { name: &quot;Asha&quot;, age: 24 };\nuser.city = &quot;Pune&quot;;\nuser.age = 25;\n\nconst field = &quot;name&quot;;\nconsole.log(user[field], user.age);\nconsole.log(Object.keys(user).join());\n\nfor (const [key, value] of Object.entries(user)) {\n  console.log(key + &quot; = &quot; + value);\n}\ndelete user.city;\nconsole.log(&quot;city&quot; in user, user.email);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-18/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>city nayi property hai, age update hui.</li><li>user[field] variable wali key padhta hai.</li><li>entries har [key, value] jodi deta hai.</li><li>in batata hai key maujood hai ya nahi.</li></ul><h2>Expected output</h2><ul><li>Asha 25</li><li>name,age,city</li><li>name = Asha</li><li>age = 25</li><li>city = Pune</li><li>false undefined</li></ul><h2>Common mistakes</h2><ul><li>user.field likhna jab key variable mein ho.</li><li>Do objects ko === se content ke liye compare karna.</li><li>Nested property bina jaanche padhna.</li></ul><h2>Practical assignment</h2><p>Book object banayein (title, author, price, inStock), use update karein aur saari entries print karein.</p><h2>Interview questions</h2><ul><li>Dot aur bracket notation mein kya farq hai?</li><li>Object.entries kya deta hai?</li><li>Object copy kaise karte hain?</li></ul>",
 "quiz": [
  {
   "q": "Variable wali key kaise padhein?",
   "o": [
    "obj[key]",
    "obj.key",
    "obj(key)"
   ],
   "a": 0,
   "e": "Bracket notation variable leta hai."
  },
  {
   "q": "Jo property nahi hai uski value?",
   "o": [
    "null",
    "undefined",
    "0"
   ],
   "a": 1,
   "e": "Missing property undefined hoti hai."
  },
  {
   "q": "Sirf keys ki list?",
   "o": [
    "Object.values",
    "Object.entries",
    "Object.keys"
   ],
   "a": 2,
   "e": "keys naam lautata hai."
  },
  {
   "q": "Property hatane ka operator?",
   "o": [
    "delete",
    "remove",
    "pop"
   ],
   "a": 0,
   "e": "delete obj.key."
  },
  {
   "q": "{} === {} ka result?",
   "o": [
    "true",
    "false",
    "Error"
   ],
   "a": 1,
   "e": "Do alag references hain."
  }
 ]
});
