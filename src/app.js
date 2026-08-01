const express = require("express");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

app.use(express.json());

// Mount all expense routes
app.use("/", expenseRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Smart Expense Tracker API is running",
  });
});

module.exports = app;
