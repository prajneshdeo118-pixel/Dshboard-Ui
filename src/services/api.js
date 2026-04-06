import { v4 as uuidv4 } from 'uuid';

const initialData = [
  { id: uuidv4(), date: '2024-03-01', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: uuidv4(), date: '2024-03-05', amount: 1200, category: 'Housing', type: 'expense', description: 'Rent' },
  { id: uuidv4(), date: '2024-03-10', amount: 300, category: 'Food', type: 'expense', description: 'Groceries' },
  { id: uuidv4(), date: '2024-03-15', amount: 150, category: 'Utilities', type: 'expense', description: 'Electricity Bill' },
  { id: uuidv4(), date: '2024-03-20', amount: 200, category: 'Entertainment', type: 'expense', description: 'Concert Tickets' },
  { id: uuidv4(), date: '2024-04-01', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: uuidv4(), date: '2024-04-05', amount: 1200, category: 'Housing', type: 'expense', description: 'Rent' },
  { id: uuidv4(), date: '2024-04-08', amount: 400, category: 'Food', type: 'expense', description: 'Groceries' },
  { id: uuidv4(), date: '2024-04-12', amount: 100, category: 'Transport', type: 'expense', description: 'Gas' },
  { id: uuidv4(), date: '2024-04-20', amount: 250, category: 'Shopping', type: 'expense', description: 'New Shoes' },
];

export const fetchTransactions = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...initialData]);
    }, 400); 
  });
};

export const addTransaction = async (transaction) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: uuidv4(), ...transaction });
    }, 400);
  });
};

export const updateTransaction = async (id, updatedData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, ...updatedData });
    }, 400);
  });
};

export const deleteTransaction = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(id);
    }, 400);
  });
};
