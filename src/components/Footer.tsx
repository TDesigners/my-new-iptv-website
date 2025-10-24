import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { Facebook, Twitter, Instagram } from 'lucide-react'; // Using Lucide icons

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 shadow-inner">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-accent">{siteConfig.name}</h3>
            <p className="text-gray-400 leading-relaxed">{siteConfig.description}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/plans" className="text-gray-400 hover:text-accent transition-colors">Plans</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><Link to="/privacy-policy" className="text-gray-400 hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="text-gray-400 hover:text-accent transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Connect With Us</h3>
            <p className="text-gray-400 mb-3">Email: <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-accent transition-colors">{siteConfig.contactEmail}</a></p>
            <div className="flex space-x-4 mt-4">
              {siteConfig.social.facebook && (
                <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">
                  <Facebook size={24} />
                </a>
              )}
              {siteConfig.social.twitter && (
                <a href={`https://twitter.com/${siteConfig.social.twitter.substring(1)}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">
                  <Twitter size={24} />
                </a>
              )}
              {siteConfig.social.instagram && (
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">
                  <Instagram size={24} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
