import React from 'react';
import { SanadLogo } from './SanadLogo';
import { Mail, MessageCircle, ShieldCheck, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#03241F] text-white pt-16 pb-12 border-t border-[#C7A24A]/20 relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-1/3 w-80 h-80 bg-[#063E35]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-4 text-right">
            <div className="inline-block">
              <SanadLogo variant="horizontal" size="lg" showSubtitle={true} />
            </div>
            <p className="text-xs md:text-sm text-white/70 leading-relaxed font-sans max-w-md">
              منصة سَنَد للخدمات الطلابية والأكاديمية والبحثية لطلاب وطالبات الجامعات السعودية. شريكك للأبحاث المحكمة ومشاريع التخرج والتحليل الإحصائي بجودة عالية وسرية تامة.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-white/60">
              <span className="font-bold text-[#C7A24A]">@SanadStudents</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>موافق للمواصفات الأكاديمية السعودية</span>
              </span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3 space-y-3 text-right">
            <h4 className="text-sm font-bold text-[#C7A24A] font-heading">روابط سريعة</h4>
            <ul className="space-y-2 text-xs text-white/80">
              <li><a href="#hero" className="hover:text-[#C7A24A] transition-colors">الرئيسية</a></li>
              <li><a href="#services" className="hover:text-[#C7A24A] transition-colors">خدماتنا الأكاديمية</a></li>
              <li><a href="#calculator" className="hover:text-[#C7A24A] transition-colors">حاسبة تكلفة مشروعك</a></li>
              <li><a href="#why-sanad" className="hover:text-[#C7A24A] transition-colors">لماذا منصة سند؟</a></li>
              <li><a href="#ai-section" className="hover:text-[#C7A24A] transition-colors">مساعد سند الذكي</a></li>
              <li><a href="#testimonials" className="hover:text-[#C7A24A] transition-colors">آراء الطلاب والمراجعات</a></li>
              <li><a href="#faq" className="hover:text-[#C7A24A] transition-colors">الأسئلة الشائعة</a></li>
            </ul>
          </div>

          {/* Academic Services List (4 cols) */}
          <div className="md:col-span-4 space-y-3 text-right">
            <h4 className="text-sm font-bold text-[#C7A24A] font-heading">تواصل معنا والشبكات</h4>
            <div className="space-y-3 text-xs text-white/80">
              
              {/* WhatsApp */}
              <a
                href="https://wa.me/SanadStudent?text=%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D9%85%D9%86%D8%B5%D8%A9%20%D8%B3%D9%86%D8%AF"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C7A24A]/40 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <div>
                  <p className="font-bold text-white">الواتساب المباشر</p>
                  <p className="text-[10px] text-emerald-400 font-bold font-mono">@SanadStudent</p>
                </div>
              </a>

              {/* X / Twitter */}
              <a
                href="https://x.com/SanadStudents"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C7A24A]/40 transition-colors"
              >
                <span className="font-bold text-white text-sm">𝕏</span>
                <div>
                  <p className="font-bold text-white">منصة سند على منصة X</p>
                  <p className="text-[10px] text-white/50">@SanadStudents</p>
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com/SanadStudents"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C7A24A]/40 transition-colors"
              >
                <span className="font-bold text-pink-400 text-sm">📷</span>
                <div>
                  <p className="font-bold text-white">إنستغرام سند</p>
                  <p className="text-[10px] text-white/50">@SanadStudents</p>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:support@sanad-students.sa"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C7A24A]/40 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C7A24A]" />
                <div>
                  <p className="font-bold text-white">البريد الإلكتروني المباشر</p>
                  <p className="text-[10px] text-white/50">support@sanad-students.sa</p>
                </div>
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to top */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p className="text-center sm:text-right">
            جميع الحقوق محفوظة © {new Date().getFullYear()} منصة <span className="text-[#C7A24A] font-bold">سَنَد للخدمات الطلابية</span> (@SanadStudents) | المملكة العربية السعودية
          </p>
          
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <span>للأعلى</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
