import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Lightbulb, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

const Insights = () => {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    if (transactions.length === 0) return [];

    const result = [];
    const expenses = transactions.filter(t => t.type === 'expense');
    
    if (expenses.length > 0) {
      const categoryMap = {};
      expenses.forEach(t => {
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      });
      const topCategory = Object.keys(categoryMap).reduce((a, b) => categoryMap[a] > categoryMap[b] ? a : b);
      
      result.push({
        id: 'top-expense',
        type: 'warning',
        icon: <TrendingDown className="w-5 h-5 text-danger" />,
        title: 'Highest Spending Area',
        description: `You spent the most on ${topCategory} ($${categoryMap[topCategory].toLocaleString()}).`
      });
    }

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const thisMonthExp = expenses
      .filter(t => new Date(t.date).getMonth() === currentMonth && new Date(t.date).getFullYear() === currentYear)
      .reduce((sum, t) => sum + t.amount, 0);

    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    
    const lastMonthExp = expenses
      .filter(t => new Date(t.date).getMonth() === lastMonth && new Date(t.date).getFullYear() === lastMonthYear)
      .reduce((sum, t) => sum + t.amount, 0);

    if (lastMonthExp > 0) {
      const diff = thisMonthExp - lastMonthExp;
      if (diff > 0) {
        result.push({
          id: 'monthly-comp-up',
          type: 'info',
          icon: <AlertCircle className="w-5 h-5 text-primary" />,
          title: 'Spending Increased',
          description: `You've spent $${diff.toLocaleString()} more this month compared to last month.`
        });
      } else {
        result.push({
          id: 'monthly-comp-down',
          type: 'success',
          icon: <TrendingUp className="w-5 h-5 text-success" />,
          title: 'Spending Decreased',
          description: `Great job! You've spent $${Math.abs(diff).toLocaleString()} less this month.`
        });
      }
    } else {
      result.push({
        id: 'general-tip',
        type: 'info',
        icon: <Lightbulb className="w-5 h-5 text-primary" />,
        title: 'Track Regularly',
        description: 'Logging your daily expenses helps you maintain a healthy financial balance.'
      });
    }

    return result;
  }, [transactions]);

  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
        <Lightbulb className="w-5 h-5 mr-2 text-primary" />
        Insights
      </h2>
      
      {insights.length === 0 ? (
        <p className="text-secondary text-sm">Add some transactions to see insights.</p>
      ) : (
        <div className="space-y-4">
          {insights.map(item => (
            <div key={item.id} className="flex space-x-3 p-3 rounded-lg bg-background border border-border">
              <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
              <div>
                <h4 className="text-sm font-medium text-foreground">{item.title}</h4>
                <p className="text-xs text-secondary mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Insights;
