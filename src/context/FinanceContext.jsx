import React, { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../services/api';

const FinanceContext = createContext(null);

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState('viewer');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const loadData = async () => {
    setLoading(true);
    try {
      const localData = localStorage.getItem('transactions');
      if (localData) {
        setTransactions(JSON.parse(localData));
      } else {
        const data = await api.fetchTransactions();
        setTransactions(data);
        localStorage.setItem('transactions', JSON.stringify(data));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveToLocal = (data) => {
    setTransactions(data);
    localStorage.setItem('transactions', JSON.stringify(data));
  };

  const handleAddTransaction = async (transaction) => {
    const newTx = await api.addTransaction({ ...transaction, amount: Number(transaction.amount) });
    saveToLocal([...transactions, newTx]);
  };

  const handleUpdateTransaction = async (id, updatedData) => {
    const updated = await api.updateTransaction(id, { ...updatedData, amount: Number(updatedData.amount) });
    saveToLocal(transactions.map(t => t.id === id ? updated : t));
  };

  const handleDeleteTransaction = async (id) => {
    await api.deleteTransaction(id);
    saveToLocal(transactions.filter(t => t.id !== id));
  };

  const value = {
    transactions,
    loading,
    role,
    setRole,
    theme,
    toggleTheme,
    addTransaction: handleAddTransaction,
    updateTransaction: handleUpdateTransaction,
    deleteTransaction: handleDeleteTransaction
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
};

export const useFinance = () => useContext(FinanceContext);
