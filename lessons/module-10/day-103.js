registerLesson(103, {
 "objectives": [
  "Toolkit install karna",
  "Slice aur store banana"
 ],
 "html": "<h2>What is this concept?</h2><p>Redux Toolkit Redux likhne ka official aur chhota tareeka hai.</p><h2>Why do we need it?</h2><p>Boilerplate kam aur achhe defaults.</p><h2>Simple Hinglish explanation</h2><p>createSlice reducer aur actions banata hai; configureStore store. Provider app ko store deta hai; useSelector padhta aur useDispatch bhejta hai. Immer ki wajah se slice ke andar mutate jaisa code safe hai.</p><h2>Real-world example</h2><p>Ready-made kit: purze jode hue.</p><h2>Syntax</h2><pre><code class='language-jsx'>createSlice({ name, initialState, reducers });\nconfigureStore({ reducer });</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { configureStore, createSlice } from &quot;@reduxjs/toolkit&quot;;\nimport { Provider, useDispatch, useSelector } from &quot;react-redux&quot;;\n\nconst counter = createSlice({\n  name: &quot;counter&quot;,\n  initialState: { value: 0 },\n  reducers: { inc: state =&gt; { state.value += 1; } }\n});\nconst store = configureStore({ reducer: { counter: counter.reducer } });\n\nfunction Counter() {\n  const value = useSelector(s =&gt; s.counter.value);\n  const dispatch = useDispatch();\n  return &lt;button onClick={() =&gt; dispatch(counter.actions.inc())}&gt;{value}&lt;/button&gt;;\n}\n\nexport default function App() {\n  return &lt;Provider store={store}&gt;&lt;Counter /&gt;&lt;/Provider&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-state/   (npm install @reduxjs/toolkit react-redux)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; bade app mein store aur slices alag files)</code></pre><h2>Line-by-line explanation</h2><ul><li>createSlice counter banata hai.</li><li>configureStore reducer jodta hai.</li><li>Provider store deta hai.</li><li>useSelector value padhta hai.</li></ul><h2>Expected output</h2><p>Har click par ginti badhti hai.</p><h2>Common mistakes</h2><ul><li>Provider bhoolna.</li><li>Slice ke bahar state mutate.</li><li>Store component ke andar banana.</li></ul><h2>Practical assignment</h2><p>dec aur reset reducers jodein.</p><h2>Interview questions</h2><ul><li>Toolkit kyun?</li><li>Immer kya karta hai?</li><li>useSelector ka kaam?</li></ul>",
 "quiz": [
  {
   "q": "Slice banane wala?",
   "o": [
    "createSlice",
    "makeSlice",
    "useSlice"
   ],
   "a": 0,
   "e": "Toolkit API."
  },
  {
   "q": "State padhne ka Hook?",
   "o": [
    "useDispatch",
    "useSelector",
    "useStore only"
   ],
   "a": 1,
   "e": "Selector."
  },
  {
   "q": "Slice mein value += 1 safe kyun?",
   "o": [
    "Magic CSS",
    "React",
    "Immer"
   ],
   "a": 2,
   "e": "Draft state."
  },
  {
   "q": "Store React ko kaise?",
   "o": [
    "Provider",
    "Route",
    "Ref"
   ],
   "a": 0,
   "e": "Provider."
  },
  {
   "q": "Store banane wala?",
   "o": [
    "createStore naya",
    "configureStore",
    "newRedux"
   ],
   "a": 1,
   "e": "configureStore."
  }
 ]
});
