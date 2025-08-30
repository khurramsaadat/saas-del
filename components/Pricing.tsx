import React from 'react';
import { Link } from 'react-router-dom';
import CheckIcon from './icons/CheckIcon';

const pricingTiers = [
  {
    name: 'Starter',
    price: 'Free',
    frequency: '',
    description: 'For individuals and small teams getting started.',
    features: ['5 Projects', 'Basic Analytics', '2 Integrations', 'Email Support'],
    cta: 'Get Started',
    link: '/signup',
    primary: false,
  },
  {
    name: 'Pro',
    price: '$49',
    frequency: '/ month',
    description: 'For growing teams that need more power and features.',
    features: ['Unlimited Projects', 'Advanced Analytics', '50 Integrations', 'Priority Support', 'Team Collaboration'],
    cta: 'Choose Plan',
    link: '/signup',
    primary: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    frequency: '',
    description: 'For large organizations with custom needs and security.',
    features: ['Everything in Pro', 'Dedicated Account Manager', 'Custom Integrations', '24/7 Support', 'SSO & Security Audits'],
    cta: 'Contact Us',
    link: '/contact',
    primary: false,
  },
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Flexible Pricing for Teams of All Sizes</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Choose a plan that works for you. No hidden fees, cancel anytime.
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`border rounded-lg p-8 flex flex-col ${tier.primary ? 'border-indigo-500 scale-105 bg-white shadow-2xl' : 'bg-white border-gray-200 shadow-md'}`}
            >
              <h3 className="text-2xl font-bold text-gray-900">{tier.name}</h3>
              <p className="mt-4 text-gray-600">{tier.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-extrabold text-gray-900">{tier.price}</span>
                <span className="text-lg font-medium text-gray-500">{tier.frequency}</span>
              </div>
              <ul className="mt-8 space-y-4 flex-grow">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <CheckIcon />
                    <span className="ml-3 text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={tier.link}
                className={`mt-8 block w-full text-center rounded-lg px-6 py-3 text-lg font-semibold transition-colors ${
                  tier.primary
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'bg-white text-indigo-600 border border-indigo-600 hover:bg-indigo-50'
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;