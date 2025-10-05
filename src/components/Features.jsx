// import React from 'react';

// const FeatureCard = ({ icon, title, description }) => {
//   return (
//     <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
//       <div className="text-4xl mb-4">{icon}</div>
//       <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
//       <p className="text-gray-600">{description}</p>
//     </div>
//   );
// };

// const Features = () => {
//   const features = [
//     {
//       icon: "🎤",
//       title: "AI Speaking Practice",
//       description: "Get instant feedback on pronunciation, fluency, and vocabulary with our advanced AI technology."
//     },
//     {
//       icon: "📝",
//       title: "Mock Tests",
//       description: "Full-length practice tests that simulate real exam conditions with detailed performance analytics."
//     },
//     {
//       icon: "🤖",
//       title: "Band Score Predictor",
//       description: "Our AI accurately predicts your band score and provides personalized improvement recommendations."
//     },
//     {
//       icon: "👨‍🏫",
//       title: "Expert Tutors",
//       description: "1-on-1 sessions with certified IELTS experts who have helped thousands achieve their target scores."
//     }
//   ];

//   return (
//     <section id="features" className="py-16 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//             Why Choose <span className="text-blue-600">IELTSMaster</span>?
//           </h2>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             We combine cutting-edge technology with proven teaching methodologies to deliver exceptional results.
//           </p>
//         </div>

//         {/* Features Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {features.map((feature, index) => (
//             <FeatureCard
//               key={index}
//               icon={feature.icon}
//               title={feature.title}
//               description={feature.description}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Features;

// -----------------------

import React from 'react';
import mockTest from "../images/mock-test.jpg"
import bandPredictor from "../images/band-predictor.jpg"
import futureAI from "../images/Future-of-AI.jpg"
import expertTeacher from "../images/expert-teacher.jpg"

// const FeatureCard = ({ icon, title, description, delay }) => {
const FeatureCard = ({ image, title, description, delay }) => {
  return (
    <div 
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 relative overflow-hidden"
    >
      {/* Background Gradient Effect */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600"></div>
      
      {/* Icon Container
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <span className="text-2xl text-white">{icon}</span>
      </div> */}

      {/* Image Container */}
      <div className="w-full h-48 rounded-xl overflow-hidden mb-6 group-hover:scale-105 transition-transform duration-300">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content */}
      <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
      
      {/* Hover Learn More */}
      <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
        <button className="text-blue-600 font-semibold text-sm flex items-center hover:text-blue-700">
          Learn more 
          <span className="ml-1">→</span>
        </button>
      </div>
    </div>
  );
};

const Features = () => {
  const features = [
    {
      icon: "🎤",
      image: futureAI,
      title: "AI Speaking Practice",
      description: "Get instant feedback on pronunciation, fluency, and vocabulary with our advanced AI technology. Practice anytime, anywhere."
    },
    {
      icon: "📝",
      image: mockTest,
      title: "Real Mock Tests",
      description: "Full-length practice tests that simulate real exam conditions with detailed performance analytics and band score predictions."
    },
    {
      icon: "🤖",
      image: bandPredictor,
      title: "Band Score Predictor",
      description: "Our advanced AI accurately predicts your band score and provides personalized improvement recommendations."
    },
    {
      icon: "👨‍🏫",
      image: expertTeacher,
      title: "Expert Tutors",
      description: "1-on-1 sessions with certified IELTS experts who have helped thousands achieve their target scores."
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Enhanced Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            🚀 Why Choose Us
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Achieve <span className="text-blue-600">Better Scores</span> Faster
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We combine cutting-edge technology with proven teaching methodologies 
            to deliver <span className="font-semibold text-gray-800">exceptional results</span> in record time.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              image={feature.image}
              title={feature.title}
              description={feature.description}
              delay={index * 100}
            />
          ))}
        </div>

        {/* Additional CTA Section */}
        <div className="text-center mt-16 bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your IELTS Journey?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join 5000+ successful students who achieved their dream scores with our proven system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              Start Free Trial
            </button>
            <button className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300">
              View All Courses
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;