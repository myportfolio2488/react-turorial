registerLesson(28, {
 "objectives": [
  "Arrays aur objects copy aur merge karna",
  "Immutable update karna",
  "Shallow copy samajhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Spread operator (...) array ya object ke items ko phaila deta hai.</p><h2>Why do we need it?</h2><p>React state ko seedha badalne ki jagah nayi copy banani hoti hai.</p><h2>Simple Hinglish explanation</h2><p>[...a, ...b] arrays jodta hai. { ...obj, key: value } copy banakar property badalta hai; baad wali value jeetti hai. Copy shallow hoti hai: andar ke objects ka reference wahi rehta hai.</p><h2>Real-world example</h2><p>Form ki photocopy lekar usme ek line badalna, original safe.</p><h2>Syntax</h2><pre><code class='language-javascript'>const copy = [...array];\nconst next = { ...object, key: value };\nfn(...args);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const a = [1, 2];\nconst b = [...a, 3];\nconst user = { name: &quot;Asha&quot;, age: 24, tags: [&quot;js&quot;] };\nconst older = { ...user, age: 25 };\n\nconsole.log(a.join(), b.join());\nconsole.log(user.age, older.age);\nconsole.log(Math.max(...b));\nolder.tags.push(&quot;react&quot;);\nconsole.log(user.tags.join());</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-28/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>b mein a ki copy aur 3 hai.</li><li>older mein age override hui.</li><li>Math.max ko alag-alag numbers milte hain.</li><li>tags andar ka array hai, dono share karte hain.</li></ul><h2>Expected output</h2><ul><li>1,2 1,2,3</li><li>24 25</li><li>3</li><li>js,react</li></ul><h2>Common mistakes</h2><ul><li>Shallow copy ko deep samajhna.</li><li>Override ko spread se pehle likhna.</li><li>Normal object ko array mein spread karna.</li></ul><h2>Practical assignment</h2><p>Todo array mein nayi item jodein aur ek item ko map aur spread se update karein, original badle bina.</p><h2>Interview questions</h2><ul><li>Spread kya karta hai?</li><li>Shallow aur deep copy mein kya farq hai?</li><li>structuredClone kab use karte hain?</li></ul>",
 "quiz": [
  {
   "q": "[...[1], ...[2]] kya hai?",
   "o": [
    "[1,2]",
    "[[1],[2]]",
    "3"
   ],
   "a": 0,
   "e": "Items ek array mein aate hain."
  },
  {
   "q": "{...{a:1}, a:2}.a?",
   "o": [
    "1",
    "2",
    "[1,2]"
   ],
   "a": 1,
   "e": "Baad wali value jeetti hai."
  },
  {
   "q": "Spread ki copy kaisi hoti hai?",
   "o": [
    "Deep",
    "Frozen",
    "Shallow"
   ],
   "a": 2,
   "e": "Sirf pehla level copy hota hai."
  },
  {
   "q": "Math.max(...[4,9,2])?",
   "o": [
    "9",
    "4",
    "NaN"
   ],
   "a": 0,
   "e": "Items arguments ban jaate hain."
  },
  {
   "q": "React state array mein item kaise jodein?",
   "o": [
    "state.push(x)",
    "[...state, x]",
    "state[0] = x"
   ],
   "a": 1,
   "e": "Nayi array chahiye."
  }
 ]
});
