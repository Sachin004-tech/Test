import React from 'react'

const Universe = () => {
  const partners = [
    { logo: 'media/images/smallcaseLogo.png', name: 'Thematic investment platform' },
    { logo: 'media/images/smallcaseLogo.png', name: 'Thematic investment platform' },
    { logo: 'media/images/smallcaseLogo.png', name: 'Thematic investment platform' },
    { logo: 'media/images/smallcaseLogo.png', name: 'Thematic investment platform' },
    { logo: 'media/images/smallcaseLogo.png', name: 'Thematic investment platform' },
    { logo: 'media/images/smallcaseLogo.png', name: 'Thematic investment platform' },
  ]

  return (
    <section className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl md:text-4xl font-bold">The Zerodha Universe</h1>
      <p className="text-gray-600 mt-3 text-lg">
        Extend your trading and investment experience even further with our partner platforms
      </p>

      {/* Partner Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-12">
        {partners.map((partner, index) => (
          <div key={index} className="flex flex-col items-center p-4">
            <img src={partner.logo} alt={partner.name} className="w-32 h-auto" />
            <p className="text-gray-500 text-sm mt-2">{partner.name}</p>
          </div>
        ))}
      </div>

      {/* Call to Action Button */}
      <div className="mt-12">
        <button className="px-8 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700 transition">
          Signup Now
        </button>
      </div>
    </section>
  )
}

export default Universe
