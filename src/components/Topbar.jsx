import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Sun, Moon, User, ShieldCheck, Wallet } from 'lucide-react';

const Topbar = () => {
  const { theme, toggleTheme, role, setRole } = useFinance();

  return (
    <header className="bg-card shadow-sm border-b border-border sticky top-0 z-50 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-primary p-2 rounded-lg text-white">
            <Wallet className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">FinDash</h1>
        </div>
        
        <div className="flex items-center space-x-3 sm:space-x-6">
          <div className="flex bg-background rounded-lg p-1 border border-border">
            <button
              onClick={() => setRole('viewer')}
              className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${role === 'viewer' ? 'bg-card text-foreground shadow-sm' : 'text-secondary hover:text-foreground'}`}
            >
              <User className="w-4 h-4 mr-1.5" />
              <span className="hidden sm:inline">Viewer</span>
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${role === 'admin' ? 'bg-card text-foreground shadow-sm' : 'text-secondary hover:text-foreground'}`}
            >
              <ShieldCheck className="w-4 h-4 mr-1.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-background text-secondary hover:text-foreground hover:bg-border transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Toggle Dark Mode"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
