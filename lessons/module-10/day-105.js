registerLesson(105, {
 "objectives": [
  "Cart project banana",
  "Selectors se total nikalna"
 ],
 "html": "<h2>What is this concept?</h2><p>Redux Toolkit cart: add, remove aur total.</p><h2>Why do we need it?</h2><p>Module ke concepts ek app mein.</p><h2>Simple Hinglish explanation</h2><p>Requirements: products, quantity, remove aur total. Setup: npm create vite@latest redux-cart -- --template react, npm install, npm install @reduxjs/toolkit react-redux. Testing: add, dobara add, remove. Deploy: npm run build, dist host karein. Reload par cart khaali hota hai; persistence alag se jodna padta hai.</p><h2>Real-world example</h2><p>Supermarket trolley aur bill.</p><h2>Syntax</h2><pre><code class='language-jsx'>createSlice + useSelector + useDispatch</code></pre><h2>Complete working code</h2><pre><code class='language-jsx'>import { configureStore, createSlice } from &quot;@reduxjs/toolkit&quot;;\nimport { Provider, useDispatch, useSelector } from &quot;react-redux&quot;;\n\nconst products = [{ id: 1, name: &quot;Pen&quot;, price: 10 }, { id: 2, name: &quot;Book&quot;, price: 200 }];\nconst cart = createSlice({\n  name: &quot;cart&quot;,\n  initialState: {},\n  reducers: {\n    add: (s, { payload }) =&gt; { s[payload] = (s[payload] || 0) + 1; },\n    remove: (s, { payload }) =&gt; { delete s[payload]; }\n  }\n});\nconst store = configureStore({ reducer: { cart: cart.reducer } });\n\nfunction Shop() {\n  const qty = useSelector(s =&gt; s.cart);\n  const dispatch = useDispatch();\n  const total = products.reduce((t, p) =&gt; t + p.price * (qty[p.id] || 0), 0);\n  return (\n    &lt;&gt;\n      &lt;ul&gt;{products.map(p =&gt; (\n        &lt;li key={p.id}&gt;\n          {p.name} Rs {p.price} x {qty[p.id] || 0}\n          &lt;button onClick={() =&gt; dispatch(cart.actions.add(p.id))}&gt;Add&lt;/button&gt;\n          &lt;button onClick={() =&gt; dispatch(cart.actions.remove(p.id))}&gt;Remove&lt;/button&gt;\n        &lt;/li&gt;\n      ))}&lt;/ul&gt;\n      &lt;p&gt;Total: Rs {total}&lt;/p&gt;\n    &lt;/&gt;\n  );\n}\n\nexport default function App() {\n  return &lt;Provider store={store}&gt;&lt;Shop /&gt;&lt;/Provider&gt;;\n}</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>react-state/   (npm install @reduxjs/toolkit react-redux)\n└── src/\n    ├── main.jsx\n    └── App.jsx   (ye code yahan; bade app mein store aur slices alag files)</code></pre><h2>Line-by-line explanation</h2><ul><li>State mein sirf id aur quantity.</li><li>add quantity badhata hai.</li><li>remove item hatata hai.</li><li>total derived hai.</li></ul><h2>Expected output</h2><p>Pen do baar aur Book ek baar: Total Rs 220.</p><h2>Common mistakes</h2><ul><li>Total ko store karna.</li><li>Price client se server par bharosa karna.</li><li>Provider bhoolna.</li></ul><h2>Practical assignment</h2><p>Decrease button aur localStorage persistence jodein.</p><h2>Interview questions</h2><ul><li>Store mein kya rakhein?</li><li>Total derived kyun?</li><li>Async ke liye createAsyncThunk kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Cart state mein kya?",
   "o": [
    "id aur quantity",
    "Poora HTML",
    "CSS"
   ],
   "a": 0,
   "e": "Minimal data."
  },
  {
   "q": "Total kaise?",
   "o": [
    "Alag action se",
    "reduce se calculate",
    "Manual"
   ],
   "a": 1,
   "e": "Derived."
  },
  {
   "q": "delete slice mein safe?",
   "o": [
    "Nahi",
    "Error",
    "Haan, draft par"
   ],
   "a": 2,
   "e": "Immer."
  },
  {
   "q": "Actions bhejne wala?",
   "o": [
    "useDispatch",
    "useSelector",
    "useMemo"
   ],
   "a": 0,
   "e": "dispatch."
  },
  {
   "q": "Reload par cart?",
   "o": [
    "Bacha rehta hai",
    "Khaali ho jaata hai",
    "Server par hota hai"
   ],
   "a": 1,
   "e": "Persistence nahi jodi."
  }
 ]
});
