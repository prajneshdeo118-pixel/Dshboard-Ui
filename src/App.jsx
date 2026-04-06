import { FinanceProvider } from './context/FinanceContext';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <FinanceProvider>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
        <Topbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Dashboard />
        </main>
      </div>
    </FinanceProvider>
  );
}

export default App;
