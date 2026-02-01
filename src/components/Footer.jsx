import React from 'react';

const Footer = () =>  {
 
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-xl font-semibold text-white">iTask</h2>
          <p className="mt-3 text-sm leading-relaxed">
            Building reliable, scalable, and modern digital solutions to help
            businesses grow.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-medium text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/home" className="hover:text-white transition">Home</a></li>
            <li><a href="/about" className="hover:text-white transition">About</a></li>
            <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-medium text-white mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: shankhapalakash@gmail.com</li>
            <li>Phone: +91 82089 12469</li>
            <li>Location: Nashik, India</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} iTask. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;