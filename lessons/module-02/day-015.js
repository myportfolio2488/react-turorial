registerLesson(15, {
 "objectives": [
  "Array banana aur access karna",
  "Add aur remove methods",
  "Copy karke update karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Array ek ordered list hai. Index 0 se shuru hota hai.</p><h2>Why do we need it?</h2><p>Products, users, messages: apps ka data zyadatar list hota hai.</p><h2>Simple Hinglish explanation</h2><p>push aur pop end par kaam karte hain, unshift aur shift shuru mein. length ginti batata hai. includes value dhoondta hai. React mein purana array badalne ki jagah naya array banate hain: [...list, item].</p><h2>Real-world example</h2><p>Train ke dibbe: har dibbe ka number hai, naya dibba peeche jud sakta hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>const list = [&quot;a&quot;, &quot;b&quot;];\nlist[0];\nlist.length;\nlist.push(&quot;c&quot;);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const fruits = [&quot;apple&quot;, &quot;banana&quot;];\nfruits.push(&quot;mango&quot;);\nfruits.unshift(&quot;kiwi&quot;);\nconsole.log(fruits.join());\n\nconst removed = fruits.pop();\nconsole.log(removed, fruits.length);\nconsole.log(fruits[0], fruits.includes(&quot;banana&quot;));\n\nconst copy = [...fruits, &quot;grape&quot;];\nconsole.log(copy.length, fruits.length);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-15/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>push end mein, unshift shuru mein jodta hai.</li><li>pop aakhri item hata kar lautata hai.</li><li>includes true ya false deta hai.</li><li>Spread se nayi copy banti hai, original nahi badalta.</li></ul><h2>Expected output</h2><ul><li>kiwi,apple,banana,mango</li><li>mango 3</li><li>kiwi true</li><li>4 3</li></ul><h2>Common mistakes</h2><ul><li>Aakhri item list[list.length] se maangna.</li><li>b = a ko copy samajhna.</li><li>splice aur slice mein gadbad.</li></ul><h2>Practical assignment</h2><p>Todo list array banayein: task jodna, beech ka task hatana aur baaki print karna.</p><h2>Interview questions</h2><ul><li>slice aur splice mein kya farq hai?</li><li>Array ko copy kaise karte hain?</li><li>Kaunse methods original array badalte hain?</li></ul>",
 "quiz": [
  {
   "q": "Pehle item ka index?",
   "o": [
    "1",
    "0",
    "-1"
   ],
   "a": 1,
   "e": "Index 0 se shuru hota hai."
  },
  {
   "q": "End mein jodne wala method?",
   "o": [
    "shift",
    "pop",
    "push"
   ],
   "a": 2,
   "e": "push end par jodta hai."
  },
  {
   "q": "Aakhri item?",
   "o": [
    "a[a.length - 1]",
    "a[a.length]",
    "a[-1]"
   ],
   "a": 0,
   "e": "Aakhri index length - 1 hai."
  },
  {
   "q": "Original badle bina jodna?",
   "o": [
    "a.push(x)",
    "[...a, x]",
    "a.unshift(x)"
   ],
   "a": 1,
   "e": "Spread naya array banata hai."
  },
  {
   "q": "shift kya karta hai?",
   "o": [
    "End se hatata hai",
    "Shuru mein jodta hai",
    "Pehla item hatata hai"
   ],
   "a": 2,
   "e": "shift shuru se hatata hai."
  }
 ]
});
