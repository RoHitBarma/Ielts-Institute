// function Hero() {
//   return (
//     <section
//       id="home"
//       className="bg-gray-50 pt-24 md:pt-32 pb-16 px-6 w-full"
//     >
//       <div className="max-w-7xl container mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
//         {/* Left Content */}
//         <div className="flex-1 text-center md:text-left">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
//             Crack <span className="text-blue-600">IELTS</span> with Confidence
//           </h1>
//           <p className="mt-4 text-gray-600 text-lg">
//             Join our expert-led classes, practice tests, and personalized
//             feedback sessions to achieve your dream band score.
//           </p>
//           <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition">
//             Book a Free Demo
//           </button>
//         </div>

//         {/* Right Image */}
//         <div className="flex-1">
//           <img
//             src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
//             alt="IELTS preparation"
//             className="w-full max-w-md mx-auto "
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;

import React from 'react';
import IntelMainImage from '../images/onlineLearning.jpg'

const Hero = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Achieve Your 
              <span className="text-blue-600 block">Dream IELTS Score</span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl">
              Join thousands of successful students who boosted their scores with our 
              <span className="font-semibold text-blue-600"> AI-powered platform</span>, 
              expert tutors, and proven strategies.
            </p>
            
            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                Start Free Trial
              </button>
              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
                Book Demo
              </button>
            </div>
            
            {/* Stats Section */}
            <div className="mt-12 grid grid-cols-3 gap-8 max-w-md mx-auto lg:mx-0">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">9.0</div>
                <div className="text-sm text-gray-600 mt-1">Band Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">5000+</div>
                <div className="text-sm text-gray-600 mt-1">Students</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">98%</div>
                <div className="text-sm text-gray-600 mt-1">Success Rate</div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Image/Illustration */}
          <div className="relative">
            {/* Main Illustration Container */}
            <div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={IntelMainImage}
                  alt="IELTS Learning Platform"
                  className="w-full h-64 md:h-80 object-cover rounded-xl border"
                />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg shadow-lg transform -rotate-6">
              <span className="font-bold">AI Speaking</span>
            </div>
            <div className="absolute -top-2 -right-4 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
              LIVE
            </div>
            <div className="absolute -bottom-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg transform rotate-6">
              <span className="font-bold">Mock Tests</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;