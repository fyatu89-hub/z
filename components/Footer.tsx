import React, { useContext } from 'react';
import { FacebookIcon, TwitterIcon, InstagramIcon } from './icons';
import { StoreContext } from '../context/StoreContext';

interface FooterProps {
  onNavLinkClick: (slug?: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavLinkClick }) => {
  const { footerContent, storeSettings } = useContext(StoreContext);

  const handleLinkClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    onNavLinkClick(slug);
  };

  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img src={storeSettings.logoUrl} alt="Logo" className="h-8 w-8 bg-white p-1 rounded-full"/>
              <span className="ml-2 text-xl font-bold">{storeSettings.name}</span>
            </div>
            <p className="text-gray-400">
              {footerContent.description}
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              {footerContent.quickLinks.map(link => (
                 <li key={link.id}>
                    <a href="#" onClick={(e) => handleLinkClick(e, link.pageSlug)} className="hover:text-white transition-colors">
                      {link.text}
                    </a>
                  </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {footerContent.socialLinks.facebook && (
                <a href={footerContent.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                  <FacebookIcon />
                </a>
              )}
               {footerContent.socialLinks.twitter && (
                <a href={footerContent.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                  <TwitterIcon />
                </a>
              )}
              {footerContent.socialLinks.instagram && (
                <a href={footerContent.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                  <InstagramIcon />
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
          {footerContent.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;