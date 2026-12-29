registerLesson(141, {
 "objectives": [
  "SQL aur NoSQL compare karna",
  "Kab kya chunna"
 ],
 "html": "<h2>i</h2><p>SQL databases tables aur relations use karte hain; NoSQL mein document, key-value jaise models hain.</p><h2>m</h2><p>Data ke shape ke hisaab se database chunna padta hai.</p><h2>p</h2><p>SQL mein fixed schema aur JOIN. MongoDB mein JSON jaise documents aur flexible schema. Dono transactions aur scale kar sakte hain; chunav access pattern par hai.</p><h2>o</h2><p>Excel sheet banaam har grahak ki apni file.</p><h2>r</h2><pre><code class='language-sql'>SELECT name FROM users WHERE id = 1;\n// MongoDB: db.users.find({ _id: 1 }, { name: 1 })</code></pre><h2>t</h2><pre><code class='language-javascript'>const userRows = [{ id: 1, name: &quot;Asha&quot; }];\nconst orderRows = [{ userId: 1, item: &quot;Pen&quot; }];\nconst joined = userRows.map(u =&gt; ({ ...u, orders: orderRows.filter(o =&gt; o.userId === u.id).map(o =&gt; o.item) }));\n\nconsole.log(JSON.stringify(joined[0]));</code></pre><h2> </h2><pre><code class='language-markup'>node-app/\n└── app.js  (node app.js)</code></pre><h2>{</h2><ul><li>Do arrays do tables jaise hain.</li><li>filter userId se relation jodta hai.</li><li>Result ek document jaisa banta hai.</li></ul><h2> </h2><p>{&quot;id&quot;:1,&quot;name&quot;:&quot;Asha&quot;,&quot;orders&quot;:[&quot;Pen&quot;]}</p><h2>M</h2><ul><li>NoSQL ko schema-free design samajhna.</li><li>Har project mein ek hi database.</li><li>Relations bhool jaana.</li></ul><h2>o</h2><p>Blog ka data table aur document dono tarah design karein.</p><h2>n</h2><ul><li>SQL vs NoSQL?</li><li>JOIN kya hai?</li><li>Normalization kya hai?</li></ul>",
 "quiz": [
  {
   "q": "SQL data ka roop?",
   "o": [
    "Tables",
    "Sirf files",
    "Images"
   ],
   "a": 0,
   "e": "Rows aur columns."
  },
  {
   "q": "MongoDB ka model?",
   "o": [
    "Graph only",
    "Document",
    "Table only"
   ],
   "a": 1,
   "e": "Document."
  },
  {
   "q": "Tables jodne ko?",
   "o": [
    "MERGE CSS",
    "PUSH",
    "JOIN"
   ],
   "a": 2,
   "e": "JOIN."
  },
  {
   "q": "Chunav kis par?",
   "o": [
    "Data aur access pattern",
    "Logo",
    "File naam"
   ],
   "a": 0,
   "e": "Zarurat."
  },
  {
   "q": "MongoDB transactions?",
   "o": [
    "Bilkul nahi",
    "Support karta hai",
    "Sirf SQL"
   ],
   "a": 1,
   "e": "Multi-document bhi."
  }
 ]
});
