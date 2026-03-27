const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routers/authRoutes");
const { MONGO_URI } = require("./config/config");

const app = express();

app.use(cors());
app.use(express.json());

// Подключение к MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("Error connecting to MongoDB:", err));

// Используем маршруты для аутентификации
app.use("/api/auth", authRoutes);

// Запуск сервера
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
