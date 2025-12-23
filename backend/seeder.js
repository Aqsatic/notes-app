const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");
const Note = require("./models/Note");

const sampleNotes = [
  {
    title: "Meeting Summary: Project Kickoff",
    content: `Attendees: Alice, Bob, Charlie

We discussed project goals, milestones, and responsibilities. Key points:
- Goal: Build MVP with notes and AI features by next month.
- Milestones: Design (week 1), Backend (week 2), Frontend (week 3), Testing (week 4).
- Risks: API quota, data modeling edge cases.

Action items:
1. Alice: Prepare UI mockups.
2. Bob: Setup backend and DB.
3. Charlie: Integrate AI API and write tests.

Notes: Follow up next Monday.`,
  },
  {
    title: "Grocery List",
    content: `- Milk
- Eggs
- Bread
- Tomatoes
- Spinach
- Coffee

Buy enough for 2 people for the week.`,
  },
  {
    title: "Essay Draft: The Importance of Sleep",
    content: `Sleep is vital for physical and mental health. Without proper rest, students and professionals experience reduced concentration, memory problems, and emotional instability. Studies show that consistent sleep helps immune function and learning. In the final essay I will cite research from major sleep studies and propose simple habits to improve sleep quality.`,
  },
  {
    title: "Recipe: Classic Pancakes",
    content: `Ingredients:
- 1 1/2 cups flour
- 3 1/2 tsp baking powder
- 1 tsp salt
- 1 tbsp sugar
- 1 1/4 cups milk
- 1 egg
- 3 tbsp melted butter

Instructions:
1. Mix dry ingredients.
2. Whisk milk, egg, and butter.
3. Combine until smooth.
4. Cook on medium heat until golden brown.

Serve with syrup and berries.`,
  },
  {
    title: "Ideas: App Features",
    content: `- Quick summarize button for long notes
- Improve wording / polish writing
- Export to PDF or Markdown
- Simple tags (later)
- Share note link (future)`,
  },
  {
    title: "Personal Journal: Monday",
    content: `Today I woke up late because my alarm didn't go off. I rushed to work and forgot my lunch. Still, the meeting went well. Need to remember to set a second alarm and prep lunch the night before.`,
  },
];

const seed = async () => {
  try {
    await connectDB();
    console.log("Connected to DB, seeding notes...");

    // Clear existing notes (optional)
    await Note.deleteMany({});

    const inserted = await Note.insertMany(sampleNotes);
    console.log(`Inserted ${inserted.length} sample notes.`);
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err.message || err);
    process.exit(1);
  }
};

seed();
