import React from 'react';

const TestimonialCard = ({ name, score, improvement, text, avatar }) => {
  return (
    <div className="bg-gray-50 rounded-xl p-6 shadow-lg border border-gray-200">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
          {avatar}
        </div>
        <div className="ml-4">
          <h4 className="font-bold text-gray-900">{name}</h4>
          <div className="flex items-center">
            <span className="text-yellow-400">★★★★★</span>
            <span className="ml-2 text-sm text-gray-600">Band {score}</span>
          </div>
        </div>
      </div>
      <p className="text-gray-700 mb-4 italic">"{text}"</p>
      <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium inline-block">
        +{improvement} improvement
      </div>
    </div>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      score: "8.5",
      improvement: "2.0",
      text: "The AI speaking practice was revolutionary! I went from 6.5 to 8.5 in speaking within 2 months.",
      avatar: "SC"
    },
    {
      name: "Raj Patel",
      score: "8.0",
      improvement: "1.5",
      text: "Mock tests were identical to the real exam. The detailed feedback helped me identify my weak areas.",
      avatar: "RP"
    },
    {
      name: "Maria Gonzalez",
      score: "7.5",
      improvement: "1.0",
      text: "My tutor's personalized strategies helped me improve my writing from 6.5 to 7.5. Highly recommended!",
      avatar: "MG"
    }
  ];

  return (
    <section id="testimonials" className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success <span className="text-blue-600">Stories</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from our students who achieved their dream scores with IELTSMaster
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;