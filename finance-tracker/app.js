import chalk from 'chalk';
import { transactions } from './data.js';
import {
  addTransaction,
  findByDateRange,
  getBalance,
  getLargestExpense,
  getTotalExpenses,
  getTotalIncome,
  printAllTransactions,
  removeTransactionById,
} from './finance.js';

console.log(chalk.bold('💰 PERSONAL FINANCE TRACKER 💰'));
addTransaction({
  id: 8,
  type: 'income',
  category: 'present',
  amount: 150,
  description: 'gift grom friends',
  date: '2025-03-29',
});

getTotalIncome();
getTotalExpenses();
getBalance();
getLargestExpense();

printAllTransactions(transactions);
findByDateRange({ startDate: '2025-02-13', endDate: '2025-02-20' });
removeTransactionById(11);


export function findHighestScore(scores) {
  if (scores.length === 0) {
    return 0;
  }

  let highest = scores[0];

  for (let i = 0; i < scores.length; i++) {
    if (scores[i] > highest) {
      highest = scores[i];
    }
  }

  return highest;
}

console.log(findHighestScore([12, 45, 7, 1001, 30]));