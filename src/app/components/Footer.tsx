import { Linkedin, Twitter, Facebook, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3
              className="text-2xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              <span className="text-white">Qavia</span>{' '}
              <span className="text-[#d4af37]">LTD</span>
            </h3>
            <p className="text-white/70 mb-6 max-w-md">
              Delivering excellence in project management and engineering consultancy. 
              A UK-registered consultancy expanding across the United Kingdom and Middle East.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="mailto:info@qavialtd.co.uk"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#d4af37]">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-white/70 hover:text-[#d4af37] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-white/70 hover:text-[#d4af37] transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="text-white/70 hover:text-[#d4af37] transition-colors"
                >
                  Sectors
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-white/70 hover:text-[#d4af37] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#d4af37]">Contact</h4>
            <ul className="space-y-3 text-white/70 text-sm">
              <li>
                Office 15239<br />
                182-184 High Street North<br />
                East Ham, London<br />
                E6 2JA, UK
              </li>
              <li>
                <a href="mailto:info@qavia.org" className="hover:text-[#d4af37] transition-colors">
                  info@qavia.org
                </a>
              </li>
              <li>
                <a href="tel:+447782280371" className="hover:text-[#d4af37] transition-colors">
                  +44 7782 280371
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>© {currentYear} Qavia LTD. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#d4af37] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#d4af37] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-[#d4af37] transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}