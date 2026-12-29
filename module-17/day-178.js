registerLesson(178, {
 "objectives": [
  "Version control samajhna",
  "Commit, branch, repository ke matlab"
 ],
 "html": "<h2>What is this concept?</h2><p>Git distributed version control system hai jo files ke badlav ka itihaas rakhta hai.</p><h2>Why do we need it?</h2><p>Galti par wapas ja sakte hain aur team saath kaam karti hai.</p><h2>Simple Hinglish explanation</h2><p>Repository project aur uski history hai. Commit ek save point hai. Working folder se staging, phir commit. Git computer par chalta hai; GitHub online hosting hai.</p><h2>Real-world example</h2><p>Game ke save points.</p><h2>Syntax</h2><pre><code class='language-bash'>edit -&gt; git add -&gt; git commit</code></pre><h2>Complete working code</h2><pre><code class='language-bash'>mkdir git-demo &amp;&amp; cd git-demo\ngit init\necho &quot;Hello&quot; &gt; notes.txt\ngit status --short</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-project/\n├── .git/        (Git ka data, haath na lagayein)\n├── .gitignore\n└── README.md</code></pre><h2>Line-by-line explanation</h2><ul><li>mkdir folder banata hai.</li><li>git init repository shuru karta hai.</li><li>echo file banata hai.</li><li>status naya file dikhata hai.</li></ul><h2>Expected output</h2><p>?? notes.txt (untracked file).</p><h2>Common mistakes</h2><ul><li>Git aur GitHub ko same samajhna.</li><li>Home folder mein git init.</li><li>Backup ki jagah sirf local repo.</li></ul><h2>Practical assignment</h2><p>Apne ek project mein git init karke status padhein.</p><h2>Interview questions</h2><ul><li>Version control kyun?</li><li>Commit kya hai?</li><li>Staging area kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Git kya hai?",
   "o": [
    "Version control system",
    "Website",
    "Editor"
   ],
   "a": 0,
   "e": "VCS."
  },
  {
   "q": "Commit kya hai?",
   "o": [
    "File delete",
    "History ka save point",
    "Server"
   ],
   "a": 1,
   "e": "Snapshot."
  },
  {
   "q": "GitHub kya hai?",
   "o": [
    "Language",
    "Database",
    "Git repos ki hosting"
   ],
   "a": 2,
   "e": "Hosting."
  },
  {
   "q": "Repo shuru karna?",
   "o": [
    "git init",
    "git start",
    "git new"
   ],
   "a": 0,
   "e": "init."
  },
  {
   "q": "Untracked ka matlab?",
   "o": [
    "Deleted",
    "Git abhi track nahi karta",
    "Pushed"
   ],
   "a": 1,
   "e": "Nayi file."
  }
 ]
});
