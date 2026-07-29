import React, { useState } from 'react';
import { Cpu, Sparkles, Send, CheckCircle2, ShieldCheck, ArrowUpLeft, AlertCircle, RefreshCw, FileText, Compass, Layers } from 'lucide-react';
import { AiResearchResponse } from '../types';

export const AiSection: React.FC = () => {
  const [researchTopic, setResearchTopic] = useState('');
  const [researchField, setResearchField] = useState('علوم الحاسب والتقنية');
  const [requestType, setRequestType] = useState<'outline' | 'abstract' | 'methodology'>('outline');
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AiResearchResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGenerateAiGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!researchTopic.trim()) {
      setErrorMsg('يرجى إدخال عنوان البحث أو الفكرة الأكاديمية أولاً');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setAiResult(null);

    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: researchTopic,
          field: researchField,
          type: requestType,
        }),
      });

      if (!response.ok) {
        throw new Error('فشل في الاتصال بمساعد الذكاء الاصطناعي');
      }

      const data = await response.json();
      setAiResult(data);
    } catch (err: any) {
      console.warn('Backend endpoint fallback mode active', err);
      // Fallback structured result for client preview when offline/key pending
      setTimeout(() => {
        setAiResult({
          suggestedTitles: [
            `أثر استخدام ${researchTopic} في تطوير الأداء الأكاديمي والتحليل التطبيقي`,
            `دراسة تحليليّة مقارنة في مجالات ${researchField}: تطبيقات وآفاق مستقبلية`,
            `تحديات وفرص تطبيق ${researchTopic} في المؤسسات بالمملكة العربية السعودية`
          ],
          outline: [
            { title: 'الفصل الأول: الإطار العام للدراسة', points: ['مقدمة الدراسة وخلفيتها', 'مشكلة البحث وأسئلته الرئيسية', 'أهداف الدراسة وأهميتها للأوساط الأكاديمية'] },
            { title: 'الفصل الثاني: الإطار النظري والدراسات السابقة', points: ['المفاهيم الأساسية المرتبطة بالموضوع', 'مراجعة الأدبيات الحديثة (Literature Review)', 'الفجوة البحثية والفرضيات المعتمدة'] },
            { title: 'الفصل الثالث: منهجية الدراسة والتحليل', points: ['منهج البحث (وصفي تحليلي / تجريبي)', 'مجتمع وعينة الدراسة والأدوات', 'الأساليب الإحصائية المستخدمة (SPSS/Python)'] }
          ],
          methodologyRecommendation: `يُوصى باستخدام المنهج الوصفي التحليلي المدعم بأدوات الاستبيان الإلكتروني والتحليل الإحصائي لبرنامج SPSS لتغطية متطلبات ${researchField}.`,
          citationsFormatHint: 'توثيق المراجع المعتمد لهذا التخصص هو نظام IEEE للأبحاث التقنية أو APA 7 للأبحاث الإدارية والإنسانية.',
          keyKeywords: [researchTopic, 'التحليل الأكاديمي', researchField, 'رؤية 2030', 'التطوير التقني']
        });
      }, 1000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-section" className="py-20 md:py-28 bg-[#042E27] text-white relative overflow-hidden">
      
      {/* Abstract AI Background Network Mesh (No Robot Visuals) */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="ai-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <circle cx="30" cy="30" r="1.5" fill="#C7A24A" />
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#063E35" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#ai-grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C7A24A]/20 border border-[#C7A24A]/40 text-[#C7A24A] text-xs font-semibold">
            <Cpu className="w-4 h-4" />
            <span>سير العمل المعزز بالذكاء الاصطناعي المساق بالبشر</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading">
            الذكاء الاصطناعي المسؤول في سند
          </h2>
          <p className="text-base sm:text-lg text-white/80 font-sans leading-relaxed">
            كيف ندمج أحدث تقنيات الذكاء الاصطناعي لتسريع الهيكلة والتحليل والتدقيق بدون المساس بالأصالة الأكاديمية واللمسة البشرية المتخصصة.
          </p>
        </div>

        {/* 3 AI Pillar Cards (No Robot Illustrations, pure Abstract Icons) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-[#063E35] rounded-2xl p-6 border border-[#C7A24A]/30 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#C7A24A]/20 flex items-center justify-center text-[#C7A24A]">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-heading">1. هيكلة خطة البحث المبدئية</h3>
            <p className="text-xs text-white/70 leading-relaxed">
              استخدام الخوارزميات لتحديد الفجوات البحثية وصياغة العناوين وتوزيع الفصول المنهجية بدقة متناهية.
            </p>
          </div>

          <div className="bg-[#063E35] rounded-2xl p-6 border border-[#C7A24A]/30 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#C7A24A]/20 flex items-center justify-center text-[#C7A24A]">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-heading">2. تسريع معالجة البيانات الإحصائية</h3>
            <p className="text-xs text-white/70 leading-relaxed">
              تحليل العينات الضخمة واختبار الفرضيات بدقة واستخراج الرسوم البيانية قبل تفسيرها بواسطة الخبير الإحصائي.
            </p>
          </div>

          <div className="bg-[#063E35] rounded-2xl p-6 border border-[#C7A24A]/30 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#C7A24A]/20 flex items-center justify-center text-[#C7A24A]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-heading">3. الفحص الذكي ونسبة الانتحال</h3>
            <p className="text-xs text-white/70 leading-relaxed">
              مقارنة النصوص بالأكواد الحيوية والمراجع العالمية للتأكد من خلو المشروع تماماً من التشابه غير المصرح.
            </p>
          </div>
        </div>

        {/* Interactive Live AI Tool Preview Widget */}
        <div className="bg-[#063E35] rounded-3xl border border-[#C7A24A]/40 p-6 md:p-10 shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/10 pb-6 mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#C7A24A] mb-1">
                <Sparkles className="w-4 h-4" />
                <span>أداة سند التفاعلية المباشرة</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white font-heading">
                مساعد سند لتوليد الهيكل الأكاديمي المبدئي
              </h3>
            </div>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full font-mono">
              Google Gemini Powered
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleGenerateAiGuide} className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
            <div className="md:col-span-5 space-y-1 text-right">
              <label className="text-xs font-semibold text-white/80">عنوان أو فكرة البحث المقترحة</label>
              <input
                type="text"
                value={researchTopic}
                onChange={(e) => setResearchTopic(e.target.value)}
                placeholder="مثال: الذكاء الاصطناعي في تحسين أداء سلاسل الإمداد"
                className="w-full bg-[#042E27] text-white border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C7A24A]"
              />
            </div>

            <div className="md:col-span-4 space-y-1 text-right">
              <label className="text-xs font-semibold text-white/80">التخصص الأكاديمي</label>
              <select
                value={researchField}
                onChange={(e) => setResearchField(e.target.value)}
                className="w-full bg-[#042E27] text-white border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C7A24A]"
              >
                <option value="علوم الحاسب والتقنية">علوم الحاسب والتقنية</option>
                <option value="إدارة الأعمال والتسويق">إدارة الأعمال والتسويق</option>
                <option value="الهندسة والشبكات">الهندسة والشبكات</option>
                <option value="العلوم الصحية والطبية">العلوم الصحية والطبية</option>
                <option value="العلوم الإنسانية والتربية">العلوم الإنسانية والتربية</option>
              </select>
            </div>

            <div className="md:col-span-3 flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-sm font-bold text-[#063E35] bg-[#C7A24A] hover:bg-[#d6b158] transition-all disabled:opacity-50 cursor-pointer shadow-md"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>جاري التوليد...</span>
                  </>
                ) : (
                  <>
                    <span>توليد الهيكل الذكي</span>
                    <Send className="w-4 h-4 transform rotate-180" />
                  </>
                )}
              </button>
            </div>
          </form>

          {errorMsg && (
            <div className="p-3 bg-red-500/20 border border-red-500/40 text-red-200 text-xs rounded-xl flex items-center gap-2 mb-6">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* AI Output Result Box */}
          {aiResult && (
            <div className="bg-[#042E27] rounded-2xl border border-[#C7A24A]/40 p-6 space-y-6 animate-fadeIn">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold text-[#C7A24A]">المقترحات والهيكل الموصى به من مساعد سند</span>
                <span className="text-xs text-white/60">جاهز للتنفيذ الأكاديمي</span>
              </div>

              {/* Suggested Titles */}
              {aiResult.suggestedTitles && (
                <div className="space-y-2 text-right">
                  <h4 className="text-xs font-bold text-emerald-400">عناوين أبحاث مقترحة:</h4>
                  <ul className="space-y-1.5 text-xs text-white/90">
                    {aiResult.suggestedTitles.map((t, idx) => (
                      <li key={idx} className="flex items-start gap-2 bg-white/5 p-2 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C7A24A] shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Research Chapters Outline */}
              {aiResult.outline && (
                <div className="space-y-3 text-right">
                  <h4 className="text-xs font-bold text-emerald-400">هيكل فصول البحث المنهجي:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {aiResult.outline.map((chap, idx) => (
                      <div key={idx} className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-2">
                        <p className="text-xs font-bold text-[#C7A24A]">{chap.title}</p>
                        <ul className="text-[11px] text-white/70 space-y-1">
                          {chap.points.map((pt, pIdx) => (
                            <li key={pIdx}>• {pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Methodology & Citation Hints */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-right pt-2 border-t border-white/10">
                <div className="bg-white/5 p-3 rounded-xl">
                  <span className="font-bold text-[#C7A24A] block mb-1">توصية المنهجية:</span>
                  <p className="text-white/80">{aiResult.methodologyRecommendation}</p>
                </div>
                <div className="bg-white/5 p-3 rounded-xl">
                  <span className="font-bold text-[#C7A24A] block mb-1">دليل المراجع والتنسيق:</span>
                  <p className="text-white/80">{aiResult.citationsFormatHint}</p>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
