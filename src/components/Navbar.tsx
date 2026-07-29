import React, { useState, useEffect } from 'react';
import { SanadLogo } from './SanadLogo';
import { Menu, X, ArrowUpLeft, MessageCircle, Calculator, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenOrderModal: (serviceId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenOrderModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', href: '#hero' },
    { name: 'خدماتنا الأكاديمية', href: '#services' },
    { name: 'حاسبة التكلفة', href: '#calculator' },
    { name: 'لماذا سند؟', href: '#why-sanad' },
    { name: 'الذكاء الاصطناعي', href: '#ai-section' },
    { name: 'آلية العمل', href: '#process' },
    { name: 'آراء الطلاب', href: '#testimonials' },
    { name: 'الأسئلة الشائعة', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F8F8F6]/90 backdrop-blur-md border-b border-[#063E35]/10 shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo & Handle */}
          <a href="#hero" className="flex items-center gap-2 group">
            <SanadLogo variant="horizontal" size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#1C2220] hover:text-[#063E35] transition-colors py-1 relative after:absolute after:bottom-0 after:right-0 after:left-0 after:h-0.5 after:bg-[#C7A24A] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Quick WhatsApp Link */}
            <a
              href="https://wa.me/SanadStudent?text=%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D9%85%D9%86%D8%B5%D8%A9%20%D8%B3%D9%86%D8%AF%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AE%D8%AF%D9%85%D8%A7%D8%AA%D9%83%D9%85%20%D8%A7%D9%84%D8%B7%D9%84%D8%A7%D8%A8%D9%8A%D8%A9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#063E35] bg-[#063E35]/5 border border-[#063E35]/15 hover:bg-[#063E35]/10 transition-colors"
              title="تواصل مباشر عبر الواتساب @SanadStudent"
            >
              <MessageCircle className="w-4 h-4 text-[#063E35]" />
              <span className="hidden md:inline">واتساب: @SanadStudent</span>
            </a>

            {/* Primary Order CTA */}
            <button
              onClick={() => onOpenOrderModal()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#063E35] hover:bg-[#042E27] shadow-md hover:shadow-lg transition-all transform active:scale-95 border border-[#C7A24A]/30 cursor-pointer"
            >
              <span>اطلب خدمتك الآن</span>
              <ArrowUpLeft className="w-4 h-4 text-[#C7A24A]" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#063E35] hover:bg-[#063E35]/10 focus:outline-none"
            aria-label="القائمة"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F8F8F6] border-b border-[#063E35]/15 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-semibold text-[#1C2220] hover:bg-[#063E35]/5 hover:text-[#063E35] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-[#063E35]/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrderModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-base font-bold text-white bg-[#063E35] shadow-md border border-[#C7A24A]/40"
            >
              <span>ابدأ الآن واطلب خدمتك</span>
              <ArrowUpLeft className="w-5 h-5 text-[#C7A24A]" />
            </button>

            <a
              href="https://wa.me/SanadStudent?text=%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D9%85%D9%86%D8%B5%D8%A9%20%D8%B3%D9%86%D8%AF"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#063E35] bg-[#063E35]/10 border border-[#063E35]/20"
            >
              <MessageCircle className="w-4 h-4 text-[#063E35]" />
              <span>محادثة الواتساب (@SanadStudent)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
