import React from 'react'

const RightSection = ({ imageURL, productName, productDesription, learnMore }) => {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
        {/* Image */}
        <div className="lg:w-1/2">
          <img src={imageURL} alt={productName} className="w-full rounded-lg" />
        </div>

        {/* Text Content */}
        <div className="lg:w-1/2 space-y-6">
          <h1 className="text-3xl font-bold">{productName}</h1>
          <p className="text-gray-700">{productDesription}</p>
          <div>
            <a
              href={learnMore}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RightSection
