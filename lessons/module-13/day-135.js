registerLesson(135, {
 "objectives": [
  "Env variables padhna",
  "Secrets ko Git se bahar rakhna"
 ],
 "html": "<h2>i</h2><p>Environment variables code ke bahar rakhi configuration hain.</p><h2>m</h2><p>Port, database URL aur secrets har environment mein alag hote hain.</p><h2>p</h2><p>.env file banayein, node --env-file=.env app.js chalayein aur process.env se padhein. .env ko .gitignore mein daalein aur .env.example commit karein.</p><h2>o</h2><p>Ghar ki chaabi code mein nahi, jeb mein.</p><h2>r</h2><pre><code class='language-bash'>node --env-file=.env app.js</code></pre><h2>t</h2><pre><code class='language-javascript'>const PORT = Number(process.env.PORT) || 3000;\nconst APP_NAME = process.env.APP_NAME ?? &quot;My API&quot;;\n\nif (!process.env.API_SECRET) console.log(&quot;API_SECRET is not set&quot;);\nconsole.log(`${APP_NAME} on port ${PORT}`);</code></pre><h2> </h2><pre><code class='language-markup'>node-app/\n├── .env          (PORT=4000, APP_NAME=Shop API)\n├── .env.example\n├── .gitignore    (.env, node_modules)\n└── app.js</code></pre><h2>e</h2><ul><li>Number string port ko number banata hai.</li><li>?? default naam deta hai.</li><li>Secret ki value print nahi ki.</li></ul><h2>x</h2><p>--env-file ke saath Shop API on port 4000; bina file My API on port 3000 (secret warning ke saath).</p><h2>p</h2><ul><li>.env commit karna.</li><li>Secret log karna.</li><li>Values ko number samajhna.</li></ul><h2>r</h2><p>Zaroori variable na ho to app band karne wala check likhein.</p><h2>e</h2><ul><li>12-factor config?</li><li>.env.example kyun?</li><li>Leak ho to kya karein?</li></ul>",
 "quiz": [
  {
   "q": "Env kahan se padhein?",
   "o": [
    "process.env",
    "window.env",
    "req.env"
   ],
   "a": 0,
   "e": "process.env."
  },
  {
   "q": ".env ko kya karein?",
   "o": [
    "Commit",
    ".gitignore",
    "README mein"
   ],
   "a": 1,
   "e": "Secret."
  },
  {
   "q": "process.env value ka type?",
   "o": [
    "Number",
    "Object",
    "String"
   ],
   "a": 2,
   "e": "String."
  },
  {
   "q": "Secret leak ho to?",
   "o": [
    "Turant rotate",
    "Bhool jaayein",
    "Rename file"
   ],
   "a": 0,
   "e": "Badlein."
  },
  {
   "q": "Built-in loader flag?",
   "o": [
    "--dotenv",
    "--env-file",
    "--config"
   ],
   "a": 1,
   "e": "--env-file."
  }
 ]
});
