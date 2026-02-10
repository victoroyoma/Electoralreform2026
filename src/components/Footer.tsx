import React from 'react';
import { Twitter, Facebook, Instagram, Linkedin, Mail, ExternalLink, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const footerLinks = {
    Platform: ['Live Dashboard', 'Polling Unit Search', 'Anomaly Reports', 'Data API'],
    Resources: ['About Us', 'Methodology', 'Press Kit', 'Contact Support'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  };

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white relative">
      {/* Nigerian Flag Stripe */}
      <div className="absolute top-0 left-0 w-full h-1 flex">
        <div className="w-1/3 h-full bg-gradient-to-r from-[#006841] to-[#008751]"></div>
        <div className="w-1/3 h-full bg-white"></div>
        <div className="w-1/3 h-full bg-gradient-to-l from-[#006841] to-[#008751]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="flex items-center mb-5 cursor-pointer w-fit">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-blue-500/25">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                ElectionWatch
              </span>
            </motion.div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              Empowering citizens with transparent, verifiable election results
              in real-time. Building trust in democracy through technology.
            </p>
            
            {/* Newsletter */}
            <div className="mb-6">
              <p className="text-sm font-medium text-slate-300 mb-3">Subscribe to updates</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="flex-1 px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                />
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors">
                  <Mail className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 bg-slate-800/50 hover:bg-slate-700 rounded-xl text-slate-400 hover:text-white transition-all"
                  aria-label={social.label}>
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4 }}
                      className="text-slate-400 hover:text-white transition-colors text-sm flex items-center group">
                      {link}
                      <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <Shield className="w-4 h-4" />
            <span>&copy; {new Date().getFullYear()} ElectionWatch. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              All systems operational
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">v2.0.4</span>
          </div>
        </div>
      </div>
    </footer>);

}