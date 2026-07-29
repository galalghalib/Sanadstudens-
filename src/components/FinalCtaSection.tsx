import React from 'react';
import { ArrowUpLeft, MessageCircle, ShieldCheck, Sparkles, GraduationCap } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenOrderModal: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section className="py-20 bg-[#063E35] text-white relative overflow-hidden">
      
      {/* Background Geometrical Accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#C7A24A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C7A24A]/20 border border-[#C7A24A]/40 text-[#C7A24A] text-xs font-bold">
          <GraduationCap className="w-4 h-4" />
          <span>جاهزون لدعم مسيرتك الأكاديمية اليوم</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-heading leading-tight max-w-3xl mx-auto">
          هل تحتاج إلى دعم أكاديمي متميز لمشروعك القادم؟
        </h2>

        <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto font-sans leading-relaxed">
          ابدأ مع سَنَد اليوم واحصل على استشارة مجانية لتقييم خطتك الدراسية أو مشروع التخرج مع ضمان السرية والجودة 100%.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          
          <button
            onClick={onOpenOrderModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-2xl text-base font-bold text-[#063E35] bg-[#C7A24A] hover:bg-[#d6b158] shadow-2xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer border border-[#C7A24A]"
          >
            <span>ابدأ مع سند الآن</span>
            <ArrowUpLeft className="w-5 h-5 text-[#063E35]" />
          </button>

          <a
            href="https://wa.me/SanadStudent?text=%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D9%85%D9%86%D8%B5%D8%A9%20%D8%B3%D9%86%D8%AF"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 shadow-sm transition-all text-center"
          >
            <MessageCircle className="w-5 h-5 text-[#C7A24A]" />
            <span>تواصل مباشر عبر الواتساب (@SanadStudent)</span>
          </a>

        </div>

        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-white/70">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#C7A24A]" />
            <span>سرية تامة 100%</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#C7A24A]" />
            <span>تقرير Turnitin رسمي</span>
          </span>
          <span>•</span>
          <span>تعديلات مجانية 14 يوماً</span>
        </div>

      </div>
    </section>
  );
};
