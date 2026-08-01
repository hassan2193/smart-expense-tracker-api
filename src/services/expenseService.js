const fs = require("fs/promises");
const path = require("path");

const expensesFilePath = path.join(__dirname, "..", "data", "expenses.json");

async function readExpenses() {
  try {
    const fileContents = await fs.readFile(expensesFilePath, "utf8");
    const expenses = JSON.parse(fileContents);

    if (!Array.isArray(expenses)) {
      throw new Error("Expenses data must be a JSON array");
    }

    return expenses;
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    if (error instanceof SyntaxError) {
      throw new Error("Expenses data file contains invalid JSON");
    }

    throw error;
  }
}

async function addExpense(expense) {
  const expenses = await readExpenses();
  const { title, amount, category, date } = expense;
  const savedExpense = {
    id: Date.now(),
    title,
    amount,
    category,
    date,
  };

  expenses.push(savedExpense);
  await fs.writeFile(
    expensesFilePath,
    JSON.stringify(expenses, null, 2),
    "utf8",
  );

  return savedExpense;
}

async function getAllExpenses() {
  return readExpenses();
}

async function getExpensesByCategory(category) {
  const expenses = await readExpenses();
  return expenses.filter((expense) => expense.category === category);
}

async function calculateTotalExpenses(category) {
  const expenses = await readExpenses();
  const matchingExpenses = category
    ? expenses.filter((expense) => expense.category === category)
    : expenses;

  return matchingExpenses.reduce((total, expense) => total + expense.amount, 0);
}

async function deleteExpense(id) {
  const expenseId = Number(id);
  const expenses = await readExpenses();
  const updatedExpenses = expenses.filter(
    (expense) => expense.id !== expenseId,
  );

  if (updatedExpenses.length === expenses.length) {
    return false;
  }

  await fs.writeFile(
    expensesFilePath,
    JSON.stringify(updatedExpenses, null, 2),
    "utf8",
  );

  return true;
}

module.exports = {
  addExpense,
  getAllExpenses,
  getExpensesByCategory,
  calculateTotalExpenses,
  deleteExpense,
};
