import React from 'react'

const Hero = () => {
  return (
    <section className="border-b mb-12">
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">Technology</h1>
        <h3 className="text-gray-500 mt-3 text-lg md:text-xl">
          Sleek, modern and intuitive trading platforms
        </h3>
        <p className="mt-4">
          Check out our{' '}
          <a
            href="#"
            className="text-blue-600 font-medium inline-flex items-center hover:underline"
          >
            investment offerings
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </p>
      </div>
    </section>
  )
}

export default Hero
