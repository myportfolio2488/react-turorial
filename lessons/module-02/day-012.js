registerLesson(12, {
 "objectives": [
  "for, while aur do...while likhna",
  "for...of se list par chalna",
  "break aur continue use karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Loop ek code block ko baar-baar chalata hai jab tak condition sach rahe.</p><h2>Why do we need it?</h2><p>100 items ke liye 100 lines likhna possible nahi. Loop ek block se sab sambhal leta hai.</p><h2>Simple Hinglish explanation</h2><p>for tab jab ginti pata ho. while tab jab sirf condition pata ho. do...while kam se kam ek baar chalta hai. for...of values deta hai. break loop rokta hai, continue agle round par jaata hai.</p><h2>Real-world example</h2><p>Attendance lena: har roll number ke liye wahi kaam dohrana.</p><h2>Syntax</h2><pre><code class='language-javascript'>for (let i = 0; i &lt; n; i++) {}\nwhile (condition) {}\ndo {} while (condition);\nfor (const item of list) {}</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>let total = 0;\nfor (let i = 1; i &lt;= 5; i++) {\n  total += i;\n}\nconsole.log(total);\n\nfor (const n of [1, 2, 3, 4, 5]) {\n  if (n === 2) continue;\n  if (n === 4) break;\n  console.log(n);\n}\n\nlet count = 3;\nwhile (count &gt; 0) {\n  console.log(&quot;T-&quot; + count);\n  count--;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-12/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>i 1 se 5 tak chalta hai aur total mein judta hai.</li><li>continue 2 ko chhod deta hai.</li><li>break 4 aate hi loop band karta hai.</li><li>count-- na ho to while kabhi nahi rukega.</li></ul><h2>Expected output</h2><ul><li>15</li><li>1</li><li>3</li><li>T-3</li><li>T-2</li><li>T-1</li></ul><h2>Common mistakes</h2><ul><li>Infinite loop bana dena.</li><li>&lt;= aur &lt; ki off-by-one galti.</li><li>Array values ke liye for...in use karna.</li></ul><h2>Practical assignment</h2><p>5 ka table print karein, phir 1 se 50 tak ke even numbers ka sum nikalein.</p><h2>Interview questions</h2><ul><li>for aur while mein kya farq hai?</li><li>break aur continue mein kya farq hai?</li><li>for...of aur for...in mein kya farq hai?</li></ul>",
 "quiz": [
  {
   "q": "Kam se kam ek baar chalne wala loop?",
   "o": [
    "do...while",
    "while",
    "for...of"
   ],
   "a": 0,
   "e": "Condition baad mein jaanchi jaati hai."
  },
  {
   "q": "Current round chhodne ke liye?",
   "o": [
    "break",
    "continue",
    "return"
   ],
   "a": 1,
   "e": "continue agle round par jaata hai."
  },
  {
   "q": "for (let i=0;i<3;i++) kitni baar chalta hai?",
   "o": [
    "2",
    "4",
    "3"
   ],
   "a": 2,
   "e": "i = 0, 1, 2."
  },
  {
   "q": "Array ki values seedha dene wala loop?",
   "o": [
    "for...of",
    "for...in",
    "do"
   ],
   "a": 0,
   "e": "for...in keys deta hai."
  },
  {
   "q": "Infinite loop kab banta hai?",
   "o": [
    "Condition shuru mein false ho",
    "Condition kabhi false na ho",
    "break laga ho"
   ],
   "a": 1,
   "e": "Loop ko rukne ki wajah chahiye."
  }
 ]
});
