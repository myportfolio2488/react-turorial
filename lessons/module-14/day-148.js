registerLesson(148, {
 "objectives": [
  "Schema types aur options",
  "Defaults aur timestamps"
 ],
 "html": "<h2>What is this concept?</h2><p>Schema document ka dhaancha hai; model us par operations deta hai.</p><h2>Why do we need it?</h2><p>Galat data database tak na pahunche.</p><h2>Simple Hinglish explanation</h2><p>type, required, trim, default, min aur enum dein. timestamps createdAt aur updatedAt jodta hai. strict mode mein anjaan fields save nahi hote.</p><h2>Real-world example</h2><p>Admission form ke zaroori khaane.</p><h2>Syntax</h2><pre><code class='language-javascript'>const s = new mongoose.Schema({ title: { type: String, required: true } }, { timestamps: true });</code></pre><h2>Complete working code</h2><pre><code class='language-javascript'>import mongoose from &quot;mongoose&quot;;\n\nawait mongoose.connect(process.env.MONGODB_URI, { dbName: &quot;course&quot; });\nconst taskSchema = new mongoose.Schema({\n  title: { type: String, required: true, trim: true },\n  done: { type: Boolean, default: false }\n}, { timestamps: true });\nconst Task = mongoose.model(&quot;Task&quot;, taskSchema);\n\nawait Task.deleteMany({});\nconst task = await Task.create({ title: &quot;  Learn  &quot;, hacker: true });\nconsole.log(task.title, task.done, task.hacker);\nconsole.log(task.createdAt instanceof Date);\nawait mongoose.disconnect();</code></pre><h2>Folder structure</h2><pre><code class='language-markup'>mongo-app/   (&quot;type&quot;: &quot;module&quot;; npm install mongoose)\n├── .env    (MONGODB_URI=mongodb://127.0.0.1:27017)\n└── app.js  (node --env-file=.env app.js)</code></pre><h2>Line-by-line explanation</h2><ul><li>trim spaces hatata hai.</li><li>default done false.</li><li>hacker schema mein nahi, isliye save nahi.</li><li>timestamps date jodta hai.</li></ul><h2>Expected output</h2><ul><li>Learn false undefined</li><li>true</li></ul><h2>Common mistakes</h2><ul><li>required bhoolna.</li><li>Sab fields ko String banana.</li><li>Schema badal kar purane data ko bhool jaana.</li></ul><h2>Practical assignment</h2><p>priority enum (low, high) jodein.</p><h2>Interview questions</h2><ul><li>Schema aur model farq?</li><li>timestamps kya?</li><li>strict mode?</li></ul>",
 "quiz": [
  {
   "q": "Zaroori field?",
   "o": [
    "required: true",
    "must: true",
    "need: 1"
   ],
   "a": 0,
   "e": "required."
  },
  {
   "q": "Default value?",
   "o": [
    "initial",
    "default",
    "value"
   ],
   "a": 1,
   "e": "default."
  },
  {
   "q": "Anjaan field (strict)?",
   "o": [
    "Save",
    "Error hamesha",
    "Ignore"
   ],
   "a": 2,
   "e": "Drop."
  },
  {
   "q": "timestamps kya jodta hai?",
   "o": [
    "createdAt, updatedAt",
    "id",
    "version only"
   ],
   "a": 0,
   "e": "Dates."
  },
  {
   "q": "Model kis se banta hai?",
   "o": [
    "Route",
    "Schema",
    "Array"
   ],
   "a": 1,
   "e": "Schema."
  }
 ]
});
