import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaLinkedin } from "react-icons/fa"

const Footer = () => {
  const socialLinks = [
    {
      name: "Facebook",
      icon: <FaFacebookF className="text-lg"/>,
      url: "https://facebook.com/ieltsmaster"
    },
    {
      name: "Instagram",
      icon: <FaInstagram className="text-lg"/>,
      url: "https://instagram.com/ieltsmaster"
    },
    {
      name: "FaTwitter",
      icon: <FaTwitter className="text-lg"/>,
      url: "https://twitter.com/ieltsmaster"
    },
    { 
      name: "YouTube",
      icon: <FaYoutube className="text-lg" />, 
      url: "https://youtube.com/ieltsmaster"
    },
    { 
      name: "LinkedIn",
      icon: <FaLinkedin className="text-lg" />, 
      url: "https://linkedin.com/company/ieltsmaster",
    }
  ]
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">IELTS</span>
              </div>
              <span className="ml-2 text-xl font-bold">IELTSMaster</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Transforming IELTS preparation with AI-powered technology and expert guidance to help you achieve your dream score.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index} 
                  href={social.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={`Follow us on ${social.name}`}
                  title={`Follow us on ${social.name}`}
                  className='w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-200 transition duration-300 cursor-pointer group'
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Courses', 'Features', 'Pricing', 'About Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <div className="space-y-2 text-gray-400">
              <p>📧 hello@ieltsmaster.com</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>📍 123 Education St, Learning City</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 IELTSMaster. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;