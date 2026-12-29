registerLesson(181, {
 "objectives": [
  "Repo banana aur push karna",
  "clone aur pull"
 ],
 "html": "<h2>What is this concept?</h2><p>GitHub repository aapke code ki online copy hai.</p><h2>Why do we need it?</h2><p>Backup, sharing aur portfolio.</p><h2>Simple Hinglish explanation</h2><p>GitHub par khaali repo banayein, remote add karein, push karein. HTTPS par account password nahi chalta; browser sign-in (Credential Manager) ya token use hota hai. SSH bhi vikalp hai.</p><h2>Real-world example</h2><p>Ghar ki diary ki cloud copy.</p><h2>Syntax</h2><pre><code class='language-bash'>git remote add origin URL\ngit push -u origin main</code></pre><h2>Complete working code</h2><pre><code class='language-bash'>git remote add origin https://github.com/YOUR-USERNAME/my-project.git\ngit branch -M main\ngit push -u origin main\ngit pull\ngit clone https://github.com/YOUR-USERNAME/my-project.git</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-project/\n├── .git/        (Git ka data, haath na lagayein)\n├── .gitignore\n└── README.md</code></pre><h2>Line-by-line explanation</h2><ul><li>remote add online repo jodta hai.</li><li>branch -M naam main karta hai.</li><li>-u aage ke push ke liye jodta hai.</li><li>pull naye badlav laata hai.</li><li>clone poori copy banata hai.</li></ul><h2>Expected output</h2><p>Code GitHub page par dikhta hai.</p><h2>Common mistakes</h2><ul><li>README wale repo mein bina pull push.</li><li>Token code mein rakhna.</li><li>.env push kar dena.</li></ul><h2>Practical assignment</h2><p>Apna course project push karein.</p><h2>Interview questions</h2><ul><li>clone vs pull?</li><li>fetch vs pull?</li><li>origin kya hai?</li></ul>",
 "quiz": [
  {
   "q": "Pehli copy laane ko?",
   "o": [
    "git clone",
    "git pull",
    "git add"
   ],
   "a": 0,
   "e": "clone."
  },
  {
   "q": "origin kya hai?",
   "o": [
    "Branch",
    "Remote ka naam",
    "Commit"
   ],
   "a": 1,
   "e": "Remote alias."
  },
  {
   "q": "Online bhejne ko?",
   "o": [
    "git commit",
    "git send",
    "git push"
   ],
   "a": 2,
   "e": "push."
  },
  {
   "q": "fetch kya karta hai?",
   "o": [
    "Laata hai, merge nahi",
    "Delete",
    "Push"
   ],
   "a": 0,
   "e": "Sirf download."
  },
  {
   "q": "Secret push ho jaaye to?",
   "o": [
    "Sirf file delete",
    "Secret rotate karein",
    "Kuchh nahi"
   ],
   "a": 1,
   "e": "History mein rehta hai."
  }
 ]
});
