require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const User = require("./models/User");

async function run() {
  const [, , name, email, password, wardNo, role = "admin"] = process.argv;
  if (!name || !email || !password || !wardNo) {
    console.log('Usage: node src/seed.js "Name" email password wardNo');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGODB_URI);
  const passwordHash = await bcrypt.hash(password, 12);
  await User.create({ name, email, passwordHash, role, wardNo: Number(wardNo) });
  console.log(`${role} created:`, email);
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e.message);
  process.exit(1);
});