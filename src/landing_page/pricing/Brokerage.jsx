import React from 'react'

const Brokerage = () => {
  return (
    <section className="container mx-auto px-4 py-16 border-t">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-gray-700">
        {/* Brokerage Calculator Section */}
        <div className="lg:col-span-2 space-y-4">
          <a href="#" className="hover:underline">
            <h3 className="text-lg font-semibold">Brokerage Calculator</h3>
          </a>
          <ul className="list-disc list-inside text-sm leading-relaxed space-y-2">
            <li>
              Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged ₹20 per contract note.
              Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20.
            </li>
          </ul>
        </div>

        {/* List of Charges Section */}
        <div className="space-y-4">
          <a href="#" className="hover:underline">
            <h3 className="text-lg font-semibold">List of Charges</h3>
          </a>
          {/* Placeholder for content or link */}
          <p className="text-sm text-gray-500">Click to view detailed charges.</p>
        </div>
      </div>
    </section>
  )
}

export default Brokerage
