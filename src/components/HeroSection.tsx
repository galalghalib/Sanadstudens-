import React from 'react';
import { HeroIllustration } from './HeroIllustration';
import { ArrowUpLeft, Shield, Sparkles, CheckCircle, GraduationCap, Star } from 'lucide-react';

interface HeroSectionProps {
  onOpenOrderModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      
      {/* Background Subtle Shapes */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#063E35]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#C7A24A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content Column (7 cols on Desktop) */}
          <div className="lg:col-span-7 space-y-8 text-right">
            
            {/* Top Saudi EdTech Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#063E35]/10 border border-[#063E35]/20 text-[#063E35] text-xs md:text-sm font-semibold shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#C7A24A] animate-pulse" />
              <span>منصة سند الأكاديمية الأولى بالمملكة</span>
              <span className="text-gray-400">|</span>
              <span className="text-[#C7A24A] font-bold">@SanadStudents</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#063E35] leading-tight tracking-tight font-heading">
              كل ما يحتاجه الطالب الجامعي{' '}
              <span className="relative inline-block text-[#C7A24A]">
                في مكان واحد.
                <svg className="absolute -bottom-2 right-0 left-0 w-full h-3 text-[#C7A24A]/40" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,15 Q50,0 100,15" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-[#1C2220]/80 leading-relaxed max-w-2xl font-sans">
              منظومة شريكة لنجاحك الجامعي. إعداد وتطوير الأبحاث العلمية، مشاريع التخرج الأكاديمية، التحليل الإحصائي، والمشاريع البرمجية بخبرات متخصصة وسرية تامة 100%.
            </p>

            {/* Two CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              {/* Primary CTA: Start Now */}
              <button
                onClick={onOpenOrderModal}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-bold text-white bg-[#063E35] hover:bg-[#042E27] shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer border border-[#C7A24A]/40 group"
              >
                <span>ابدأ الآن</span>
                <ArrowUpLeft className="w-5 h-5 text-[#C7A24A] transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
              </button>

              {/* Secondary CTA: Our Services */}
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-base font-semibold text-[#063E35] bg-white border border-[#063E35]/20 hover:bg-[#063E35]/5 shadow-sm transition-all text-center"
              >
                <span>استكشف خدماتنا</span>
              </a>
            </div>

            {/* Key Trust Signals */}
            <div className="pt-6 border-t border-[#063E35]/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center sm:text-right">
              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-1 text-[#063E35] font-bold text-lg font-mono">
                  <GraduationCap className="w-4 h-4 text-[#C7A24A]" />
                  <span>+45</span>
                </div>
                <p className="text-xs text-gray-600 font-medium">جامعة سعودية</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-1 text-[#063E35] font-bold text-lg font-mono">
                  <CheckCircle className="w-4 h-4 text-[#C7A24A]" />
                  <span>100%</span>
                </div>
                <p className="text-xs text-gray-600 font-medium">خلو من الانتحال</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-1 text-[#063E35] font-bold text-lg font-mono">
                  <Shield className="w-4 h-4 text-[#C7A24A]" />
                  <span>100%</span>
                </div>
                <p className="text-xs text-gray-600 font-medium">سرية البيانات</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-1 text-[#063E35] font-bold text-lg font-mono">
                  <Star className="w-4 h-4 text-[#C7A24A] fill-[#C7A24A]" />
                  <span>4.9 / 5</span>
                </div>
                <p className="text-xs text-gray-600 font-medium">تقييم الطلاب</p>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Abstract Illustration (5 cols on Desktop) */}
          <div className="lg:col-span-5 flex justify-center">
            <HeroIllustration />
          </div>

        </div>
      </div>
    </section>
  );
};
