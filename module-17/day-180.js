registerLesson(180, {
 "objectives": [
  "add, commit, log, diff use karna",
  "Galti wapas lena"
 ],
 "html": "<h2>What is this concept?</h2><p>Ye rozana ke Git commands hain.</p><h2>Why do we need it?</h2><p>Saaf history se kaam samajhna aasaan.</p><h2>Simple Hinglish explanation</h2><p>status dekho, diff padho, add karo, commit karo. restore --staged unstage karta hai. revert purane commit ko naya ulta commit bana kar hatata hai.</p><h2>Real-world example</h2><p>Saman chunna (add), box seal karna (commit).</p><h2>Syntax</h2><pre><code class='language-bash'>git status\ngit add &lt;file&gt;\ngit commit -m &quot;message&quot;\ngit log --oneline</code></pre><h2>Complete working code</h2><pre><code class='language-bash'>mkdir cmd-demo &amp;&amp; cd cmd-demo &amp;&amp; git init -q\necho &quot;one&quot; &gt; a.txt\ngit add a.txt\ngit commit -q -m &quot;Add a.txt&quot;\necho &quot;two&quot; &gt;&gt; a.txt\ngit diff --stat\ngit commit -q -am &quot;Update a.txt&quot;\ngit log --format=%s\ngit revert --no-edit HEAD\ncat a.txt</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-project/\n├── .git/        (Git ka data, haath na lagayein)\n├── .gitignore\n└── README.md</code></pre><h2>Line-by-line explanation</h2><ul><li>add staging mein daalta hai.</li><li>diff badlav dikhata hai.</li><li>-am tracked files stage + commit.</li><li>revert aakhri badlav ulta karta hai.</li></ul><h2>Expected output</h2><p>Diff summary, do commit messages, aur revert ke baad a.txt mein sirf one.</p><h2>Common mistakes</h2><ul><li>Secrets commit karna.</li><li>Message &quot;changes&quot; likhna.</li><li>reset --hard bina soche.</li></ul><h2>Practical assignment</h2><p>Teen chhote commits banakar log dekhein.</p><h2>Interview questions</h2><ul><li>add vs commit?</li><li>revert vs reset?</li><li>.gitignore?</li></ul>",
 "quiz": [
  {
   "q": "Stage karne ko?",
   "o": [
    "git add",
    "git push",
    "git log"
   ],
   "a": 0,
   "e": "add."
  },
  {
   "q": "History dekhne ko?",
   "o": [
    "git status",
    "git log",
    "git init"
   ],
   "a": 1,
   "e": "log."
  },
  {
   "q": "Shared history mein surakshit undo?",
   "o": [
    "reset --hard",
    "delete .git",
    "revert"
   ],
   "a": 2,
   "e": "Naya commit."
  },
  {
   "q": "Badlav dekhne ko?",
   "o": [
    "git diff",
    "git list",
    "git see"
   ],
   "a": 0,
   "e": "diff."
  },
  {
   "q": "-am nayi untracked file leta hai?",
   "o": [
    "Haan",
    "Nahi",
    "Hamesha"
   ],
   "a": 1,
   "e": "Sirf tracked."
  }
 ]
});
