import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Instagram, Facebook, Twitter, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Main Grid System */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-10 mb-12">
          
          {/* 1. Brand Section */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Activity className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-outfit text-xl font-black tracking-tight uppercase">
                  Veda<span className="text-primary">Fit</span>
                </span>
              </Link>
              <p className="text-sm text-muted-foreground/70 max-w-sm leading-relaxed">
                Premium functional training, biomechanics optimization, and elite fitness recovery protocols.
              </p>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-outfit font-bold uppercase tracking-wider text-sm text-foreground mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {['Home', 'Programs', 'Membership', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="font-outfit font-bold uppercase tracking-wider text-sm text-foreground mb-5">
              Contact Us
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">Level 4, Bandra Kurla Complex, Mumbai, MH 400051</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+91 5555666777</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>hello@vedafit.in</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-muted-foreground/80">
                  Mon-Fri: 6AM - 10PM<br />Sat-Sun: 7AM - 9PM
                </span>
              </li>
            </ul>
          </div>

          {/* 4. Social Links (Extreme Right) */}
          <div className="lg:col-span-3 lg:flex lg:flex-col lg:items-end">
            <div className="w-full lg:max-w-[200px]">
              <h4 className="font-outfit font-bold uppercase tracking-wider text-sm text-foreground mb-5 lg:text-left">
                Follow Us
              </h4>
              <div className="flex gap-3 flex-wrap">
                {[
                  { Icon: Instagram, link: "#" },
                  { Icon: Facebook, link: "#" },
                  { Icon: Twitter, link: "#" },
                  { Icon: Linkedin, link: "#" }
                ].map((item, i) => (
                  <a 
                    key={i} 
                    href={item.link} 
                    className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-muted-foreground hover:bg-white hover:text-black hover:border-white transition-all duration-300 hover:-translate-y-1"
                  >
                    <item.Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        
        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground/60 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} VedaFit. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground/60">
            <Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;