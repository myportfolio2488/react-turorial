registerLesson(176, {
 "objectives": [
  "\"use server\" action banana",
  "Validate aur revalidate"
 ],
 "html": "<h2>What is this concept?</h2><p>Server Action server par chalne wala function hai jo form se call ho sakta hai.</p><h2>Why do we need it?</h2><p>Alag API likhe bina data badal sakte hain.</p><h2>Simple Hinglish explanation</h2><p>&quot;use server&quot; lagayein aur form action mein dein. Action public endpoint jaisa hai, isliye auth aur validation andar karein. Badlav ke baad revalidatePath se UI taaza karein.</p><h2>Real-world example</h2><p>Form seedha office ke andar pahunchta hai.</p><h2>Syntax</h2><pre><code class='language-jsx'>&lt;form action={addNote}&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/actions.js\n&quot;use server&quot;;\nimport { revalidatePath } from &quot;next/cache&quot;;\nimport { notes } from &quot;@/lib/notes&quot;;\n\nexport async function addNote(formData) {\n  const text = String(formData.get(&quot;text&quot;) ?? &quot;&quot;).trim();\n  if (!text || text.length &gt; 100) return;\n  notes.push(text);\n  revalidatePath(&quot;/&quot;);\n}\n\n// lib/notes.js\nexport const notes = [];\n\n// app/page.js\nimport { Suspense } from &quot;react&quot;;\nimport { connection } from &quot;next/server&quot;;\nimport { addNote } from &quot;./actions&quot;;\nimport { notes } from &quot;@/lib/notes&quot;;\n\nasync function List() {\n  await connection();\n  return &lt;ul&gt;{notes.map((n, i) =&gt; &lt;li key={i}&gt;{n}&lt;/li&gt;)}&lt;/ul&gt;;\n}\n\nexport default function Page() {\n  return (\n    &lt;&gt;\n      &lt;form action={addNote}&gt;\n        &lt;input name=&quot;text&quot; required maxLength={100} /&gt;\n        &lt;button&gt;Add&lt;/button&gt;\n      &lt;/form&gt;\n      &lt;Suspense&gt;&lt;List /&gt;&lt;/Suspense&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>app/\n├── page.js\n└── actions.js\nlib/notes.js</code></pre><h2>Line-by-line explanation</h2><ul><li>Action server par chalti hai.</li><li>formData se text.</li><li>Validation server par.</li><li>revalidatePath list taaza karta hai.</li><li>Memory demo hai, permanent nahi.</li></ul><h2>Expected output</h2><p>Add dabane par note list mein.</p><h2>Common mistakes</h2><ul><li>Auth check bhoolna.</li><li>Client validation par bharosa.</li><li>Memory data ko database samajhna.</li></ul><h2>Practical assignment</h2><p>useActionState se error message dikhayein.</p><h2>Interview questions</h2><ul><li>Server Action kya hai?</li><li>Security kaise?</li><li>revalidatePath vs updateTag?</li></ul>",
 "quiz": [
  {
   "q": "Directive?",
   "o": [
    "use server",
    "use client",
    "use action"
   ],
   "a": 0,
   "e": "use server."
  },
  {
   "q": "Form se kya milta hai?",
   "o": [
    "event",
    "FormData",
    "JSON string"
   ],
   "a": 1,
   "e": "FormData."
  },
  {
   "q": "Action ko public maanein?",
   "o": [
    "Nahi",
    "Sirf GET",
    "Haan, auth jaanchein"
   ],
   "a": 2,
   "e": "Security."
  },
  {
   "q": "UI taaza karne ko?",
   "o": [
    "revalidatePath",
    "reload()",
    "setState server"
   ],
   "a": 0,
   "e": "Cache revalidate."
  },
  {
   "q": "Array index key yahan?",
   "o": [
    "Hamesha best",
    "Sirf append-only demo mein theek",
    "Error"
   ],
   "a": 1,
   "e": "Reorder ho to nahi."
  }
 ]
});
