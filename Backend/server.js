
// const express = require('express');
// const dotenv = require('dotenv');
// const cors = require('cors');
// const pool = require('./config/db');

// // WITH THIS:
// (async () => {
//   try {
//     await pool.query('SELECT 1');
//     console.log('✅ Database connection successful');
//   } catch (error) {
//     console.error('❌ Database connection failed:', error);
//   }
// })();

// dotenv.config();
// const path = require('path');
// const app = express();
// // Middleware
// app.use(cors({
//   origin: [
//     'https://fyp-26-digital-herbarium-d27h-git-main-tayyabaakhs-projects.vercel.app/',
//     'https://fyp-26-digital-herbarium-doo8.vercel.app',
//     'https://fyp-26-digital-herbarium-s1tc.vercel.app',
//     'http://localhost:5173'
//   ],
//   methods: ['GET', 'POST', 'PUT', 'DELETE'],
//   credentials: true
// }));

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// // In your backend server file:
// app.use('/uploads', (req, res, next) => {
//   res.header("Access-Control-Allow-Origin", "*"); // Allow React app frontend to read image details
//   next();
// }, express.static(path.join(__dirname, 'uploads')));

// // Health check
// app.get('/', (req, res) => {
//   res.json({
//     success: true,
//     message: 'Flora-Digitalis API running',
//   });
// });

// // Routes
// const plantRoutes = require('./routes/plantRoutes');
// const authRoutes = require('./routes/authRoutes');
// const adminRoutes = require('./routes/adminRoutes'); 
// // const submissionRoutes = require("./routes/submissionRoutes");

// const submissionRoutes = require('./routes/submissionRoutes');

// app.use('/api/submissions', submissionRoutes);

// const herbariumRoutes = require('./routes/herbariumRoutes');

// app.use('/api/herbarium', herbariumRoutes);

// const dashboardRoutes = require("./routes/dashboardRoutes");
// app.use("/api/botanist", dashboardRoutes);

// app.use('/api/plants', plantRoutes);
// app.use('/api/auth', authRoutes);
// app.use('/api/admin', adminRoutes); 
// // app.use("/api/submissions", submissionRoutes);

// // 1. Import your AI routes file
// const aiRoutes = require("./routes/aiRoutes"); // Adjust path if needed

// // 2. Mount it under '/api'
// app.use("/api", aiRoutes);


// // server.js
// const profileRoutes = require("./routes/profileRoutes");
// // Ensure the path matches '/api/profile'
// app.use('/api/profile', profileRoutes);

// // 404 handler
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: 'Route not found'
//   });
// });

// // Error handler
// app.use((err, req, res, next) => {
//   console.error(err);
//   res.status(500).json({
//     success: false,
//     message: 'Internal Server Error'
//   });
// });

// const PORT = process.env.PORT || 4000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


// Load environment variables first
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const pool = require("./config/db");

const app = express();

// ==========================================
// CORS CONFIGURATION
// ==========================================

const allowedOrigins = [
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean),

  "https://fyp-26-digital-herbarium-d27h-git-main-tayyabaakhs-projects.vercel.app",
  "https://fyp-26-digital-herbarium-doo8.vercel.app",
  "https://fyp-26-digital-herbarium-s1tc.vercel.app",
  "http://localhost:5173"
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.error("Blocked by CORS:", origin);

      return callback(
        new Error(`Origin ${origin} not allowed by CORS`)
      );
    },

    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

    allowedHeaders: ["Content-Type", "Authorization"],

    credentials: true
  })
);

// ==========================================
// BODY PARSING MIDDLEWARE
// ==========================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==========================================
// DATABASE CONNECTION CHECK
// ==========================================

(async () => {
  try {
    await pool.query("SELECT 1");
    console.log("✅ Database connection successful");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
})();

// ==========================================
// STATIC FILES - UPLOADS
// ==========================================

app.use(
  "/uploads",
  (req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    next();
  },
  express.static(path.join(__dirname, "uploads"))
);

// ==========================================
// HEALTH CHECK
// ==========================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Flora-Digitalis API running"
  });
});

// ==========================================
// API ROUTES
// ==========================================

const plantRoutes = require("./routes/plantRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
const herbariumRoutes = require("./routes/herbariumRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const aiRoutes = require("./routes/aiRoutes");
const profileRoutes = require("./routes/profileRoutes");

// Submissions
app.use("/api/submissions", submissionRoutes);

// Herbarium
app.use("/api/herbarium", herbariumRoutes);

// Botanist dashboard
app.use("/api/botanist", dashboardRoutes);

// Plants
app.use("/api/plants", plantRoutes);

// Authentication
app.use("/api/auth", authRoutes);

// Admin
app.use("/api/admin", adminRoutes);

// AI routes
app.use("/api", aiRoutes);

// User profiles
app.use("/api/profile", profileRoutes);

// ==========================================
// 404 HANDLER
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// ==========================================
// GLOBAL ERROR HANDLER
// ==========================================

app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err);

  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

// ==========================================
// START SERVER
// ==========================================

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Flora-Digitalis API running on port ${PORT}`);
  console.log("Allowed CORS origins:", allowedOrigins);
});
