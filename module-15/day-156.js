registerLesson(156, {
 "objectives": [
  "JWT banana aur verify karna",
  "Payload kya rakhein"
 ],
 "html": "<h2>i</h2><p>JWT signed token hai jisme claims hote hain.</p><h2>m</h2><p>Server har request par user pehchaan sake.</p><h2>p</h2><p>header.payload.signature. Payload encrypted nahi, sirf signed hai, isliye secrets na rakhein. Chhoti expiry dein, verify mein algorithm fix karein aur lamba random secret .env mein rakhein.</p><h2>o</h2><p>Mohar laga pass: padh sab sakte hain, badal koi nahi.</p><h2>r</h2><pre><code class='language-javascript'>jwt.sign({ sub }, secret, { expiresIn: &quot;15m&quot; });\njwt.verify(token, secret, { algorithms: [&quot;HS256&quot;] });</code></pre><h2>t</h2><pre><code class='language-javascript'>import jwt from &quot;jsonwebtoken&quot;;\nimport { randomBytes } from &quot;node:crypto&quot;;\n\n// Asli app mein secret process.env se aayega\nconst secret = randomBytes(32).toString(&quot;hex&quot;);\nconst token = jwt.sign({ sub: &quot;u1&quot;, role: &quot;user&quot; }, secret, { expiresIn: &quot;15m&quot; });\n\nconsole.log(token.split(&quot;.&quot;).length);\nconsole.log(jwt.verify(token, secret, { algorithms: [&quot;HS256&quot;] }).sub);\ntry {\n  jwt.verify(token + &quot;x&quot;, secret, { algorithms: [&quot;HS256&quot;] });\n} catch (e) {\n  console.log(e.message);\n}</code></pre><h2> </h2><pre><code class='language-markup'>auth-app/   (&quot;type&quot;: &quot;module&quot;; npm install jsonwebtoken)\n├── .env\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>e</h2><ul><li>sign claims aur expiry ke saath token banata hai.</li><li>Token ke teen hisse.</li><li>verify signature aur expiry jaanchta hai.</li><li>Chheda hua token fail.</li></ul><h2>x</h2><ul><li>3</li><li>u1</li><li>invalid signature</li></ul><h2>p</h2><ul><li>decode ko verify samajhna.</li><li>Password payload mein.</li><li>Expiry na dena.</li></ul><h2>r</h2><p>Expired token banakar error dekhein.</p><h2>e</h2><ul><li>JWT ke hisse?</li><li>JWT revoke kaise?</li><li>sign vs encrypt?</li></ul>",
 "quiz": [
  {
   "q": "JWT payload?",
   "o": [
    "Padha ja sakta hai",
    "Encrypted hamesha",
    "Server par hi"
   ],
   "a": 0,
   "e": "Base64url."
  },
  {
   "q": "Signature jaanchne wala?",
   "o": [
    "decode",
    "verify",
    "parse"
   ],
   "a": 1,
   "e": "verify."
  },
  {
   "q": "Expiry claim option?",
   "o": [
    "ttl",
    "till",
    "expiresIn"
   ],
   "a": 2,
   "e": "expiresIn."
  },
  {
   "q": "Secret kahan?",
   "o": [
    ".env / secret manager",
    "React code",
    "Git"
   ],
   "a": 0,
   "e": "Secret."
  },
  {
   "q": "Payload mein kya nahi?",
   "o": [
    "sub",
    "password",
    "role"
   ],
   "a": 1,
   "e": "Sensitive."
  }
 ]
});
