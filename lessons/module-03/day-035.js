registerLesson(35, {
 "objectives": [
  "async function likhna",
  "await se result lena",
  "Parallel aur sequential ka farq"
 ],
 "html": "<h2>What is this concept?</h2><p>async/await Promise ke saath kaam karne ka saaf syntax hai.</p><h2>Why do we need it?</h2><p>Async code upar se neeche padha ja sakta hai aur try/catch chalta hai.</p><h2>Simple Hinglish explanation</h2><p>async function hamesha Promise lautata hai. await Promise settle hone tak us function ko rokta hai, poore program ko nahi. Independent kaam Promise.all se saath chalayein.</p><h2>Real-world example</h2><p>Kettle chalu karke toast bhi saath banana; ek ke khatam hone ka faltu wait nahi.</p><h2>Syntax</h2><pre><code class='language-javascript'>async function load() {\n  const value = await promise;\n  return value;\n}</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>const wait = (value, ms) =&gt; new Promise(r =&gt; setTimeout(() =&gt; r(value), ms));\n\nasync function main() {\n  console.log(&quot;Start&quot;);\n  const user = await wait(&quot;Asha&quot;, 100);\n  console.log(user);\n  const [posts, likes] = await Promise.all([wait(3, 100), wait(9, 100)]);\n  console.log(posts, likes);\n  return &quot;Done&quot;;\n}\n\nmain().then(msg =&gt; console.log(msg));\nconsole.log(&quot;Outside&quot;);</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-35/\n├── index.html   (&lt;script src=&quot;app.js&quot;&gt;&lt;/script&gt;)\n└── app.js</code></pre><h2>Line-by-line explanation</h2><ul><li>await user ka result deta hai.</li><li>Promise.all dono timers saath chalata hai.</li><li>return value Promise mein lipat jaati hai.</li><li>Outside pehle aata hai kyunki main ruka hua hai.</li></ul><h2>Expected output</h2><ul><li>Start</li><li>Outside</li><li>Asha</li><li>3 9</li><li>Done</li></ul><h2>Common mistakes</h2><ul><li>await bhoolna.</li><li>forEach ke andar await par bharosa karna.</li><li>Independent requests ko ek-ek karke chalana.</li></ul><h2>Practical assignment</h2><p>Day 34 ke code ko async/await aur try/catch mein dobara likhein.</p><h2>Interview questions</h2><ul><li>async function kya lautata hai?</li><li>await kya karta hai?</li><li>Parallel requests kaise chalate hain?</li></ul>",
 "quiz": [
  {
   "q": "async function ka return?",
   "o": [
    "Promise",
    "String",
    "undefined hamesha"
   ],
   "a": 0,
   "e": "Value wrap hoti hai."
  },
  {
   "q": "await kise rokta hai?",
   "o": [
    "Poora browser",
    "Sirf us async function ko",
    "Server"
   ],
   "a": 1,
   "e": "Baaki code chalta hai."
  },
  {
   "q": "Error pakadne ka tareeka?",
   "o": [
    "if/else",
    "switch",
    "try/catch"
   ],
   "a": 2,
   "e": "Rejected await throw karta hai."
  },
  {
   "q": "Do independent kaam saath?",
   "o": [
    "Promise.all",
    "Do await line se",
    "for loop"
   ],
   "a": 0,
   "e": "Time bachta hai."
  },
  {
   "q": "await normal script mein bina async function?",
   "o": [
    "Hamesha chalta hai",
    "Error deta hai, module chahiye",
    "Ignore hota hai"
   ],
   "a": 1,
   "e": "Top-level await modules mein hai."
  }
 ]
});
