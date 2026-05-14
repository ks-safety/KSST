import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-white flex items-center justify-center rounded-lg">
                <Shield className="text-black w-6 h-6" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-bold tracking-tighter uppercase italic font-display text-white">SafeGuard</span>
                <span className="text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase">Industrial</span>
              </div>
            </div>
            <p className="text-gray-500 max-w-sm leading-relaxed font-light">
              현장의 안전이 곧 기업의 경쟁력입니다. 
              최고의 안전 전문가들과 함께 무재해 사업장을 만들어가십시오.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-300 mb-8">Pages</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'About', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-gray-500 hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-300 mb-8">Official</h4>
            <ul className="space-y-4">
              <li className="text-sm text-gray-500">사업자등록번호: 123-45-67890</li>
              <li className="text-sm text-gray-500">대표이사: 홍길동</li>
              <li className="text-sm text-gray-500">서울 본사: 서울특별시 강남구 테헤란로 123</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-600">
            © 2026 SafeGuard Industrial Co., Ltd. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-gray-600 font-bold">
            <a href="#" className="hover:text-white">이용약관</a>
            <a href="#" className="hover:text-white">개인정보처리방침</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
