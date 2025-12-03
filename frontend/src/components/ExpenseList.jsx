import React from 'react';
import '../index.css';

const ExpenseList = () => {
  const expenses = [
    { id: 1, amount: 200, category: 'Food', note: 'Lunch' },
    { id: 2, amount: 50, category: 'Transport', note: 'Bus fare' },
    { id: 3, amount: 100, category: 'Shopping', note: 'T-shirt' },
  ];

  return (
    <div>
      <h2>Expenses</h2>
      {expenses.map((expense) => (
        <div key={expense.id} className="expense-item">
          <div>
            <strong>{expense.category}</strong> - {expense.note}
          </div>
          <div>${expense.amount}</div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
