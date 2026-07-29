import React, { useState } from 'react';
import { FAQ_DATA } from '../data/mockData';
import { ChevronDown, HelpCircle, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#F8F8F6] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#063E35]/10 border border-[#063E35]/20 text-[#063E35] text-xs font-semibold">
            <HelpCircle className="w-4 h-4 text-[#C7A24A]" />
            <span>إجابات وافية لكافة تساؤلاتك الأكاديمية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#063E35] font-heading">
            الأسئلة الشائعة
          </h2>
          <p className="text-base sm:text-lg text-gray-700 font-sans">
            كل ما تحتاج معرفته عن معايير الضمان، السرية، وسائل الدفع وآلية التسليم في منصة سند.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#063E35]/15 overflow-hidden transition-all duration-300 shadow-xs"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 md:p-6 text-right flex items-center justify-between gap-4 focus:outline-none cursor-pointer hover:bg-[#063E35]/5 transition-colors"
                >
                  <span className="text-base md:text-lg font-bold text-[#063E35] font-heading leading-snug">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-[#063E35]/10 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#063E35] text-white' : 'text-[#063E35]'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 md:px-6 md:pb-6 text-sm text-gray-700 leading-relaxed font-sans border-t border-gray-100 pt-4 text-right animate-fadeIn">
                    <p className="whitespace-pre-line">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Help Card */}
        <div className="mt-12 text-center bg-white rounded-2xl p-6 border border-[#063E35]/15 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="text-right">
            <h4 className="text-sm font-bold text-[#063E35]">لم تجد إجابة لسؤالك؟</h4>
            <p className="text-xs text-gray-500">فريق الدعم الأكاديمي في سند متواجد على مدار الساعة لخدمتك.</p>
          </div>
          <a
            href="https://wa.me/SanadStudent?text=%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D9%85%D9%86%D8%B5%D8%A9%20%D8%B3%D9%86%D8%AF"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#063E35] hover:bg-[#042E27] transition-colors shadow-sm shrink-0 border border-[#C7A24A]/30"
          >
            <MessageCircle className="w-4 h-4 text-[#C7A24A]" />
            <span>تحدث مع المستشار عبر الواتساب (@SanadStudent)</span>
          </a>
        </div>

      </div>
    </section>
  );
};
