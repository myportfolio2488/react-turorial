registerLesson(179, {
 "objectives": [
  "Git install karna",
  "Naam aur email set karna"
 ],
 "html": "<h2>What is this concept?</h2><p>Install ke baad Git ko aapki pehchaan batani hoti hai.</p><h2>Why do we need it?</h2><p>Har commit par author likha jaata hai.</p><h2>Simple Hinglish explanation</h2><p>git-scm.com se apne system ka installer lein. Version check karein, phir user.name, user.email aur default branch set karein.</p><h2>Real-world example</h2><p>Nayi diary par apna naam likhna.</p><h2>Syntax</h2><pre><code class='language-bash'>git --version\ngit config --global key value</code></pre><h2>Complete working code</h2><pre><code class='language-bash'>git --version\ngit config --global user.name &quot;Asha Verma&quot;\ngit config --global user.email &quot;asha@example.com&quot;\ngit config --global init.defaultBranch main\ngit config --global user.name</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>my-project/\n├── .git/        (Git ka data, haath na lagayein)\n├── .gitignore\n└── README.md</code></pre><h2>Line-by-line explanation</h2><ul><li>--version install jaanchta hai.</li><li>--global sab repos par lagta hai.</li><li>defaultBranch nayi repo ki branch.</li><li>Aakhri line value padhti hai.</li></ul><h2>Expected output</h2><p>git version ... aur Asha Verma.</p><h2>Common mistakes</h2><ul><li>Kisi aur ka email.</li><li>Terminal restart na karna.</li><li>Public commit mein private email.</li></ul><h2>Practical assignment</h2><p>Apni config git config --list se dekhein.</p><h2>Interview questions</h2><ul><li>global aur local config?</li><li>Commit author kahan se aata hai?</li><li>noreply email kya?</li></ul>",
 "quiz": [
  {
   "q": "Version check?",
   "o": [
    "git --version",
    "git check",
    "git -install"
   ],
   "a": 0,
   "e": "--version."
  },
  {
   "q": "Sab repos ke liye flag?",
   "o": [
    "--all",
    "--global",
    "--system-user"
   ],
   "a": 1,
   "e": "global."
  },
  {
   "q": "Email kis liye?",
   "o": [
    "Login password",
    "Hosting",
    "Commit author"
   ],
   "a": 2,
   "e": "Metadata."
  },
  {
   "q": "Default branch setting?",
   "o": [
    "init.defaultBranch",
    "branch.start",
    "core.main"
   ],
   "a": 0,
   "e": "Config key."
  },
  {
   "q": "Sirf ek repo ke liye?",
   "o": [
    "--global",
    "Flag ke bina (local)",
    "--web"
   ],
   "a": 1,
   "e": "Local default."
  }
 ]
});
