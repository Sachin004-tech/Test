import React from 'react'

const LeftSection = ({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) => {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        {/* Image */}
        <div className="lg:w-1/2">
          <img src={imageURL} alt={productName} className="w-full rounded-lg" />
        </div>

        {/* Text Content */}
        <div className="lg:w-1/2 space-y-6">
          <h1 className="text-3xl font-bold">{productName}</h1>
          <p className="text-gray-700">{productDesription}</p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-6">
            <a
              href={tryDemo}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Try Demo
            </a>
            <a
              href={learnMore}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
            >
              Learn More
            </a>
          </div>

          {/* App Badges */}
          <div className="flex flex-wrap gap-6 mt-4">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" alt="Google Play Store" className="h-12" />
            </a>
            <a href={appStore}>
              <img src="/appstoreBadge.svg" alt="Apple App Store" className="h-12" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LeftSection
