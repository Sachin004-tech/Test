import React from 'react'

const Award = () => {
  return (
    <div className="container mx-auto mt-10 px-5">
      <div className="flex flex-col lg:flex-row">
        {/* Left Image */}
        <div className="w-full lg:w-1/2 p-5 flex justify-center">
          <img src="/largestBroker.svg" alt="Largest Broker" />
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-1/2 p-5 mt-5 lg:mt-0">
          <h1 className="text-2xl font-bold mb-3">
            Largest stock broker in India
          </h1>
          <p className="mb-5 text-gray-600">
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>

          {/* Two Column List */}
          <div className="flex flex-col sm:flex-row gap-5 mb-5">
            <ul className="flex-1 list-disc list-inside text-gray-700 space-y-2">
              <li>Futures and Options</li>
              <li>Commodity derivatives</li>
              <li>Currency derivatives</li>
            </ul>
            <ul className="flex-1 list-disc list-inside text-gray-700 space-y-2">
              <li>Stocks & IPOs</li>
              <li>Direct mutual funds</li>
              <li>Bonds and Govt. Securities</li>
            </ul>
          </div>

          {/* Logos */}
          <img
            src="/pressLogos.png"
            alt="Press Logos"
            className="w-[90%]"
          />
        </div>
      </div>
    </div>
  )
}

export default Award
