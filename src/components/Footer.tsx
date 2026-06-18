import React from 'react';
import { Home, Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Footer: React.FC = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const iconMap = {
    Facebook: Facebook,
    Instagram: Instagram,
    Linkedin: Linkedin,
  };

  return (
    <footer className="bg-text text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-12">
          {/* Brand Column - Wider */}
          <div className="lg:col-span-5">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 text-2xl font-bold mb-4 hover:text-secondary transition-colors"
            >
              <Home className="w-7 h-7" />
              <span>{siteContent.footer.brand.logo}</span>
            </button>
            <p className="text-white/70 leading-relaxed mb-6 max-w-md">
              {siteContent.footer.brand.tagline}
            </p>
            
            {/* Social Links */}
            <div>
              <p className="text-sm font-semibold text-white/90 mb-3">
                {siteContent.footer.social.title}
              </p>
              <div className="flex gap-3">
                {siteContent.footer.social.links.map((social) => {
                  const IconComponent = iconMap[social.icon as keyof typeof iconMap];
                  return (
                    <a
                      key={social.platform}
                      href={social.url}
                      className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-1"
                      aria-label={social.platform}
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-semibold mb-4">
              {siteContent.footer.quickLinks.title}
            </h3>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.links.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="text-lg font-semibold mb-4">
              {siteContent.footer.contact.title}
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${siteContent.footer.contact.phone}`}
                  className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group"
                >
                  <Phone className="w-5 h-5 mt-0.5 text-secondary flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span>{siteContent.footer.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteContent.footer.contact.email}`}
                  className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group"
                >
                  <Mail className="w-5 h-5 mt-0.5 text-secondary flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span>{siteContent.footer.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 mt-0.5 text-secondary flex-shrink-0" />
                <span>{siteContent.footer.contact.address}</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <Clock className="w-5 h-5 mt-0.5 text-secondary flex-shrink-0" />
                <span className="whitespace-pre-line">{siteContent.footer.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>{siteContent.footer.legal.copyright}</p>
            <div className="flex gap-6">
              {siteContent.footer.legal.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
