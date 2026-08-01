const express = require("express");
const expenseController = require("../controllers/expenseController");

const router = express.Router();

router.post("/expenses", expenseController.addExpense);
router.delete("/expenses/:id", expenseController.deleteExpense);
router.get("/expenses/total", expenseController.getTotalExpenses);
router.get("/expenses", expenseController.getAllExpenses);

module.exports = router;
