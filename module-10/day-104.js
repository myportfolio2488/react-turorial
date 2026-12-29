registerLesson(104, {
 "objectives": [
  "Payload wale actions",
  "Selectors aur multiple slices"
 ],
 "html": "<h2>What is this concept?</h2><p>Store state rakhta, slice ek feature, action kya hua aur reducer state kaise badle.</p><h2>Why do we need it?</h2><p>In chaaron ka rishta samajhne se Redux saaf ho jaata hai.</p><h2>Simple Hinglish explanation</h2><p>Action mein type aur payload hota hai. Har slice apne hisse ko sambhalta hai. Selector store se data nikalne wala function hai.</p><h2>Real-world example</h2><p>Office ke departments, har ek ka apna register.</p><h2>Syntax</h2><pre><code class='language-jsx'>dispatch(add(&quot;Milk&quot;)); // { type: &quot;todos/add&quot;, payload: &quot;Milk&quot; }</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { configureStore, createSlice } from &quot;@reduxjs/toolkit&quot;;\nimport { Provider, useDispatch, useSelector } from &quot;react-redux&quot;;\n\nconst todos = createSlice({\n  name: &quot;todos&quot;,\n  initialState: [],\n  reducers: { add: (state, action) =&gt; { state.push(action.payload); } }\n});\nconst user = createSlice({ name: &quot;user&quot;, initialState: { name: &quot;Asha&quot; }, reducers: {} });\nconst store = configureStore({ reducer: { todos: todos.reducer, user: user.reducer } });\nconst selectCount = s =&gt; s.todos.length;\n\nfunction Panel() {\n  const name = useSelector(s =&gt; s.user.name);\n  const count = useSelector(selectCount);\n  const dispatch = useDispatch();\n  return &lt;button onClick={() =&gt; dispatch(todos.actions.add(&quot;Milk&quot;))}&gt;{name}: {count}&lt;/button&gt;;\n}\n\nexport default function App() {\n  return &lt;Provider store={store}&gt;&lt;Panel /&gt;&lt;/Provider&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-state/   (npm install @reduxjs/toolkit react-redux)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; bade app mein store aur slices alag files)</code></pre><h2>Line-by-line explanation</h2><ul><li>add action payload leta hai.</li><li>Do slices ek store mein.</li><li>selectCount reusable selector hai.</li></ul><h2>Expected output</h2><p>Asha: 0, click par Asha: 1</p><h2>Common mistakes</h2><ul><li>Ek slice mein sab kuchh.</li><li>Selector mein bina memo nayi array lautana.</li><li>Store mein non-serializable values.</li></ul><h2>Practical assignment</h2><p>remove action aur list dikhana jodein.</p><h2>Interview questions</h2><ul><li>Payload kya hai?</li><li>Selector kyun?</li><li>Slices kaise jodte hain?</li></ul>",
 "quiz": [
  {
   "q": "Action ka data?",
   "o": [
    "payload",
    "body",
    "props"
   ],
   "a": 0,
   "e": "payload."
  },
  {
   "q": "Ek feature ka reducer aur actions?",
   "o": [
    "Store",
    "Slice",
    "Ref"
   ],
   "a": 1,
   "e": "Slice."
  },
  {
   "q": "Store kitne (aam taur par)?",
   "o": [
    "Har component",
    "Har slice",
    "Ek"
   ],
   "a": 2,
   "e": "Single store."
  },
  {
   "q": "Selector kya hai?",
   "o": [
    "State se data nikalne wala function",
    "CSS rule",
    "Route"
   ],
   "a": 0,
   "e": "Function."
  },
  {
   "q": "add(\"A\") ka payload?",
   "o": [
    "add",
    "\"A\"",
    "type"
   ],
   "a": 1,
   "e": "Argument."
  }
 ]
});
