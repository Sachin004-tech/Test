import React from 'react'

const Team = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      {/* Section Header */}
      <div className="border-t pt-8 mb-12">
        <h1 className="text-3xl font-bold text-center">People</h1>
      </div>

      {/* Team Member */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-gray-700">
        {/* Image and Name */}
        <div className="flex flex-col items-center text-center">
          <img
            src="media/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            className="rounded-full w-48 mb-6"
          />
          <h4 className="text-xl font-semibold">Nithin Kamath</h4>
          <h6 className="text-gray-500">Founder, CEO</h6>
        </div>

        {/* Description */}
        <div className="space-y-4 text-lg leading-relaxed">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced
            during his decade-long stint as a trader. Today, Zerodha has changed the landscape
            of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the
            Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on{' '}
            <a href="#" className="text-blue-600 hover:underline">Homepage</a> /{' '}
            <a href="#" className="text-blue-600 hover:underline">TradingQnA</a> /{' '}
            <a href="#" className="text-blue-600 hover:underline">Twitter</a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Team
