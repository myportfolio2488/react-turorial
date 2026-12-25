registerLesson(13, {
 "objectives": [
  "Function declare aur call karna",
  "Parameters aur arguments samajhna",
  "return use karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Function ek naam wala reusable code block hai jo input le kar kaam karta hai aur result lauta sakta hai.</p><h2>Why do we need it?</h2><p>Ek logic ek jagah likho, kai jagah use karo. Badlav bhi ek hi jagah hoga.</p><h2>Simple Hinglish explanation</h2><p>Parameter function ki definition ka naam hai, argument call ke waqt di gayi value. return result wapas deta hai aur function wahin ruk jaata hai. return na ho to undefined milta hai.</p><h2>Real-world example</h2><p>Mixer: fruit daalo (input), button dabao (call), juice lo (return).</p><h2>Syntax</h2><pre><code class='language-javascript'>function name(parameter) {\n  return result;\n}\nname(argument);</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>function addTax(price, rate) {\n  return price + (price * rate) / 100;\n}\n\nfunction show(label, amount) {\n  console.log(label + &quot;: &quot; + amount);\n}\n\nshow(&quot;Pen&quot;, addTax(100, 5));\nshow(&quot;Book&quot;, addTax(200, 10));\nconsole.log(show(&quot;End&quot;, 0));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-13/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>addTax do inputs se total banakar lautata hai.</li><li>show sirf print karta hai.</li><li>addTax ka result show ko argument banta hai.</li><li>Aakhri line mein show ka return undefined hai.</li></ul><h2>Expected output</h2><ul><li>Pen: 105</li><li>Book: 220</li><li>End: 0</li><li>undefined</li></ul><h2>Common mistakes</h2><ul><li>return bhool jaana.</li><li>console.log ko return samajhna.</li><li>Function ko () ke bina call karne ki koshish.</li></ul><h2>Practical assignment</h2><p>isEven, maxOfThree aur celsiusToFahrenheit functions banayein aur test karein.</p><h2>Interview questions</h2><ul><li>Parameter aur argument mein kya farq hai?</li><li>Hoisting functions par kaise lagti hai?</li><li>Pure function kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Result wapas dene wala keyword?",
   "o": [
    "print",
    "return",
    "break"
   ],
   "a": 1,
   "e": "return value lautata hai."
  },
  {
   "q": "return na ho to function kya deta hai?",
   "o": [
    "0",
    "null",
    "undefined"
   ],
   "a": 2,
   "e": "Default undefined hai."
  },
  {
   "q": "Call ke waqt di gayi value?",
   "o": [
    "Argument",
    "Parameter",
    "Property"
   ],
   "a": 0,
   "e": "Definition wala naam parameter hai."
  },
  {
   "q": "return ke baad likha code?",
   "o": [
    "Chalta hai",
    "Nahi chalta",
    "Do baar chalta hai"
   ],
   "a": 1,
   "e": "Function return par ruk jaata hai."
  },
  {
   "q": "add(2,3) mein add kya hai?",
   "o": [
    "Variable type",
    "Loop",
    "Function ka naam"
   ],
   "a": 2,
   "e": "() use call karta hai."
  }
 ]
});
