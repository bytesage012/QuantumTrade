import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MarketIndices = ({ indices }) => {
    return (
        <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
            <h3 className="text-white font-bold text-lg mb-4">Market Indices</h3>
            <div className="space-y-3">
                {indices.map(index => {
                    const isPositive = index.change >= 0;
                    return (
                        <div key={index.symbol} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-700/30 to-gray-800/30 rounded-xl hover:from-gray-700/50 hover:to-gray-800/50 transition-all">
                            <div>
                                <p className="text-white font-bold">{index.symbol}</p>
                                <p className="text-gray-400 text-sm">{index.name}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-white font-bold text-lg">{index.price.toLocaleString()}</p>
                                <div className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                                    {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                    {isPositive ? '+' : ''}{index.changePercent.toFixed(2)}%
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default MarketIndices;
