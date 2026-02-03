const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// // ✅ FIXED CORS (localhost + Vercel)
// app.use(cors({
//   origin: [
//     "http://localhost:5173",
//     "https://mock-ai-frontend-ksgo.vercel.app"
//   ],
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"],
//   credentials: true
// }));
app.use(cors());

// 🔥 VERY IMPORTANT (preflight)
// app.options("*", cors());

app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
