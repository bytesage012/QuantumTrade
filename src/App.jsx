import React, { useState } from 'react';
import { Zap, Home, BarChart3, Wallet, Settings } from 'lucide-react';
import DashboardPage from './pages/DashboardPage';

const App = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'portfolio', label: 'Portfolio', icon: Wallet },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
      {/* Top Bar */}
      <header className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-xl border-b border-gray-700/50 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-xl">QuantumTrade</h1>
              <p className="text-cyan-400 text-xs">Professional Trading Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {navItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${activePage === item.id
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/50'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium hidden md:block">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        {activePage === 'dashboard' && <DashboardPage />}
        {activePage !== 'dashboard' && (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">
                {navItems.find(item => item.id === activePage)?.label}
              </h3>
              <p className="text-gray-400">Coming soon...</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
