import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

const SummaryCards = () => {
  const { transactions } = useFinance();

  const { income, expense, balance } = useMemo(() => {
    return transactions.reduce(
      (acc, curr) => {
        if (curr.type === 'income') {
          acc.income += curr.amount;
          acc.balance += curr.amount;
        } else {
          acc.expense += curr.amount;
          acc.balance -= curr.amount;
        }
        return acc;
      },
      { income: 0, expense: 0, balance: 0 }
    );
  }, [transactions]);

  const cards = [
    {
      title: 'Total Balance',
      amount: balance,
      icon: <DollarSign className="w-6 h-6 text-primary" />,
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Total Income',
      amount: income,
      icon: <ArrowUpRight className="w-6 h-6 text-success" />,
      bgColor: 'bg-success/10',
    },
    {
      title: 'Total Expenses',
      amount: expense,
      icon: <ArrowDownRight className="w-6 h-6 text-danger" />,
      bgColor: 'bg-danger/10',
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-card rounded-xl p-6 shadow-sm border border-border flex items-center space-x-4 transition-colors">
          <div className={`p-3 rounded-full ${card.bgColor}`}>
            {card.icon}
          </div>
          <div>
            <p className="text-sm font-medium text-secondary">{card.title}</p>
            <p className="text-2xl font-bold text-foreground">
              ${card.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
