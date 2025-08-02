'use client'

import { useState, useEffect } from 'react'

interface StockPick {
  symbol: string
  company: string
  price: number
  rationale: string
  horizon: string
  potentialUpside: string
  peRatio: number
  pbRatio: number
  divYield: number
  marketCap: string
  sector: string
  riskLevel: 'Low' | 'Medium' | 'High'
}

const usStocks: StockPick[] = [
  {
    symbol: 'BRK.B',
    company: 'Berkshire Hathaway Inc.',
    price: 420.50,
    rationale: 'Trading below intrinsic value with strong cash position, diversified portfolio, and excellent management under Warren Buffett. Insurance float provides permanent capital.',
    horizon: '3-5 years',
    potentialUpside: '25-30%',
    peRatio: 8.2,
    pbRatio: 1.4,
    divYield: 0.0,
    marketCap: '$903B',
    sector: 'Financial Services',
    riskLevel: 'Low'
  },
  {
    symbol: 'JNJ',
    company: 'Johnson & Johnson',
    price: 165.80,
    rationale: 'Defensive healthcare giant with consistent dividend growth, strong pipeline in pharmaceuticals, and stable consumer products division. Recent legal settlements create temporary discount.',
    horizon: '2-4 years',
    potentialUpside: '20-25%',
    peRatio: 14.5,
    pbRatio: 5.2,
    divYield: 3.1,
    marketCap: '$438B',
    sector: 'Healthcare',
    riskLevel: 'Low'
  },
  {
    symbol: 'INTC',
    company: 'Intel Corporation',
    price: 35.20,
    rationale: 'Semiconductor leader trading at cyclical lows with strong foundry business prospects. Government support through CHIPS Act and improving competitive position in AI chips.',
    horizon: '3-5 years',
    potentialUpside: '40-50%',
    peRatio: 12.8,
    pbRatio: 1.1,
    divYield: 2.3,
    marketCap: '$149B',
    sector: 'Technology',
    riskLevel: 'Medium'
  }
]

const indiaStocks: StockPick[] = [
  {
    symbol: 'TCS.NS',
    company: 'Tata Consultancy Services',
    price: 3850.00,
    rationale: 'Leading IT services company with strong digital transformation capabilities, excellent margins, and consistent cash generation. Benefits from global digitization trends.',
    horizon: '2-4 years',
    potentialUpside: '25-30%',
    peRatio: 28.5,
    pbRatio: 11.2,
    divYield: 1.2,
    marketCap: '₹14.1L Cr',
    sector: 'Information Technology',
    riskLevel: 'Low'
  },
  {
    symbol: 'HDFCBANK.NS',
    company: 'HDFC Bank Limited',
    price: 1642.50,
    rationale: 'Premier private sector bank with strong deposit franchise, superior asset quality, and robust digital banking platform. Recent correction provides entry opportunity.',
    horizon: '3-5 years',
    potentialUpside: '30-35%',
    peRatio: 18.7,
    pbRatio: 2.8,
    divYield: 1.0,
    marketCap: '₹12.5L Cr',
    sector: 'Banking & Financial Services',
    riskLevel: 'Low'
  },
  {
    symbol: 'RELIANCE.NS',
    company: 'Reliance Industries Limited',
    price: 2890.75,
    rationale: 'Diversified conglomerate with strong petrochemicals, retail, and digital services businesses. Jio platforms and retail expansion driving future growth.',
    horizon: '3-5 years',
    potentialUpside: '35-40%',
    peRatio: 24.3,
    pbRatio: 1.9,
    divYield: 0.4,
    marketCap: '₹19.6L Cr',
    sector: 'Oil, Gas & Consumable Fuels',
    riskLevel: 'Medium'
  }
]

export default function StockPickAdvisor() {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }))
  }, [])

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-green-600 bg-green-100'
      case 'Medium': return 'text-yellow-600 bg-yellow-100'
      case 'High': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const StockTable = ({ stocks, title, currency }: { stocks: StockPick[], title: string, currency: string }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700">
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Stock</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Price</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Upside</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Horizon</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Risk</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Rationale</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {stocks.map((stock, index) => (
              <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-4 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{stock.symbol}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{stock.company}</div>
                    <div className="text-xs text-gray-400 dark:text-gray-500">{stock.sector}</div>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{currency}{stock.price.toFixed(2)}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Cap: {stock.marketCap}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className="text-sm font-semibold text-green-600">{stock.potentialUpside}</span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {stock.horizon}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(stock.riskLevel)}`}>
                    {stock.riskLevel}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="text-sm text-gray-900 dark:text-white max-w-md">{stock.rationale}</div>
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    <span>P/E: {stock.peRatio}</span> | 
                    <span>P/B: {stock.pbRatio}</span> | 
                    <span>Div Yield: {stock.divYield}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Value Investment Stock Picks
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
            Top 3 recommendations for value investors
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Updated as of {currentDate}
          </p>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-8">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                Investment Disclaimer
              </h3>
              <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
                <p>This information is for educational purposes only and should not be considered as financial advice. Please consult with a qualified financial advisor before making investment decisions. Past performance does not guarantee future results.</p>
              </div>
            </div>
          </div>
        </div>

        {/* US Stocks */}
        <StockTable stocks={usStocks} title="🇺🇸 US Stock Market - Top Value Picks" currency="$" />

        {/* Indian Stocks */}
        <StockTable stocks={indiaStocks} title="🇮🇳 Indian Stock Market - Top Value Picks" currency="₹" />

        {/* Investment Criteria */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Value Investment Criteria</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">Selection Factors</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• Strong competitive moats and market position</li>
                <li>• Consistent earnings and cash flow generation</li>
                <li>• Reasonable valuation metrics (P/E, P/B ratios)</li>
                <li>• Quality management and corporate governance</li>
                <li>• Temporary headwinds creating discount opportunities</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">Risk Considerations</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• Market volatility and economic cycles</li>
                <li>• Industry-specific regulatory changes</li>
                <li>• Currency fluctuations (for international stocks)</li>
                <li>• Company-specific execution risks</li>
                <li>• Diversification across sectors and geographies</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Steps */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
          <h2 className="text-xl font-bold text-blue-900 dark:text-blue-200 mb-4">Next Steps for Investors</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="bg-blue-100 dark:bg-blue-800 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                <span className="text-blue-600 dark:text-blue-300 font-bold">1</span>
              </div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-200">Research</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300">Conduct detailed fundamental analysis and read latest annual reports</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 dark:bg-blue-800 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                <span className="text-blue-600 dark:text-blue-300 font-bold">2</span>
              </div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-200">Diversify</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300">Don't put all eggs in one basket - spread investments across picks</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 dark:bg-blue-800 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                <span className="text-blue-600 dark:text-blue-300 font-bold">3</span>
              </div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-200">Monitor</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300">Track quarterly results and reassess investment thesis regularly</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
