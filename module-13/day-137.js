registerLesson(137, {
 "objectives": [
  "Multer se upload",
  "Size aur type limit"
 ],
 "html": "<h2>i</h2><p>File upload multipart/form-data se file server par bhejna hai.</p><h2>m</h2><p>Profile photo aur documents ke liye.</p><h2>p</h2><p>npm install multer (latest 2.x). limits aur fileFilter zaroor lagayein. Original naam par bharosa na karein. mimetype client deta hai, isliye production mein content bhi jaanchein.</p><h2>o</h2><p>Parcel lene se pehle wazan aur saaman check.</p><h2>r</h2><pre><code class='language-javascript'>app.post(&quot;/upload&quot;, upload.single(&quot;photo&quot;), handler);</code></pre><h2>t</h2><pre><code class='language-javascript'>import express from &quot;express&quot;;\nimport multer from &quot;multer&quot;;\n\nconst app = express();\nconst upload = multer({\n  dest: &quot;uploads/&quot;,\n  limits: { fileSize: 2 * 1024 * 1024, files: 1 },\n  fileFilter: (req, file, cb) =&gt; cb(null, [&quot;image/png&quot;, &quot;image/jpeg&quot;].includes(file.mimetype))\n});\napp.post(&quot;/upload&quot;, upload.single(&quot;photo&quot;), (req, res) =&gt; {\n  if (!req.file) return res.status(400).json({ error: &quot;PNG or JPG required&quot; });\n  res.status(201).json({ id: req.file.filename, size: req.file.size });\n});\napp.use((err, req, res, next) =&gt; res.status(400).json({ error: err.message }));\napp.listen(3000);</code></pre><h2> </h2><pre><code class='language-markup'>node-app/   (npm install express multer)\n├── app.js\n└── uploads/   (Git mein nahi)</code></pre><h2>e</h2><ul><li>dest random naam se save karta hai.</li><li>limits size rokti hai.</li><li>fileFilter type jaanchta hai.</li><li>single(&quot;photo&quot;) field naam hai.</li></ul><h2>x</h2><p>PNG bhejne par id aur size; text file par 400.</p><h2>p</h2><ul><li>Limit na lagana.</li><li>Field naam mismatch.</li><li>Uploads ko code ki tarah serve karna.</li></ul><h2>r</h2><p>PDF resume upload route banayein.</p><h2>e</h2><ul><li>multipart kya hai?</li><li>Upload security?</li><li>Cloud storage kyun?</li></ul>",
 "quiz": [
  {
   "q": "Express upload middleware?",
   "o": [
    "multer",
    "morgan",
    "cors"
   ],
   "a": 0,
   "e": "multer."
  },
  {
   "q": "Form encoding?",
   "o": [
    "text/plain",
    "multipart/form-data",
    "json"
   ],
   "a": 1,
   "e": "multipart."
  },
  {
   "q": "Size rokne ko?",
   "o": [
    "dest",
    "field",
    "limits.fileSize"
   ],
   "a": 2,
   "e": "limits."
  },
  {
   "q": "mimetype par poora bharosa?",
   "o": [
    "Nahi",
    "Haan",
    "Hamesha"
   ],
   "a": 0,
   "e": "Client deta hai."
  },
  {
   "q": "curl file field?",
   "o": [
    "-d",
    "-F",
    "-X only"
   ],
   "a": 1,
   "e": "-F."
  }
 ]
});
