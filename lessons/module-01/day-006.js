registerLesson(6, {
 "objectives": [
  "Elements, Console aur Network panel use karna",
  "Errors padhna",
  "Breakpoint se debugging"
 ],
 "html": "<h2>What is this concept?</h2><p>Developer Tools browser ke andar bane tools hain jinse page ko inspect aur debug karte hain.</p><h2>Why do we need it?</h2><p>Developer ka kaafi samay bug dhoondne mein jaata hai. DevTools andaaze ki jagah saboot dete hain.</p><h2>Simple Hinglish explanation</h2><p>F12 ya Ctrl+Shift+I se kholein. Elements mein HTML aur CSS, Console mein errors, Network mein requests, Sources mein breakpoints aur Application mein storage dikhta hai.</p><h2>Real-world example</h2><p>Doctor ki report: bahar se dikkat dikhti hai, andar ki wajah test batata hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>console.log(value);\nconsole.table(list);\nconsole.error(&quot;message&quot;);\ndebugger; // DevTools khula ho to yahan rukta hai</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;\n&lt;meta charset=&quot;UTF-8&quot;&gt;\n&lt;title&gt;Practice&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n&lt;button id=&quot;run&quot;&gt;Calculate total&lt;/button&gt;\n&lt;script&gt;\n  const cart = [{ item: &quot;Pen&quot;, price: 10 }, { item: &quot;Book&quot;, price: 90 }];\n  document.getElementById(&quot;run&quot;).addEventListener(&quot;click&quot;, () =&gt; {\n    console.table(cart);\n    let total = 0;\n    for (const product of cart) {\n      total += product.price;\n    }\n    console.log(&quot;Total:&quot;, total);\n  });\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-06/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>cart do products ki list hai.</li><li>console.table list ko table mein dikhata hai.</li><li>for...of har product par chalta hai.</li><li>total mein har price judti hai.</li></ul><h2>Expected output</h2><p>Button dabane par Console mein products ki table aur Total: 100.</p><h2>Common mistakes</h2><ul><li>Console ke red errors na padhna.</li><li>Elements mein kiye badlav ko file mein saved samajhna.</li><li>Production code mein debugger chhod dena.</li></ul><h2>Practical assignment</h2><p>total wali line par breakpoint lagayein aur har step par total ki value note karein.</p><h2>Interview questions</h2><ul><li>Network panel kis kaam aata hai?</li><li>Breakpoint kya hai?</li><li>Responsive design DevTools mein kaise test karte hain?</li></ul>",
 "quiz": [
  {
   "q": "JavaScript errors kahan dikhte hain?",
   "o": [
    "Console",
    "Elements",
    "Fonts"
   ],
   "a": 0,
   "e": "Console errors aur logs dikhata hai."
  },
  {
   "q": "Requests kahan dekhte hain?",
   "o": [
    "Sources",
    "Network",
    "Elements"
   ],
   "a": 1,
   "e": "Network har request aur status dikhata hai."
  },
  {
   "q": "Code rokne ka point?",
   "o": [
    "Bookmark",
    "Header",
    "Breakpoint"
   ],
   "a": 2,
   "e": "Breakpoint par execution rukta hai."
  },
  {
   "q": "LocalStorage kis panel mein dikhta hai?",
   "o": [
    "Application",
    "Console",
    "Performance"
   ],
   "a": 0,
   "e": "Chrome mein Application panel mein storage hai."
  },
  {
   "q": "Elements mein CSS badalne par?",
   "o": [
    "File bhi save hoti hai",
    "Reload par badlav chala jaata hai",
    "Server badal jaata hai"
   ],
   "a": 1,
   "e": "Wo sirf temporary preview hai."
  }
 ]
});
