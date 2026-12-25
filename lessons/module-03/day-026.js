registerLesson(26, {
 "objectives": [
  "Backtick strings likhna",
  "${ } se values jodna",
  "Multi-line string banana"
 ],
 "html": "<h2>What is this concept?</h2><p>Template literal backtick ( ` ) se likhi string hai jisme values aur expressions seedhe daal sakte hain.</p><h2>Why do we need it?</h2><p>+ se jodne wala code lamba aur galti bhara hota hai. Template literal padhne mein saaf hai.</p><h2>Simple Hinglish explanation</h2><p>String ko backticks mein rakhein aur jahan value chahiye wahan ${ } likhein. Andar koi bhi expression chal sakta hai. Enter dabane par nayi line string mein hi aati hai.</p><h2>Real-world example</h2><p>Shaadi ka card template: naam ki jagah khali, baaki text wahi.</p><h2>Syntax</h2><pre><code class='language-javascript'>`Hello, ${name}`;\n`Total: ${price * qty}`;</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const name = &quot;Asha&quot;;\nconst price = 250;\nconst qty = 2;\n\nconsole.log(`Hello, ${name}!`);\nconsole.log(`Total: Rs ${price * qty}`);\nconsole.log(`Status: ${qty &gt; 1 ? &quot;Bulk&quot; : &quot;Single&quot;}`);\nconsole.log(`Line 1\nLine 2`);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-26/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>${name} variable ki value daalta hai.</li><li>${price * qty} pehle calculate hota hai.</li><li>Ternary bhi andar chal sakta hai.</li><li>Aakhri string do lines ki hai.</li></ul><h2>Expected output</h2><ul><li>Hello, Asha!</li><li>Total: Rs 500</li><li>Status: Bulk</li><li>Line 1</li><li>Line 2</li></ul><h2>Common mistakes</h2><ul><li>Backtick ki jagah single quote lagana.</li><li>{ } se pehle $ bhoolna.</li><li>User input wali HTML string ko innerHTML mein daalna.</li></ul><h2>Practical assignment</h2><p>Ek bill message banayein jisme naam, item, quantity aur total teen lines mein aayein.</p><h2>Interview questions</h2><ul><li>Template literal kya hai?</li><li>Tagged template kya hota hai?</li><li>+ concatenation se ye kaise behtar hai?</li></ul>",
 "quiz": [
  {
   "q": "Template literal kis se likhte hain?",
   "o": [
    "Backtick",
    "Single quote",
    "Brackets"
   ],
   "a": 0,
   "e": "Sirf backtick mein ${ } chalta hai."
  },
  {
   "q": "Value daalne ka syntax?",
   "o": [
    "#{x}",
    "${x}",
    "{{x}}"
   ],
   "a": 1,
   "e": "$ ke saath { }."
  },
  {
   "q": "`2+2=${2+2}` kya deta hai?",
   "o": [
    "2+2=${2+2}",
    "2+2=22",
    "2+2=4"
   ],
   "a": 2,
   "e": "Sirf ${ } ke andar calculate hota hai."
  },
  {
   "q": "Multi-line string ke liye?",
   "o": [
    "Seedha Enter dabayein",
    "Sirf \\t lagayein",
    "Possible nahi"
   ],
   "a": 0,
   "e": "Backtick line breaks rakhta hai."
  },
  {
   "q": "'Hi ${name}' (single quotes) ka output?",
   "o": [
    "Hi Asha",
    "Hi ${name}",
    "Error"
   ],
   "a": 1,
   "e": "Single quotes mein interpolation nahi."
  }
 ]
});
