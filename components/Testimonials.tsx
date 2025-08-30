
import React from 'react';

const testimonials = [
  {
    quote: "SynthWave has completely transformed our workflow. We're more efficient and collaborative than ever before. It's a game-changer.",
    name: 'Sarah Johnson',
    title: 'CEO, TechCorp',
    avatar: 'https://picsum.photos/100/100?random=1',
  },
  {
    quote: 'The analytics dashboard is incredibly powerful. We can now make data-driven decisions with confidence. Highly recommended!',
    name: 'Michael Chen',
    title: 'Marketing Director, Innovate Ltd.',
    avatar: 'https://picsum.photos/100/100?random=2',
  },
  {
    quote: "I was skeptical at first, but the ease of use and top-notch customer support won me over. SynthWave is the real deal.",
    name: 'Jessica Williams',
    title: 'Project Manager, Solutions Inc.',
    avatar: 'https://picsum.photos/100/100?random=3',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Loved by Teams Everywhere</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our customers have to say.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-gray-50 p-8 rounded-lg shadow-md">
              <p className="text-gray-600 mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
