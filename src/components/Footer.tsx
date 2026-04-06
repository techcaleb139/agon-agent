import { Link } from 'react-router-dom';
import { ArrowUpRight, Linkedin, Twitter, Github, Mail } from 'lucide-react';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Industries', path: '/industries' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

const services = [
  'Software Development',
  'IT Consultancy',
  'Cloud Solutions',
  'UI/UX Design',
  'API Development',
  'Digital Transformation',
];

export default function Footer() {
  return (
    <footer className="relative bg-base border-t border-border/40">
      <div className="absolute inset-0 hero-grid opacity-[0.04]" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <img src="/uploads/logo-dark.png" alt="Polaruuma" className="h-8 w-auto" />
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-6 max-w-xs">
              Delivering premium software solutions and strategic IT consultancy designed to help businesses scale, innovate, and lead.
            </p>
            <div className="flex items-center gap-2.5">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-surface-light/60 flex items-center justify-center text-text-muted hover:text-gold hover:bg-gold/[0.08] border border-transparent hover:border-gold/[0.12] transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-6 text-[12px] tracking-[0.15em] uppercase">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-gold text-sm transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight size={11} className="opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-6 text-[12px] tracking-[0.15em] uppercase">Services</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-text-secondary hover:text-gold text-sm transition-colors duration-300"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-text-primary mb-6 text-[12px] tracking-[0.15em] uppercase">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-gold mt-0.5 shrink-0" />
                <span className="text-text-secondary text-sm">hello@polaruuma.com</span>
              </li>
              <li className="text-text-secondary text-sm leading-relaxed">
                Lagos, Nigeria<br />
                West Africa
              </li>
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-gold/[0.07] text-gold border border-gold/[0.12] rounded-lg text-sm font-medium hover:bg-gold/[0.12] hover:border-gold/[0.2] transition-all duration-300"
            >
              Book Consultation
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        <div className="section-divider mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs">
            © {new Date().getFullYear()} Polaruuma. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-text-muted hover:text-text-secondary text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-text-muted hover:text-text-secondary text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
