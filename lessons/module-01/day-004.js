registerLesson(4, {
 "objectives": [
  "Selectors se elements style karna",
  "Box model samajhna",
  "Flexbox aur media query use karna"
 ],
 "html": "<h2>What is this concept?</h2><p>CSS (Cascading Style Sheets) page ka rang, spacing aur layout tay karta hai.</p><h2>Why do we need it?</h2><p>Bina CSS ke page sada text hota hai. CSS use padhne laayak aur mobile-friendly banata hai.</p><h2>Simple Hinglish explanation</h2><p>Selector batata hai kise style karna hai, declaration batata hai kya badalna hai. Har element ek box hai: content, padding, border, margin. Zyada specific rule jeetta hai; barabar ho to baad wala.</p><h2>Real-world example</h2><p>Kamre ka paint aur furniture ki jagah: ghar wahi rehta hai, dikhta behtar hai.</p><h2>Syntax</h2><pre><code class='language-css'>selector {\n  property: value;\n}</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;\n&lt;meta charset=&quot;UTF-8&quot;&gt;\n&lt;title&gt;Practice&lt;/title&gt;\n&lt;style&gt;\n  * { box-sizing: border-box; }\n  .cards { display: flex; gap: 16px; }\n  .card { flex: 1; padding: 24px; border: 2px solid #2563eb; border-radius: 8px; }\n  @media (max-width: 500px) { .cards { flex-direction: column; } }\n&lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n&lt;div class=&quot;cards&quot;&gt;\n  &lt;div class=&quot;card&quot;&gt;HTML&lt;/div&gt;\n  &lt;div class=&quot;card&quot;&gt;CSS&lt;/div&gt;\n&lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-04/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>box-sizing: border-box width mein padding aur border ko gin leta hai.</li><li>display: flex cards ko ek line mein rakhta hai.</li><li>flex: 1 jagah barabar baantta hai.</li><li>@media chhoti screen par cards ko upar-neeche karta hai.</li></ul><h2>Expected output</h2><p>Chaudi screen par do cards saath-saath, 500px ya kam par ek ke neeche ek.</p><h2>Common mistakes</h2><ul><li>Semicolon bhool jaana.</li><li>Class selector mein dot na lagana.</li><li>Har jagah !important likhna.</li><li>Margin aur padding ko same samajhna.</li></ul><h2>Practical assignment</h2><p>Teen pricing cards banayein jo mobile par ek column mein aa jaayein, aur hover par border ka rang badle.</p><h2>Interview questions</h2><ul><li>Box model kya hai?</li><li>Class aur id selector mein kya farq hai?</li><li>Flexbox kab use karte hain?</li></ul>",
 "quiz": [
  {
   "q": "Border ke andar ki space?",
   "o": [
    "Margin",
    "Padding",
    "Gap"
   ],
   "a": 1,
   "e": "Padding content aur border ke beech hoti hai."
  },
  {
   "q": "Class selector ka symbol?",
   "o": [
    ".",
    "#",
    "@"
   ],
   "a": 0,
   "e": "Dot class ko chunta hai."
  },
  {
   "q": "Flex chalu karne ki property?",
   "o": [
    "flex: on",
    "position: flex",
    "display: flex"
   ],
   "a": 2,
   "e": "display: flex parent par lagta hai."
  },
  {
   "q": "Responsive rules kis se likhte hain?",
   "o": [
    "@media",
    "@import",
    "@font-face"
   ],
   "a": 0,
   "e": "Media query screen size check karti hai."
  },
  {
   "q": "Zyada specific selector kaunsa?",
   "o": [
    ".title",
    "#title",
    "h1"
   ],
   "a": 1,
   "e": "id ki specificity class aur tag se zyada hai."
  }
 ]
});
