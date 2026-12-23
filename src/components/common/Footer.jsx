import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaArrowUpRightFromSquare } from 'react-icons/fa6';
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
        <div className="py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-amber-300 text-[#090C15] flex items-center justify-center font-bold text-sm">
                N
              </div>
              <span className="text-lg font-semibold tracking-tight text-white">
                Nirav<span className="text-amber-300">.dev</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed max-w-xs">
              Full Stack Developer specializing in React and Node.js. Building modern web applications that drive business growth.
            </p>
            <div className="flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2.5 bg-indigo-500/[0.07] border border-indigo-200/[0.12] rounded-lg text-slate-300 hover:text-amber-200 hover:border-amber-300/40 hover:bg-amber-400/10 transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-300/90 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-amber-200 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-300/90 mb-5">
              Get In Touch
            </h4>
            <p className="text-sm text-slate-400 mb-2">
              Available for freelance projects
            </p>
            <p className="text-sm text-slate-400 mb-6">
              Response time: <span className="text-emerald-400 font-medium">Within 24 hours</span>
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-300 to-amber-400 text-[#090C15] rounded-lg text-sm font-semibold hover:from-amber-200 hover:to-amber-300 transition-all shadow-lg shadow-amber-500/20"
            >
              Contact Me
              <FaArrowUpRightFromSquare className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-indigo-200/[0.08] py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            &copy; {currentYear} Nirav Patel. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/[0.08] border border-indigo-300/20 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open for work
            </span>
            <span className="px-3 py-1 bg-amber-400/[0.08] border border-amber-300/20 rounded-full text-amber-200">
              Fast delivery
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
