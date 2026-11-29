const chalk = require('chalk');

const {
  getTotalIncome,
  getTotalExpenses,
  getBalance,
  getTransactionsByCategory,
  getLargestExpense,
  printAllTransactions,
} = require('./src/finance');

function printSummary() {
  const income = getTotalIncome();
  const expenses = getTotalExpenses();
  const balance = getBalance();

  console.log(chalk.bold('\nFinance Summary'));
  console.log(chalk.bold('------------------------------'));

  console.log(chalk.bold(`Total Income: ${chalk.green(`€${income}`)}`));
  console.log(chalk.bold(`Total Expenses: ${chalk.red(`€${expenses}`)}`));

  const formattedBalance =
    balance >= 0 ? chalk.cyan(`€${balance}`) : chalk.red(`€${balance}`);

  console.log(chalk.bold(`Balance: ${formattedBalance}`));
}

function main() {
  printSummary();
  printAllTransactions();

  const largestExpense = getLargestExpense();
  const foodTransactions = getTransactionsByCategory('food');

  console.log('\nLargest Expense:');
  console.log(largestExpense);

  console.log('\nFood Transactions:');
  console.log(foodTransactions);
}

main();
