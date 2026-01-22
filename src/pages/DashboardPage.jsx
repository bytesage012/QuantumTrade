import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import PortfolioCard from '../components/PortfolioCard';
import MarketIndices from '../components/MarketIndices';
import WatchlistTable from '../components/WatchlistTable';
import { portfolioData, marketIndices, watchlist } from '../data/mockData';

const DashboardPage = () => {
    const [portfolio, setPortfolio] = useState(portfolioData);
    const [showBalance, setShowBalance] = useState(true);

    return (
        <div className="space-y-6">
            <PortfolioCard
                portfolio={portfolio}
                showBalance={showBalance}
                setShowBalance={setShowBalance}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <MarketIndices indices={marketIndices} />
                <div className="lg:col-span-2">
                    <WatchlistTable watchlist={watchlist} />
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
