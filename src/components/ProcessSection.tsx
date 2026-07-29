import React from 'react';
import { MousePointerClick, Send, Clock, FileCheck, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'اختر الخدمة الأكاديمية',
      description: 'تحديد نوع الخدمة المطلوبة (بحث، تقرير، مشروع تخرج، تحليل إحصائي، أو كود برمجي) عبر المنصة.',
      icon: MousePointerClick,
    },
    {
      number: '02',
      title: 'أرسل المتطلبات والملفات',
      description: 'رفع دليل الجامعة، ملحوظات المشرف، الموعد النهائي والتفاصيل الخاصة بمشروعك.',
      icon: Send,
    },
    {
      number: '03',
      title: 'متابعة سير العمل للتنفيذ',
      description: 'إسناد العمل لخبير متخصص مع إمكانية متابعة الإنجاز والمراجعة المبدئية أولاً بأول.',
      icon: Clock,
    },
    {
      number: '04',
      title: 'استلم مشروعك المكتمل',
      description: 'تسليم الملفات النهائية جاهزة وموثوقة مع تقرير فحص Turnitin وضمان تعديلات مجانية.',
      icon: FileCheck,
    },
  ];

  return (
    <section id="process" className="py-20 md:py-28 bg-[#F8F8F6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#063E35]/10 border border-[#063E35]/20 text-[#063E35] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#C7A24A]" />
            <span>مسار سلس ومباشر من طلبك حتى التسليم</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#063E35] font-heading">
            آلية العمل في منصة سَنَد
          </h2>
          <p className="text-base sm:text-lg text-gray-700 font-sans">
            أربع خطوات بسيطة ومدروسة تضمن وصولك للنتيجة الأكاديمية المتميزة في الوقت المخصص.
          </p>
        </div>

        {/* Modern Horizontal Timeline Container */}
        <div className="relative">
          
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 right-12 left-12 h-1 bg-[#063E35]/15 transform -translate-y-10 z-0" />
          <div className="hidden lg:block absolute top-1/2 right-12 w-3/4 h-1 bg-gradient-to-l from-[#063E35] via-[#C7A24A] to-emerald-400 transform -translate-y-10 z-0" />

          {/* 4 Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={step.number}
                  className="group bg-white rounded-2xl p-6 border border-[#063E35]/15 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 relative"
                >
                  {/* Step Badge & Number Header */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-[#063E35] text-white flex items-center justify-center shadow-md border-2 border-[#C7A24A] group-hover:scale-105 transition-transform">
                      <IconComponent className="w-6 h-6 text-[#C7A24A]" />
                    </div>
                    <span className="text-3xl font-black text-[#063E35]/20 group-hover:text-[#C7A24A] transition-colors font-mono">
                      {step.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2 text-right">
                    <h3 className="text-lg font-bold text-[#063E35] font-heading group-hover:text-[#042E27]">
                      {step.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>

                  {/* Step Footer Indicator */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-medium">
                    <span>الخطوة {index + 1} من 4</span>
                    {index < steps.length - 1 && (
                      <ArrowLeft className="w-4 h-4 text-[#C7A24A] hidden lg:block" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-12 bg-[#063E35] text-white rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#C7A24A]/30 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C7A24A]/20 flex items-center justify-center text-[#C7A24A]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">ضمان سند الذهبي</p>
              <p className="text-xs text-white/70">تعديلات مجانية لمدة 14 يوماً مع تقرير فحص Turnitin أصلي لكل تسليم</p>
            </div>
          </div>
          <span className="text-xs font-bold text-[#C7A24A] bg-white/10 px-4 py-2 rounded-xl shrink-0">
            تأكيد وتسليم مضمون
          </span>
        </div>

      </div>
    </section>
  );
};
