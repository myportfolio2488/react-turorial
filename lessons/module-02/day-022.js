registerLesson(22, {
 "objectives": [
  "addEventListener use karna",
  "Event object padhna",
  "preventDefault samajhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Event user ya browser ka koi kaam hai: click, input, submit, keydown. Listener us par chalne wala function hai.</p><h2>Why do we need it?</h2><p>Interactive page events ke bina ban hi nahi sakta.</p><h2>Simple Hinglish explanation</h2><p>addEventListener ko event ka naam aur function dete hain. Function ko event object milta hai; event.target wo element hai jahan event hua. Form submit par preventDefault page reload rokta hai.</p><h2>Real-world example</h2><p>Doorbell: button dabna event hai, aapka darwaza kholna listener hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>element.addEventListener(&quot;click&quot;, event =&gt; {\n  console.log(event.target);\n});</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;&lt;meta charset=&quot;UTF-8&quot;&gt;&lt;title&gt;Practice&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n&lt;form id=&quot;form&quot;&gt;\n  &lt;input id=&quot;name&quot; placeholder=&quot;Name&quot;&gt;\n  &lt;button&gt;Save&lt;/button&gt;\n&lt;/form&gt;\n&lt;p id=&quot;live&quot;&gt;&lt;/p&gt;\n&lt;script&gt;\n  const form = document.getElementById(&quot;form&quot;);\n  const input = document.getElementById(&quot;name&quot;);\n  const live = document.getElementById(&quot;live&quot;);\n  input.addEventListener(&quot;input&quot;, e =&gt; {\n    live.textContent = &quot;Typing: &quot; + e.target.value;\n  });\n  form.addEventListener(&quot;submit&quot;, e =&gt; {\n    e.preventDefault();\n    live.textContent = &quot;Saved: &quot; + input.value;\n  });\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-22/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>input event har keystroke par chalta hai.</li><li>e.target.value abhi ka text hai.</li><li>submit event button aur Enter dono se aata hai.</li><li>preventDefault reload rokta hai.</li></ul><h2>Expected output</h2><p>Type karte waqt Typing: ..., Save dabane par Saved: ...</p><h2>Common mistakes</h2><ul><li>Listener mein fn() likhna, jabki fn dena hai.</li><li>preventDefault bhoolna.</li><li>Ek hi listener baar-baar jodna.</li></ul><h2>Practical assignment</h2><p>Keyboard se Escape dabane par input khali karne wala listener jodein.</p><h2>Interview questions</h2><ul><li>event.target kya hai?</li><li>preventDefault kya karta hai?</li><li>onclick aur addEventListener mein kya farq hai?</li></ul>",
 "quiz": [
  {
   "q": "Page reload rokne ka method?",
   "o": [
    "preventDefault",
    "stopReload",
    "return"
   ],
   "a": 0,
   "e": "Default action rukta hai."
  },
  {
   "q": "Har keystroke wala event?",
   "o": [
    "submit",
    "input",
    "load"
   ],
   "a": 1,
   "e": "input value badalte hi chalta hai."
  },
  {
   "q": "Listener mein sahi kya hai?",
   "o": [
    "\"click\", save()",
    "save, \"click\"",
    "\"click\", save"
   ],
   "a": 2,
   "e": "Function ka reference dete hain."
  },
  {
   "q": "Jis element par event hua?",
   "o": [
    "event.target",
    "event.type",
    "event.key"
   ],
   "a": 0,
   "e": "target us element ko deta hai."
  },
  {
   "q": "Ek event par kai listeners?",
   "o": [
    "Nahi ho sakte",
    "addEventListener se ho sakte hain",
    "Sirf do"
   ],
   "a": 1,
   "e": "Har listener chalta hai."
  }
 ]
});
