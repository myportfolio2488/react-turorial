registerLesson(19, {
 "objectives": [
  "Object mein method likhna",
  "this samajhna",
  "Method call ke sahi tareeke"
 ],
 "html": "<h2>What is this concept?</h2><p>Object ke andar rakha function method kehlata hai.</p><h2>Why do we need it?</h2><p>Data aur us par chalne wala logic ek jagah rehta hai.</p><h2>Simple Hinglish explanation</h2><p>Method shorthand greet() {} likhte hain. this us object ko refer karta hai jis par method call hua. Method ko alag variable mein nikaalne par this kho sakta hai; bind use theek karta hai. this chahiye to arrow method na banayein.</p><h2>Real-world example</h2><p>Bank account: balance data hai, deposit aur withdraw uske methods.</p><h2>Syntax</h2><pre><code class='language-javascript'>const obj = {\n  value: 1,\n  show() {\n    return this.value;\n  }\n};\nobj.show();</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const account = {\n  owner: &quot;Asha&quot;,\n  balance: 500,\n  deposit(amount) {\n    this.balance += amount;\n    return this;\n  },\n  withdraw(amount) {\n    if (amount &gt; this.balance) {\n      console.log(&quot;Insufficient balance&quot;);\n    } else {\n      this.balance -= amount;\n    }\n    return this;\n  },\n  summary() {\n    return this.owner + &quot;: &quot; + this.balance;\n  }\n};\nconsole.log(account.deposit(200).withdraw(100).summary());\naccount.withdraw(1000);\nconst show = account.summary.bind(account);\nconsole.log(show());</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-19/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>this.balance isi account ka balance hai.</li><li>return this se methods chain hote hain.</li><li>withdraw pehle balance jaanchta hai.</li><li>bind summary ko account se baandh deta hai.</li></ul><h2>Expected output</h2><ul><li>Asha: 600</li><li>Insufficient balance</li><li>Asha: 600</li></ul><h2>Common mistakes</h2><ul><li>this ke bina balance likhna.</li><li>Method ko arrow function banana.</li><li>Method pass karte waqt bind bhoolna.</li></ul><h2>Practical assignment</h2><p>Counter object banayein jisme increment, decrement aur reset methods hon aur chaining chale.</p><h2>Interview questions</h2><ul><li>Method kya hai?</li><li>this kis cheez se tay hota hai?</li><li>bind, call aur apply mein kya farq hai?</li></ul>",
 "quiz": [
  {
   "q": "account.summary() mein this kya hai?",
   "o": [
    "account",
    "window",
    "summary"
   ],
   "a": 0,
   "e": "Dot ke pehle wala object."
  },
  {
   "q": "Method chaining ke liye kya lautayein?",
   "o": [
    "true",
    "this",
    "null"
   ],
   "a": 1,
   "e": "Agla method usi object par chalta hai."
  },
  {
   "q": "this ko fix karne wala method?",
   "o": [
    "join",
    "push",
    "bind"
   ],
   "a": 2,
   "e": "bind naya bound function deta hai."
  },
  {
   "q": "Object ke function ko kya kehte hain?",
   "o": [
    "Method",
    "Index",
    "Module"
   ],
   "a": 0,
   "e": "Use method kehte hain."
  },
  {
   "q": "Arrow method mein this?",
   "o": [
    "Object hi hota hai",
    "Bahar ke scope ka hota hai",
    "Hamesha null"
   ],
   "a": 1,
   "e": "Arrow ka apna this nahi."
  }
 ]
});
