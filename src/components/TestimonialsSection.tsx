import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/mockData';
import { Star, Quote, GraduationCap, CheckCircle2, Building2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredTestimonials = TESTIMONIALS_DATA.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'tech') return item.major.includes('حاسب') || item.major.includes('هندسة');
    if (activeFilter === 'academic') return item.major.includes('إدارة') || item.major.includes('طب');
    return true;
  });

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#F8F8F6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#063E35]/10 border border-[#063E35]/20 text-[#063E35] text-xs font-semibold">
            <GraduationCap className="w-4 h-4 text-[#C7A24A]" />
            <span>قصص نجاح طلاب وطالبات الجامعات السعودية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#063E35] font-heading">
            ماذا يقول عملاؤنا عن سند؟
          </h2>
          <p className="text-base sm:text-lg text-gray-700 font-sans">
            تجارب حقيقية لطلاب من مختلف الجامعات السعودية حققوا التميز الأكاديمي والتقديرات العليا بمساعدة فريق سند.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-7 md:p-8 border border-[#063E35]/15 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative space-y-6"
            >
              <div className="space-y-4">
                {/* Header: Rating & Verified Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C7A24A] text-[#C7A24A]" />
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>طالب موثق</span>
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-base text-gray-800 leading-relaxed font-sans text-right relative italic">
                  "{item.comment}"
                </p>
              </div>

              {/* Student Footer */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#063E35] text-white font-bold flex items-center justify-center text-sm border-2 border-[#C7A24A]">
                    {item.name.charAt(0)}
                  </div>
                  <div className="text-right">
                    <h4 className="text-sm font-bold text-[#063E35] font-heading">{item.name}</h4>
                    <p className="text-xs text-gray-500">{item.major}</p>
                  </div>
                </div>

                <div className="text-left text-xs font-semibold text-[#063E35] bg-[#063E35]/5 px-3 py-1.5 rounded-xl border border-[#063E35]/15 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#C7A24A]" />
                  <span>{item.university}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Trust Stats Bar */}
        <div className="mt-14 bg-[#063E35] text-white rounded-3xl p-6 md:p-8 text-center grid grid-cols-2 md:grid-cols-4 gap-6 border border-[#C7A24A]/30">
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-[#C7A24A] font-mono">+5,000</p>
            <p className="text-xs text-white/70 mt-1">مشروع وبحث مكتمل</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-[#C7A24A] font-mono">99.4%</p>
            <p className="text-xs text-white/70 mt-1">نسبة رضا الطلاب</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-[#C7A24A] font-mono">+45</p>
            <p className="text-xs text-white/70 mt-1">جامعة وكلية بالمملكة</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-[#C7A24A] font-mono">100%</p>
            <p className="text-xs text-white/70 mt-1">سرية التزام بالوقت</p>
          </div>
        </div>

      </div>
    </section>
  );
};
