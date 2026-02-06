import React from 'react'

const Stats = () => {
  return (
    <div className="container mx-auto p-3">
      <div className="flex flex-col lg:flex-row p-5">
        {/* Left Content */}
        <div className="w-full lg:w-1/2 p-5">
          <h1 className="text-3xl font-bold mb-5">Trust with confidence</h1>

          <h2 className="text-xl font-semibold mt-4">Customer-first always</h2>
          <p className="text-gray-600">
            That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crores
            worth of equity investments.
          </p>

          <h2 className="text-xl font-semibold mt-4">No spam or gimmicks</h2>
          <p className="text-gray-600">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like.
          </p>

          <h2 className="text-xl font-semibold mt-4">The Zerodha universe</h2>
          <p className="text-gray-600">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>

          <h2 className="text-xl font-semibold mt-4">Do better with money</h2>
          <p className="text-gray-600">
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>

        {/* Right Image & Links */}
        <div className="w-full lg:w-1/2 p-5 flex flex-col items-center">
          <img
            src="/ecosystem.png"
            alt="Ecosystem"
            className="w-[90%] mb-5"
          />
          <div className="text-center space-x-5">
            <a
              href="#"
              className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center"
            >
              Explore our products{" "}
              <i className="fa fa-long-arrow-right ml-2" aria-hidden="true"></i>
            </a>
            <a
              href="#"
              className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center"
            >
              Try Kite demo{" "}
              <i className="fa fa-long-arrow-right ml-2" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stats
