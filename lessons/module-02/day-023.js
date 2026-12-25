registerLesson(23, {
 "objectives": [
  "Bubbling samajhna",
  "Event delegation use karna",
  "stopPropagation jaanna"
 ],
 "html": "<h2>What is this concept?</h2><p>Bubbling mein event target se shuru hokar parent elements tak upar jaata hai. Delegation mein parent par ek listener saare children sambhalta hai.</p><h2>Why do we need it?</h2><p>100 buttons par 100 listeners ki jagah ek kaafi hai, aur baad mein jude items par bhi chalta hai.</p><h2>Simple Hinglish explanation</h2><p>Click button par hua to pehle button, phir li, phir ul ko khabar milti hai. closest() se pata karte hain ki click kis item par hua. stopPropagation upar jaana rokta hai, ise zarurat par hi use karein.</p><h2>Real-world example</h2><p>Office reception: har desk par guard ki jagah gate par ek, jo pehchaan kar sahi jagah bhejta hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>parent.addEventListener(&quot;click&quot;, e =&gt; {\n  const btn = e.target.closest(&quot;button&quot;);\n  if (!btn) return;\n});</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;&lt;meta charset=&quot;UTF-8&quot;&gt;&lt;title&gt;Practice&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n&lt;ul id=&quot;list&quot;&gt;\n  &lt;li&gt;Milk &lt;button&gt;Delete&lt;/button&gt;&lt;/li&gt;\n  &lt;li&gt;Bread &lt;button&gt;Delete&lt;/button&gt;&lt;/li&gt;\n&lt;/ul&gt;\n&lt;button id=&quot;add&quot;&gt;Add egg&lt;/button&gt;\n&lt;script&gt;\n  const list = document.getElementById(&quot;list&quot;);\n  list.addEventListener(&quot;click&quot;, e =&gt; {\n    const btn = e.target.closest(&quot;button&quot;);\n    if (!btn) return;\n    btn.closest(&quot;li&quot;).remove();\n  });\n  document.getElementById(&quot;add&quot;).addEventListener(&quot;click&quot;, () =&gt; {\n    list.insertAdjacentHTML(&quot;beforeend&quot;, &quot;&lt;li&gt;Egg &lt;button&gt;Delete&lt;/button&gt;&lt;/li&gt;&quot;);\n  });\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-23/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>Listener sirf ul par hai.</li><li>closest(&quot;button&quot;) click wala button dhoondta hai.</li><li>Button na ho to return.</li><li>Naya Egg item bhi bina naye listener ke delete hota hai.</li><li>Yahan HTML string fixed hai, user input nahi.</li></ul><h2>Expected output</h2><p>Delete dabane par wahi item hatta hai, naye Egg item par bhi.</p><h2>Common mistakes</h2><ul><li>Target ka check na karna.</li><li>Bina wajah stopPropagation lagana.</li><li>target aur currentTarget ko same samajhna.</li></ul><h2>Practical assignment</h2><p>Todo list banayein jisme ek hi listener Done aur Delete dono buttons sambhale (data-action se).</p><h2>Interview questions</h2><ul><li>Bubbling aur capturing mein kya farq hai?</li><li>Delegation ke fayde kya hain?</li><li>target aur currentTarget mein kya farq hai?</li></ul>",
 "quiz": [
  {
   "q": "Bubbling ki disha?",
   "o": [
    "Child se parent",
    "Parent se child",
    "Sirf target"
   ],
   "a": 0,
   "e": "Event upar jaata hai."
  },
  {
   "q": "Delegation mein listener kahan?",
   "o": [
    "Har child par",
    "Parent par",
    "CSS mein"
   ],
   "a": 1,
   "e": "Ek parent listener kaafi hai."
  },
  {
   "q": "Upar jaana rokne ka method?",
   "o": [
    "preventDefault",
    "stopAll",
    "stopPropagation"
   ],
   "a": 2,
   "e": "Propagation rukta hai."
  },
  {
   "q": "Listener wala element?",
   "o": [
    "event.currentTarget",
    "event.target",
    "event.value"
   ],
   "a": 0,
   "e": "currentTarget listener wala hai."
  },
  {
   "q": "Baad mein jude items par delegation?",
   "o": [
    "Kaam nahi karta",
    "Kaam karta hai",
    "Reload chahiye"
   ],
   "a": 1,
   "e": "Parent wahi rehta hai."
  }
 ]
});
