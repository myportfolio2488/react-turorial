registerLesson(31, {
 "objectives": [
  "?. se safe access karna",
  "?? se fallback dena",
  "?? aur || ka farq"
 ],
 "html": "<h2>What is this concept?</h2><p>Optional chaining (?.) null ya undefined par error ki jagah undefined deta hai. Nullish coalescing (??) sirf null ya undefined par fallback deta hai.</p><h2>Why do we need it?</h2><p>API ka data aksar adhoora hota hai aur app crash nahi honi chahiye.</p><h2>Simple Hinglish explanation</h2><p>a?.b tab rukta hai jab a null ya undefined ho. ?.() method ke liye aur ?.[i] index ke liye hai. || har falsy value par fallback leta hai, ?? nahi, isliye 0 aur &quot;&quot; bache rehte hain.</p><h2>Real-world example</h2><p>Ghar par ghanti: koi ho to baat, na ho to note chhod do, darwaza mat todo.</p><h2>Syntax</h2><pre><code class='language-javascript'>obj?.a?.b;\nobj.method?.();\nlist?.[0];\nvalue ?? fallback;</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const user = { profile: { city: &quot;Pune&quot; }, score: 0 };\n\nconsole.log(user.profile?.city);\nconsole.log(user.company?.name);\nconsole.log(user.logout?.());\nconsole.log(user.score || 50, user.score ?? 50);\nconsole.log(user.company?.name ?? &quot;Not added&quot;);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-31/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>profile hai, isliye city mili.</li><li>company nahi hai, error ke bajay undefined.</li><li>logout method nahi hai, call skip hui.</li><li>|| 0 ko hata deta hai, ?? rakhta hai.</li><li>Dono operators saath use hue.</li></ul><h2>Expected output</h2><ul><li>Pune</li><li>undefined</li><li>undefined</li><li>50 0</li><li>Not added</li></ul><h2>Common mistakes</h2><ul><li>Har jagah ?. lagakar asli bug chhupana.</li><li>0 wali values par || use karna.</li><li>?. se value assign karne ki koshish.</li></ul><h2>Practical assignment</h2><p>Order object se delivery pincode nikalein; na ho to Unknown dikhayein.</p><h2>Interview questions</h2><ul><li>?. kab use karte hain?</li><li>?? aur || mein kya farq hai?</li><li>Short-circuit kya hai?</li></ul>",
 "quiz": [
  {
   "q": "null?.name kya deta hai?",
   "o": [
    "undefined",
    "null",
    "Error"
   ],
   "a": 0,
   "e": "Chain wahin rukti hai."
  },
  {
   "q": "0 ?? 10 kya hai?",
   "o": [
    "10",
    "0",
    "null"
   ],
   "a": 1,
   "e": "0 nullish nahi hai."
  },
  {
   "q": "0 || 10 kya hai?",
   "o": [
    "0",
    "true",
    "10"
   ],
   "a": 2,
   "e": "0 falsy hai."
  },
  {
   "q": "Method ko safely call karein?",
   "o": [
    "obj.fn?.()",
    "obj?.fn",
    "obj.fn??"
   ],
   "a": 0,
   "e": "?.() call se pehle jaanchta hai."
  },
  {
   "q": "\"\" ?? \"x\" kya hai?",
   "o": [
    "\"x\"",
    "\"\"",
    "undefined"
   ],
   "a": 1,
   "e": "Khali string nullish nahi."
  }
 ]
});
