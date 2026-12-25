registerLesson(70, {
 "objectives": [
  "Cleanup likhna",
  "Timer aur listener hatana"
 ],
 "html": "<h2>What is this concept?</h2><p>Cleanup wo function hai jo Effect lautata hai.</p><h2>Why do we need it?</h2><p>Memory leak aur duplicate listeners rokta hai.</p><h2>Simple Hinglish explanation</h2><p>React agla Effect chalane se pehle aur unmount par cleanup chalata hai. Jo shuru kiya use wahi band karein: interval, listener, connection.</p><h2>Real-world example</h2><p>Kamre se nikalte waqt light band karna.</p><h2>Syntax</h2><pre><code class='language-jsx'>useEffect(() =&gt; {\n  start();\n  return () =&gt; stop();\n}, []);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useEffect, useState } from &quot;react&quot;;\n\nfunction Clock() {\n  const [sec, setSec] = useState(0);\n  useEffect(() =&gt; {\n    const id = setInterval(() =&gt; setSec(s =&gt; s + 1), 1000);\n    return () =&gt; clearInterval(id);\n  }, []);\n  return &lt;p&gt;Seconds: {sec}&lt;/p&gt;;\n}\n\nexport default function App() {\n  const [on, setOn] = useState(true);\n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; setOn(!on)}&gt;Toggle&lt;/button&gt;\n      {on &amp;&amp; &lt;Clock /&gt;}\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-basics/   (Day 45 wala Vite project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>setInterval har second chalta hai.</li><li>Updater latest value leta hai.</li><li>clearInterval cleanup hai.</li><li>Toggle Clock ko unmount karta hai.</li></ul><h2>Expected output</h2><p>Seconds badhte hain; Toggle se clock hat kar dobara 0 se shuru.</p><h2>Common mistakes</h2><ul><li>clearInterval bhoolna.</li><li>Remove mein alag function reference dena.</li><li>setSec(sec + 1) se atak jaana.</li></ul><h2>Practical assignment</h2><p>Window width dikhane wala component banayein, resize listener cleanup ke saath.</p><h2>Interview questions</h2><ul><li>Cleanup kab chalta hai?</li><li>Memory leak kya hai?</li><li>Fetch ko kaise cancel karein?</li></ul>",
 "quiz": [
  {
   "q": "Cleanup kaise dete hain?",
   "o": [
    "Effect se function return",
    "Props se",
    "CSS se"
   ],
   "a": 0,
   "e": "Return function."
  },
  {
   "q": "Interval rokna?",
   "o": [
    "stopInterval",
    "clearInterval",
    "removeTimer"
   ],
   "a": 1,
   "e": "id dete hain."
  },
  {
   "q": "Cleanup kab?",
   "o": [
    "Sirf reload par",
    "Har click par",
    "Re-run se pehle aur unmount par"
   ],
   "a": 2,
   "e": "Dono mauke."
  },
  {
   "q": "Listener hatane ko?",
   "o": [
    "Wahi function reference",
    "Naya arrow",
    "Event naam bas"
   ],
   "a": 0,
   "e": "Reference same ho."
  },
  {
   "q": "Fetch cancel?",
   "o": [
    "clearTimeout",
    "AbortController",
    "break"
   ],
   "a": 1,
   "e": "abort()."
  }
 ]
});
