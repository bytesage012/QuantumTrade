export const portfolioData = {
    balance: 125000.75,
    cash: 25000.50,
    invested: 100000.25,
    dailyChange: +1250.50,
    totalChange: +15670.25
};

export const marketIndices = [
    { symbol: 'SPX', name: 'S&P 500', price: 4785.43, change: +25.67, changePercent: +0.54 },
    { symbol: 'NDX', name: 'NASDAQ', price: 16932.21, change: +132.45, changePercent: +0.79 },
    { symbol: 'DJI', name: 'Dow Jones', price: 37863.80, change: +45.23, changePercent: +0.12 }
];

export const watchlist = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 188.32, change: +2.45, changePercent: +1.32, volume: '45.2M' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 215.55, change: -3.21, changePercent: -1.47, volume: '32.1M' },
    { symbol: 'MSFT', name: 'Microsoft', price: 389.47, change: +4.32, changePercent: +1.12, volume: '28.7M' },
    { symbol: 'GOOGL', name: 'Alphabet', price: 142.65, change: +1.23, changePercent: +0.87, volume: '22.4M' },
    { symbol: 'AMZN', name: 'Amazon', price: 155.18, change: -0.45, changePercent: -0.29, volume: '38.9M' }
];

export const positions = [
    { symbol: 'AAPL', quantity: 25, avgPrice: 175.50, currentPrice: 188.32, change: +321.75, changePercent: +7.31 },
    { symbol: 'MSFT', quantity: 15, avgPrice: 345.20, currentPrice: 389.47, change: +664.05, changePercent: +12.83 },
    { symbol: 'TSLA', quantity: 50, avgPrice: 225.80, currentPrice: 215.55, change: -512.50, changePercent: -4.54 }
];
