import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
          Supercharge Your Workflow
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          SynthWave is the ultimate platform to streamline your processes, boost productivity, and drive results. Focus on what matters most, we'll handle the rest.
        </p>
        <div className="flex justify-center items-center space-x-4">
          <Link
            to="/signup"
            className="bg-indigo-600 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-indigo-700 transition-transform transform hover:scale-105 shadow-lg"
          >
            Get Started for Free
          </Link>
          <a
            href="#"
            className="bg-white text-gray-700 px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-100 transition-transform transform hover:scale-105 border border-gray-300 shadow-lg"
          >
            Watch Demo
          </a>
        </div>
        <div className="mt-16">
          <img
            src="https://picsum.photos/1200/600"
            alt="Product Screenshot"
            className="rounded-lg shadow-2xl mx-auto w-full max-w-5xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;