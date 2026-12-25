registerLesson(3, {
 "objectives": [
  "HTML document ki structure likhna",
  "Semantic tags use karna",
  "Accessible form banana"
 ],
 "html": "<h2>What is this concept?</h2><p>HTML (HyperText Markup Language) web page ka structure aur content batata hai. Ye programming language nahi, markup language hai.</p><h2>Why do we need it?</h2><p>Browser ko pata chalna chahiye ki kya heading hai, kya link aur kya form. Sahi tags se SEO aur accessibility behtar hoti hai.</p><h2>Simple Hinglish explanation</h2><p>Zyadatar elements mein opening tag, content aur closing tag hote hain. Attributes extra jaankari dete hain. header, main, section aur footer jaise semantic tags matlab batate hain.</p><h2>Real-world example</h2><p>Ghar ka dhaancha: HTML deewarein aur kamre hai, CSS paint hai aur JavaScript bijli.</p><h2>Syntax</h2><pre><code class='language-markup'>&lt;tagname attribute=&quot;value&quot;&gt;content&lt;/tagname&gt;</code></pre><h2>Complete working code</h2><pre><code class='language-markup'>&lt;!DOCTYPE html&gt;\n&lt;html lang=&quot;en&quot;&gt;\n&lt;head&gt;\n  &lt;meta charset=&quot;UTF-8&quot;&gt;\n  &lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1&quot;&gt;\n  &lt;title&gt;My Profile&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;header&gt;&lt;h1&gt;Asha Verma&lt;/h1&gt;&lt;/header&gt;\n  &lt;main&gt;\n    &lt;section&gt;\n      &lt;h2&gt;Skills&lt;/h2&gt;\n      &lt;ul&gt;&lt;li&gt;HTML&lt;/li&gt;&lt;li&gt;CSS&lt;/li&gt;&lt;/ul&gt;\n    &lt;/section&gt;\n    &lt;form&gt;\n      &lt;label for=&quot;email&quot;&gt;Email&lt;/label&gt;\n      &lt;input id=&quot;email&quot; name=&quot;email&quot; type=&quot;email&quot; required&gt;\n      &lt;button type=&quot;submit&quot;&gt;Subscribe&lt;/button&gt;\n    &lt;/form&gt;\n  &lt;/main&gt;\n  &lt;footer&gt;&lt;a href=&quot;https://developer.mozilla.org&quot;&gt;Learn more&lt;/a&gt;&lt;/footer&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>day-03/\n└── index.html</code></pre><h2>Line-by-line explanation</h2><ul><li>DOCTYPE browser ko HTML5 batata hai.</li><li>meta viewport mobile par sahi width deta hai.</li><li>main page ka mukhya content hai.</li><li>label ka for, input ke id se judta hai.</li><li>type=&quot;email&quot; aur required browser ki basic jaanch chalu karte hain.</li></ul><h2>Expected output</h2><p>Naam ki heading, Skills ki list, email field, Subscribe button aur neeche Learn more link. Khali submit par browser warning dega.</p><h2>Common mistakes</h2><ul><li>Tags band na karna.</li><li>Design ke liye galat heading level chunna.</li><li>Image mein alt na dena.</li><li>Har jagah div use karna.</li></ul><h2>Practical assignment</h2><p>Apna profile page banayein: photo (alt ke saath), education ki table aur contact form jodein.</p><h2>Interview questions</h2><ul><li>Semantic HTML kya hai?</li><li>DOCTYPE kyun likhte hain?</li><li>id aur class mein kya farq hai?</li></ul>",
 "quiz": [
  {
   "q": "Sabse badi heading ka tag?",
   "o": [
    "heading",
    "h6",
    "h1"
   ],
   "a": 2,
   "e": "h1 sabse upar ke level ki heading hai."
  },
  {
   "q": "label ka for attribute kis se match hota hai?",
   "o": [
    "Input ke id se",
    "Input ke type se",
    "Form ki class se"
   ],
   "a": 0,
   "e": "Isse label click par input focus hota hai."
  },
  {
   "q": "Semantic tag kaunsa hai?",
   "o": [
    "div",
    "main",
    "span"
   ],
   "a": 1,
   "e": "main content ka matlab batata hai."
  },
  {
   "q": "Image ka text vikalp?",
   "o": [
    "title",
    "src",
    "alt"
   ],
   "a": 2,
   "e": "alt screen readers padhte hain."
  },
  {
   "q": "HTML kya hai?",
   "o": [
    "Markup language",
    "Database",
    "Server"
   ],
   "a": 0,
   "e": "Ye content ka structure batata hai."
  }
 ]
});
