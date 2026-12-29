registerLesson(143, {
 "objectives": [
  "Atlas cluster banana",
  "Secure connection string"
 ],
 "html": "<h2>i</h2><p>MongoDB Atlas managed cloud database service hai.</p><h2>m</h2><p>Apna server chalaye bina database milta hai.</p><h2>p</h2><p>Account banakar free cluster banayein, database user banayein, Network Access mein apna IP allow karein, phir Connect se driver URI copy karein. Screens ke naam badal sakte hain. 0.0.0.0/0 sabko allow karta hai, isse bachein.</p><h2>o</h2><p>Bank locker: jagah unki, chaabi aapki.</p><h2>r</h2><pre><code class='language-bash'># .env\nMONGODB_URI=mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/course</code></pre><h2>t</h2><pre><code class='language-javascript'>import { MongoClient } from &quot;mongodb&quot;;\n\nconst client = new MongoClient(process.env.MONGODB_URI);\ntry {\n  await client.connect();\n  const db = client.db(&quot;course&quot;);\n  await db.command({ ping: 1 });\n  console.log(&quot;Atlas connection OK&quot;);\n} catch (error) {\n  console.log(&quot;Connection failed:&quot;, error.name);\n  process.exitCode = 1;\n} finally {\n  await client.close();\n}</code></pre><h2> </h2><pre><code class='language-markup'>mongo-app/\n├── .env         (apni Atlas URI; Git mein nahi)\n├── .gitignore\n└── app.js</code></pre><h2>{</h2><ul><li>Atlas ki URI .env mein hai.</li><li>ping se jaanch.</li><li>catch galti ka naam dikhata hai.</li><li>Password log nahi hota.</li></ul><h2> </h2><p>Sahi setup par Atlas connection OK.</p><h2>M</h2><ul><li>IP allow na karna.</li><li>Password ke special characters encode na karna.</li><li>URI GitHub par daalna.</li></ul><h2>o</h2><p>Atlas par cluster bana kar ping chalayein.</p><h2>n</h2><ul><li>Atlas kya hai?</li><li>IP access list kyun?</li><li>Database user aur account user farq?</li></ul>",
 "quiz": [
  {
   "q": "Atlas kya hai?",
   "o": [
    "Managed MongoDB cloud",
    "Code editor",
    "Frontend library"
   ],
   "a": 0,
   "e": "Cloud DB."
  },
  {
   "q": "URI kahan rakhein?",
   "o": [
    "README",
    ".env",
    "HTML"
   ],
   "a": 1,
   "e": "Secret."
  },
  {
   "q": "Sabko allow karne wala entry?",
   "o": [
    "127.0.0.1",
    "localhost",
    "0.0.0.0/0"
   ],
   "a": 2,
   "e": "Risky."
  },
  {
   "q": "Atlas URI ka prefix?",
   "o": [
    "mongodb+srv://",
    "http://",
    "ftp://"
   ],
   "a": 0,
   "e": "SRV."
  },
  {
   "q": "Password mein @ ho to?",
   "o": [
    "Waisa hi",
    "URL encode",
    "Hata dein URI"
   ],
   "a": 1,
   "e": "%40."
  }
 ]
});
