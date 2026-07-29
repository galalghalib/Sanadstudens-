import React, { useState, useEffect } from 'react';
import { SERVICES_DATA, SAUDI_UNIVERSITIES } from '../data/mockData';
import { X, Send, MessageCircle, ShieldCheck, CheckCircle2, FileText, GraduationCap, ArrowUpLeft } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
  calculatorDetails?: {
    serviceId: string;
    level: string;
    field: string;
    units: number;
    urgency: string;
  } | null;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId,
  calculatorDetails,
}) => {
  const [serviceId, setServiceId] = useState<string>('academic-research');
  const [university, setUniversity] = useState<string>('ksu');
  const [academicLevel, setAcademicLevel] = useState<string>('bachelor');
  const [fieldOfStudy, setFieldOfStudy] = useState<string>('');
  const [projectDetails, setProjectDetails] = useState<string>('');
  const [deadlineDays, setDeadlineDays] = useState<string>('5-7 أيام');
  const [studentName, setStudentName] = useState<string>('');
  const [studentPhone, setStudentPhone] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
    if (calculatorDetails) {
      setServiceId(calculatorDetails.serviceId);
      setAcademicLevel(calculatorDetails.level);
      if (calculatorDetails.field) setFieldOfStudy(calculatorDetails.field);
      if (calculatorDetails.urgency === 'urgent') setDeadlineDays('24-48 ساعة');
      else if (calculatorDetails.urgency === 'fast') setDeadlineDays('2-3 أيام');
      else setDeadlineDays('5-7 أيام');
    }
  }, [preselectedServiceId, calculatorDetails]);

  if (!isOpen) return null;

  const selectedServiceObj = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];
  const selectedUniObj = SAUDI_UNIVERSITIES.find((u) => u.id === university) || SAUDI_UNIVERSITIES[0];

  const handleSendViaWhatsapp = () => {
    const text = `مرحباً منصة سند للخدمات الطلابية (@SanadStudents) 👋
أود طلب خدمة أكاديمية جديدة وتزويدكم بالتفاصيل التالية:

📌 الخدمة: ${selectedServiceObj.title}
🎓 الجامعة: ${selectedUniObj.nameAr}
📚 المرحلة الأكاديمية: ${academicLevel === 'bachelor' ? 'بكالوريوس' : academicLevel === 'master' ? 'ماجستير' : 'دكتوراه'}
💼 التخصص: ${fieldOfStudy || 'غير محدد'}
⏳ الموعد النهائي المطلوب: ${deadlineDays}
👤 الاسم: ${studentName || 'طالب جامعي'}
📞 الهاتف: ${studentPhone || 'غير مدخل'}

📝 تفاصيل الملاحظات:
${projectDetails || 'يرجى مراجعة وتأكيد التفاصيل معك مباشرة.'}`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/SanadStudent?text=${encoded}`, '_blank');
    setSubmitted(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendViaWhatsapp();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#063E35]/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#F8F8F6] rounded-3xl border border-[#C7A24A]/40 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative p-6 md:p-8 text-right">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 left-6 p-2 rounded-full bg-[#063E35]/10 hover:bg-[#063E35]/20 text-[#063E35] transition-colors"
          aria-label="إغلاق"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-10 space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#063E35] text-[#C7A24A] flex items-center justify-center mx-auto border-2 border-[#C7A24A]">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-[#063E35] font-heading">
              تم تجهيز الطلب وتحويله لمشرف منصة سَنَد!
            </h3>
            <p className="text-sm text-gray-700 max-w-md mx-auto">
              تم فتح محادثة الواتساب المباشرة مع الفريق الأكاديمي لإكمال تأكيد المرفقات وبدء التنفيذ فوراً.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#063E35] bg-gray-200"
              >
                تعديل التفاصيل
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#063E35]"
              >
                إغلاق النافذة
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitForm} className="space-y-6">
            
            {/* Modal Header */}
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#063E35]/10 text-[#063E35] text-xs font-bold">
                <GraduationCap className="w-3.5 h-3.5 text-[#C7A24A]" />
                <span>منصة سند - طلب خدمة جديدة (@SanadStudents)</span>
              </div>
              <h3 className="text-2xl font-bold text-[#063E35] font-heading">
                إرسال متطلبات مشروعك الأكاديمي
              </h3>
              <p className="text-xs text-gray-600">
                عبئ البيانات التالية وسيقوم خبير سند بالتواصل معك فوراً لتقييم الطلب مجاناً.
              </p>
            </div>

            {/* Form Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Service Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#063E35]">1. الخدمة المطلوبة</label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full bg-white border border-[#063E35]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#1C2220] focus:outline-none focus:border-[#063E35]"
                >
                  {SERVICES_DATA.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* University Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#063E35]">2. الجامعة / الكلية في السعودية</label>
                <select
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full bg-white border border-[#063E35]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#1C2220] focus:outline-none focus:border-[#063E35]"
                >
                  {SAUDI_UNIVERSITIES.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.nameAr}
                    </option>
                  ))}
                </select>
              </div>

              {/* Academic Level */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#063E35]">3. المرحلة الأكاديمية</label>
                <select
                  value={academicLevel}
                  onChange={(e) => setAcademicLevel(e.target.value)}
                  className="w-full bg-white border border-[#063E35]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#1C2220] focus:outline-none focus:border-[#063E35]"
                >
                  <option value="bachelor">بكالوريوس</option>
                  <option value="master">ماجستير</option>
                  <option value="phd">دكتوراه</option>
                </select>
              </div>

              {/* Field of Study */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#063E35]">4. التخصص الدقيق</label>
                <input
                  type="text"
                  value={fieldOfStudy}
                  onChange={(e) => setFieldOfStudy(e.target.value)}
                  placeholder="مثال: هندسة برمجة، تسويق رقمي"
                  className="w-full bg-white border border-[#063E35]/20 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#063E35]"
                />
              </div>

            </div>

            {/* Student Contact info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#063E35]">اسم الطالب / الطالبة</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="الاسم الثلاثي أو الأكاديمي"
                  className="w-full bg-white border border-[#063E35]/20 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#063E35]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#063E35]">رقم الواتساب للتواصل</label>
                <input
                  type="text"
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  placeholder="05xxxxxxxx"
                  className="w-full bg-white border border-[#063E35]/20 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#063E35]"
                />
              </div>
            </div>

            {/* Project Requirements text */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#063E35]">تفاصيل وملاحظات الطلب أو الموعد النهائي</label>
              <textarea
                rows={3}
                value={projectDetails}
                onChange={(e) => setProjectDetails(e.target.value)}
                placeholder="اكتب عنوان البحث، عدد الصفحات، المراجع المطلوب استخدامها، أو أي شروط خاصة من الدكتور..."
                className="w-full bg-white border border-[#063E35]/20 rounded-xl p-3 text-xs focus:outline-none focus:border-[#063E35]"
              />
            </div>

            {/* Guarantee Note */}
            <div className="p-3 bg-[#063E35]/5 border border-[#063E35]/15 rounded-xl flex items-center justify-between text-xs text-[#063E35]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C7A24A]" />
                <span>بياناتك محمية 100% بسرية تامة وتشفير تام.</span>
              </span>
              <span className="font-bold text-[#C7A24A]">Turnitin Protected</span>
            </div>

            {/* Submit CTA */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-bold text-white bg-[#063E35] hover:bg-[#042E27] shadow-lg transition-all border border-[#C7A24A]/30 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#C7A24A]" />
                <span>إرسال الطلب عبر الواتساب المباشر</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3.5 rounded-xl text-xs font-semibold text-gray-600 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                إلغاء
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
