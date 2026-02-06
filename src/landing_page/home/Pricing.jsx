import React from 'react'

const Pricing = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        {/* Left Column */}
        <div className="lg:w-1/3">
          <h1 className="text-4xl font-bold mb-6">Unbeatable Pricing</h1>
          <p className="text-gray-600 mb-6">
            We pioneered discount broking and price transparency in India. Flat fees and no hidden charges.
          </p>
          <a
            href="#"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            See Pricing
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Right Column: Pricing Cards */}
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white shadow-lg rounded-xl p-8 text-center">
            <h2 className="text-5xl font-extrabold mb-4">₹0</h2>
            <p className="text-gray-600">
              Free equity delivery <br /> and direct mutual funds
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-8 text-center">
            <h2 className="text-5xl font-extrabold mb-4">₹20</h2>
            <p className="text-gray-600">
              Intraday and <br /> F&amp;O trading
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
