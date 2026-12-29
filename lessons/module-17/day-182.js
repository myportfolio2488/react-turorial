registerLesson(182, {
 "objectives": [
  "Branch banana aur merge karna",
  "Conflict suljhana"
 ],
 "html": "<h2>What is this concept?</h2><p>Branch kaam ki alag line hai; merge use jodta hai.</p><h2>Why do we need it?</h2><p>Main code ko chhede bina feature banta hai.</p><h2>Simple Hinglish explanation</h2><p>git switch -c nayi branch. Kaam, commit, phir main par merge. Same lines badli hon to conflict: markers hataakar sahi code rakhein, add aur commit. Team mein Pull Request se review.</p><h2>Real-world example</h2><p>Rough copy par kaam, phir fair copy mein utaarna.</p><h2>Syntax</h2><pre><code class='language-bash'>git switch -c feature\ngit switch main\ngit merge feature</code></pre><h2>Complete working code</h2><pre><code class='language-bash'>mkdir br-demo &amp;&amp; cd br-demo &amp;&amp; git init -q -b main\necho &quot;base&quot; &gt; app.txt\ngit add . &amp;&amp; git commit -q -m &quot;Base&quot;\ngit switch -q -c feature/login\necho &quot;login&quot; &gt;&gt; app.txt\ngit commit -q -am &quot;Add login&quot;\ngit switch -q main\ngit merge -q feature/login\ncat app.txt\ngit branch -d feature/login</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-project/\n├── .git/        (Git ka data, haath na lagayein)\n├── .gitignore\n└── README.md</code></pre><h2>Line-by-line explanation</h2><ul><li>-b main pehli branch ka naam.</li><li>switch -c nayi branch.</li><li>merge main mein laata hai.</li><li>-d merged branch hatata hai.</li></ul><h2>Expected output</h2><p>base, login aur Deleted branch message.</p><h2>Common mistakes</h2><ul><li>Seedha main par sab kaam.</li><li>Conflict markers commit karna.</li><li>Purani branch se shuru karna.</li></ul><h2>Practical assignment</h2><p>Do branches mein same line badal kar conflict suljhayein.</p><h2>Interview questions</h2><ul><li>merge vs rebase?</li><li>Pull request?</li><li>Fast-forward kya?</li></ul>",
 "quiz": [
  {
   "q": "Nayi branch banakar switch?",
   "o": [
    "git switch -c x",
    "git merge x",
    "git new x"
   ],
   "a": 0,
   "e": "-c create."
  },
  {
   "q": "Branch jodne ko?",
   "o": [
    "git join",
    "git merge",
    "git add"
   ],
   "a": 1,
   "e": "merge."
  },
  {
   "q": "Conflict kab?",
   "o": [
    "Har merge",
    "Sirf push par",
    "Same jagah alag badlav"
   ],
   "a": 2,
   "e": "Overlap."
  },
  {
   "q": "Review ke liye GitHub par?",
   "o": [
    "Pull Request",
    "Release",
    "Star"
   ],
   "a": 0,
   "e": "PR."
  },
  {
   "q": "Merged branch hatana?",
   "o": [
    "-x",
    "-d",
    "-new"
   ],
   "a": 1,
   "e": "git branch -d."
  }
 ]
});
