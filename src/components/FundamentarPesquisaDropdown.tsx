import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';

interface FundamentarPesquisaDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (profundidade: string) => void;
  initialProfundidade?: string;
}

export function FundamentarPesquisaDropdown({ 
  isOpen, 
  onClose, 
  onSave, 
  initialProfundidade = 'Resposta essencial' 
}: FundamentarPesquisaDropdownProps) {
  const options = [
    { title: 'Resposta completa', desc: 'Entrega a análise mais completa para investigar o tema com profundidade.' },
    { title: 'Resposta essencial', desc: 'Prioriza o que mais importa para entender o caso.' },
    { title: 'Resposta objetiva', desc: 'Vai direto ao ponto para responder o que é central.' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop to close when clicking outside */}
          <div 
            className="fixed inset-0 z-[90]" 
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-full left-0 mt-2 w-[320px] bg-white border border-slate-200 rounded-xl shadow-xl z-[101] overflow-hidden py-1"
          >
            {options.map((item) => (
              <button
                key={item.title}
                onClick={() => {
                  onSave(item.title);
                  onClose();
                }}
                className="w-full px-4 py-3 text-left hover:bg-slate-50/50 transition-colors flex flex-col gap-0.5 relative group"
              >
                {initialProfundidade === item.title && (
                  <div className="absolute inset-1 bg-slate-50 rounded-[8px] pointer-events-none" />
                )}
                <div className="flex items-center justify-between relative z-10">
                  <span className="text-[14px] font-semibold text-slate-700">
                    {item.title}
                  </span>
                  {initialProfundidade === item.title && (
                    <Check size={16} className="text-[#007A5A]" />
                  )}
                </div>
                <p className="text-[12px] text-slate-500 leading-snug relative z-10">
                  {item.desc}
                </p>
              </button>
            ))}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
