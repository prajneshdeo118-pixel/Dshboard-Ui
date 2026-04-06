import React from 'react';
import SummaryCards from './SummaryCards';
import Charts from './Charts';
import Insights from './Insights';
import TransactionList from './TransactionList';
import { useFinance } from '../context/FinanceContext';

const Dashboard = () => {
  const { loading } = useFinance();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Charts />
          <TransactionList />
        </div>
        <div className="space-y-6">
          <Insights />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
