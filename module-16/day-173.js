registerLesson(173, {
 "objectives": [
  "Cached aur fresh data ka farq",
  "cacheLife aur Suspense"
 ],
 "html": "<h2>What is this concept?</h2><p>Next.js mein Server Component seedha data la sakta hai.</p><h2>Why do we need it?</h2><p>Fast page aur sahi taaza data dono chahiye.</p><h2>Simple Hinglish explanation</h2><p>Cache Components mein caching opt-in hai. Kam badalne wale data par &quot;use cache&quot; aur cacheLife. Har request wala data Suspense ke andar. connection() batata hai ki ye kaam request par ho.</p><h2>Real-world example</h2><p>Akhbaar (cached) banaam live score (fresh).</p><h2>Syntax</h2><pre><code class='language-jsx'>&quot;use cache&quot;;\ncacheLife(&quot;hours&quot;);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>// app/page.js\nimport { Suspense } from &quot;react&quot;;\nimport { cacheLife } from &quot;next/cache&quot;;\nimport { connection } from &quot;next/server&quot;;\n\nasync function getPlans() {\n  &quot;use cache&quot;;\n  cacheLife(&quot;hours&quot;);\n  return [&quot;Free&quot;, &quot;Pro&quot;];\n}\n\nasync function Users() {\n  await connection();\n  const res = await fetch(&quot;https://jsonplaceholder.typicode.com/users&quot;);\n  if (!res.ok) throw new Error(&quot;Could not load users&quot;);\n  const users = await res.json();\n  return &lt;ul&gt;{users.map(u =&gt; &lt;li key={u.id}&gt;{u.name}&lt;/li&gt;)}&lt;/ul&gt;;\n}\n\nexport default async function Page() {\n  const plans = await getPlans();\n  return (\n    &lt;&gt;\n      &lt;p&gt;Plans: {plans.join(&quot;, &quot;)}&lt;/p&gt;\n      &lt;Suspense fallback={&lt;p&gt;Loading users...&lt;/p&gt;}&gt;&lt;Users /&gt;&lt;/Suspense&gt;\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>app/page.js\nnext.config.mjs  (cacheComponents: true)</code></pre><h2>Line-by-line explanation</h2><ul><li>getPlans cache hota hai.</li><li>Users har request par chalta hai.</li><li>Suspense baaki page ko rokne nahi deta.</li><li>res.ok jaancha.</li></ul><h2>Expected output</h2><p>Plans turant, users thodi der mein.</p><h2>Common mistakes</h2><ul><li>Har cheez cache karna, private data bhi.</li><li>Uncached data bina Suspense.</li><li>waterfall banana.</li></ul><h2>Practical assignment</h2><p>Posts ka alag Suspense section jodein.</p><h2>Interview questions</h2><ul><li>use cache kya?</li><li>Parallel fetching?</li><li>Revalidation?</li></ul>",
 "quiz": [
  {
   "q": "Cache directive?",
   "o": [
    "use cache",
    "use memo",
    "use store"
   ],
   "a": 0,
   "e": "use cache."
  },
  {
   "q": "Cache ki umar?",
   "o": [
    "setAge",
    "cacheLife",
    "ttlCSS"
   ],
   "a": 1,
   "e": "cacheLife."
  },
  {
   "q": "Fresh data kis mein?",
   "o": [
    "head",
    "metadata",
    "Suspense"
   ],
   "a": 2,
   "e": "Boundary."
  },
  {
   "q": "Server Component fetch?",
   "o": [
    "Seedha await",
    "useEffect zaroori",
    "Nahi ho sakta"
   ],
   "a": 0,
   "e": "async."
  },
  {
   "q": "User ka private data shared cache mein?",
   "o": [
    "Theek",
    "Khatarnak",
    "Zaroori"
   ],
   "a": 1,
   "e": "Leak."
  }
 ]
});
