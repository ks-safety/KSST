import { motion } from 'motion/react';

export default function About() {
  const stats = [
    { label: "Established", value: "2018" },
    { label: "Partner Companies", value: "300+" },
    { label: "Certified Expert", value: "24" },
    { label: "Safety Score", value: "99.9%" },
  ];

  return (
    <section id="about" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square bg-white shadow-2xl rounded-3xl overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-400 opacity-20" />
            <div className="h-full w-full flex items-center justify-center p-20">
               <div className="w-full h-full border border-black/10 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <span className="text-[200px] font-display font-bold text-black/5 absolute -right-20 -bottom-20">Safe</span>
                  <div className="text-center">
                    <p className="text-black font-display text-4xl mb-2">Philosophy</p>
                    <p className="text-gray-500 max-w-xs">기술보다 사람이 우선인 현장, 세이프가드의 사명입니다.</p>
                  </div>
               </div>
            </div>
          </motion.div>

          <div>
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-gray-500 mb-6 block">
              About SafeGuard Industrial
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-medium tracking-tighter leading-[1.1] mb-8 italic">
              Redefining <span className="text-gray-500 underline decoration-1 underline-offset-8">Field Safety</span> for Today.
            </h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed font-light">
              세이프가드 산업안전은 대한민국 산업 현장의 안전 선진화를 위해 설립되었습니다. 
              우리는 단순한 서류 작업을 넘어, 현장 실무자들이 실제로 체감할 수 있는 실질적인 안전 관리 방안을 제시합니다. 
              고도의 전문성과 책임감으로 귀사의 무재해 경영을 실현합니다.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-white/5 pt-12">
              {stats.map((stat, index) => (
                <div key={index}>
                  <p className="text-3xl font-display font-medium text-white mb-2">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-600 font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
