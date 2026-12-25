registerLesson(1, {
 "objectives": [
  "Client, server, IP address aur DNS samajhna",
  "URL ke hisse pehchanna",
  "Request se page dikhne tak ka safar batana"
 ],
 "html": "<h2>What is this concept?</h2><p>Internet duniya bhar ke computers ka juda hua network hai. Web us network par chalne wali ek service hai jisme hum pages kholte hain.</p><h2>Why do we need it?</h2><p>Har website, app aur API isi network par chalti hai. Ye samjhe bina deployment aur errors samajhna mushkil hai.</p><h2>Simple Hinglish explanation</h2><p>Aapka browser (client) ek request bhejta hai. DNS domain name ko IP address mein badalta hai. Us IP wala server response bhejta hai, aur browser use screen par dikhata hai. Data chhote packets mein toot kar jaata hai.</p><h2>Real-world example</h2><p>Food order jaisa: aap customer (client) ho, restaurant server hai, address book DNS hai aur delivery boy network hai.</p><h2>Syntax</h2><pre><code class='language-markup'>protocol://domain:port/path?query#section\nhttps://example.com:443/courses?level=beginner#day1</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;&lt;title&gt;URL Inspector&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n  &lt;pre id=&quot;out&quot;&gt;&lt;/pre&gt;\n  &lt;script&gt;\n    const url = new URL(&quot;https://example.com:8080/courses?level=beginner#day1&quot;);\n    document.getElementById(&quot;out&quot;).textContent =\n      [url.protocol, url.hostname, url.port, url.pathname, url.search, url.hash].join(&quot;\\n&quot;);\n  &lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-01/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>&lt;pre id=&quot;out&quot;&gt; mein result dikhega.</li><li>new URL(...) address ko alag-alag hisson mein todta hai.</li><li>join(&quot;\\n&quot;) har hisse ko nayi line par rakhta hai.</li><li>textContent us text ko page par likhta hai.</li></ul><h2>Expected output</h2><ul><li>https:</li><li>example.com</li><li>8080</li><li>/courses</li><li>?level=beginner</li><li>#day1</li></ul><h2>Common mistakes</h2><ul><li>Internet aur Web ko same samajhna.</li><li>Sochna ki domain name hi server ka asli address hai; asli address IP hota hai.</li><li>#section server ko bheja jaata hai, ye maanna. Wo browser mein hi rehta hai.</li></ul><h2>Practical assignment</h2><p>Apni pasand ke 3 URLs is code mein daal kar unke hisse compare karein. Jo port khali aaye, uski wajah likhein.</p><h2>Interview questions</h2><ul><li>DNS kya karta hai?</li><li>Client aur server mein kya farq hai?</li><li>Browser mein URL type karne ke baad kya hota hai?</li></ul>",
 "quiz": [
  {
   "q": "DNS ka kaam kya hai?",
   "o": [
    "Page ko design karna",
    "Domain ko IP mein badalna",
    "Data save karna"
   ],
   "a": 1,
   "e": "DNS naam se IP address dhoondta hai."
  },
  {
   "q": "Request kaun shuru karta hai?",
   "o": [
    "Client",
    "Server",
    "DNS record"
   ],
   "a": 0,
   "e": "Browser jaisa client request bhejta hai."
  },
  {
   "q": "HTTPS ka default port?",
   "o": [
    "80",
    "21",
    "443"
   ],
   "a": 2,
   "e": "HTTPS 443 use karta hai, HTTP 80."
  },
  {
   "q": "URL mein ? ke baad kya aata hai?",
   "o": [
    "Query string",
    "Protocol",
    "Domain"
   ],
   "a": 0,
   "e": "Query string extra values bhejti hai."
  },
  {
   "q": "Web kya hai?",
   "o": [
    "Internet ki cables",
    "Internet par chalne wali service",
    "Ek browser"
   ],
   "a": 1,
   "e": "Internet network hai, Web uski ek service."
  }
 ]
});
