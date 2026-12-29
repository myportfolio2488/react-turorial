registerLesson(177, {
 "objectives": [
  "Module ke concepts jodna",
  "Job board banana"
 ],
 "html": "<h2>What is this concept?</h2><p>Next.js practical project: list, search, detail aur not-found wala Job Board.</p><h2>Why do we need it?</h2><p>Routing, server components aur metadata saath practice.</p><h2>Simple Hinglish explanation</h2><p>Requirements: job list, search, detail page, 404, title. Setup: npx create-next-app@latest job-board --js --app. Testing: search, detail, galat id. Deploy: GitHub push karke Vercel ya kisi Node host par; pehle npm run build. Data local file mein hai.</p><h2>Real-world example</h2><p>Chhota Naukri portal.</p><h2>Syntax</h2><pre><code class='language-jsx'>lib -&gt; server page -&gt; dynamic route</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// lib/jobs.js\nexport const jobs = [\n  { id: &quot;1&quot;, title: &quot;React Developer&quot;, city: &quot;Pune&quot; },\n  { id: &quot;2&quot;, title: &quot;Node Developer&quot;, city: &quot;Delhi&quot; }\n];\n\n// app/layout.js\nexport const metadata = { title: &quot;Job Board&quot; };\nexport default function RootLayout({ children }) {\n  return &lt;html lang=&quot;en&quot;&gt;&lt;body&gt;{children}&lt;/body&gt;&lt;/html&gt;;\n}\n\n// app/page.js\nimport JobList from &quot;@/components/JobList&quot;;\nimport { jobs } from &quot;@/lib/jobs&quot;;\nexport default function Home() {\n  return &lt;&gt;&lt;h1&gt;Jobs&lt;/h1&gt;&lt;JobList jobs={jobs} /&gt;&lt;/&gt;;\n}\n\n// components/JobList.js\n&quot;use client&quot;;\nimport Link from &quot;next/link&quot;;\nimport { useState } from &quot;react&quot;;\nexport default function JobList({ jobs }) {\n  const [q, setQ] = useState(&quot;&quot;);\n  const found = jobs.filter(j =&gt; (j.title + &quot; &quot; + j.city).toLowerCase().includes(q.toLowerCase()));\n  return (\n    &lt;&gt;\n      &lt;input value={q} onChange={e =&gt; setQ(e.target.value)} placeholder=&quot;Search jobs&quot; /&gt;\n      &lt;ul&gt;{found.map(j =&gt; &lt;li key={j.id}&gt;&lt;Link href={`/jobs/${j.id}`}&gt;{j.title}&lt;/Link&gt;&lt;/li&gt;)}&lt;/ul&gt;\n      {found.length === 0 &amp;&amp; &lt;p&gt;No jobs found&lt;/p&gt;}\n    &lt;/&gt;\n  );\n}\n\n// app/jobs/[id]/page.js\nimport { notFound } from &quot;next/navigation&quot;;\nimport { jobs } from &quot;@/lib/jobs&quot;;\n\nexport function generateStaticParams() {\n  return jobs.map(j =&gt; ({ id: j.id }));\n}\nexport default async function JobPage({ params }) {\n  const { id } = await params;\n  const job = jobs.find(j =&gt; j.id === id);\n  if (!job) notFound();\n  return &lt;&gt;&lt;h1&gt;{job.title}&lt;/h1&gt;&lt;p&gt;{job.city}&lt;/p&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>job-board/\n├── app/layout.js, page.js, jobs/[id]/page.js\n├── components/JobList.js\n└── lib/jobs.js</code></pre><h2>Line-by-line explanation</h2><ul><li>lib mein data.</li><li>Home server par, search client mein.</li><li>generateStaticParams pages pehle banata hai.</li><li>notFound galat id par.</li></ul><h2>Expected output</h2><p>Search pune par React Developer; click par detail.</p><h2>Common mistakes</h2><ul><li>Poora page client banana.</li><li>params await na karna.</li><li>Build test kiye bina deploy.</li></ul><h2>Practical assignment</h2><p>Database aur apply form (Server Action) jodein.</p><h2>Interview questions</h2><ul><li>Static vs dynamic rendering?</li><li>generateStaticParams?</li><li>Server-client split kyun?</li></ul>",
 "quiz": [
  {
   "q": "Search state kahan?",
   "o": [
    "Client Component",
    "Server Component",
    "metadata"
   ],
   "a": 0,
   "e": "useState."
  },
  {
   "q": "Pehle se params dene wala?",
   "o": [
    "getPaths",
    "generateStaticParams",
    "staticList"
   ],
   "a": 1,
   "e": "App Router."
  },
  {
   "q": "Galat id?",
   "o": [
    "redirect loop",
    "crash",
    "notFound()"
   ],
   "a": 2,
   "e": "404."
  },
  {
   "q": "Deploy se pehle?",
   "o": [
    "npm run build",
    "npm run dev only",
    "Kuchh nahi"
   ],
   "a": 0,
   "e": "Verify."
  },
  {
   "q": "Detail route folder?",
   "o": [
    "jobs/:id",
    "jobs/[id]",
    "jobs-id"
   ],
   "a": 1,
   "e": "Brackets."
  }
 ]
});
