import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ArrowLeft, Quote, FileText } from 'lucide-react';
import { Faction, PhilosophyNode } from '../types';

interface PhilosophyModalProps {
  faction: Faction;
  onClose: () => void;
}

export const PhilosophyModal: React.FC<PhilosophyModalProps> = ({ faction, onClose }) => {
  const [selectedNode, setSelectedNode] = useState<PhilosophyNode | null>(null);
  const [showDocument, setShowDocument] = useState(false);

  const handleBackToNodes = () => {
    setSelectedNode(null);
    setShowDocument(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-zinc-900/60 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 40, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className={`relative w-full overflow-hidden bg-white rounded-[3rem] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.3)] transition-all duration-700 ease-[0.16, 1, 0.3, 1] ${
          selectedNode ? 'max-w-6xl h-[90vh]' : 'max-w-5xl'
        }`}
        onClick={e => e.stopPropagation()}
      >
        {/* Header Accent */}
        <div className={`absolute top-0 left-0 w-full h-2 ${faction.accentColor}`} />
        
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 p-3 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-all z-30"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="h-full flex">
          <AnimatePresence mode="wait">
            {!selectedNode ? (
              <motion.div 
                key="nodes-list"
                initial={{ opacity: 0, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full p-12 md:p-20 overflow-y-auto"
              >
                <div className="mb-16">
                  <span className={`inline-block px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-6 ${faction.bgColor} ${faction.color}`}>
                    Hệ tư tưởng
                  </span>
                  <h2 className="text-5xl font-black text-zinc-900 uppercase tracking-tighter font-display mb-6">{faction.name}</h2>
                  <p className="text-xl text-zinc-500 max-w-2xl leading-relaxed">{faction.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {faction.nodes.map((node, idx) => (
                    <motion.div
                      key={node.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ y: -8, borderColor: 'rgb(228 228 231)' }}
                      onClick={() => setSelectedNode(node)}
                      className="group cursor-pointer p-8 bg-zinc-50 border border-zinc-100 rounded-[2.5rem] transition-all duration-300 hover:bg-white hover:shadow-xl"
                    >
                      <div className={`mb-6 text-[10px] font-black uppercase tracking-[0.3em] ${faction.color} opacity-40`}>
                        Luận điểm {idx + 1}
                      </div>
                      <h4 className="text-xl font-black text-zinc-900 mb-4 group-hover:text-zinc-600 transition-colors uppercase tracking-tight font-display leading-tight">{node.title}</h4>
                      <p className="text-zinc-500 mb-8 leading-relaxed text-sm">{node.summary}</p>
                      <div className={`flex items-center text-[10px] font-black uppercase tracking-[0.2em] ${faction.color} opacity-60 group-hover:opacity-100 transition-all`}>
                        Khám phá <ChevronRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="node-detail"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 100 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex flex-col h-full"
              >
                <div className="p-8 border-b border-zinc-100 flex items-center justify-between bg-white z-20">
                  <button 
                    onClick={handleBackToNodes}
                    className="flex items-center gap-2 text-zinc-400 hover:text-zinc-900 font-black text-[10px] uppercase tracking-[0.3em] transition-all group"
                  >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Quay lại danh sách
                  </button>
                  <div className="text-center">
                    <h4 className="text-xs font-black uppercase tracking-widest text-zinc-900">{nodeDetailTitle(selectedNode.title)}</h4>
                  </div>
                  <div className="w-32" /> {/* Spacer */}
                </div>

                <div className="flex-1 flex overflow-hidden">
                  {/* Quote Side */}
                  <div className={`flex-1 p-12 md:p-20 overflow-y-auto transition-all duration-700 ${showDocument ? 'hidden md:block md:max-w-md border-r border-zinc-100' : 'w-full'}`}>
                    <div className="mb-12">
                      <span className={`inline-block px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.3em] mb-4 ${faction.bgColor} ${faction.color}`}>
                        Chi tiết quan điểm
                      </span>
                      <h3 className="text-4xl font-black text-zinc-900 uppercase tracking-tighter font-display leading-none">{selectedNode.title}</h3>
                    </div>

                    <div className="relative mb-16">
                      <Quote className="absolute -top-10 -left-10 w-24 h-24 text-zinc-50 opacity-10 -z-10" />
                      <p className="text-2xl md:text-3xl leading-relaxed text-zinc-800 font-serif italic">
                        "{selectedNode.quote}"
                      </p>
                    </div>

                    <div className="flex flex-col gap-4">
                      {!showDocument && (
                        <button 
                          onClick={() => setShowDocument(true)}
                          className="flex items-center justify-center gap-3 w-full py-5 bg-zinc-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all shadow-xl"
                        >
                          <FileText className="w-4 h-4" />
                          Xem tài liệu gốc (Trang {selectedNode.pageNumber})
                        </button>
                      )}
                      <button 
                        onClick={handleBackToNodes}
                        className="flex items-center justify-center gap-3 w-full py-5 border-2 border-zinc-100 text-zinc-400 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:border-zinc-200 hover:text-zinc-900 transition-all"
                      >
                        Đóng chi tiết
                      </button>
                    </div>
                  </div>

                  {/* Document Side */}
                  <AnimatePresence>
                    {showDocument && (
                      <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className="flex-[2] bg-zinc-100 relative"
                      >
                        <button 
                          onClick={() => setShowDocument(false)}
                          className="absolute top-6 right-6 p-2 bg-white/80 backdrop-blur shadow-lg rounded-full text-zinc-500 hover:text-zinc-900 z-10 md:hidden"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        <iframe 
                          src={`${selectedNode.sourceUrl}#page=${selectedNode.pageNumber}`}
                          className="w-full h-full border-none"
                          title="Document Viewer"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

function nodeDetailTitle(title: string) {
  return title.length > 30 ? title.substring(0, 30) + '...' : title;
}
