registerLesson(127, {
 "objectives": [
  "Built-in modules use karna",
  "Apna module banana"
 ],
 "html": "<h2>What is this concept?</h2><p>Module code ki alag unit hai: built-in, apni ya npm se.</p><h2>Why do we need it?</h2><p>Code saaf aur reusable rehta hai.</p><h2>Simple Hinglish explanation</h2><p>Built-in ko node: prefix se import karein. Apni file ke liye ./ aur extension likhein. ESM ke liye package.json mein &quot;type&quot;: &quot;module&quot;.</p><h2>Real-world example</h2><p>Toolbox ke alag khaane.</p><h2>Syntax</h2><pre><code class='language-javascript'>import path from &quot;node:path&quot;;\nimport { readFile } from &quot;node:fs/promises&quot;;</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>import { writeFile, readFile } from &quot;node:fs/promises&quot;;\nimport path from &quot;node:path&quot;;\n\nconst file = path.join(process.cwd(), &quot;note.txt&quot;);\nawait writeFile(file, &quot;Hello Node&quot;, &quot;utf8&quot;);\nconsole.log(await readFile(file, &quot;utf8&quot;));\nconsole.log(path.extname(file));</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>node-app/\n├── package.json\n└── app.js   (&quot;type&quot;: &quot;module&quot;)</code></pre><h2>Line-by-line explanation</h2><ul><li>fs/promises async file functions deta hai.</li><li>path.join sahi path banata hai.</li><li>writeFile likhta, readFile padhta hai.</li><li>extname extension deta hai.</li></ul><h2>Expected output</h2><ul><li>Hello Node</li><li>.txt</li></ul><h2>Common mistakes</h2><ul><li>node_modules ko apna module samajhna.</li><li>ESM mein extension bhoolna.</li><li>Sync file calls server mein.</li></ul><h2>Practical assignment</h2><p>math.js banakar do functions export aur import karein.</p><h2>Interview questions</h2><ul><li>Built-in modules ke naam?</li><li>node: prefix kyun?</li><li>Top-level await kab?</li></ul>",
 "quiz": [
  {
   "q": "File module?",
   "o": [
    "node:fs",
    "node:dom",
    "node:css"
   ],
   "a": 0,
   "e": "fs."
  },
  {
   "q": "Apni file import?",
   "o": [
    "\"math\"",
    "\"./math.js\"",
    "<math>"
   ],
   "a": 1,
   "e": "Relative path."
  },
  {
   "q": "Path jodna?",
   "o": [
    "path.add",
    "url.join",
    "path.join"
   ],
   "a": 2,
   "e": "join."
  },
  {
   "q": "ESM chalu karne ko?",
   "o": [
    "\"type\": \"module\"",
    "\"esm\": true",
    "use strict"
   ],
   "a": 0,
   "e": "package.json."
  },
  {
   "q": "Server mein file padhna behtar?",
   "o": [
    "readFileSync har request",
    "promises wala readFile",
    "alert"
   ],
   "a": 1,
   "e": "Non-blocking."
  }
 ]
});
