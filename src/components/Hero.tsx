import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20 custom-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a] pointer-events-none" />
      
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <ShieldCheck className="w-5 h-5 text-gray-500" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-gray-500 block">
              Professional Safety Consulting
            </span>
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-medium tracking-tighter leading-[0.9] mb-8 text-white uppercase italic">
            Ensuring <br />
            <span className="text-gray-600">Site Safety</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            산업안전의 명확한 기준을 제시합니다. 
            위험성평가부터 안전진단까지, 귀사의 소중한 인명과 자산을 지키는 최상의 안전 솔루션을 경험하십시오.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest flex items-center gap-3 w-full sm:w-auto justify-center"
            >
              컨설팅 문의 <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/20 text-white px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white/5 w-full sm:w-auto justify-center"
            >
              회사 소개
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
        <span className="text-[10px] uppercase tracking-[0.4em] text-gray-600">Scroll Down</span>
      </motion.div>
    </section>
  );
}
