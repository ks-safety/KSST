import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-6 block">
              Contact Us
            </span>
            <h2 className="text-6xl md:text-8xl font-display font-medium tracking-tighter leading-[0.85] mb-12 italic uppercase">
              Start The <br />
              <span className="text-gray-300">Conversation</span>
            </h2>
            
            <div className="space-y-8">
              {[
                { icon: Mail, label: "Email", value: "contact@aiinnovate.com" },
                { icon: Phone, label: "Phone", value: "+82 2-1234-5678" },
                { icon: MapPin, label: "Location", value: "Seoul, Gangnam-gu, Teheran-ro 123" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-6 group">
                  <div className="w-12 h-12 border border-black/10 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all cursor-pointer">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">{item.label}</p>
                    <p className="text-lg font-medium tracking-tight">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-10 md:p-16 rounded-[40px]">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">First Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-black/10 py-4 focus:outline-none focus:border-black transition-colors" placeholder="Jane" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Last Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-black/10 py-4 focus:outline-none focus:border-black transition-colors" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-black/10 py-4 focus:outline-none focus:border-black transition-colors" placeholder="jane@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Your Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-black/10 py-4 focus:outline-none focus:border-black transition-colors resize-none" placeholder="How can we help?" />
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-black text-white py-6 rounded-full font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-gray-800 transition-colors"
                type="button"
              >
                Send Message <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
