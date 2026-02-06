import React from 'react'

const Hero = () => {
  return (
    <div className="container mx-auto p-5 mb-5">
      <div className="flex flex-col items-center text-center">
        <img
          src="/homeHero.png"
          alt="Hero Image"
          className="mb-5"
        />
        <h1 className="mt-5 text-3xl font-bold">Invest in everything</h1>
        <p className="text-gray-600 max-w-md">
          Online platform to invest in stocks, derivatives, mutual funds, and more
        </p>
        <button
          className="mt-5 mb-5 px-6 py-2 text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md w-1/5 min-w-[150px]"
        >
          Signup Now
        </button>
      </div>
    </div>
  )
}

export default Hero
