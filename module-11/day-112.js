registerLesson(112, {
 "objectives": [
  "File input padhna",
  "Preview URL banana aur chhodna"
 ],
 "html": "<h2>What is this concept?</h2><p>Image preview upload se pehle chuni hui file dikhana hai.</p><h2>Why do we need it?</h2><p>User galat image bhejne se bachta hai.</p><h2>Simple Hinglish explanation</h2><p>e.target.files[0] se File milti hai. URL.createObjectURL se preview aur Effect cleanup mein revokeObjectURL. Type aur size check server par bhi karein. Upload FormData se hota hai.</p><h2>Real-world example</h2><p>Photo print se pehle preview.</p><h2>Syntax</h2><pre><code class='language-jsx'>const url = URL.createObjectURL(file);\nURL.revokeObjectURL(url);</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { useEffect, useState } from &quot;react&quot;;\n\nexport default function App() {\n  const [file, setFile] = useState(null);\n  const [url, setUrl] = useState(&quot;&quot;);\n  const [error, setError] = useState(&quot;&quot;);\n  useEffect(() =&gt; {\n    if (!file) return setUrl(&quot;&quot;);\n    const next = URL.createObjectURL(file);\n    setUrl(next);\n    return () =&gt; URL.revokeObjectURL(next);\n  }, [file]);\n  function pick(e) {\n    const f = e.target.files[0];\n    const ok = f &amp;&amp; [&quot;image/png&quot;, &quot;image/jpeg&quot;].includes(f.type) &amp;&amp; f.size &lt;= 2 * 1024 * 1024;\n    setError(f &amp;&amp; !ok ? &quot;PNG or JPG up to 2 MB&quot; : &quot;&quot;);\n    setFile(ok ? f : null);\n  }\n  return (\n    &lt;&gt;\n      &lt;input type=&quot;file&quot; accept=&quot;image/png,image/jpeg&quot; onChange={pick} /&gt;\n      &lt;p role=&quot;alert&quot;&gt;{error}&lt;/p&gt;\n      {url &amp;&amp; &lt;img src={url} alt=&quot;Selected preview&quot; width=&quot;200&quot; /&gt;}\n    &lt;/&gt;\n  );\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-ui/   (Vite React project)\n└── src/\n    ├── main.jsx\n    ├── index.css\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>pick type aur size jaanchta hai.</li><li>Effect preview URL banata hai.</li><li>Cleanup purana URL chhodta hai.</li><li>img preview dikhata hai.</li></ul><h2>Expected output</h2><p>Sahi image chunne par preview; galat file par message.</p><h2>Common mistakes</h2><ul><li>URL revoke na karna.</li><li>File input ko value dena.</li><li>Sirf accept par bharosa.</li></ul><h2>Practical assignment</h2><p>Remove button aur multiple previews banayein.</p><h2>Interview questions</h2><ul><li>Object URL kya hai?</li><li>Server par file kaise bhejein?</li><li>accept security hai?</li></ul>",
 "quiz": [
  {
   "q": "Chuni file kahan?",
   "o": [
    "e.target.files",
    "e.target.value only",
    "e.file"
   ],
   "a": 0,
   "e": "FileList."
  },
  {
   "q": "Memory chhodne wala?",
   "o": [
    "deleteURL",
    "revokeObjectURL",
    "clear"
   ],
   "a": 1,
   "e": "revoke."
  },
  {
   "q": "Upload ke liye body?",
   "o": [
    "String",
    "CSS",
    "FormData"
   ],
   "a": 2,
   "e": "multipart."
  },
  {
   "q": "accept attribute?",
   "o": [
    "Sirf picker ka hint",
    "Poori security",
    "Upload"
   ],
   "a": 0,
   "e": "Server par jaanchein."
  },
  {
   "q": "2 MB kitne bytes?",
   "o": [
    "2000",
    "2*1024*1024",
    "2^2"
   ],
   "a": 1,
   "e": "Binary MB."
  }
 ]
});
