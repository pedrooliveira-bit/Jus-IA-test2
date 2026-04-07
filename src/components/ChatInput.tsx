import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Mic,
  ArrowUp,
  Paperclip,
  Image as ImageIcon,
  Headphones,
  X
} from 'lucide-react';
import { ResponsePreferencesModal } from './ResponsePreferencesModal';
import { FundamentarPesquisaDropdown } from './FundamentarPesquisaDropdown';

interface ChatInputProps {
  inputText: string;
  setInputText: (text: string) => void;
  isPesquisaActive: boolean;
  setIsPesquisaActive: (active: boolean) => void;
  isPlusMenuOpen: boolean;
  setIsPlusMenuOpen: (open: boolean) => void;
  isRecording: boolean;
  setIsRecording: (recording: boolean) => void;
  plusMenuRef: React.RefObject<HTMLDivElement>;
  onSubmit?: () => void;
  onResponseTypeChange?: (type: string) => void;
  responseType?: string;
}

export function ChatInput({
  inputText,
  setInputText,
  isPesquisaActive,
  setIsPesquisaActive,
  isPlusMenuOpen,
  setIsPlusMenuOpen,
  isRecording,
  setIsRecording,
  plusMenuRef,
  onSubmit,
  onResponseTypeChange,
  responseType = 'Resposta essencial'
}: ChatInputProps) {
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fundamentarRef = useRef<HTMLDivElement>(null);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [isFundamentarOpen, setIsFundamentarOpen] = useState(false);
  const profundidade = responseType || 'Resposta essencial';

  const getPlaceholder = () => {
    if (profundidade === 'Resposta essencial') {
      return 'Insira documentos jurídicos, faça perguntas sobre casos, ou continue de onde parou...';
    } else if (profundidade === 'Resposta objetiva') {
      return 'Faça perguntas mais curtas e tenha respostas mais diretas';
    } else if (profundidade === 'Resposta completa') {
      return 'Explore respostas mais completas com a base de dados do Jusbrasil.';
    }
    return 'Insira documentos jurídicos, faça perguntas sobre casos, ou continue de onde parou...';
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [inputText]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (fundamentarRef.current && !fundamentarRef.current.contains(event.target as Node)) {
        setIsFundamentarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (inputText.trim() && onSubmit) {
        onSubmit();
      }
    }
  };

  return (
    <div className="border border-slate-200 rounded-2xl bg-white transition-all relative flex flex-col w-full">
      <div className="p-4 relative z-20">
        <textarea 
          ref={textareaRef}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isPesquisaActive ? "Explore respostas mais completas com a base de dados do Jusbrasil." : getPlaceholder()}
          className="w-full resize-none outline-none text-slate-800 text-[14px] min-h-[24px] max-h-[168px] overflow-y-auto bg-transparent leading-relaxed px-1 relative z-10 placeholder:text-slate-500 custom-scrollbar"
          rows={1}
        />

        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-2 relative">
            
            {/* Plus Button & Menu */}
            <div className="relative" ref={plusMenuRef}>
              <button 
                onClick={() => setIsPlusMenuOpen(!isPlusMenuOpen)}
                className="w-9 h-9 flex items-center justify-center border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <Plus size={20} />
              </button>

              <AnimatePresence>
                {isPlusMenuOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute bottom-full left-0 mb-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-20"
                  >
                    <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-slate-700 transition-colors">
                      <Paperclip size={20} className="text-slate-600" />
                      <span className="font-semibold text-[14px]">Adicionar documento</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-slate-700 transition-colors">
                      <ImageIcon size={20} className="text-slate-600" />
                      <span className="font-semibold text-[14px]">Adicionar imagem</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-slate-700 transition-colors">
                      <Headphones size={20} className="text-slate-600" />
                      <span className="font-semibold text-[14px]">Adicionar áudio</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profundidade da resposta Button/Chip */}
            <div className="relative" ref={fundamentarRef}>
              <div className="flex items-center gap-2 px-3 h-9 bg-[#F1F5F9] rounded-lg font-semibold text-[14px] text-slate-800 relative group cursor-pointer hover:bg-blue-100 transition-colors">
                <button 
                  onClick={() => {
                    console.log('Clicked dropdown button, current isOpen:', isFundamentarOpen);
                    setIsFundamentarOpen(!isFundamentarOpen);
                  }}
                  className="flex-1 text-left hover:text-slate-600 transition-colors w-full"
                >
                  {profundidade}
                </button>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2 bg-slate-800 text-white text-[12px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg text-center leading-tight">
                  Escolha o nível de detalhamento da sua resposta
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
                </div>
              </div>

              <FundamentarPesquisaDropdown 
                isOpen={isFundamentarOpen} 
                onClose={() => setIsFundamentarOpen(false)} 
                onSave={(p) => {
                  if (onResponseTypeChange) {
                    onResponseTypeChange(p);
                  }
                  setIsFundamentarOpen(false);
                }}
                initialProfundidade={profundidade}
              />
            </div>

          </div>

          <div className="flex items-center gap-2">
            <div className="relative group">
              <button 
                onClick={() => setIsPreferencesOpen(true)}
                className="w-9 h-9 flex items-center justify-center border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
              >
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M7.5 10C7.73603 10 7.93406 10.0796 8.09375 10.2393C8.2534 10.3989 8.33293 10.597 8.33301 10.833V11.667H14.167C14.403 11.6671 14.6011 11.7466 14.7607 11.9062C14.9204 12.0659 15 12.264 15 12.5C15 12.736 14.9204 12.9341 14.7607 13.0938C14.6011 13.2534 14.403 13.3329 14.167 13.333H8.33301V14.167C8.33293 14.403 8.2534 14.6011 8.09375 14.7607C7.93406 14.9204 7.73603 15 7.5 15C7.26397 15 7.06594 14.9204 6.90625 14.7607C6.7466 14.6011 6.66707 14.403 6.66699 14.167V10.833C6.66707 10.597 6.7466 10.3989 6.90625 10.2393C7.06594 10.0796 7.26397 10 7.5 10ZM4.16699 11.667C4.40296 11.6671 4.60109 11.7466 4.76074 11.9062C4.92036 12.0659 5 12.264 5 12.5C5 12.736 4.92036 12.9341 4.76074 13.0938C4.60109 13.2534 4.40296 13.3329 4.16699 13.333H0.833008C0.59704 13.3329 0.398907 13.2534 0.239258 13.0938C0.079644 12.9341 0 12.736 0 12.5C3.02303e-08 12.264 0.079644 12.0659 0.239258 11.9062C0.398907 11.7466 0.59704 11.6671 0.833008 11.667H4.16699ZM4.16699 5C4.40296 5.00007 4.60109 5.07961 4.76074 5.23926C4.92039 5.39891 4.99993 5.59704 5 5.83301V9.16699C4.99993 9.40296 4.92039 9.60109 4.76074 9.76074C4.60109 9.92039 4.40296 9.99993 4.16699 10C3.93104 10 3.73291 9.92025 3.57324 9.76074C3.41359 9.60109 3.33308 9.40296 3.33301 9.16699V8.33301H0.833008C0.59704 8.33293 0.398907 8.2534 0.239258 8.09375C0.079644 7.93406 3.35895e-09 7.73603 0 7.5C0 7.26397 0.079644 7.06594 0.239258 6.90625C0.398907 6.7466 0.59704 6.66707 0.833008 6.66699H3.33301V5.83301C3.33308 5.59704 3.41359 5.39891 3.57324 5.23926C3.73291 5.07975 3.93104 5 4.16699 5ZM14.167 6.66699C14.403 6.66707 14.6011 6.7466 14.7607 6.90625C14.9204 7.06594 15 7.26397 15 7.5C15 7.73603 14.9204 7.93406 14.7607 8.09375C14.6011 8.2534 14.403 8.33293 14.167 8.33301H7.5C7.26389 8.33301 7.06597 8.25347 6.90625 8.09375C6.74653 7.93403 6.66699 7.73611 6.66699 7.5C6.66699 7.26389 6.74653 7.06597 6.90625 6.90625C7.06597 6.74653 7.26389 6.66699 7.5 6.66699H14.167ZM10.833 0C11.069 0 11.2671 0.0797525 11.4268 0.239258C11.5864 0.398907 11.6669 0.59704 11.667 0.833008V1.66699H14.167C14.403 1.66707 14.6011 1.7466 14.7607 1.90625C14.9204 2.06594 15 2.26397 15 2.5C15 2.73603 14.9204 2.93406 14.7607 3.09375C14.6011 3.2534 14.403 3.33293 14.167 3.33301H11.667V4.16699C11.6669 4.40296 11.5864 4.60109 11.4268 4.76074C11.2671 4.92025 11.069 5 10.833 5C10.597 4.99993 10.3989 4.92039 10.2393 4.76074C10.0796 4.60109 10.0001 4.40296 10 4.16699V0.833008C10.0001 0.59704 10.0796 0.398907 10.2393 0.239258C10.3989 0.079609 10.597 7.33925e-05 10.833 0ZM7.5 1.66699C7.73611 1.66699 7.93403 1.74653 8.09375 1.90625C8.25347 2.06597 8.33301 2.26389 8.33301 2.5C8.33301 2.73611 8.25347 2.93403 8.09375 3.09375C7.93403 3.25347 7.73611 3.33301 7.5 3.33301H0.833008C0.59704 3.33293 0.398907 3.2534 0.239258 3.09375C0.079644 2.93406 3.69485e-08 2.73603 0 2.5C0 2.26397 0.079644 2.06594 0.239258 1.90625C0.398907 1.7466 0.59704 1.66707 0.833008 1.66699H7.5Z" fill="#2B3950"/>
              </svg>
              </button>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2 bg-slate-800 text-white text-[12px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg text-center leading-tight">
                Defina a priorização de tribunais e fontes que o Jus IA deve analisar para estruturar as respostas.
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
              </div>
            </div>
            <button 
              onClick={() => setIsRecording(!isRecording)}
              className={`w-9 h-9 flex items-center justify-center border rounded-lg transition-all duration-300 relative ${isRecording ? 'border-red-200 bg-red-50 text-red-500' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}`}
            >
              {isRecording && (
                <motion.span 
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute inset-0 bg-red-400 rounded-lg opacity-20"
                />
              )}
              <Mic size={20} className={isRecording ? "animate-pulse" : ""} />
            </button>
            <button 
              onClick={() => {
                if (inputText.trim() && onSubmit) {
                  onSubmit();
                }
              }}
              className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-300 ${inputText.trim() ? 'bg-[#007A5A] text-white hover:bg-[#006A4E] scale-105' : 'bg-slate-100 text-slate-400'}`}
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
      <ResponsePreferencesModal isOpen={isPreferencesOpen} onClose={() => setIsPreferencesOpen(false)} />
    </div>
  );
}
