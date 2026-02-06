import React from 'react'

const Hero = () => {
  const quickLinks = [
    'Track account opening',
    'Track segment activation',
    'Intraday margins',
    'Kite user manual',
  ]

  const featuredLinks = [
    'Current Takeovers and Delisting - January 2024',
    'Latest Intraday leverages - MIS & CO',
  ]

  return (
    <section className="bg-gray-50 py-12">
      {/* Top Bar */}
      <div className="container mx-auto px-4 flex justify-between items-center mb-8">
        <h4 className="text-lg font-semibold">Support Portal</h4>
        <a
          href="#"
          className="text-blue-600 font-medium hover:underline transition"
        >
          Track Tickets
        </a>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Search and Quick Links */}
        <div className="space-y-6">
          <h1 className="text-2xl md:text-3xl font-bold">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <input
            type="text"
            placeholder="Eg. how do I activate F&O"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />

          <div className="flex flex-wrap gap-4">
            {quickLinks.map((link, idx) => (
              <a
                key={idx}
                href="#"
                className="text-blue-600 hover:underline text-sm md:text-base"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Featured Section */}
        <div className="space-y-4">
          <h1 className="text-2xl md:text-3xl font-bold">Featured</h1>
          <ol className="list-decimal list-inside space-y-2 text-blue-600">
            {featuredLinks.map((link, idx) => (
              <li key={idx}>
                <a href="#" className="hover:underline">
                  {link}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Hero
