registerLesson(36, {
 "objectives": [
  "GET aur POST request bhejna",
  "response.ok jaanchna",
  "Headers aur body set karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Fetch API browser ka built-in tareeka hai HTTP requests bhejne ka. Ye Promise lautata hai.</p><h2>Why do we need it?</h2><p>Server se data lene aur bhejne ke liye.</p><h2>Simple Hinglish explanation</h2><p>fetch network fail par reject hota hai, 404 ya 500 par nahi, isliye response.ok jaanchein. POST mein method, Content-Type header aur JSON.stringify wali body dein. response.json() bhi Promise hai.</p><h2>Real-world example</h2><p>Courier bhejna (request) aur delivery report lena (response).</p><h2>Syntax</h2><pre><code class='language-javascript'>const res = await fetch(url, { method, headers, body });\nconst data = await res.json();</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const BASE = &quot;https://jsonplaceholder.typicode.com&quot;;\n\nasync function request(path, options) {\n  const res = await fetch(BASE + path, options);\n  if (!res.ok) throw new Error(&quot;HTTP &quot; + res.status);\n  return res.json();\n}\n\nasync function main() {\n  try {\n    const todo = await request(&quot;/todos/1&quot;);\n    console.log(todo.id);\n    const post = await request(&quot;/posts&quot;, {\n      method: &quot;POST&quot;,\n      headers: { &quot;Content-Type&quot;: &quot;application/json&quot; },\n      body: JSON.stringify({ title: &quot;Hello&quot; })\n    });\n    console.log(post.title);\n  } catch (error) {\n    console.log(error.message);\n  }\n}\nmain();</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-36/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>request helper status jaanchta hai.</li><li>Pehli call GET hai.</li><li>Doosri call POST mein JSON bhejti hai.</li><li>catch dono ki galti sambhalta hai.</li></ul><h2>Expected output</h2><ul><li>1</li><li>Hello (practice API data ko sach mein save nahi karti).</li></ul><h2>Common mistakes</h2><ul><li>response.ok na jaanchna.</li><li>body mein seedha object dena.</li><li>res.json() par await bhoolna.</li></ul><h2>Practical assignment</h2><p>Users list laakar page par dikhayein, loading aur error message ke saath.</p><h2>Interview questions</h2><ul><li>fetch kab reject hota hai?</li><li>CORS kya hai?</li><li>Request cancel kaise karte hain?</li></ul>",
 "quiz": [
  {
   "q": "404 par fetch?",
   "o": [
    "Resolve hota hai, ok false",
    "Reject hota hai",
    "Retry karta hai"
   ],
   "a": 0,
   "e": "Status khud jaanchein."
  },
  {
   "q": "Object ko body mein kaise bhejein?",
   "o": [
    "Seedha",
    "JSON.stringify se",
    "String() se"
   ],
   "a": 1,
   "e": "JSON text chahiye."
  },
  {
   "q": "Default method?",
   "o": [
    "POST",
    "PUT",
    "GET"
   ],
   "a": 2,
   "e": "Method na dein to GET."
  },
  {
   "q": "JSON body padhne ka method?",
   "o": [
    "res.json()",
    "res.body()",
    "JSON.res()"
   ],
   "a": 0,
   "e": "Ye Promise deta hai."
  },
  {
   "q": "Request cancel karne ke liye?",
   "o": [
    "clearTimeout",
    "AbortController",
    "break"
   ],
   "a": 1,
   "e": "signal pass karte hain."
  }
 ]
});
