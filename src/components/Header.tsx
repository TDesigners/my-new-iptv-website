import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';

const Header: React.FC = () => {
  return (
    <header className="bg-background text-foreground shadow-lg">
      {/* Top Bar */}
      <div className="bg-gray-800 py-2 text-sm">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="flex items-center space-x-4">
            <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-accent transition-colors">
              {siteConfig.contactEmail}
            </a>
            <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              WhatsApp
            </a>
            <a href={siteConfig.telegramLink} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              Telegram
            </a>
          </div>
          <Link to={siteConfig.renewNowLink} className="bg-accent text-white px-4 py-1 rounded-md hover:bg-blue-600 transition-colors shadow-md">
            Renew Now
          </Link>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto flex justify-between items-center py-4 px-4">
        <Link to="/" className="flex items-center space-x-2">
          <img src={siteConfig.logo} alt={siteConfig.name} className="h-8 w-auto" />
          <span className="text-2xl font-bold text-accent">{siteConfig.name}</span>
        </Link>
        <ul className="flex space-x-6">
          <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
          <li><Link to="/plans" className="hover:text-accent transition-colors">Plans</Link></li>
          <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
          <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;