import React from 'react'

const CreateTicket = () => {
  const topics = [
    {
      title: 'Account Opening',
      links: [
        'Online Account Opening',
        'Offline Account Opening',
        'Company, Partnership and HUF Account',
        'Opening',
        'NRI Account Opening',
        'Charges at Zerodha',
        'Zerodha IDFC FIRST Bank 3-in-1 Account',
        'Getting Started',
      ],
    },
    {
      title: 'Account Management',
      links: [
        'Profile Update',
        'KYC Update',
        'Bank Details Update',
        'Nominee Update',
        'DP Update',
      ],
    },
    {
      title: 'Trading & Brokerage',
      links: [
        'Intraday Trades',
        'Equity Delivery',
        'F&O Charges',
        'Commodity Trades',
        'Currency Trades',
      ],
    },
    {
      title: 'Funds & Payments',
      links: ['Add Funds', 'Withdraw Funds', 'Refund Requests', 'Payment Issues'],
    },
    {
      title: 'Products',
      links: ['Kite', 'Coin', 'Console', 'Varsity', 'Kite Connect API'],
    },
    {
      title: 'Support',
      links: ['Raise a Ticket', 'Track Tickets', 'FAQs', 'Contact Support'],
    },
  ]

  return (
    <section className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-center mb-8">
        To create a ticket, select a relevant topic
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {topics.map((topic, idx) => (
          <div key={idx} className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <i className="fa fa-plus-circle" aria-hidden="true"></i>
              {topic.title}
            </h4>
            <ul className="space-y-2">
              {topic.links.map((link, linkIdx) => (
                <li key={linkIdx}>
                  <a
                    href="#"
                    className="text-blue-600 hover:underline transition text-sm md:text-base"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CreateTicket
