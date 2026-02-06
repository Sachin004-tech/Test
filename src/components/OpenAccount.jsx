import React from 'react'

const OpenAccount = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Open a Zerodha account</h1>
        <p className="text-gray-700 text-lg md:text-xl mb-8">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
        </p>
        <button className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700 transition">
          Sign up Now
        </button>
      </div>
    </section>
  )
}

export default OpenAccount
