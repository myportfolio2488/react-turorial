registerLesson(25, {
 "objectives": [
  "LocalStorage aur SessionStorage ka farq",
  "JSON mein data save karna",
  "Error sambhalna"
 ],
 "html": "<h2>What is this concept?</h2><p>Web Storage browser mein key-value string data rakhne ki jagah hai.</p><h2>Why do we need it?</h2><p>Theme, cart ya draft reload ke baad bhi bacha rehta hai.</p><h2>Simple Hinglish explanation</h2><p>localStorage tab tak rehta hai jab tak hataya na jaaye. sessionStorage tab band hote hi khatam. Sirf string save hoti hai, isliye objects par JSON.stringify aur padhte waqt JSON.parse. Passwords jaisa sensitive data yahan na rakhein.</p><h2>Real-world example</h2><p>localStorage ghar ki almari hai, sessionStorage safar ka locker.</p><h2>Syntax</h2><pre><code class='language-javascript'>localStorage.setItem(&quot;key&quot;, JSON.stringify(data));\nJSON.parse(localStorage.getItem(&quot;key&quot;));\nlocalStorage.removeItem(&quot;key&quot;);</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;&lt;meta charset=&quot;UTF-8&quot;&gt;&lt;title&gt;Practice&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n&lt;button id=&quot;btn&quot;&gt;Visit count&lt;/button&gt;\n&lt;p id=&quot;out&quot;&gt;&lt;/p&gt;\n&lt;script&gt;\n  document.getElementById(&quot;btn&quot;).addEventListener(&quot;click&quot;, () =&gt; {\n    let visits = 0;\n    try {\n      visits = Number(localStorage.getItem(&quot;visits&quot;)) + 1;\n      localStorage.setItem(&quot;visits&quot;, visits);\n    } catch (error) {\n      console.error(error);\n    }\n    document.getElementById(&quot;out&quot;).textContent = &quot;Visits: &quot; + visits;\n  });\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-25/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>getItem string ya null deta hai.</li><li>Number(null) 0 hota hai.</li><li>setItem nayi ginti save karta hai.</li><li>try/catch blocked storage sambhalta hai.</li></ul><h2>Expected output</h2><p>Har click par ginti badhti hai aur reload ke baad wahin se aage chalti hai.</p><h2>Common mistakes</h2><ul><li>Object ko stringify kiye bina save karna.</li><li>Token ya password rakhna bina risk samjhe.</li><li>getItem ke null ko na sambhalna.</li></ul><h2>Practical assignment</h2><p>Dark mode button banayein jiski choice reload ke baad bhi yaad rahe.</p><h2>Interview questions</h2><ul><li>localStorage aur sessionStorage mein kya farq hai?</li><li>Cookie se kya farq hai?</li><li>JSON.stringify kyun chahiye?</li></ul><h2>Project: Interactive Todo App</h2><h3 class='h6 fw-bold mt-3'>Requirements and features</h3><p>Task jodna, complete mark karna, delete karna aur reload ke baad bhi list rehna.</p><h3 class='h6 fw-bold mt-3'>Folder structure</h3><p>todo-app/index.html</p><h3 class='h6 fw-bold mt-3'>Setup</h3><p>Install: koi package nahi. VS Code mein folder kholein aur index.html browser mein chalayein, ya python -m http.server.</p><h3 class='h6 fw-bold mt-3'>How it works</h3><p>todos array asli data hai. render usse screen banata hai aur storage mein save karta hai. Ek delegated listener checkbox aur delete sambhalta hai.</p><h3 class='h6 fw-bold mt-3'>Expected output and testing</h3><p>Task jodein, tick karein, reload karein: tick bana rahe. Delete par task hate. Khali task na jude.</p><h3 class='h6 fw-bold mt-3'>Deployment</h3><p>GitHub repo mein push karein aur Settings &gt; Pages se branch chunein.</p><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;&lt;meta charset=&quot;UTF-8&quot;&gt;&lt;title&gt;Practice&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n&lt;form id=&quot;form&quot;&gt;&lt;input id=&quot;text&quot; placeholder=&quot;New task&quot;&gt;&lt;button&gt;Add&lt;/button&gt;&lt;/form&gt;\n&lt;ul id=&quot;list&quot;&gt;&lt;/ul&gt;\n&lt;script&gt;\n  const form = document.getElementById(&quot;form&quot;);\n  const input = document.getElementById(&quot;text&quot;);\n  const list = document.getElementById(&quot;list&quot;);\n  let todos = [];\n  try { todos = JSON.parse(localStorage.getItem(&quot;todos&quot;)) || []; } catch {}\n\n  function render() {\n    list.replaceChildren(...todos.map((todo, i) =&gt; {\n      const li = document.createElement(&quot;li&quot;);\n      const box = document.createElement(&quot;input&quot;);\n      const del = document.createElement(&quot;button&quot;);\n      box.type = &quot;checkbox&quot;;\n      box.checked = todo.done;\n      box.dataset.i = del.dataset.i = i;\n      del.textContent = &quot;Delete&quot;;\n      li.append(box, &quot; &quot; + todo.text + &quot; &quot;, del);\n      return li;\n    }));\n    try { localStorage.setItem(&quot;todos&quot;, JSON.stringify(todos)); } catch {}\n  }\n\n  form.addEventListener(&quot;submit&quot;, e =&gt; {\n    e.preventDefault();\n    const text = input.value.trim();\n    if (!text) return;\n    todos.push({ text, done: false });\n    input.value = &quot;&quot;;\n    render();\n  });\n\n  list.addEventListener(&quot;click&quot;, e =&gt; {\n    const i = Number(e.target.dataset.i);\n    if (e.target.matches(&quot;input&quot;)) todos[i].done = e.target.checked;\n    else if (e.target.matches(&quot;button&quot;)) todos.splice(i, 1);\n    else return;\n    render();\n  });\n  render();\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>",
 "quiz": [
  {
   "q": "Tab band hone par khatam?",
   "o": [
    "sessionStorage",
    "localStorage",
    "Dono nahi"
   ],
   "a": 0,
   "e": "Ye session tak hota hai."
  },
  {
   "q": "Storage mein value kis type ki?",
   "o": [
    "Object",
    "String",
    "Function"
   ],
   "a": 1,
   "e": "Sab string ban jaata hai."
  },
  {
   "q": "Key na ho to getItem?",
   "o": [
    "undefined",
    "0",
    "null"
   ],
   "a": 2,
   "e": "null milta hai."
  },
  {
   "q": "Object save karne se pehle?",
   "o": [
    "JSON.stringify",
    "JSON.parse",
    "Number"
   ],
   "a": 0,
   "e": "String banana padta hai."
  },
  {
   "q": "Ek key hatane ka method?",
   "o": [
    "clear",
    "removeItem",
    "delete"
   ],
   "a": 1,
   "e": "clear sab hata deta hai."
  }
 ]
});
