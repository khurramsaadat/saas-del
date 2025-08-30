
import React from 'react';

// Define a reusable IconWrapper for styling
const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
    {children}
  </div>
);

// Individual SVG Icons
const AnalyticsIcon = () => (
  <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const CollaborationIcon = () => (
    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const SecurityIcon = () => (
    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a12.02 12.02 0 009 3c4.524 0 8.32-2.943 9.772-7.252" />
    </svg>
);

const features = [
  {
    icon: <AnalyticsIcon />,
    name: 'Advanced Analytics',
    description: 'Get deep insights into your performance with our comprehensive analytics dashboard. Track metrics that matter.',
  },
  {
    icon: <CollaborationIcon />,
    name: 'Seamless Collaboration',
    description: 'Work together with your team in real-time. Share files, comment, and manage projects from one central hub.',
  },
  {
    icon: <SecurityIcon />,
    name: 'Enterprise-Grade Security',
    description: 'Your data is safe with us. We use industry-leading security protocols to protect your information.',
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Everything You Need to Succeed</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            A powerful suite of tools designed to help you and your team achieve your goals faster.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature) => (
            <div key={feature.name} className="text-center">
              <div className="flex justify-center mb-4">
                 <IconWrapper>{feature.icon}</IconWrapper>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.name}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
