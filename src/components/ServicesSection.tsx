import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';
import {
  BookOpen,
  FileText,
  BarChart3,
  GraduationCap,
  Presentation,
  Code2,
  Network,
  Smartphone,
  Compass,
  ArrowUpLeft,
  CheckCircle,
  Clock,
  Sparkles
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'academic' | 'technical' | 'analysis'>('all');

  const filteredServices = SERVICES_DATA.filter((service) => {
    if (activeCategory === 'all') return true;
    return service.category === activeCategory;
  });

  // Icon Resolver
  const renderIcon = (iconName: string) => {
    const props = { className: 'w-6 h-6 text-[#063E35] group-hover:text-[#C7A24A] transition-colors' };
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen {...props} />;
      case 'FileText':
        return <FileText {...props} />;
      case 'BarChart3':
        return <BarChart3 {...props} />;
      case 'GraduationCap':
        return <GraduationCap {...props} />;
      case 'Presentation':
        return <Presentation {...props} />;
      case 'Code2':
        return <Code2 {...props} />;
      case 'Network':
        return <Network {...props} />;
      case 'Smartphone':
        return <Smartphone {...props} />;
      case 'Compass':
      default:
        return <Compass {...props} />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#F8F8F6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#063E35]/10 border border-[#063E35]/20 text-[#063E35] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#C7A24A]" />
            <span>خدمات متكاملة لطلاب البكالوريوس والدراسات العليا</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#063E35] font-heading">
            خدمات سند الأكاديمية والتقنية
          </h2>
          <p className="text-base sm:text-lg text-gray-700 font-sans">
            حلول متخصصة ومصممة بعناية لتغطية متطلبات الدراسة الجامعية والأبحاث ومشاريع التخرج بأعلى المعايير.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#063E35] text-white shadow-md border border-[#C7A24A]/40'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              جميع الخدمات ({SERVICES_DATA.length})
            </button>
            <button
              onClick={() => setActiveCategory('academic')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === 'academic'
                  ? 'bg-[#063E35] text-white shadow-md border border-[#C7A24A]/40'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              الأبحاث ومشاريع التخرج
            </button>
            <button
              onClick={() => setActiveCategory('technical')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === 'technical'
                  ? 'bg-[#063E35] text-white shadow-md border border-[#C7A24A]/40'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              البرمجة والشبكات
            </button>
            <button
              onClick={() => setActiveCategory('analysis')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === 'analysis'
                  ? 'bg-[#063E35] text-white shadow-md border border-[#C7A24A]/40'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              التحليل الإحصائي
            </button>
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className={`group bg-white rounded-2xl p-6 md:p-7 border border-[#063E35]/10 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                service.popular ? 'ring-2 ring-[#C7A24A]/40' : ''
              }`}
            >
              {/* Popular Badge if applicable */}
              {service.popular && (
                <div className="absolute top-4 left-4 bg-[#C7A24A]/15 border border-[#C7A24A]/30 text-[#063E35] text-[11px] font-bold px-3 py-1 rounded-full">
                  الأكثر طلباً
                </div>
              )}

              <div className="space-y-4">
                {/* Icon & Turnaround Header */}
                <div className="flex items-center justify-between">
                  <div className="w-13 h-13 rounded-xl bg-[#063E35]/5 border border-[#063E35]/10 flex items-center justify-center group-hover:bg-[#063E35] transition-colors">
                    {renderIcon(service.iconName)}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#C7A24A]" />
                    <span>{service.turnaround}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#063E35] group-hover:text-[#042E27] font-heading">
                  {service.title}
                </h3>

                {/* One-Line Description */}
                <p className="text-sm text-gray-600 leading-relaxed font-sans">
                  {service.description}
                </p>

                {/* Bullet Features */}
                <ul className="space-y-2 pt-2 border-t border-gray-100 text-xs text-gray-700">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-[#C7A24A] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">سند للخدمات الطلابية</span>
                <button
                  onClick={() => onSelectService(service.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#063E35] group-hover:text-[#C7A24A] transition-colors cursor-pointer"
                >
                  <span>اطلب الخدمة الآن</span>
                  <ArrowUpLeft className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
