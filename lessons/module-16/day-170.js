registerLesson(170, {
 "objectives": [
  "[id] folder se dynamic route",
  "params await karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Dynamic route ek hi page se kai URLs sambhalta hai.</p><h2>Why do we need it?</h2><p>Product aur blog detail pages ke liye.</p><h2>Simple Hinglish explanation</h2><p>Folder ka naam [id] rakhein. params Promise hai, await karein. Cache Components mein runtime params padhne wala hissa Suspense mein rakhein. Na mile to notFound().</p><h2>Real-world example</h2><p>Ek form, har student ka alag roll number.</p><h2>Syntax</h2><pre><code class='language-jsx'>const { id } = await params;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/page.js\nimport Link from &quot;next/link&quot;;\n\nexport default function Home() {\n  return &lt;Link href=&quot;/books/1&quot;&gt;Open book 1&lt;/Link&gt;;\n}\n\n// app/books/[id]/page.js\nimport { Suspense } from &quot;react&quot;;\nimport { notFound } from &quot;next/navigation&quot;;\n\nconst books = { &quot;1&quot;: &quot;Learning React&quot;, &quot;2&quot;: &quot;Learning Next&quot; };\n\nasync function Book({ params }) {\n  const { id } = await params;\n  if (!books[id]) notFound();\n  return &lt;h1&gt;{books[id]}&lt;/h1&gt;;\n}\n\nexport default function Page({ params }) {\n  return (\n    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;\n      &lt;Book params={params} /&gt;\n    &lt;/Suspense&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>app/\n├── page.js\n└── books/[id]/page.js</code></pre><h2>Line-by-line explanation</h2><ul><li>[id] URL ka hissa pakadta hai.</li><li>params Book mein await hota hai.</li><li>Suspense fallback deta hai.</li><li>notFound galat id par.</li></ul><h2>Expected output</h2><p>/books/1 par Learning React; /books/9 par not-found UI.</p><h2>Common mistakes</h2><ul><li>params.id bina await.</li><li>Id ko number maanna.</li><li>Suspense bhoolna.</li></ul><h2>Practical assignment</h2><p>/users/[userId] page banayein.</p><h2>Interview questions</h2><ul><li>generateStaticParams kya hai?</li><li>Catch-all route?</li><li>notFound kya karta hai?</li></ul>",
 "quiz": [
  {
   "q": "Dynamic folder?",
   "o": [
    "[id]",
    ":id",
    "{id}"
   ],
   "a": 0,
   "e": "Brackets."
  },
  {
   "q": "params kya hai?",
   "o": [
    "String",
    "Promise",
    "Array"
   ],
   "a": 1,
   "e": "Await karein."
  },
  {
   "q": "Galat id par?",
   "o": [
    "crash",
    "alert",
    "notFound()"
   ],
   "a": 2,
   "e": "404 UI."
  },
  {
   "q": "Catch-all syntax?",
   "o": [
    "[...slug]",
    "[slug*]",
    "(slug)"
   ],
   "a": 0,
   "e": "Three dots."
  },
  {
   "q": "Param ka type?",
   "o": [
    "Number",
    "String",
    "Boolean"
   ],
   "a": 1,
   "e": "String."
  }
 ]
});
