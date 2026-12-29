registerLesson(172, {
 "objectives": [
  "GET aur POST handler likhna",
  "Status code dena"
 ],
 "html": "<h2>What is this concept?</h2><p>Route Handler app/ ke andar API endpoint banata hai.</p><h2>Why do we need it?</h2><p>Mobile app, webhook ya client fetch ke liye API chahiye.</p><h2>Simple Hinglish explanation</h2><p>route.js mein GET, POST naam ke functions export karein. Web Request aur Response use hote hain. Input validate karein. Ek segment mein page.js aur route.js saath nahi.</p><h2>Real-world example</h2><p>Restaurant ki takeaway khidki.</p><h2>Syntax</h2><pre><code class='language-jsx'>export async function POST(request) {}</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/api/todos/route.js\nconst todos = [{ id: 1, title: &quot;Learn Next&quot; }];\n\nexport async function GET() {\n  return Response.json(todos);\n}\n\nexport async function POST(request) {\n  const body = await request.json().catch(() =&gt; null);\n  const title = typeof body?.title === &quot;string&quot; ? body.title.trim() : &quot;&quot;;\n  if (!title) return Response.json({ error: &quot;Title required&quot; }, { status: 400 });\n  const todo = { id: todos.length + 1, title };\n  todos.push(todo);\n  return Response.json(todo, { status: 201 });\n}\n\n// app/page.js\nexport default function Page() {\n  return &lt;a href=&quot;/api/todos&quot;&gt;View todos API&lt;/a&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>app/\n├── page.js\n└── api/todos/route.js</code></pre><h2>Line-by-line explanation</h2><ul><li>GET list deta hai.</li><li>Galat JSON par null.</li><li>Validation 400.</li><li>Success 201. Memory data permanent nahi.</li></ul><h2>Expected output</h2><p>/api/todos par JSON list.</p><h2>Common mistakes</h2><ul><li>Memory ko database samajhna.</li><li>Auth na lagana.</li><li>Apne hi Server Component se apni API fetch karna.</li></ul><h2>Practical assignment</h2><p>DELETE handler api/todos/[id] mein likhein.</p><h2>Interview questions</h2><ul><li>Route handler vs Server Action?</li><li>Request object?</li><li>Proxy kya hai?</li></ul>",
 "quiz": [
  {
   "q": "File ka naam?",
   "o": [
    "route.js",
    "api.js",
    "handler.css"
   ],
   "a": 0,
   "e": "route."
  },
  {
   "q": "POST body padhna?",
   "o": [
    "request.body.json",
    "await request.json()",
    "req.params"
   ],
   "a": 1,
   "e": "json()."
  },
  {
   "q": "Create status?",
   "o": [
    "200",
    "204",
    "201"
   ],
   "a": 2,
   "e": "201."
  },
  {
   "q": "JSON response?",
   "o": [
    "Response.json()",
    "res.send()",
    "print()"
   ],
   "a": 0,
   "e": "Web API."
  },
  {
   "q": "Next 16 mein middleware ka naya naam?",
   "o": [
    "guard",
    "proxy",
    "filter"
   ],
   "a": 1,
   "e": "proxy.js."
  }
 ]
});
