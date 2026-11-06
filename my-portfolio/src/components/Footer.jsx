import SocialLinks from './SocialLinks';
import { SECTIONS } from '../utils/constants.js';

/**
 * Footer with navigation, social links, and back-to-top
 * @param {Object} props
 * @param {Array} props.navItems - Navigation links
 * @param {Object} props.socialLinks - Social media URLs {github, linkedin, email}
 * @param {string} props.name - Developer name for copyright
 */
function Footer({
  navItems = SECTIONS,
  socialLinks = {
    github: '',
    linkedin: '',
    email: ''
  },
  name = 'Bealu Girma'
}) {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-white font-bold text-lg mb-2">
              {name}
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              5th Year Software Engineering Student passionate about Data Science & Full-Stack Development.
            </p>
            <SocialLinks
              github={socialLinks.github}
              linkedin={socialLinks.linkedin}
              email={socialLinks.email ? socialLinks.email.replace('mailto:', '') : ''}
              variant="default"
              size="md"
            />
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">
              Quick Links
            </h3>
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.id || item.label}
                  href={item.path || item.href}
                  className="text-slate-400 hover:text-primary-400 transition-colors text-sm"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">
              Get In Touch
            </h3>
            <p className="text-slate-400 text-sm mb-2">
              Feel free to reach out for collaboration, opportunities, or questions.
            </p>
            {socialLinks.email && (
              <a
                href={socialLinks.email.startsWith('mailto:') ? socialLinks.email : `mailto:${socialLinks.email}`}
                className="text-primary-400 hover:text-primary-300 transition-colors text-sm font-medium"
              >
                {socialLinks.email.replace('mailto:', '')}
              </a>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800/80 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-slate-400 text-sm text-center md:text-left">
              © {currentYear} {name}. All rights reserved.
            </p>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-slate-400 hover:text-primary-400 transition-colors group cursor-pointer"
              aria-label="Back to top"
            >
              <span className="text-sm font-medium">Back to top</span>
              <span className="group-hover:-translate-y-1 transition-transform inline-block">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
