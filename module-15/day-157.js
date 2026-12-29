registerLesson(157, {
 "objectives": [
  "Access aur refresh token ka role",
  "Rotation aur revoke"
 ],
 "html": "<h2>i</h2><p>Access token chhoti umar ka, refresh token naya access token lene ke liye.</p><h2>m</h2><p>Chori ka nuksaan kam ho aur user baar-baar login na kare.</p><h2>p</h2><p>Refresh token random ho, server par uska hash rakhein, har use par badlein (rotation) aur logout par hatayein. Browser mein HttpOnly, Secure, SameSite cookie mein rakhein; cookie auth mein CSRF ka dhyan rakhein.</p><h2>o</h2><p>Din ka gate pass aur membership card.</p><h2>r</h2><pre><code class='language-javascript'>res.cookie(&quot;rt&quot;, token, { httpOnly: true, secure: true, sameSite: &quot;strict&quot; });</code></pre><h2>t</h2><pre><code class='language-javascript'>import { randomBytes, createHash } from &quot;node:crypto&quot;;\n\nconst store = new Map();\nconst hash = t =&gt; createHash(&quot;sha256&quot;).update(t).digest(&quot;hex&quot;);\n\nfunction issue(userId) {\n  const token = randomBytes(32).toString(&quot;hex&quot;);\n  store.set(hash(token), { userId, expires: Date.now() + 7 * 86400000 });\n  return token;\n}\nfunction rotate(token) {\n  const key = hash(token);\n  const record = store.get(key);\n  store.delete(key);\n  if (!record || record.expires &lt; Date.now()) return null;\n  return issue(record.userId);\n}\nconst first = issue(&quot;u1&quot;);\nconst second = rotate(first);\nconsole.log(Boolean(second), rotate(first));</code></pre><h2> </h2><pre><code class='language-markup'>auth-app/   (&quot;type&quot;: &quot;module&quot;; npm install koi nahi)\n├── .env\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>e</h2><ul><li>Token random bytes hai.</li><li>Store mein sirf hash.</li><li>rotate purana delete karta hai.</li><li>Purana token dobara nahi chalta.</li></ul><h2>x</h2><p>true null</p><h2>p</h2><ul><li>Refresh token localStorage mein.</li><li>Rotation na karna.</li><li>Logout par server se na hatana.</li></ul><h2>r</h2><p>Logout function revoke(token) likhein.</p><h2>e</h2><ul><li>Do token kyun?</li><li>Rotation kya hai?</li><li>CSRF kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Lambi umar kis ki?",
   "o": [
    "Refresh",
    "Access",
    "Dono nahi"
   ],
   "a": 0,
   "e": "Refresh."
  },
  {
   "q": "Server par kya rakhein?",
   "o": [
    "Plain token",
    "Token ka hash",
    "Password"
   ],
   "a": 1,
   "e": "Hash."
  },
  {
   "q": "JS se na padha jaaye?",
   "o": [
    "secure",
    "path",
    "httpOnly"
   ],
   "a": 2,
   "e": "httpOnly."
  },
  {
   "q": "Rotation matlab?",
   "o": [
    "Use par naya, purana band",
    "Token ghumana UI mein",
    "Password badalna"
   ],
   "a": 0,
   "e": "One-time."
  },
  {
   "q": "Logout par?",
   "o": [
    "Kuchh nahi",
    "Server par revoke",
    "Page rang badlo"
   ],
   "a": 1,
   "e": "Revoke."
  }
 ]
});
