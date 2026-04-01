import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, ChevronDown, Check, Minus } from 'lucide-react';

interface ResponsePreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResponsePreferencesModal({ isOpen, onClose }: ResponsePreferencesModalProps) {
  const allTribunais = [
    { name: 'STF', hasChevron: true },
    { name: 'STJ', hasChevron: true },
    { name: 'TST', hasChevron: true },
    { name: 'TJs', hasChevron: true },
    { name: 'TRFs', hasChevron: true },
    { name: 'TRTs', hasChevron: true },
    { name: 'TSE', hasChevron: false },
    { name: 'TREs', hasChevron: true },
    { name: 'STM', hasChevron: false },
    { name: 'TJMs', hasChevron: true },
    { name: 'TCU', hasChevron: false },
    { name: 'TCEs', hasChevron: true },
    { name: 'TAT-MS', hasChevron: false },
    { name: 'TAT-SC', hasChevron: false },
    { name: 'TIT-SP', hasChevron: false },
    { name: 'CAT-GO', hasChevron: false },
    { name: 'TNU', hasChevron: false },
    { name: 'TRU', hasChevron: false },
    { name: 'CNJ', hasChevron: false },
    { name: 'CARF', hasChevron: false },
    { name: 'ANAC', hasChevron: false },
    { name: 'ANCINE', hasChevron: false },
    { name: 'ANEEL', hasChevron: false },
    { name: 'ANTAQ', hasChevron: false },
    { name: 'ANTT', hasChevron: false },
    { name: 'CADE', hasChevron: false },
    { name: 'CFM', hasChevron: false }
  ];

  const [searchQuery, setSearchQuery] = useState('');
  const [isTribunaisOpen, setIsTribunaisOpen] = useState(false);
  const [selectedTribunais, setSelectedTribunais] = useState<string[]>(allTribunais.map(t => t.name));
  const [selectedFontes, setSelectedFontes] = useState<string[]>(['Jurisprudência']);
  const [autoPersonalization, setAutoPersonalization] = useState(true);

  const handleToggleAll = () => {
    if (selectedTribunais.length === allTribunais.length) {
      setSelectedTribunais([]);
    } else {
      setSelectedTribunais(allTribunais.map(t => t.name));
    }
  };

  const visibleTribunais = allTribunais.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-2xl w-full max-w-[560px] max-h-[646px] flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-[18px] font-bold text-[#1E293B]">Preferências de resposta</h2>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
              {/* Tribunais prioritários */}
              <section className="space-y-4">
                <div>
                  <h3 className="text-[16px] font-bold text-[#1E293B]">Tribunais prioritários</h3>
                  <p className="text-[14px] text-slate-500 mt-1">Escolha tribunais que o Jus IA deve priorizar trazer nas respostas</p>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="Ex.: STF"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-11 pl-4 pr-10 border border-slate-200 rounded-xl outline-none focus:border-slate-400 transition-colors text-[14px]"
                  />
                  <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setIsTribunaisOpen(!isTribunaisOpen)}
                      className="text-slate-400"
                    >
                      <ChevronDown size={18} className={`transition-transform ${isTribunaisOpen ? '' : '-rotate-90'}`} />
                    </button>
                    <div className="flex items-center gap-3 cursor-pointer group" onClick={handleToggleAll}>
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedTribunais.length > 0 ? 'bg-[#007A5A] border-[#007A5A] text-white' : 'border-slate-300 group-hover:border-slate-400'}`}>
                        {selectedTribunais.length === allTribunais.length ? (
                          <Check size={14} />
                        ) : selectedTribunais.length > 0 ? (
                          <Minus size={14} />
                        ) : null}
                      </div>
                      <span className="text-[14px] font-medium text-slate-700">Todos ({selectedTribunais.length})</span>
                    </div>
                  </div>

                  {(isTribunaisOpen || searchQuery) && (
                    <div className="pl-6 space-y-3">
                      {visibleTribunais.map((tribunal) => (
                        <div key={tribunal.name} className="flex items-center gap-2">
                          <div className="w-4 flex items-center justify-center">
                            {tribunal.hasChevron && (
                              <ChevronDown size={14} className="text-slate-400 -rotate-90" />
                            )}
                          </div>
                          <label className="flex items-center gap-3 cursor-pointer group">
                            <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedTribunais.includes(tribunal.name) ? 'bg-[#007A5A] border-[#007A5A] text-white' : 'border-slate-300 group-hover:border-slate-400'}`}>
                              {selectedTribunais.includes(tribunal.name) && <Check size={14} />}
                            </div>
                            <input 
                              type="checkbox" 
                              className="hidden" 
                              checked={selectedTribunais.includes(tribunal.name)}
                              onChange={() => {
                                if (selectedTribunais.includes(tribunal.name)) {
                                  setSelectedTribunais(selectedTribunais.filter(t => t !== tribunal.name));
                                } else {
                                  setSelectedTribunais([...selectedTribunais, tribunal.name]);
                                }
                              }}
                            />
                            <span className="text-[14px] font-medium text-slate-700 uppercase">{tribunal.name}</span>
                          </label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              <div className="h-px bg-slate-200" />

              {/* Fontes jurídicas */}
              <section className="space-y-4">
                <div>
                  <h3 className="text-[16px] font-bold text-[#1E293B]">Fontes jurídicas</h3>
                  <p className="text-[14px] text-slate-500 mt-1">Quais fontes o Jus IA deve priorizar</p>
                </div>

                <div className="space-y-3">
                  {['Jurisprudência', 'Legislação', 'Doutrina'].map((fonte) => (
                    <label key={fonte} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedFontes.includes(fonte) ? 'bg-[#007A5A] border-[#007A5A] text-white' : 'border-slate-300 group-hover:border-slate-400'}`}>
                        {selectedFontes.includes(fonte) && <Check size={14} />}
                      </div>
                      <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={selectedFontes.includes(fonte)}
                        onChange={() => {
                          if (selectedFontes.includes(fonte)) {
                            setSelectedFontes(selectedFontes.filter(f => f !== fonte));
                          } else {
                            setSelectedFontes([...selectedFontes, fonte]);
                          }
                        }}
                      />
                      <span className="text-[14px] font-medium text-slate-700">{fonte}</span>
                    </label>
                  ))}
                </div>
              </section>

              <div className="h-px bg-slate-200" />

              {/* Personalização automática */}
              <section className="space-y-4">
                <div>
                  <h3 className="text-[16px] font-bold text-[#1E293B]">Personalização automática</h3>
                  <p className="text-[14px] text-slate-500 mt-1">Permitir que o Jus IA adapte respostas com base no seu uso</p>
                </div>

                <div className="flex items-center gap-3 cursor-pointer" onClick={() => setAutoPersonalization(!autoPersonalization)}>
                  <div className={`w-11 h-6 rounded-full relative transition-colors ${autoPersonalization ? 'bg-[#007A5A]' : 'bg-slate-200'}`}>
                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform flex items-center justify-center ${autoPersonalization ? 'translate-x-5' : ''}`}>
                      {autoPersonalization && <Check size={10} className="text-[#007A5A]" />}
                    </div>
                  </div>
                  <span className="text-[14px] font-medium text-slate-700">Aprender com minhas buscas e perguntas</span>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white">
              <button 
                onClick={onClose}
                className="px-4 py-2 border border-slate-200 rounded-lg text-[14px] font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={onClose}
                className="px-4 py-2 bg-[#007A5A] rounded-lg text-[14px] font-semibold text-white hover:bg-[#006A4E] transition-colors"
              >
                Salvar preferências
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
