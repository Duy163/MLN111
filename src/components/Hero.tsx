import React from 'react';
import { motion } from 'motion/react';

interface HeroProps {
  onSelectFaction: (faction: 'idealism' | 'materialism') => void;
  selectedFaction: 'idealism' | 'materialism' | null;
}

export const Hero: React.FC<HeroProps> = ({ onSelectFaction, selectedFaction }) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden bg-white">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-100/40 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-100/40 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center max-w-6xl mx-auto"
      >
        <div className="mb-10">
          <span className="inline-block px-6 py-2 text-[10px] font-black uppercase tracking-[0.5em] bg-zinc-900 text-white rounded-full shadow-xl">
            CÂU HỎI TRUNG TÂM
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-12 text-zinc-900 uppercase font-display">
          Một người theo <span className="text-indigo-600">chủ nghĩa duy tâm</span> <br className="hidden lg:block" /> 
          và một người theo <span className="text-orange-700">chủ nghĩa duy vật</span> gặp nhau? 
          <br />
          <span className="text-zinc-400 italic lowercase font-serif font-normal text-xl md:text-3xl lg:text-4xl block mt-10 leading-relaxed max-w-4xl mx-auto">
            Họ sẽ có những quan điểm khác nhau như thế nào về vật chất?
          </span>
        </h1>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-4xl mx-auto mt-20">
          {/* Idealism Card */}
          <motion.button
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectFaction('idealism')}
            className={`flex-1 group relative p-12 rounded-[2.5rem] border-2 transition-all duration-500 text-left ${
              selectedFaction === 'idealism' 
                ? 'border-indigo-600 bg-indigo-50 shadow-2xl shadow-indigo-100' 
                : 'border-zinc-100 bg-white hover:border-indigo-200 hover:shadow-xl'
            }`}
          >
            <div className={`mb-8 text-xs font-black uppercase tracking-[0.3em] ${selectedFaction === 'idealism' ? 'text-indigo-600' : 'text-zinc-400'}`}>
              Phe phái 01
            </div>
            <h3 className="text-3xl font-black uppercase tracking-tight mb-4 text-zinc-900 font-display">Chủ nghĩa Duy tâm</h3>
            <p className="text-zinc-500 leading-relaxed text-base">Ưu tiên tinh thần, ý thức là nguồn gốc của mọi sự vật.</p>
            <div className={`mt-10 h-1.5 w-16 rounded-full transition-all duration-500 ${selectedFaction === 'idealism' ? 'bg-indigo-600 w-full' : 'bg-zinc-100 group-hover:bg-indigo-200'}`} />
          </motion.button>

          {/* Materialism Card */}
          <motion.button
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectFaction('materialism')}
            className={`flex-1 group relative p-12 rounded-[2.5rem] border-2 transition-all duration-500 text-left ${
              selectedFaction === 'materialism' 
                ? 'border-orange-700 bg-orange-50 shadow-2xl shadow-orange-100' 
                : 'border-zinc-100 bg-white hover:border-orange-200 hover:shadow-xl'
            }`}
          >
            <div className={`mb-8 text-xs font-black uppercase tracking-[0.3em] ${selectedFaction === 'materialism' ? 'text-orange-700' : 'text-zinc-400'}`}>
              Phe phái 02
            </div>
            <h3 className="text-3xl font-black uppercase tracking-tight mb-4 text-zinc-900 font-display">Chủ nghĩa Duy vật</h3>
            <p className="text-zinc-500 leading-relaxed text-base">Vật chất là thực tại khách quan, tồn tại độc lập với ý thức.</p>
            <div className={`mt-10 h-1.5 w-16 rounded-full transition-all duration-500 ${selectedFaction === 'materialism' ? 'bg-orange-700 w-full' : 'bg-zinc-100 group-hover:bg-orange-200'}`} />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};
