import React from 'react'

const Hero = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      {/* Section Header */}
      <div className="text-center border-b pb-8 mb-12">
        <h1 className="text-3xl md:text-4xl font-bold">Pricing</h1>
        <h3 className="text-gray-500 mt-3 text-lg md:text-xl">
          Free equity investments and flat ₹20 traday and F&O trades
        </h3>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {/* Equity Delivery */}
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <img
            src="media/images/pricingEquity.svg"
            alt="Free Equity Delivery"
            className="mx-auto mb-4"
          />
          <h2 className="text-2xl font-semibold mb-2">Free equity delivery</h2>
          <p className="text-gray-500 text-sm md:text-base">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹0 brokerage.
          </p>
        </div>

        {/* Intraday and F&O */}
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <img
            src="media/images/intradayTrades.svg"
            alt="Intraday and F&O Trades"
            className="mx-auto mb-4"
          />
          <h2 className="text-2xl font-semibold mb-2">Intraday and F&O trades</h2>
          <p className="text-gray-500 text-sm md:text-base">
            Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades.
          </p>
        </div>

        {/* Direct Mutual Funds */}
        <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <img
            src="media/images/pricingEquity.svg"
            alt="Free Direct Mutual Funds"
            className="mx-auto mb-4"
          />
          <h2 className="text-2xl font-semibold mb-2">Free direct MF</h2>
          <p className="text-gray-500 text-sm md:text-base">
            All direct mutual fund investments are absolutely free — ₹0 commissions & DP charges.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
