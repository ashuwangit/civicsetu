const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const serviceRoutes = require("./routes/service.routes");
const nibedanRoutes = require("./routes/nibedan.routes");
const requestRoutes = require("./routes/request.routes");
const staffRoutes = require("./routes/staff.routes");

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "CivicSetu" });
});

app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/nibedan", nibedanRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/staff", staffRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

module.exports = app;