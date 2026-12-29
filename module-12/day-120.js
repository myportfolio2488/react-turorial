registerLesson(120, {
 "objectives": [
  "Error boundary likhna",
  "Fallback aur reset"
 ],
 "html": "<h2>What is this concept?</h2><p>Error boundary child tree ke render errors pakad kar fallback dikhata hai.</p><h2>Why do we need it?</h2><p>Ek hisse ki galti se poori screen khali na ho.</p><h2>Simple Hinglish explanation</h2><p>Boundary abhi bhi class se banti hai: getDerivedStateFromError aur componentDidCatch. Event handler aur async errors ko ye nahi pakadta; unke liye try/catch.</p><h2>Real-world example</h2><p>Ghar ka fuse: ek line band, poora ghar nahi.</p><h2>Syntax</h2><pre><code class='language-jsx'>static getDerivedStateFromError(error) { return { error }; }</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { Component, useState } from &quot;react&quot;;\n\nclass Boundary extends Component {\n  state = { error: null };\n  static getDerivedStateFromError(error) { return { error }; }\n  componentDidCatch(error) { console.error(error); }\n  render() {\n    if (this.state.error) return &lt;p role=&quot;alert&quot;&gt;Something went wrong&lt;/p&gt;;\n    return this.props.children;\n  }\n}\nfunction Bomb() {\n  const [fail, setFail] = useState(false);\n  if (fail) throw new Error(&quot;Broken widget&quot;);\n  return &lt;button onClick={() =&gt; setFail(true)}&gt;Break it&lt;/button&gt;;\n}\n\nexport default function App() {\n  return &lt;&gt;&lt;h1&gt;Dashboard&lt;/h1&gt;&lt;Boundary&gt;&lt;Bomb /&gt;&lt;/Boundary&gt;&lt;/&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-advanced/   (Vite React project)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; npm run dev)</code></pre><h2>Line-by-line explanation</h2><ul><li>Boundary error state rakhta hai.</li><li>Bomb render mein throw karta hai.</li><li>Fallback sirf widget ki jagah.</li></ul><h2>Expected output</h2><p>Break it par Something went wrong; Dashboard bana rehta hai.</p><h2>Common mistakes</h2><ul><li>Event error pakadne ki umeed.</li><li>Sirf ek global boundary.</li><li>User ko stack trace dikhana.</li></ul><h2>Practical assignment</h2><p>Try again button se boundary reset karein.</p><h2>Interview questions</h2><ul><li>Kya nahi pakadta?</li><li>Class kyun?</li><li>Logging kahan?</li></ul>",
 "quiz": [
  {
   "q": "Boundary kya pakadta hai?",
   "o": [
    "Render errors",
    "Har fetch error",
    "CSS errors"
   ],
   "a": 0,
   "e": "Child render."
  },
  {
   "q": "onClick ka error?",
   "o": [
    "Pakadta hai",
    "try/catch chahiye",
    "Ignore safe"
   ],
   "a": 1,
   "e": "Boundary nahi."
  },
  {
   "q": "Fallback state wala method?",
   "o": [
    "render only",
    "useError",
    "getDerivedStateFromError"
   ],
   "a": 2,
   "e": "Static method."
  },
  {
   "q": "Logging method?",
   "o": [
    "componentDidCatch",
    "componentLog",
    "onError"
   ],
   "a": 0,
   "e": "didCatch."
  },
  {
   "q": "Fayda?",
   "o": [
    "Speed",
    "Baaki UI bachti hai",
    "SEO"
   ],
   "a": 1,
   "e": "Isolation."
  }
 ]
});
