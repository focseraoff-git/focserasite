const faqs = [
    {
        question: 'How are professionals verified?',
        answer: 'Ask Focsera about the checks completed for the professional assigned to your project, and review relevant work before confirming a booking.',
    },
    {
        question: 'Can I get custom quotations?',
        answer: 'Share your requirements, expected deliverables, preferred date and budget. Ask for a written quotation confirming the scope, charges and exclusions before booking.',
    },
    {
        question: 'Do you provide site visits?',
        answer: 'Share the property or venue location and ask whether a site visit is available for your project. Confirm any visit charges and scheduling before proceeding.',
    },
    {
        question: 'How does payment work?',
        answer: 'Confirm the payment recipient, deposit, payment schedule and cancellation terms in your quotation or booking details before paying.',
    },
    {
        question: 'Do I pay partners directly?',
        answer: 'Check your booking details and confirm the authorized payment recipient with Focsera before making a payment.',
    },
    {
        question: 'Can businesses join as partners?',
        answer: 'Yes! If you\'re a professional or business in photography, events, interiors, web development, marketing, or any creative field, you can apply to become a Focsera partner. Contact us to get started.',
    },
    {
        question: 'Can schools partner with Focsera?',
        answer: 'Explore Beyond by Focsera for education programs, workshops and school enquiries. Contact Focsera to discuss requirements, dates and availability.',
    },
];

export default function HomeFAQ() {
  return <section id="faq" className="p-section p-container p-faq">
    <div className="p-section-heading"><div><span className="p-eyebrow">Before you book</span><h2>Frequently asked questions</h2></div><p>Practical information for planning a project with Focsera.</p></div>
    <div className="p-home-faq-list">{faqs.map(faq => <details key={faq.question} className="p-home-faq-item">
      <summary>{faq.question}</summary><p>{faq.answer}</p>
    </details>)}</div>
    <p className="p-faq-contact">Need help with your project? <a href="/contact">Contact Focsera</a>.</p>
  </section>;
}
