registerLesson(34, {
 "objectives": [
  "Promise ki states samajhna",
  "then, catch, finally use karna",
  "Promise.all chalana"
 ],
 "html": "<h2>What is this concept?</h2><p>Promise ek object hai jo future mein milne wale result ya error ko darshata hai.</p><h2>Why do we need it?</h2><p>Async kaam ko nested callbacks ke bina chain kiya ja sakta hai.</p><h2>Simple Hinglish explanation</h2><p>Promise pending se shuru hota hai, phir fulfilled ya rejected ho jaata hai. then success, catch error aur finally dono mein chalta hai. then se value return karein to agle then ko milti hai.</p><h2>Real-world example</h2><p>Online order ki receipt: saaman aayega (resolve) ya cancel hoga (reject).</p><h2>Syntax</h2><pre><code class='language-javascript'>new Promise((resolve, reject) =&gt; {});\npromise.then(onValue).catch(onError).finally(done);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const getPrice = item =&gt; new Promise((resolve, reject) =&gt; {\n  setTimeout(() =&gt; {\n    item === &quot;pen&quot; ? resolve(10) : reject(new Error(item + &quot; not found&quot;));\n  }, 100);\n});\n\ngetPrice(&quot;pen&quot;)\n  .then(price =&gt; price * 3)\n  .then(total =&gt; console.log(total))\n  .then(() =&gt; getPrice(&quot;car&quot;))\n  .catch(error =&gt; console.log(error.message))\n  .finally(() =&gt; console.log(&quot;Done&quot;));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-34/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>executor resolve ya reject bulata hai.</li><li>Pehla then 10 ko 30 banata hai.</li><li>getPrice return karne se chain uska wait karti hai.</li><li>catch rejection pakadta hai.</li><li>finally hamesha chalta hai.</li></ul><h2>Expected output</h2><ul><li>30</li><li>car not found</li><li>Done</li></ul><h2>Common mistakes</h2><ul><li>then ke andar Promise return na karna.</li><li>catch na lagana.</li><li>Ek baar settle hue Promise ke badalne ki umeed.</li></ul><h2>Practical assignment</h2><p>Do fake APIs banayein aur Promise.all se dono ka data saath print karein.</p><h2>Interview questions</h2><ul><li>Promise ki teen states kaunsi hain?</li><li>Promise.all aur allSettled mein kya farq hai?</li><li>Chaining kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Shuruaati state?",
   "o": [
    "pending",
    "fulfilled",
    "rejected"
   ],
   "a": 0,
   "e": "Settle hone tak pending."
  },
  {
   "q": "Rejection pakadne wala method?",
   "o": [
    "then",
    "catch",
    "all"
   ],
   "a": 1,
   "e": "catch error leta hai."
  },
  {
   "q": "finally kab chalta hai?",
   "o": [
    "Sirf success par",
    "Sirf error par",
    "Dono mein"
   ],
   "a": 2,
   "e": "Cleanup ke liye."
  },
  {
   "q": "Promise.all mein ek reject ho?",
   "o": [
    "Poora reject",
    "Baaki resolve maane jaate hain",
    "undefined"
   ],
   "a": 0,
   "e": "Fail-fast hai."
  },
  {
   "q": "then se return value kahan jaati hai?",
   "o": [
    "catch ko",
    "Agle then ko",
    "Kahin nahi"
   ],
   "a": 1,
   "e": "Chain aage badhti hai."
  }
 ]
});
