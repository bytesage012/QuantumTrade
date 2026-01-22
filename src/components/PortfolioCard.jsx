import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Wallet, Eye, EyeOff } from 'lucide-react';

const PortfolioCard = ({ portfolio, showBalance, setShowBalance }) => {
    const changeColor = portfolio.dailyChange >= 0 ? 'text-green-400' : 'text-red-400';
    const ChangeIcon = portfolio.dailyChange >= 0 ? TrendingUp : TrendingDown;

    return (
        <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl rounded-2xl p-8 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl">
                        <Wallet className="w-7 h-7 text-cyan-400" />
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm font-medium">Total Portfolio Value</p>
                        <div className="flex items-center gap-3 mt-1">
                            {showBalance ? (
                                <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent">
                                    ${portfolio.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </h2>
                            ) : (
                                <h2 className="text-4xl font-bold text-gray-600">••••••</h2>
                            )}
                            <button
                                onClick={() => setShowBalance(!showBalance)}
                                className="p-2 hover:bg-gray-700/50 rounded-lg transition-all"
                            >
                                {showBalance ? <Eye className="w-5 h-5 text-gray-400" /> : <EyeOff className="w-5 h-5 text-gray-400" />}
                            </button>
                        </div>
                    </div>
                </div>
                <div className={`text-right ${changeColor}`}>
                    <div className="flex items-center gap-2 justify-end mb-1">
                        <ChangeIcon className="w-5 h-5" />
                        <span className="text-2xl font-bold">
                            ${Math.abs(portfolio.dailyChange).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                    </div>
                    <p className="text-sm font-medium">Today's Change</p>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-700/50">
                <div>
                    <p className="text-gray-400 text-xs mb-1">Cash</p>
                    <p className="text-white font-bold text-lg">${portfolio.cash.toLocaleString()}</p>
                </div>
                <div>
                    <p className="text-gray-400 text-xs mb-1">Invested</p>
                    <p className="text-white font-bold text-lg">${portfolio.invested.toLocaleString()}</p>
                </div>
                <div>
                    <p className="text-gray-400 text-xs mb-1">Total Gain</p>
                    <p className="text-green-400 font-bold text-lg">+${portfolio.totalChange.toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
};

export default PortfolioCard;
