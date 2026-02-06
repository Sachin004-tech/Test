import React from 'react'

const Education = () => {
  return (
    <div className="container mx-auto mt-10 px-5">
      <div className="flex flex-col lg:flex-row items-center">
        {/* Left Image */}
        <div className="w-full lg:w-1/2 flex justify-center mb-5 lg:mb-0">
          <img
            src="/education.svg"
            alt="Education"
            className="w-[70%]"
          />
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-1/2">
          <h1 className="text-3xl font-bold mb-3">
            Free and open market education
          </h1>
          <p className="text-gray-600 mb-3">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a
            href="#"
            className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center"
          >
            Varsity
            <i className="fa fa-long-arrow-right ml-2" aria-hidden="true"></i>
          </a>

          <p className="mt-5 text-gray-600 mb-3">
            TradingQ&amp;A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a
            href="#"
            className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center"
          >
            TradingQ&amp;A
            <i className="fa fa-long-arrow-right ml-2" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Education
