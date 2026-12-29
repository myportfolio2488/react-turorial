registerLesson(140, {
 "objectives": [
  "Database ki zarurat samajhna",
  "CRUD aur index ka matlab"
 ],
 "html": "<h2>i</h2><p>Database data ko organized aur permanent rakhne ka system hai.</p><h2>m</h2><p>Memory ka data server restart par mit jaata hai.</p><h2>p</h2><p>DBMS data save, search aur update karta hai, aur kai users ek saath sambhalta hai. CRUD chaar basic kaam hain. Index khojne ko tez karta hai.</p><h2>o</h2><p>Library ka catalogue aur almari.</p><h2>r</h2><pre><code class='language-javascript'>Create, Read, Update, Delete</code></pre><h2>t</h2><pre><code class='language-javascript'>const table = [{ id: 1, name: &quot;Asha&quot; }, { id: 2, name: &quot;Ravi&quot; }];\nconst index = new Map(table.map(row =&gt; [row.id, row]));\n\nconsole.log(index.get(2).name);\nconsole.log(table.filter(r =&gt; r.name.startsWith(&quot;A&quot;)).length);</code></pre><h2> </h2><pre><code class='language-markup'>node-app/\n└── app.js  (node app.js)</code></pre><h2>{</h2><ul><li>table records ki list hai.</li><li>index id se seedha record deta hai.</li><li>filter har record dekhta hai.</li><li>Ye sirf samjhane ke liye memory demo hai.</li></ul><h2> </h2><ul><li>Ravi</li><li>1</li></ul><h2>M</h2><ul><li>Array ko database samajhna.</li><li>Backup na lena.</li><li>Har field par index.</li></ul><h2>o</h2><p>Books ke liye CRUD operations plain array par likhein.</p><h2>n</h2><ul><li>DBMS kya hai?</li><li>Index kya hai?</li><li>ACID kya hai?</li></ul>",
 "quiz": [
  {
   "q": "CRUD mein R?",
   "o": [
    "Read",
    "Run",
    "Remove"
   ],
   "a": 0,
   "e": "Read."
  },
  {
   "q": "Index ka fayda?",
   "o": [
    "Kam storage",
    "Tez search",
    "Backup"
   ],
   "a": 1,
   "e": "Lookup tez."
  },
  {
   "q": "Memory data restart par?",
   "o": [
    "Bachta hai",
    "Copy hota hai",
    "Mit jaata hai"
   ],
   "a": 2,
   "e": "RAM."
  },
  {
   "q": "DBMS kya karta hai?",
   "o": [
    "Data manage",
    "CSS",
    "Hosting only"
   ],
   "a": 0,
   "e": "Management."
  },
  {
   "q": "Index ki keemat?",
   "o": [
    "Muft",
    "Extra storage aur write cost",
    "Delete data"
   ],
   "a": 1,
   "e": "Trade-off."
  }
 ]
});
