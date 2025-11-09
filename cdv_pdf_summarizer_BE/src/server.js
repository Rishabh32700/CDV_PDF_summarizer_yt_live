require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoute = require("./routes/authRoute");
const dashboardRoute = require("./routes/dashboardRoute");
const documentsRoute = require("./routes/documentsRoute");
const flashcardsRoute = require("./routes/flashcardsRoute");
const quizRoute = require("./routes/quizRoute");

const connectDB = require("./config/database");

const app = express();
app.use(cors({ origin: "*" }));

app.use("/api/auth", authRoute);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/documents", documentsRoute);
app.use("/api/flashcards", flashcardsRoute);
app.use("/api/quiz", quizRoute);

connectDB()
  .then(() => {
    app.listen(4000, () => {
      console.log("Server is running on port 4000");
    });
  })
  .catch((err) => {
    {
      console.log("Failed to start server", err);
      process.exit(1);
    }
  });
