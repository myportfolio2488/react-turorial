registerLesson(27, {
 "objectives": [
  "Array destructuring",
  "Object destructuring",
  "Rename aur default values"
 ],
 "html": "<h2>What is this concept?</h2><p>Destructuring array ya object se values nikaal kar seedha variables mein rakhne ka syntax hai.</p><h2>Why do we need it?</h2><p>React mein props aur useState isi se padhe jaate hain.</p><h2>Simple Hinglish explanation</h2><p>Array mein position se value milti hai, object mein key ke naam se. key: naya se rename hota hai aur = se default lagta hai. Default tabhi lagta hai jab value undefined ho.</p><h2>Real-world example</h2><p>Tiffin ke dabbe kholkar har cheez apni plate mein rakhna.</p><h2>Syntax</h2><pre><code class='language-javascript'>const [a, b] = array;\nconst { key, other: alias = 0 } = object;</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const colors = [&quot;red&quot;, &quot;green&quot;, &quot;blue&quot;];\nconst [first, , third] = colors;\n\nconst user = { name: &quot;Asha&quot;, address: { city: &quot;Pune&quot; } };\nconst { name: userName, role = &quot;student&quot;, address: { city } } = user;\n\nlet x = 1, y = 2;\n[x, y] = [y, x];\n\nconst greet = ({ name }) =&gt; `Hi ${name}`;\n\nconsole.log(first, third);\nconsole.log(userName, role, city);\nconsole.log(x, y);\nconsole.log(greet(user));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-27/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>Khali comma doosra color chhodta hai.</li><li>name ko userName naam mila.</li><li>role nahi tha, isliye default.</li><li>city nested object se nikli.</li><li>[y, x] bina temp variable ke swap karta hai.</li><li>Parameter mein hi destructuring hui.</li></ul><h2>Expected output</h2><ul><li>red blue</li><li>Asha student Pune</li><li>2 1</li><li>Hi Asha</li></ul><h2>Common mistakes</h2><ul><li>undefined ya null ko destructure karna.</li><li>Object mein position par bharosa karna.</li><li>Rename ke baad purana naam use karna.</li></ul><h2>Practical assignment</h2><p>Product object se title, price (default 0) aur seller ka naam nikaalne wala function likhein.</p><h2>Interview questions</h2><ul><li>Destructuring kya hai?</li><li>Default value kab lagti hai?</li><li>Variables swap kaise karenge?</li></ul>",
 "quiz": [
  {
   "q": "const [, b] = [1, 2]; b kya hai?",
   "o": [
    "2",
    "1",
    "undefined"
   ],
   "a": 0,
   "e": "Comma pehla item chhodta hai."
  },
  {
   "q": "Object destructuring kis se match karta hai?",
   "o": [
    "Position",
    "Key ke naam",
    "Value"
   ],
   "a": 1,
   "e": "Keys match hoti hain."
  },
  {
   "q": "const {a: z} = {a: 5}; variable kaunsa?",
   "o": [
    "a",
    "a aur z",
    "z"
   ],
   "a": 2,
   "e": "a ka naam z ho gaya."
  },
  {
   "q": "const {n = 1} = {n: null}; n?",
   "o": [
    "null",
    "1",
    "undefined"
   ],
   "a": 0,
   "e": "Default sirf undefined par."
  },
  {
   "q": "Destructure karne par original object?",
   "o": [
    "Khali hota hai",
    "Waisa hi rehta hai",
    "Delete hota hai"
   ],
   "a": 1,
   "e": "Sirf values padhi jaati hain."
  }
 ]
});
