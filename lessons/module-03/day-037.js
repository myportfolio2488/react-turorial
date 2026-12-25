registerLesson(37, {
 "objectives": [
  "JSON parse aur stringify karna",
  "try, catch, finally use karna",
  "Apna error throw karna"
 ],
 "html": "<h2>What is this concept?</h2><p>JSON data ka text format hai. Error handling galti hone par program ko sambhalna hai.</p><h2>Why do we need it?</h2><p>APIs aur storage JSON use karte hain, aur kharab data se app band nahi honi chahiye.</p><h2>Simple Hinglish explanation</h2><p>JSON.stringify object ko text aur JSON.parse text ko object banata hai. JSON mein keys double quotes mein hoti hain aur functions nahi jaate. throw error uthata hai, catch pakadta hai, finally hamesha chalta hai.</p><h2>Real-world example</h2><p>Parcel pack karna (stringify), kholna (parse), aur toota nikle to complaint (catch).</p><h2>Syntax</h2><pre><code class='language-javascript'>try {\n  JSON.parse(text);\n} catch (error) {\n  console.log(error.name);\n} finally {}</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>function readUser(text) {\n  try {\n    const user = JSON.parse(text);\n    if (!user.name) throw new Error(&quot;Name missing&quot;);\n    return user.name;\n  } catch (error) {\n    return error.name + (error.name === &quot;Error&quot; ? &quot;: &quot; + error.message : &quot;&quot;);\n  } finally {\n    console.log(&quot;Checked&quot;);\n  }\n}\nconsole.log(readUser(&#x27;{&quot;name&quot;:&quot;Asha&quot;}&#x27;));\nconsole.log(readUser(&quot;{bad}&quot;));\nconsole.log(readUser(&quot;{}&quot;));\nconsole.log(JSON.stringify({ a: 1, f() {}, u: undefined }));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-37/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>Sahi JSON se name milta hai.</li><li>{bad} par SyntaxError aata hai.</li><li>Name na ho to hum khud throw karte hain.</li><li>stringify function aur undefined ko chhod deta hai.</li></ul><h2>Expected output</h2><ul><li>Checked</li><li>Asha</li><li>Checked</li><li>SyntaxError</li><li>Checked</li><li>Error: Name missing</li><li>{&quot;a&quot;:1}</li></ul><h2>Common mistakes</h2><ul><li>Khali catch block.</li><li>JSON mein single quotes ya trailing comma.</li><li>Async error ko bina await ke pakadne ki koshish.</li></ul><h2>Practical assignment</h2><p>safeParse(text, fallback) function banayein.</p><h2>Interview questions</h2><ul><li>JSON aur JavaScript object mein kya farq hai?</li><li>finally kab chalta hai?</li><li>Custom error class kaise banti hai?</li></ul>",
 "quiz": [
  {
   "q": "Text ko object banane wala?",
   "o": [
    "JSON.parse",
    "JSON.stringify",
    "Object.json"
   ],
   "a": 0,
   "e": "parse padhta hai."
  },
  {
   "q": "Galat JSON par?",
   "o": [
    "null milta hai",
    "SyntaxError",
    "undefined"
   ],
   "a": 1,
   "e": "Exception aata hai."
  },
  {
   "q": "JSON keys kaise likhte hain?",
   "o": [
    "Bina quotes",
    "Single quotes",
    "Double quotes"
   ],
   "a": 2,
   "e": "Standard yahi hai."
  },
  {
   "q": "Apni galti uthane ka keyword?",
   "o": [
    "throw",
    "catch",
    "raise"
   ],
   "a": 0,
   "e": "throw new Error."
  },
  {
   "q": "return ke baad finally?",
   "o": [
    "Nahi chalta",
    "Chalta hai",
    "Do baar"
   ],
   "a": 1,
   "e": "Hamesha chalta hai."
  }
 ]
});
