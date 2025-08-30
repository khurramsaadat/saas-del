
import React, { useState } from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';

const faqData = [
  {
    question: 'Can I cancel my subscription at any time?',
    answer: 'Yes, you can cancel your subscription at any time from your account settings. Your subscription will remain active until the end of the current billing cycle.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, including Visa, Mastercard, and American Express. We also support payments through PayPal.',
  },
  {
    question: 'Is there a free trial available?',
    answer: 'Absolutely! We offer a 14-day free trial for our Pro plan. No credit card is required to get started. You can explore all the features and see if SynthWave is the right fit for you.',
  },
  {
    question: 'How does the enterprise plan work?',
    answer: 'The Enterprise plan is designed for large organizations with custom requirements. It includes everything in the Pro plan plus dedicated support, SSO, security audits, and more. Please contact our sales team for a custom quote.',
  },
];

const FaqItem: React.FC<{ item: typeof faqData[0]; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 py-6">
      <button onClick={onClick} className="w-full text-left flex justify-between items-center">
        <span className="text-lg font-medium text-gray-900">{item.question}</span>
        <ChevronDownIcon className={`h-6 w-6 text-gray-500 transition-transform transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="mt-4 text-gray-600">
          <p>{item.answer}</p>
        </div>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-gray-600">
            Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <div>
          {faqData.map((item, index) => (
            <FaqItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => handleClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
