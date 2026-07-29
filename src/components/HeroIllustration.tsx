import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Laptop, Network, GraduationCap, Sparkles, CheckCircle2, FileSpreadsheet, Code, ShieldCheck } from 'lucide-react';

export const HeroIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-xl mx-auto aspect-square flex items-center justify-center p-4 select-none">
      {/* Background Soft Glow & Radial Grids */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#063E35]/10 via-[#C7A24A]/5 to-transparent rounded-3xl blur-2xl transform -rotate-6 scale-95" />

      {/* Main Glass Outer Card Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative w-full h-full rounded-3xl bg-white/80 dark:bg-[#042E27]/90 backdrop-blur-xl border border-[#063E35]/15 shadow-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden"
      >
        {/* Abstract Background Network Lines Grid (SVG) */}
        <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="network-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#063E35" strokeWidth="0.8" strokeDasharray="3 3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#network-grid)" />

          {/* Connected Network Nodes */}
          <path d="M 80 120 L 220 180 L 360 120 L 280 320 L 120 300 Z" fill="none" stroke="#C7A24A" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="80" cy="120" r="4" fill="#063E35" />
          <circle cx="220" cy="180" r="6" fill="#C7A24A" />
          <circle cx="360" cy="120" r="4" fill="#063E35" />
          <circle cx="280" cy="320" r="5" fill="#C7A24A" />
          <circle cx="120" cy="300" r="4" fill="#063E35" />
        </svg>

        {/* Top Floating Badge Header */}
        <div className="flex items-center justify-between z-10 border-b border-[#063E35]/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#063E35]" />
            <span className="w-3 h-3 rounded-full bg-[#C7A24A]" />
            <span className="w-3 h-3 rounded-full bg-[#063E35]/30" />
            <span className="text-xs font-semibold text-[#063E35] mr-2">منظومة سند الأكاديمية</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#063E35]/10 border border-[#063E35]/20 text-[#063E35] text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C7A24A]" />
            <span>سرية معتمدة 100%</span>
          </div>
        </div>

        {/* Center Canvas: Interactive Abstract Combination (Book + Laptop + Network + Pathway) */}
        <div className="relative my-auto flex flex-col items-center justify-center z-10">
          
          {/* Outer Rotating Pathway Orbital */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="absolute w-64 h-64 rounded-full border border-dashed border-[#C7A24A]/40 pointer-events-none"
          />

          {/* Floating Pathway Nodes */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Academic Graduation Cap Tower Badge */}
            <div className="w-16 h-16 rounded-2xl bg-[#063E35] text-white flex items-center justify-center shadow-xl border-2 border-[#C7A24A] mb-4 group cursor-pointer">
              <GraduationCap className="w-9 h-9 text-[#C7A24A] transition-transform group-hover:scale-110" />
            </div>

            {/* Laptop Base Canvas with Digital Dashboard */}
            <div className="w-64 md:w-72 bg-[#042E27] text-white rounded-xl shadow-2xl border border-[#C7A24A]/30 p-4 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                <div className="flex items-center gap-2">
                  <Laptop className="w-4 h-4 text-[#C7A24A]" />
                  <span className="text-xs font-medium text-white/90">منصة سند - تحليلات البحث والتنفيذ</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              {/* Data Visualization Accents Inside Dashboard */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-white/70">
                  <span>نسبة الإنجاز الأكاديمي</span>
                  <span className="text-[#C7A24A] font-bold">100% خلو من الانتحال</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                    className="h-full bg-gradient-to-r from-[#063E35] via-[#C7A24A] to-emerald-400 rounded-full"
                  />
                </div>

                {/* Simulated Code & Data Nodes */}
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <div className="bg-white/5 rounded-lg p-2 flex flex-col items-center">
                    <BookOpen className="w-4 h-4 text-[#C7A24A] mb-1" />
                    <span className="text-[10px] text-white/80 font-mono">Turnitin</span>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2 flex flex-col items-center">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-400 mb-1" />
                    <span className="text-[10px] text-white/80 font-mono">SPSS / R</span>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2 flex flex-col items-center">
                    <Code className="w-4 h-4 text-amber-300 mb-1" />
                    <span className="text-[10px] text-white/80 font-mono">Python/AI</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating Side Cards around the Canvas */}
          {/* Card 1: Right Top */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute -right-2 top-2 bg-white dark:bg-[#063E35] border border-[#063E35]/20 shadow-lg rounded-xl p-3 flex items-center gap-2 z-20"
          >
            <div className="w-8 h-8 rounded-lg bg-[#C7A24A]/20 flex items-center justify-center text-[#063E35]">
              <Sparkles className="w-4 h-4 text-[#C7A24A]" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#063E35] dark:text-white">توثيق APA 7</p>
              <p className="text-[10px] text-gray-500 dark:text-gray-300">مراجع معتمدة 100%</p>
            </div>
          </motion.div>

          {/* Card 2: Left Bottom */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -left-2 bottom-4 bg-white dark:bg-[#063E35] border border-[#063E35]/20 shadow-lg rounded-xl p-3 flex items-center gap-2 z-20"
          >
            <div className="w-8 h-8 rounded-lg bg-[#063E35] text-white flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-[#C7A24A]" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#063E35] dark:text-white">تسليم مباشر</p>
              <p className="text-[10px] text-emerald-600 font-semibold">قبل الموعد المحدد</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Metrics Pill */}
        <div className="z-10 bg-[#063E35] text-white rounded-2xl p-3.5 flex items-center justify-around text-center shadow-lg border border-[#C7A24A]/30">
          <div>
            <p className="text-xs text-white/70">أبحاث ومشاريع</p>
            <p className="text-sm font-bold text-[#C7A24A] font-mono">+5,000</p>
          </div>
          <div className="w-px h-6 bg-white/20" />
          <div>
            <p className="text-xs text-white/70">الجامعات السعودية</p>
            <p className="text-sm font-bold text-[#C7A24A] font-mono">+45 جامعة</p>
          </div>
          <div className="w-px h-6 bg-white/20" />
          <div>
            <p className="text-xs text-white/70">معدل التقييم</p>
            <p className="text-sm font-bold text-[#C7A24A] font-mono">4.9 / 5.0</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
