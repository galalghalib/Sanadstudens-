import React, { useState } from 'react';
import { SERVICES_DATA, SAUDI_UNIVERSITIES } from '../data/mockData';
import { Calculator, ArrowUpLeft, CheckCircle2, ShieldCheck, Clock, MessageCircle, Sparkles } from 'lucide-react';

interface CalculatorSectionProps {
  onOpenOrderModalWithDetails: (details: {
    serviceId: string;
    level: string;
    field: string;
    units: number;
    urgency: string;
  }) => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({ onOpenOrderModalWithDetails }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('academic-research');
  const [academicLevel, setAcademicLevel] = useState<'bachelor' | 'master' | 'phd'>('bachelor');
  const [fieldOfStudy, setFieldOfStudy] = useState<string>('علوم الحاسب وتكنولوجيا المعلومات');
  const [unitCount, setUnitCount] = useState<number>(15); // pages/slides/files count
  const [urgency, setUrgency] = useState<'standard' | 'fast' | 'urgent'>('standard');

  const selectedService = SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];

  // Dynamic Estimation Formula (Purely for intuitive visual feedback)
  const calculateEstimate = () => {
    let baseRatePerPage = 25; // Base estimate reference unit
    if (selectedService.category === 'technical') baseRatePerPage = 45;
    if (selectedService.category === 'analysis') baseRatePerPage = 35;

    let levelMultiplier = 1;
    if (academicLevel === 'master') levelMultiplier = 1.4;
    if (academicLevel === 'phd') levelMultiplier = 1.8;

    let urgencyMultiplier = 1;
    if (urgency === 'fast') urgencyMultiplier = 1.25;
    if (urgency === 'urgent') urgencyMultiplier = 1.5;

    const estimatedTotal = Math.round(unitCount * baseRatePerPage * levelMultiplier * urgencyMultiplier);
    
    let daysEstimate = '5 - 7 أيام';
    if (urgency === 'fast') daysEstimate = '2 - 3 أيام';
    if (urgency === 'urgent') daysEstimate = '24 - 48 ساعة';

    return { estimatedTotal, daysEstimate };
  };

  const { estimatedTotal, daysEstimate } = calculateEstimate();

  const handleProceed = () => {
    onOpenOrderModalWithDetails({
      serviceId: selectedServiceId,
      level: academicLevel,
      field: fieldOfStudy,
      units: unitCount,
      urgency,
    });
  };

  return (
    <section id="calculator" className="py-20 bg-[#063E35] text-white relative overflow-hidden">
      
      {/* Background Subtle Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C7A24A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C7A24A]/15 border border-[#C7A24A]/30 text-[#C7A24A] text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5" />
            <span>حاسبة تقدير المشروع الفورية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
            احسب وقت وتكلفة مشروعك الأكاديمي
          </h2>
          <p className="text-sm sm:text-base text-white/80 font-sans">
            حدد تفاصيل طلبك للحصول على تقدير فوري شفاف مع ضمان أعلى مستويات الجودة والسرية التامة.
          </p>
        </div>

        {/* Interactive Calculator Box */}
        <div className="bg-[#042E27] rounded-3xl border border-[#C7A24A]/30 p-6 md:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            {/* 1. Service Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#C7A24A]">1. اختر نوع الخدمة الأكاديمية</label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full bg-[#063E35] text-white border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C7A24A]"
              >
                {SERVICES_DATA.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Academic Level & Field */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#C7A24A]">2. المرحلة الدراسية</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setAcademicLevel('bachelor')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                      academicLevel === 'bachelor'
                        ? 'bg-[#C7A24A] text-[#063E35]'
                        : 'bg-white/5 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    بكالوريوس
                  </button>
                  <button
                    onClick={() => setAcademicLevel('master')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                      academicLevel === 'master'
                        ? 'bg-[#C7A24A] text-[#063E35]'
                        : 'bg-white/5 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    ماجستير
                  </button>
                  <button
                    onClick={() => setAcademicLevel('phd')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                      academicLevel === 'phd'
                        ? 'bg-[#C7A24A] text-[#063E35]'
                        : 'bg-white/5 text-white/80 hover:bg-white/10'
                    }`}
                  >
                    دكتوراه
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#C7A24A]">3. التخصص الأكاديمي</label>
                <input
                  type="text"
                  value={fieldOfStudy}
                  onChange={(e) => setFieldOfStudy(e.target.value)}
                  placeholder="مثال: علوم الحاسب، هندسة، إدارة"
                  className="w-full bg-[#063E35] text-white border border-white/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C7A24A]"
                />
              </div>
            </div>

            {/* 3. Scale Unit Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#C7A24A]">4. الحجم الإجمالي (عدد الصفحات / الشرائح / الأكواد)</span>
                <span className="bg-[#C7A24A] text-[#063E35] px-3 py-0.5 rounded-full font-bold font-mono">
                  {unitCount} وحدة/صفحة
                </span>
              </div>
              <input
                type="range"
                min={3}
                max={80}
                value={unitCount}
                onChange={(e) => setUnitCount(Number(e.target.value))}
                className="w-full accent-[#C7A24A] cursor-pointer"
              />
            </div>

            {/* 4. Urgency Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#C7A24A]">5. الموعد النهائي المطلوب للتسليم</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setUrgency('standard')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all border ${
                    urgency === 'standard'
                      ? 'bg-[#063E35] border-[#C7A24A] text-white'
                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                  }`}
                >
                  عادي (5-7 أيام)
                </button>
                <button
                  onClick={() => setUrgency('fast')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all border ${
                    urgency === 'fast'
                      ? 'bg-[#063E35] border-[#C7A24A] text-white'
                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                  }`}
                >
                  سريع (2-3 أيام)
                </button>
                <button
                  onClick={() => setUrgency('urgent')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all border ${
                    urgency === 'urgent'
                      ? 'bg-[#C7A24A] border-[#C7A24A] text-[#063E35] font-bold'
                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                  }`}
                >
                  عاجل جداً (24-48 ساعة)
                </button>
              </div>
            </div>

          </div>

          {/* Result Card Column (5 cols) */}
          <div className="lg:col-span-5 bg-[#063E35] rounded-2xl p-6 border border-[#C7A24A]/40 text-center space-y-6 shadow-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs text-white/80">
              <Sparkles className="w-3.5 h-3.5 text-[#C7A24A]" />
              <span>نتيجة التقدير الفوري</span>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-white/70">التكلفة التقديرية المعتمدة</p>
              <div className="text-3xl md:text-4xl font-extrabold text-[#C7A24A] font-mono">
                {estimatedTotal} <span className="text-base text-white font-sans font-normal">ر.س</span>
              </div>
              <p className="text-[11px] text-white/60">تشمل التعديلات المجانية وتقرير Turnitin الأصلي</p>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3 text-xs text-white/80 text-right">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#C7A24A]" />
                  <span>الوقت المتوقع للتسليم:</span>
                </span>
                <span className="font-bold text-white font-mono">{daysEstimate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C7A24A]" />
                  <span>ضمان الخلو من الانتحال:</span>
                </span>
                <span className="font-bold text-emerald-400">100% Turnitin Verified</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C7A24A]" />
                  <span>ضمان التعديلات:</span>
                </span>
                <span className="font-bold text-white">14 يوماً مجاناً</span>
              </div>
            </div>

            <button
              onClick={handleProceed}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-bold text-[#063E35] bg-[#C7A24A] hover:bg-[#d6b158] transition-all transform active:scale-95 shadow-lg cursor-pointer"
            >
              <span>تأكيد الطلب وإرسال التفاصيل</span>
              <ArrowUpLeft className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
