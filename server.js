require("dotenv").config();

const express = require("express");
const path = require("path");

const connectDB = require("./config/db");

// ROUTES
const authRoutes = require("./routes/auth");
const tourRoutes = require("./routes/tours");
const bookingRoutes = require("./routes/bookings");
const userRoutes = require("./routes/users");
const chatRoutes = require("./routes/chat");

const app = express();

//
// ПОДКЛЮЧЕНИЕ К БД
//

connectDB();

//
// MIDDLEWARE
//

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//
// STATIC FILES
//

app.use(express.static(path.join(__dirname, "public")));

//
// API ROUTES
//

app.use("/api/auth", authRoutes);

app.use("/api/tours", tourRoutes);

app.use("/api/bookings", bookingRoutes);

app.use("/api/users", userRoutes);

app.use("/api/chat", chatRoutes);

//
// ГЛАВНАЯ СТРАНИЦА
//

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

//
// 404
//

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Страница не найдена"
  });
});

//
// START SERVER
//

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Сервер запущен на порту ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});