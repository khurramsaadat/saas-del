import React from 'react';

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-20 md:py-32 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          This page is currently under construction. Please check back later for updates!
        </p>
      </div>
    </div>
  );
};

export default PlaceholderPage;