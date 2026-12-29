registerLesson(155, {
 "objectives": [
  "Hashing aur encryption ka farq",
  "Salt aur cost"
 ],
 "html": "<h2>i</h2><p>bcrypt password hashing function hai.</p><h2>m</h2><p>Database leak ho to bhi asli password seedhe na milein.</p><h2>p</h2><p>Hash one-way hai. Salt har password ko alag hash deta hai aur bcrypt use hash ke andar rakhta hai. Cost (rounds) badhane se hashing dheemi hoti hai. Naye systems mein Argon2id bhi achha vikalp hai.</p><h2>o</h2><p>Atta dekh kar gehun wapas nahi ban sakta.</p><h2>r</h2><pre><code class='language-javascript'>const hash = await bcrypt.hash(pw, 12);\nconst ok = await bcrypt.compare(pw, hash);</code></pre><h2>t</h2><pre><code class='language-javascript'>import bcrypt from &quot;bcrypt&quot;;\n\nconst a = await bcrypt.hash(&quot;secret123&quot;, 12);\nconst b = await bcrypt.hash(&quot;secret123&quot;, 12);\nconsole.log(a === b);\nconsole.log(await bcrypt.compare(&quot;secret123&quot;, a));\nconsole.log(await bcrypt.compare(&quot;wrong&quot;, a));</code></pre><h2> </h2><pre><code class='language-markup'>auth-app/   (&quot;type&quot;: &quot;module&quot;; npm install bcrypt)\n├── .env\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>e</h2><ul><li>Same password do baar hash hua.</li><li>Salt ki wajah se hash alag.</li><li>compare hash se salt nikaal kar jaanchta hai.</li></ul><h2>x</h2><ul><li>false</li><li>true</li><li>false</li></ul><h2>p</h2><ul><li>SHA-256 se seedha password hash.</li><li>Do hash ko === se milana.</li><li>Cost bahut kam.</li></ul><h2>r</h2><p>Cost 10 aur 13 ka time console.time se naapein.</p><h2>e</h2><ul><li>Salt kya hai?</li><li>Hash vs encryption?</li><li>Rainbow table?</li></ul>",
 "quiz": [
  {
   "q": "Hash kaisa hai?",
   "o": [
    "One-way",
    "Two-way",
    "Plain"
   ],
   "a": 0,
   "e": "Wapas nahi."
  },
  {
   "q": "Salt ka kaam?",
   "o": [
    "Speed badhana",
    "Same password ke hash alag karna",
    "Compress"
   ],
   "a": 1,
   "e": "Unique."
  },
  {
   "q": "Cost badhane se?",
   "o": [
    "Tez",
    "Chhota",
    "Dheema"
   ],
   "a": 2,
   "e": "Brute force mehenga."
  },
  {
   "q": "Verify kaise?",
   "o": [
    "compare",
    "decrypt",
    "parse"
   ],
   "a": 0,
   "e": "compare."
  },
  {
   "q": "Salt kahan rehta hai?",
   "o": [
    "Alag zaroori",
    "bcrypt hash ke andar",
    "Browser"
   ],
   "a": 1,
   "e": "Embedded."
  }
 ]
});
