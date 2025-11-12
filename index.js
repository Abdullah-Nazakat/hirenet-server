// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const app = express();
// require("dotenv").config();
// const cookieParser = require("cookie-parser");
// const authRoute = require("./AuthRoute");
// const contactRoute = require("./ContactRoute"); 
// const { MONGO_URL, PORT } = process.env;

// // MongoDB connection
// mongoose
//   .connect(MONGO_URL)
//   .then(() => console.log("MongoDB connected successfully"))
//   .catch((err) => console.error("MongoDB connection error:", err));

// // Middleware
// app.use(express.json());
// app.use(cookieParser());

// // CORS configuration
// app.use(cors({
//   origin: "http://localhost:3000",
//   credentials: true
// }));

// // Root route
// app.get("/", (req, res) => {
//   res.json({ 
//     message: "Backend server is running!",
//     endpoints: {
//       signup: "POST /api/auth/signup",
//       login: "POST /api/auth/login",
//       contact: "POST /api/contact" 
//     }
//   });
// });

// // Auth routes
// app.use("/api/auth", authRoute);

// // Contact routes - Add this section
// app.use("/api", contactRoute);

// // Handle 404
// app.use((req, res) => {
//   res.status(404).json({ message: "Route not found" });
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ message: "Something went wrong!" });
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`Backend server is running on port ${PORT}`);
// });


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const authRoute = require("./AuthRoute");
const contactRoute = require("./ContactRoute");

const app = express();
const { MONGO_URL, PORT } = process.env;

// MongoDB connection
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Middleware
app.use(express.json());
app.use(cookieParser());

// CORS configuration
app.use(
  cors({
    origin: ["http://localhost:3000", "https://hirenet-client.vercel.app"], // <-- adjust frontend URL
    credentials: true,
  })
);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Backend server is running!",
    endpoints: {
      signup: "POST /api/auth/signup",
      login: "POST /api/auth/login",
      contact: "POST /api/contact",
    },
  });
});

// Mount routes
app.use("/api/auth", authRoute);
app.use("/api", contactRoute);

// Handle 404
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Server error:", err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// Start server
app.listen(PORT || 5000, () => {
  console.log(`Backend server is running on port ${PORT}`);
});
