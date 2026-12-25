registerLesson(2, {
 "objectives": [
  "Frontend aur backend ka kaam alag karna",
  "Database ka role samajhna",
  "Full stack flow batana"
 ],
 "html": "<h2>What is this concept?</h2><p>Frontend wo hissa hai jo user dekhta aur chhoota hai. Backend server par chalta hai aur logic, security aur data sambhalta hai.</p><h2>Why do we need it?</h2><p>Kaam alag hone se code saaf rehta hai aur password jaise secrets user ke browser se door rehte hain.</p><h2>Simple Hinglish explanation</h2><p>Frontend HTML, CSS, JavaScript ya React se banta hai. Backend Node.js aur Express se, aur data MongoDB mein rehta hai. Dono API ke through baat karte hain. Full stack developer dono banata hai.</p><h2>Real-world example</h2><p>Restaurant mein dining area frontend hai, kitchen backend hai, store room database hai aur waiter API hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>UI event -&gt; request -&gt; backend logic -&gt; database -&gt; response -&gt; UI update</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;&lt;title&gt;Login Flow&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n  &lt;input id=&quot;name&quot; placeholder=&quot;Your name&quot;&gt;\n  &lt;button id=&quot;btn&quot;&gt;Greet me&lt;/button&gt;\n  &lt;p id=&quot;msg&quot;&gt;&lt;/p&gt;\n  &lt;script&gt;\n    // Practice ke liye backend ka kaam ek function kar raha hai\n    function fakeServer(name) {\n      if (!name) return { ok: false, message: &quot;Name required&quot; };\n      return { ok: true, message: &quot;Hello, &quot; + name };\n    }\n    document.getElementById(&quot;btn&quot;).addEventListener(&quot;click&quot;, () =&gt; {\n      const name = document.getElementById(&quot;name&quot;).value.trim();\n      document.getElementById(&quot;msg&quot;).textContent = fakeServer(name).message;\n    });\n  &lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-02/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>input aur button frontend UI hain.</li><li>fakeServer backend logic ki nakal hai; asli backend alag server par chalta hai.</li><li>addEventListener click par code chalata hai.</li><li>trim() faltu spaces hatata hai.</li><li>textContent response screen par dikhata hai.</li></ul><h2>Expected output</h2><p>Asha likh kar button dabane par: Hello, Asha. Khali chhodne par: Name required.</p><h2>Common mistakes</h2><ul><li>Sirf frontend validation par bharosa karna.</li><li>API keys ya passwords frontend code mein rakhna.</li><li>Database ko browser se seedha jodna.</li></ul><h2>Practical assignment</h2><p>fakeServer mein rule jodein ki naam kam se kam 3 akshar ka ho, aur alag error message dikhayein.</p><h2>Interview questions</h2><ul><li>Frontend aur backend mein kya farq hai?</li><li>API ki zarurat kyun hai?</li><li>Validation backend par bhi kyun zaroori hai?</li></ul>",
 "quiz": [
  {
   "q": "Secret key kahan rakhni chahiye?",
   "o": [
    "Backend",
    "HTML file",
    "Browser storage"
   ],
   "a": 0,
   "e": "Frontend ka har code user dekh sakta hai."
  },
  {
   "q": "Inmein se frontend technology?",
   "o": [
    "MongoDB",
    "CSS",
    "Express"
   ],
   "a": 1,
   "e": "CSS browser mein design karta hai."
  },
  {
   "q": "Frontend aur backend ko kaun jodta hai?",
   "o": [
    "DNS",
    "Compiler",
    "API"
   ],
   "a": 2,
   "e": "API requests aur responses ka raasta hai."
  },
  {
   "q": "Permanent data kahan rehta hai?",
   "o": [
    "Database",
    "Button",
    "CSS file"
   ],
   "a": 0,
   "e": "Database data ko store karta hai."
  },
  {
   "q": "Full stack developer kya banata hai?",
   "o": [
    "Sirf design",
    "Frontend aur backend dono",
    "Sirf database"
   ],
   "a": 1,
   "e": "Wo dono taraf kaam karta hai."
  }
 ]
});
