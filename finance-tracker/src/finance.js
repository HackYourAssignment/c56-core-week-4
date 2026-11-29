const chalk = require('chalk');
const transactions = require('../data');

function addTransaction(transaction) {
  if (transaction.amount > 0) {
    transactions.push({ ...transaction });
  } else {
    console.log('Amount is invaliid');
  }
}

function getTotalIncome() {
  let totalIncome = 0;
  for (const transaction of transactions) {
    if (transaction.type === 'income') {
      totalIncome += transaction.amount;
    }
  }

  return totalIncome;
}

function getTotalExpenses() {
  let totalExpenses = 0;

  for (const transaction of transactions) {
    if (transaction.type === 'expense') {
      totalExpenses += transaction.amount;
    }
  }

  return totalExpenses;
}

function getBalance() {
  const income = getTotalIncome();
  const expenses = getTotalExpenses();
  const balance = income - expenses;

  return balance;
}

function getTransactionsByCategory(category) {
  const filteredTransactions = transactions.filter((transaction) => {
    return transaction.category === category;
  });

  return filteredTransactions;
}

function getLargestExpense() {
  const expenses = transactions.filter((transaction) => {
    return transaction.type === 'expense';
  });

  if (expenses.length === 0) {
    return null;
  }

  let largestExpense = expenses[0];

  for (const expense of expenses) {
    if (expense.amount >= largestExpense.amount) {
      largestExpense = expense;
    }
  }

  return largestExpense;
}

function printAllTransactions() {
  for (const transaction of transactions) {
    const formattedType =
      transaction.type === 'income'
        ? chalk.green(transaction.type)
        : chalk.red(transaction.type);

    const formattedAmount =
      transaction.type === 'income'
        ? chalk.green(`€${transaction.amount}`)
        : chalk.red(`€${transaction.amount}`);

    console.log(`
Id: ${transaction.id}
Date: ${transaction.date}
Description: ${transaction.description}
Category: ${chalk.yellow(transaction.category)}
Type:  ${formattedType}
Amount: ${formattedAmount}
--------------------------
`);
  }
}

module.exports = {
  addTransaction,
  getTotalIncome,
  getTotalExpenses,
  getBalance,
  getTransactionsByCategory,
  getLargestExpense,
  printAllTransactions,
};
