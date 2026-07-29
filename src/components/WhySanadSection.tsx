import React from 'react';
import { WHY_SANAD_FEATURES } from '../data/mockData';
import { Award, Zap, ShieldCheck, Sparkles, Cpu, CheckCircle2, XCircle } from 'lucide-react';

export const WhySanadSection: React.FC = () => {
  const getIcon = (icon: string) => {
    const props = { className: 'w-7 h-7 text-[#063E35] group-hover:text-[#C7A24A] transition-colors' };
    switch (icon) {
      case 'Award':
        return <Award {...props} />;
      case 'Zap':
        return <Zap {...props} />;
      case 'ShieldCheck':
        return <ShieldCheck {...props} />;
      case 'Sparkles':
        return <Sparkles {...props} />;
      case 'Cpu':
      default:
        return <Cpu {...props} />;
    }
  };

  return (
    <section id="why-sanad" className="py-20 md:py-28 bg-[#F8F8F6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#063E35]/10 border border-[#063E35]/20 text-[#063E35] text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C7A24A]" />
            <span>الخيار الأول لطلاب الجامعات السعودية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#063E35] font-heading">
            لماذا تختار منصة سَنَد؟
          </h2>
          <p className="text-base sm:text-lg text-gray-700 font-sans">
            نحن لسنَا مجرد منصة خدمات طلابية تقليدية، بل شريك أكاديمي موثوق يلتزم بأعلى مقاييس الجودة والسرية والأصالة العلميّة.
          </p>
        </div>

        {/* Feature Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {WHY_SANAD_FEATURES.map((feat) => (
            <div
              key={feat.id}
              className="group bg-white rounded-2xl p-7 border border-[#063E35]/15 shadow-xs hover:shadow-xl transition-all duration-300 relative space-y-4"
            >
              {/* Top Tag & Icon */}
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-[#063E35]/5 border border-[#063E35]/10 flex items-center justify-center group-hover:bg-[#063E35] transition-colors">
                  {getIcon(feat.icon)}
                </div>
                <span className="text-[11px] font-bold text-[#063E35] bg-[#063E35]/10 border border-[#063E35]/20 px-3 py-1 rounded-full">
                  {feat.tag}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-[#063E35] font-heading group-hover:text-[#042E27]">
                {feat.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-sans">
                {feat.description}
              </p>

              {/* Bottom Subtle Gold Accent Line */}
              <div className="w-12 h-1 bg-[#C7A24A]/30 group-hover:w-full group-hover:bg-[#C7A24A] transition-all duration-300 rounded-full" />
            </div>
          ))}
        </div>

        {/* Comparison Table: SANAD vs Generic Freelance Sites */}
        <div className="bg-white rounded-3xl border border-[#063E35]/15 p-6 md:p-10 shadow-lg">
          <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
            <h3 className="text-xl md:text-2xl font-bold text-[#063E35] font-heading">
              مقارنة معيارية: منصة سند مقابل الخدمات الأخرى
            </h3>
            <p className="text-xs md:text-sm text-gray-600">لماذا يثق بنا أكثر من 5,000 طالب وطالبة بجميع جامعات المملكة؟</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 px-4 text-[#063E35] font-bold">المعيار الأكاديمي</th>
                  <th className="py-3 px-4 text-[#063E35] font-bold bg-[#063E35]/5 rounded-t-xl text-center">
                    منصة سَنَد (@SanadStudents)
                  </th>
                  <th className="py-3 px-4 text-gray-500 font-bold text-center">المستقلين والمنصات العشوائية</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-gray-800">الأصالة وتدقيق Turnitin</td>
                  <td className="py-3.5 px-4 text-center bg-[#063E35]/5 text-emerald-700 font-bold flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-[#C7A24A]" />
                    <span>تقرير Turnitin رسمي معتمد</span>
                  </td>
                  <td className="py-3.5 px-4 text-center text-red-600 flex items-center justify-center gap-1">
                    <XCircle className="w-4 h-4" />
                    <span>مخاطرة اقتباس واستخدام قوالب</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-gray-800">السرية وحماية الخصوصية</td>
                  <td className="py-3.5 px-4 text-center bg-[#063E35]/5 text-emerald-700 font-bold flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-[#C7A24A]" />
                    <span>تشفير تام وحماية 100%</span>
                  </td>
                  <td className="py-3.5 px-4 text-center text-red-600 flex items-center justify-center gap-1">
                    <XCircle className="w-4 h-4" />
                    <span>تسريب المحتوى أو إعادة البيع</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-gray-800">الالتزام بمواعيد التسليم</td>
                  <td className="py-3.5 px-4 text-center bg-[#063E35]/5 text-emerald-700 font-bold flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-[#C7A24A]" />
                    <span>تسليم مسبق قبل الموعد النهائي</span>
                  </td>
                  <td className="py-3.5 px-4 text-center text-red-600 flex items-center justify-center gap-1">
                    <XCircle className="w-4 h-4" />
                    <span>تأخير ومماطلة متكررة</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-gray-800">ضمان التعديلات المتابعة</td>
                  <td className="py-3.5 px-4 text-center bg-[#063E35]/5 text-emerald-700 font-bold flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-[#C7A24A]" />
                    <span>تعديلات مجانية حتى الاعتماد النهائي</span>
                  </td>
                  <td className="py-3.5 px-4 text-center text-red-600 flex items-center justify-center gap-1">
                    <XCircle className="w-4 h-4" />
                    <span>تكاليف إضافية أو تجاهل التعديل</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
