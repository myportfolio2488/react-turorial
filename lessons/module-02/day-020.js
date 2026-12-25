registerLesson(20, {
 "objectives": [
  "DOM tree samajhna",
  "querySelector aur querySelectorAll use karna",
  "Null check karna"
 ],
 "html": "<h2>What is this concept?</h2><p>DOM (Document Object Model) HTML page ka object roop hai jise JavaScript padh aur badal sakti hai.</p><h2>Why do we need it?</h2><p>Kisi element ko badalne se pehle use chunna padta hai.</p><h2>Simple Hinglish explanation</h2><p>getElementById id se ek element deta hai. querySelector CSS selector se pehla match deta hai, querySelectorAll saare match ek NodeList mein. Match na ho to querySelector null deta hai.</p><h2>Real-world example</h2><p>Class mein naam ya roll number se student ko bulana.</p><h2>Syntax</h2><pre><code class='language-javascript'>document.getElementById(&quot;id&quot;);\ndocument.querySelector(&quot;.class&quot;);\ndocument.querySelectorAll(&quot;li&quot;);</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;&lt;meta charset=&quot;UTF-8&quot;&gt;&lt;title&gt;Practice&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n&lt;h1 id=&quot;title&quot;&gt;Courses&lt;/h1&gt;\n&lt;ul&gt;\n  &lt;li class=&quot;item&quot;&gt;HTML&lt;/li&gt;\n  &lt;li class=&quot;item&quot;&gt;CSS&lt;/li&gt;\n&lt;/ul&gt;\n&lt;p id=&quot;out&quot;&gt;&lt;/p&gt;\n&lt;script&gt;\n  const title = document.getElementById(&quot;title&quot;);\n  const items = document.querySelectorAll(&quot;.item&quot;);\n  const names = [...items].map(li =&gt; li.textContent);\n  const missing = document.querySelector(&quot;.video&quot;);\n  document.getElementById(&quot;out&quot;).textContent =\n    `${title.textContent}: ${items.length} (${names.join(&quot;, &quot;)}), ${missing}`;\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-20/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>getElementById heading chunta hai.</li><li>querySelectorAll dono li deta hai.</li><li>[...items] NodeList ko array banata hai.</li><li>.video nahi hai, isliye null.</li></ul><h2>Expected output</h2><p>Courses: 2 (HTML, CSS), null</p><h2>Common mistakes</h2><ul><li>Class selector mein dot bhoolna.</li><li>getElementById mein # lagana.</li><li>Script ko elements se pehle rakhna.</li></ul><h2>Practical assignment</h2><p>Ek navigation banayein aur sirf active class wale link ka text print karein.</p><h2>Interview questions</h2><ul><li>DOM kya hai?</li><li>querySelector aur getElementById mein kya farq hai?</li><li>NodeList aur array mein kya farq hai?</li></ul>",
 "quiz": [
  {
   "q": "Saare matches kaun deta hai?",
   "o": [
    "querySelectorAll",
    "querySelector",
    "getElementById"
   ],
   "a": 0,
   "e": "Ye NodeList deta hai."
  },
  {
   "q": "querySelector ko match na mile to?",
   "o": [
    "undefined",
    "null",
    "Error"
   ],
   "a": 1,
   "e": "null lautata hai."
  },
  {
   "q": "id \"box\" ka CSS selector?",
   "o": [
    ".box",
    "box",
    "#box"
   ],
   "a": 2,
   "e": "# id ke liye hai."
  },
  {
   "q": "NodeList par map ke liye?",
   "o": [
    "Pehle array banayein",
    "Seedha chalta hai",
    "CSS likhein"
   ],
   "a": 0,
   "e": "[...list] ya Array.from."
  },
  {
   "q": "getElementById(\"#a\") kyun fail hota hai?",
   "o": [
    "id nahi chalti",
    "# nahi lagana chahiye",
    "Ye array leta hai"
   ],
   "a": 1,
   "e": "Sirf id ka naam dete hain."
  }
 ]
});
