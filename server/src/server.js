require("dotenv").config();
const http = require("http");
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

async function start() {
  if (process.env.MONGODB_URI) {
    await connectDB(process.env.MONGODB_URI);
  } else {
    console.warn("MONGODB_URI is empty: starting without a database");
  }
  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});
