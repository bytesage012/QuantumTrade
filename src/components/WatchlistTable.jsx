import React from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

const WatchlistTable = ({ watchlist }) => {
    return (
        <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl border border-gray-700/50 overflow-hidden">
            <div className="p-6 border-b border-gray-700/50">
                <div className="flex items-center justify-between">
                    <h3 className="text-white font-bold text-lg">Watchlist</h3>
                    <button className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all font-semibold text-sm">
                        + Add Stock
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-700/30">
                        <tr>
                            <th className="text-left p-4 text-gray-400 font-semibold text-sm">Symbol</th>
                            <th className="text-left p-4 text-gray-400 font-semibold text-sm">Name</th>
                            <th className="text-right p-4 text-gray-400 font-semibold text-sm">Price</th>
                            <th className="text-right p-4 text-gray-400 font-semibold text-sm">Change</th>
                            <th className="text-right p-4 text-gray-400 font-semibold text-sm">Volume</th>
                        </tr>
                    </thead>
                    <tbody>
                        {watchlist.map(stock => {
                            const isPositive = stock.change >= 0;
                            return (
                                <tr key={stock.symbol} className="border-b border-gray-700/30 hover:bg-gray-700/20 transition-colors cursor-pointer">
                                    <td className="p-4">
                                        <span className="text-white font-bold text-lg">{stock.symbol}</span>
                                    </td>
                                    <td className="p-4 text-gray-400">{stock.name}</td>
                                    <td className="p-4 text-right text-white font-semibold">${stock.price.toFixed(2)}</td>
                                    <td className="p-4 text-right">
                                        <div className={`flex items-center justify-end gap-1 font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                                            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                            {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
                                        </div>
                                    </td>
                                    <td className="p-4 text-right text-gray-400">{stock.volume}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default WatchlistTable;
