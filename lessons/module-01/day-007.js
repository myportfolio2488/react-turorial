registerLesson(7, {
 "objectives": [
  "HTTP methods aur status codes pehchanna",
  "HTTPS ka fayda samajhna",
  "fetch se API call karna"
 ],
 "html": "<h2>What is this concept?</h2><p>HTTP client aur server ke beech baat karne ka niyam hai. HTTPS wahi baat encrypted connection par karta hai. API wo interface hai jisse ek program dusre se data maangta hai.</p><h2>Why do we need it?</h2><p>Weather, payments aur login jaise features API se data lete-dete hain.</p><h2>Simple Hinglish explanation</h2><p>Request mein method, URL, headers aur kabhi body hoti hai. GET padhta hai, POST banata hai, PUT badalta hai, PATCH thoda badalta hai, DELETE hatata hai. Status 2xx safalta, 4xx request ki galti, 5xx server ki galti.</p><h2>Real-world example</h2><p>Waiter order (request) le jaata hai aur khana ya mana (response) lekar aata hai.</p><h2>Syntax</h2><pre><code class='language-javascript'>const response = await fetch(url);\nif (!response.ok) throw new Error(response.status);\nconst data = await response.json();</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;\n&lt;meta charset=&quot;UTF-8&quot;&gt;\n&lt;title&gt;Practice&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n&lt;button id=&quot;load&quot;&gt;Load user&lt;/button&gt;\n&lt;p id=&quot;result&quot;&gt;&lt;/p&gt;\n&lt;script&gt;\n  const result = document.getElementById(&quot;result&quot;);\n  document.getElementById(&quot;load&quot;).addEventListener(&quot;click&quot;, async () =&gt; {\n    result.textContent = &quot;Loading...&quot;;\n    try {\n      const response = await fetch(&quot;https://jsonplaceholder.typicode.com/users/1&quot;);\n      if (!response.ok) throw new Error(`HTTP ${response.status}`);\n      const user = await response.json();\n      result.textContent = `${user.name}, ${user.email}`;\n    } catch (error) {\n      result.textContent = `Could not load: ${error.message}`;\n    }\n  });\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-07/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>async function ke andar await chalta hai.</li><li>fetch GET request bhejta hai.</li><li>response.ok sirf 2xx par true hota hai.</li><li>response.json() body ko object banata hai.</li><li>catch network ya status ki galti dikhata hai.</li></ul><h2>Expected output</h2><p>Pehle Loading..., phir practice API ke user ka naam aur email. Internet band ho to Could not load message.</p><h2>Common mistakes</h2><ul><li>Ye maanna ki fetch 404 par khud error deta hai.</li><li>await bhool jaana.</li><li>URL mein secret key rakhna.</li></ul><h2>Practical assignment</h2><p>/users/1 ko badal kar poori users list mangayein aur naam ek list mein dikhayein.</p><h2>Interview questions</h2><ul><li>HTTP aur HTTPS mein kya farq hai?</li><li>GET aur POST mein kya farq hai?</li><li>401 aur 403 mein kya farq hai?</li></ul>",
 "quiz": [
  {
   "q": "Data padhne ka method?",
   "o": [
    "POST",
    "DELETE",
    "GET"
   ],
   "a": 2,
   "e": "GET resource mangwata hai."
  },
  {
   "q": "404 ka matlab?",
   "o": [
    "Resource nahi mila",
    "Server safal",
    "Naya data bana"
   ],
   "a": 0,
   "e": "404 Not Found hai."
  },
  {
   "q": "HTTPS kya jodta hai?",
   "o": [
    "Zyada HTML",
    "Encryption",
    "Naya database"
   ],
   "a": 1,
   "e": "TLS data ko encrypt karta hai."
  },
  {
   "q": "Server ki galti wali range?",
   "o": [
    "2xx",
    "3xx",
    "5xx"
   ],
   "a": 2,
   "e": "5xx server errors hain."
  },
  {
   "q": "Naya resource banne ka status?",
   "o": [
    "201",
    "204",
    "500"
   ],
   "a": 0,
   "e": "201 Created hota hai."
  }
 ]
});
