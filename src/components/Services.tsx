import { motion } from 'motion/react';
import { Shield, ClipboardCheck, HardHat, FileSearch, GraduationCap, Building2 } from 'lucide-react';

const services = [
  {
    title: "산업안전컨설팅",
    description: "현행 법규를 준수하고 사고를 최적화된 안전 프로세스를 구축합니다.",
    icon: Shield,
  },
  {
    title: "위험성평가",
    description: "작업 공정별 유해 및 위험요인을 파악하여 실질적인 감소 대책을 수립합니다.",
    icon: ClipboardCheck,
  },
  {
    title: "안전관리 위탁",
    description: "전문 지식을 갖춘 상주 및 방문 관리자로 효율적인 안전 체계를 운영합니다.",
    icon: HardHat,
  },
  {
    title: "중대재해예방",
    description: "중대재해처벌법 대응을 위한 전사적 안전보건관리체계를 구축합니다.",
    icon: FileSearch,
  },
  {
    title: "안전보건교육",
    description: "실무 중심의 맞춤형 교육으로 근로자의 안전 의식을 고취시킵니다.",
    icon: GraduationCap,
  },
  {
    title: "현장 안전진단",
    description: "정밀 점검을 통해 보이지 않는 잠재적 위험까지 확실히 제거합니다.",
    icon: Building2,
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-[#0a0a0a] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-gray-500 mb-4 block">
              Service Excellence
            </span>
            <h2 className="text-4xl md:text-7xl font-display font-medium tracking-tighter leading-tight italic">
              Integrated <br /> 
              <span className="text-gray-500">Safety Solutions</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-sm text-sm leading-relaxed mb-4">
            우리는 규제 준수를 넘어 현장의 실질적인 변화를 만듭니다. 
            사업주와 근로자 모두가 안심할 수 있는 환경, 세이프가드가 함께합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 bg-white/0 hover:bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 rounded-2xl"
            >
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4 tracking-tight">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
