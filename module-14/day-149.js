registerLesson(149, {
 "objectives": [
  "ref aur populate",
  "Validation errors padhna"
 ],
 "html": "<h2>What is this concept?</h2><p>Relationship documents ko jodta hai: embed ya reference.</p><h2>Why do we need it?</h2><p>Users aur posts jaise jude data ke liye.</p><h2>Simple Hinglish explanation</h2><p>Chhota, saath padha jaane wala data embed karein; bada ya shared data reference. populate reference ko document se bharta hai. Update par runValidators: true dein.</p><h2>Real-world example</h2><p>Student record mein class ka number.</p><h2>Syntax</h2><pre><code class='language-javascript'>author: { type: mongoose.Schema.Types.ObjectId, ref: &quot;Author&quot; }</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>import mongoose from &quot;mongoose&quot;;\n\nawait mongoose.connect(process.env.MONGODB_URI, { dbName: &quot;course&quot; });\nconst Author = mongoose.model(&quot;Author&quot;, new mongoose.Schema({ name: String }));\nconst Post = mongoose.model(&quot;Post&quot;, new mongoose.Schema({\n  title: { type: String, required: [true, &quot;Title required&quot;] },\n  author: { type: mongoose.Schema.Types.ObjectId, ref: &quot;Author&quot; }\n}));\n\nawait Promise.all([Author.deleteMany({}), Post.deleteMany({})]);\nconst asha = await Author.create({ name: &quot;Asha&quot; });\nawait Post.create({ title: &quot;Hello&quot;, author: asha._id });\nconst post = await Post.findOne().populate(&quot;author&quot;).lean();\nconsole.log(post.title, post.author.name);\ntry {\n  await Post.create({});\n} catch (e) {\n  console.log(e.errors.title.message);\n}\nawait mongoose.disconnect();</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>mongo-app/   (&quot;type&quot;: &quot;module&quot;; npm install mongoose)\n├── .env    (MONGODB_URI=mongodb://127.0.0.1:27017)\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>Line-by-line explanation</h2><ul><li>author ObjectId reference hai.</li><li>populate author document laata hai.</li><li>Khali post validation mein fail.</li><li>errors.title.message custom text.</li></ul><h2>Expected output</h2><ul><li>Hello Asha</li><li>Title required</li></ul><h2>Common mistakes</h2><ul><li>ref naam galat.</li><li>Badhti array ko embed karna.</li><li>Update par validators bhoolna.</li></ul><h2>Practical assignment</h2><p>Comments ko Post se jodein.</p><h2>Interview questions</h2><ul><li>Embed vs reference?</li><li>populate kaise kaam karta hai?</li><li>unique validator hai?</li></ul>",
 "quiz": [
  {
   "q": "Reference bharne wala?",
   "o": [
    "populate",
    "fill",
    "joinNow"
   ],
   "a": 0,
   "e": "populate."
  },
  {
   "q": "Reference ka type?",
   "o": [
    "String only",
    "ObjectId",
    "Number"
   ],
   "a": 1,
   "e": "ObjectId."
  },
  {
   "q": "Update par validation?",
   "o": [
    "Apne aap",
    "Nahi ho sakti",
    "runValidators: true"
   ],
   "a": 2,
   "e": "Option."
  },
  {
   "q": "Chhota saath padha data?",
   "o": [
    "Embed",
    "Alag database",
    "File"
   ],
   "a": 0,
   "e": "Embed."
  },
  {
   "q": "unique option kya hai?",
   "o": [
    "Validator",
    "Index",
    "Type"
   ],
   "a": 1,
   "e": "Unique index."
  }
 ]
});
