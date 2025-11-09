import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-gray-50 to-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <img
              src="/logo.png"
              alt="Innovative Mobile Detailing"
              className="h-16 w-auto mb-5"
            />
            <p className="text-gray-600 leading-relaxed text-sm mb-5">
              Seattle's premier mobile car detailing service, bringing showroom-quality results to your doorstep.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-100 border border-gray-200 rounded-lg flex items-center justify-center text-[#ff7b00] hover:bg-gradient-to-r hover:from-yellow-400 hover:to-orange-500 hover:text-white hover:border-transparent transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-100 border border-gray-200 rounded-lg flex items-center justify-center text-[#ff7b00] hover:bg-gradient-to-r hover:from-yellow-400 hover:to-orange-500 hover:text-white hover:border-transparent transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-navy font-bold text-base mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {['Services', 'Packages', 'Gallery', 'Testimonials', 'FAQ'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="text-gray-600 hover:text-[#ff7b00] transition-colors duration-200 text-sm"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-navy font-bold text-base mb-5">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <Phone className="w-4 h-4 text-[#ff7b00] mr-2.5 flex-shrink-0" />
                <a href="tel:2065550123" className="text-gray-600 hover:text-[#ff7b00] transition-colors duration-200 text-sm">
                  (206) 555-0123
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 text-[#ff7b00] mr-2.5 flex-shrink-0" />
                <a href="mailto:hello@innovativedetailing.com" className="text-gray-600 hover:text-[#ff7b00] transition-colors duration-200 text-sm">
                  hello@innovativedetailing.com
                </a>
              </li>
              <li className="flex items-center">
                <MapPin className="w-4 h-4 text-[#ff7b00] mr-2.5 flex-shrink-0" />
                <span className="text-gray-600 text-sm">Serving Seattle & Surrounding Areas</span>
              </li>
            </ul>
          </div>

          <div id="contact">
            <h3 className="text-navy font-bold text-base mb-5">Ready to Book?</h3>
            <p className="text-gray-600 mb-6 text-sm">
              Transform your vehicle today. Schedule your appointment now.
            </p>
            <a
              href="tel:2065550123"
              className="inline-block px-6 py-3 bg-gradient-to-r from-[#e67500] to-[#ff7b00] text-navy font-bold rounded-lg hover:shadow-xl transition-all hover:scale-105 hover:-translate-y-0.5"
            >
              CALL NOW
            </a>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <p className="text-gray-500 text-xs text-center">
            © {currentYear} Innovative Mobile Detailing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
