/**
 * IQ Pathshala — Database Seeder
 * Run: node server/seed.js
 * Seeds approved tutors so the Tutors page shows real data immediately.
 */
require("dotenv").config({ path: __dirname + "/.env" });
const mongoose = require("mongoose");
const User     = require("./models/User");

const TUTORS = [
  { name:"Dr. Anita Sharma",  email:"anita@iqpathshala.in",  phone:"9876543210", password:"Tutor@123",
    role:"tutor", isApproved:true, qualification:"PhD Mathematics, IIT Delhi",
    bio:"PhD Mathematics, IIT Delhi. 9 years coaching JEE and board students with 97%+ results.",
    tutorSubjects:["Mathematics","JEE"], teachingMode:"online", hourlyRate:800, rating:4.9, totalReviews:124, experience:9 },
  { name:"Mr. Rahul Verma",   email:"rahul@iqpathshala.in",  phone:"9876543211", password:"Tutor@123",
    role:"tutor", isApproved:true, qualification:"B.Tech IIT Bombay, MSc Physics",
    bio:"B.Tech IIT Bombay + MSc Physics. Ex-research scientist. 7 years of JEE/NEET coaching.",
    tutorSubjects:["Physics","Chemistry","JEE","NEET"], teachingMode:"both", hourlyRate:1000, rating:4.8, totalReviews:98, experience:7 },
  { name:"Dr. Meera Pillai",  email:"meera@iqpathshala.in",  phone:"9876543212", password:"Tutor@123",
    role:"tutor", isApproved:true, qualification:"MBBS AIIMS Delhi",
    bio:"MBBS AIIMS Delhi. NEET Biology specialist — Botany, Zoology and Human Physiology.",
    tutorSubjects:["Biology","NEET"], teachingMode:"online", hourlyRate:1200, rating:4.9, totalReviews:87, experience:6 },
  { name:"Ms. Priya Nair",    email:"priya@iqpathshala.in",  phone:"9876543213", password:"Tutor@123",
    role:"tutor", isApproved:true, qualification:"MA English Literature, Delhi University",
    bio:"MA English Literature, Delhi University. Published author. CBSE, ICSE and IB English specialist.",
    tutorSubjects:["English","IB"], teachingMode:"online", hourlyRate:600, rating:4.8, totalReviews:76, experience:8 },
  { name:"Mr. Arjun Kapoor",  email:"arjun@iqpathshala.in",  phone:"9876543214", password:"Tutor@123",
    role:"tutor", isApproved:true, qualification:"CA Final, 10 years Commerce coaching",
    bio:"CA Final cleared. 10 years Commerce coaching — Accountancy and Business Studies specialist.",
    tutorSubjects:["Accountancy","Economics","Business Studies"], teachingMode:"both", hourlyRate:750, rating:4.7, totalReviews:63, experience:10 },
  { name:"Mr. Sanjay Rao",    email:"sanjay@iqpathshala.in", phone:"9876543215", password:"Tutor@123",
    role:"tutor", isApproved:true, qualification:"B.Tech CS, IIT Madras",
    bio:"B.Tech CS, IIT Madras. 8 years teaching Python, Java, Data Structures and competitive coding.",
    tutorSubjects:["Computer Science"], teachingMode:"online", hourlyRate:900, rating:4.9, totalReviews:55, experience:8 },
  { name:"Ms. Kavya Reddy",   email:"kavya@iqpathshala.in",  phone:"9876543216", password:"Tutor@123",
    role:"tutor", isApproved:true, qualification:"MSc Mathematics, NIT Trichy",
    bio:"MSc Mathematics, NIT Trichy. Patient and encouraging teacher for middle and high school maths.",
    tutorSubjects:["Mathematics"], teachingMode:"both", hourlyRate:500, rating:4.9, totalReviews:142, experience:5 },
];

const ADMIN = {
  name:"IQ Admin", email:"admin@iqpathshala.in", phone:"9569363985",
  password:"Admin@123", role:"admin", isApproved:true,
};

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    // Clear existing tutors + admin
    await User.deleteMany({ role: { $in: ["tutor","admin"] } });
    console.log("🗑  Cleared existing tutors & admin");

    // Insert admin
    await User.create(ADMIN);
    console.log("✅ Admin created: admin@iqpathshala.in / Admin@123");

    // Insert tutors
    for (const t of TUTORS) {
      await User.create(t);
      console.log(`✅ Tutor: ${t.name}`);
    }

    console.log("\n🎉 Seed complete! " + (TUTORS.length + 1) + " users created.");
    console.log("   Admin login:  admin@iqpathshala.in  / Admin@123");
    console.log("   Tutor login:  anita@iqpathshala.in  / Tutor@123");
  } catch (err) {
    console.error("❌ Seed error:", err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
