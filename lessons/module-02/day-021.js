registerLesson(21, {
 "objectives": [
  "Text, class aur attributes badalna",
  "Naye elements banana",
  "Element hatana"
 ],
 "html": "<h2>What is this concept?</h2><p>DOM manipulation matlab JavaScript se page ka content aur structure badalna.</p><h2>Why do we need it?</h2><p>Bina reload ke todo jodna, error dikhana ya theme badalna isi se hota hai.</p><h2>Simple Hinglish explanation</h2><p>textContent sirf text likhta hai. innerHTML HTML samajhta hai, isliye user ka input usme daalna khatarnak hai (XSS). createElement naya element banata hai, append jodta hai, remove hatata hai. classList se class sambhalte hain.</p><h2>Real-world example</h2><p>Whiteboard par likhna, mitana aur naya point jodna.</p><h2>Syntax</h2><pre><code class='language-javascript'>el.textContent = &quot;text&quot;;\nel.classList.add(&quot;on&quot;);\nconst li = document.createElement(&quot;li&quot;);\nparent.append(li);\nli.remove();</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;&lt;meta charset=&quot;UTF-8&quot;&gt;&lt;title&gt;Practice&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n&lt;style&gt;.done { text-decoration: line-through; }&lt;/style&gt;\n&lt;ul id=&quot;list&quot;&gt;&lt;li&gt;Old task&lt;/li&gt;&lt;/ul&gt;\n&lt;script&gt;\n  const list = document.getElementById(&quot;list&quot;);\n  const li = document.createElement(&quot;li&quot;);\n  li.textContent = &quot;&lt;b&gt;Learn DOM&lt;/b&gt;&quot;;\n  li.classList.add(&quot;done&quot;);\n  li.setAttribute(&quot;data-id&quot;, &quot;2&quot;);\n  list.append(li);\n  list.firstElementChild.remove();\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-21/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>createElement memory mein li banata hai.</li><li>textContent tags ko sada text rakhta hai.</li><li>classList.add line-through lagata hai.</li><li>append list mein jodta hai.</li><li>remove purana item hatata hai.</li></ul><h2>Expected output</h2><p>List mein ek kata hua item: &lt;b&gt;Learn DOM&lt;/b&gt; (tags text ki tarah dikhte hain).</p><h2>Common mistakes</h2><ul><li>User input ko innerHTML mein daalna.</li><li>Element banakar append bhoolna.</li><li>Har badlav ke liye poori list dobara HTML string se likhna.</li></ul><h2>Practical assignment</h2><p>Array se product cards createElement se banayein aur har card par class lagayein.</p><h2>Interview questions</h2><ul><li>textContent aur innerHTML mein kya farq hai?</li><li>XSS kya hai?</li><li>data attributes kyun use karte hain?</li></ul>",
 "quiz": [
  {
   "q": "User ka text dikhane ka safe tareeka?",
   "o": [
    "textContent",
    "innerHTML",
    "document.write"
   ],
   "a": 0,
   "e": "Ye HTML run nahi karta."
  },
  {
   "q": "Naya element banane ka method?",
   "o": [
    "newElement",
    "createElement",
    "makeNode"
   ],
   "a": 1,
   "e": "document.createElement."
  },
  {
   "q": "Class on/off karne ka method?",
   "o": [
    "classList.flip",
    "className.swap",
    "classList.toggle"
   ],
   "a": 2,
   "e": "toggle jodta ya hatata hai."
  },
  {
   "q": "Element hatane ka method?",
   "o": [
    "remove",
    "delete",
    "pop"
   ],
   "a": 0,
   "e": "el.remove()."
  },
  {
   "q": "createElement ke baad page par kab dikhta hai?",
   "o": [
    "Turant",
    "append karne par",
    "Reload par"
   ],
   "a": 1,
   "e": "DOM mein jodna padta hai."
  }
 ]
});
