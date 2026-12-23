import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa6';
import Container from './Container';
import { siteConfig } from '../../config/siteConfig';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || siteConfig.email;

  const socialLinks = [
    { icon: FaGithub, url: siteConfig.social.github, label: 'GitHub' },
    { icon: FaLinkedin, url: siteConfig.social.linkedin, label: 'LinkedIn' },
    { icon: FaTwitter, url: siteConfig.social.twitter, label: 'Twitter' },
    { icon: FaEnvelope, url: `mailto:${contactEmail}`, label: 'Email' },
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-[#070A12] border-t border-indigo-200/[0.1] relative overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/35 to-transparent" />
      <Container>
        <div className="py-7 flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Brand */}
          <Link to="/" className="inline-flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-amber-300 text-[#090C15] flex items-center justify-center font-bold text-xs">
              N
            </div>
            <span className="text-base font-semibold tracking-tight text-white">
              Nirav<span className="text-amber-300">.dev</span>
            </span>
          </Link>

          {/* Single-Row Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {quickLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm text-slate-400 hover:text-amber-200 transition-colors whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 flex items-center justify-center bg-indigo-500/[0.07] border border-indigo-200/[0.12] rounded-lg text-slate-300 hover:text-amber-200 hover:border-amber-300/40 hover:bg-amber-400/10 transition-colors"
              >
                <social.icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-indigo-200/[0.08] py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; {currentYear} Nirav Patel. All rights reserved.</p>
          <span className="inline-flex items-center gap-2 text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Available for freelance &bull; Response within 24h
          </span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
