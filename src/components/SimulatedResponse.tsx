import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Copy, ThumbsUp, ThumbsDown, Download, Check, Layers } from 'lucide-react';
import { SnippetItem } from '../SnippetList';

interface SimulatedResponseProps {
  onComplete?: () => void;
  setIsBuildOpen: (open: boolean) => void;
  setIsRaioXOpen: (open: boolean) => void;
}

export function SimulatedResponse({ onComplete, setIsBuildOpen, setIsRaioXOpen }: SimulatedResponseProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const fullContent = `Com certeza. Analisei a jurisprudência do Tribunal de Justiça do Rio de Janeiro (TJ-RJ) sobre danos morais decorrentes de atraso de voo da companhia aérea Gol. A seguir, apresento uma síntese das decisões mais relevantes para o seu caso.`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullContent.length) {
        setDisplayedText((prev) => prev + fullContent[index]);
        index++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
        if (onComplete) onComplete();
      }
    }, 10); // Fast typing speed

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-4 w-full text-slate-800">
      <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-400">
        <span>Resposta</span>
      </div>
      
      <div className="flex items-center gap-2 text-[13px] text-slate-600 mb-2">
        <div className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center">
          <Check size={10} className="text-slate-500" />
        </div>
        <span>Usou: busca jurídica no Jusbrasil</span>
      </div>

      <div className="prose prose-slate max-w-none">
        <p className="mb-6 text-[15px] leading-relaxed text-slate-800">
          {displayedText}
          {isTyping && <span className="inline-block w-2 h-4 bg-slate-400 ml-1 animate-pulse" />}
        </p>

        {!isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-[18px] font-bold mb-4 text-slate-900">Síntese da Jurisprudência do TJ-RJ</h3>
            <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
              O entendimento predominante no TJ-RJ é de que o atraso ou cancelamento de voo, quando não decorrente de caso fortuito ou força maior, configura <span className="font-bold">falha na prestação do serviço</span> e gera o dever de indenizar o consumidor. A responsabilidade da companhia aérea é objetiva, fundamentada na <span className="font-bold">Teoria do Risco do Empreendimento</span>.
            </p>
            <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
              Os principais pontos considerados pelos desembargadores para a caracterização do dano moral são:
            </p>
            <ul className="list-disc pl-5 mb-8 space-y-3 text-[15px]">
              <li><span className="font-bold">Tempo de Atraso:</span> Atrasos significativos, especialmente aqueles superiores a 4 horas, são consistentemente considerados como geradores de dano moral, pois ultrapassam o mero aborrecimento.</li>
              <li><span className="font-bold">Fortuito Interno:</span> Problemas operacionais, como "readequação da malha aérea" ou "manutenção programada da aeronave", são classificados como <span className="font-bold">fortuito interno</span>. Isso significa que são riscos inerentes à atividade da empresa e não excluem sua responsabilidade.</li>
              <li><span className="font-bold">Falta de Assistência:</span> A ausência de prestação de assistência material adequada aos passageiros (como alimentação, hospedagem e comunicação) é um fator que agrava a situação e reforça a condenação por danos morais.</li>
              <li><span className="font-bold">Dano Moral In Re Ipsa:</span> Em muitos casos, o dano moral é considerado <span className="font-bold italic">in re ipsa</span>, ou seja, presumido. A simples ocorrência do atraso excessivo e do descaso com o consumidor já é suficiente para caracterizar o dano, independentemente da prova de um prejuízo concreto.</li>
            </ul>

            <h3 className="text-[18px] font-bold mb-4 text-slate-900">Valores de Indenização</h3>
            <p className="mb-8 text-[15px] leading-relaxed text-slate-800">
              Os valores de indenização por danos morais em casos de atraso de voo no TJ-RJ variam conforme as circunstâncias específicas de cada caso, como o tempo de espera, a falta de assistência e o impacto na viagem do passageiro. Com base nas decisões analisadas, a média das condenações se situa entre <span className="font-bold">R$ 6.000,00 e R$ 10.000,00</span> por passageiro.
            </p>

            <h3 className="text-[18px] font-bold mb-4 text-slate-900">Jurisprudência Relevante</h3>
            <p className="mb-6 text-[15px] leading-relaxed text-slate-800">
              Abaixo, apresento algumas decisões do TJ-RJ que ilustram o entendimento sobre o tema, incluindo casos envolvendo diretamente a Gol Linhas Aéreas:
            </p>
            
            <div className="space-y-8 mb-12">
              <SnippetItem 
                snippet={{
                  id: 1,
                  title: "TJ-RJ — APELAÇÃO 00393016920218190209 202400158868",
                  meta: "Jurisprudência • Acórdão • publicado em 20/08/2024",
                  ementa: "O Tribunal condenou a Gol a pagar R$ 8.000,00 por danos morais devido à falha na alocação de um passageiro em voo de conexão, o que gerou desgaste físico e emocional exacerbado. A decisão reforça a responsabilidade objetiva da companhia por má prestação de serviços."
                }} 
              />
              <SnippetItem 
                snippet={{
                  id: 2,
                  title: "TJ-RJ — APELAÇÃO 08201569620228190002 202400148258",
                  meta: "Jurisprudência • Acórdão • publicado em 17/07/2024",
                  ementa: "Neste caso, a Gol foi condenada a indenizar cada autor em R$ 7.000,00 por um atraso de mais de 17 horas devido à realocação de voo. O Tribunal considerou o evento um fortuito interno, inerente ao risco da atividade."
                }} 
              />
            </div>

            <ul className="list-disc pl-5 mb-12 space-y-3 text-[15px] text-slate-800">
              <li>Cita o <span className="px-1 py-0.5 bg-red-50 text-red-600 border border-red-100 rounded text-[14px] font-mono">art. 1886</span> do Código Penal para fundamentar a obrigação de reparar o dano, quando o correto seria o <span className="px-1 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded text-[14px] font-mono">art. 186</span> do Código Civil.</li>
              <li>Solicita o benefício da justiça gratuita com base no Código Penal, mas a previsão correta está no Código de Processo Civil (CPC).</li>
              <li>A citação da jurisprudência do Superior Tribunal de Justiça (STJ) parece ter sido alterada e retirada de seu contexto original.</li>
            </ul>
          </motion.div>
        )}
      </div>

      {!isTyping && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 pt-6 border-t border-slate-200 flex flex-col gap-5 mb-12"
        >
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsBuildOpen(true)}
            className="flex items-center gap-3 px-4 h-[40px] border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors w-fit shadow-sm bg-white"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M1.827 18.3708V18.3705C0.421503 17.5622 -0.0601342 15.7711 0.751271 14.3706L7.60892 2.53615C8.42058 1.13546 10.218 0.655589 11.6237 1.46421C13.0295 2.27284 13.5111 4.06394 12.6995 5.46438L5.84182 17.2989C5.03041 18.6993 3.23274 19.1792 1.827 18.3708Z" fill="#FFCE00"/>
              <path fillRule="evenodd" clipRule="evenodd" d="M18.4814 18.3706C17.0756 19.1789 15.2782 18.6993 14.4666 17.2989L7.60891 5.46438C6.7975 4.06395 7.27914 2.27284 8.68463 1.46421C10.0904 0.655589 11.8878 1.13546 12.6995 2.53615L19.5571 14.3706C20.3688 15.7711 19.8871 17.5622 18.4814 18.3706Z" fill="#378CC8"/>
              <path fillRule="evenodd" clipRule="evenodd" d="M12.5792 2.34714C12.5597 2.31884 12.5415 2.29003 12.5213 2.26249C12.4859 2.21473 12.448 2.16975 12.4106 2.12477C12.3851 2.09444 12.3611 2.06336 12.3346 2.03405C12.3012 1.99741 12.2656 1.9633 12.2307 1.92868C12.1961 1.89406 12.1622 1.85893 12.1256 1.82583C12.0958 1.79904 12.0644 1.77504 12.0338 1.74951C11.9889 1.71237 11.9441 1.67472 11.8964 1.63985C11.8686 1.61938 11.8393 1.60118 11.8107 1.58173C11.7584 1.5461 11.7056 1.51097 11.6505 1.47837C11.6184 1.45967 11.5853 1.44274 11.5525 1.42505C11.5009 1.397 11.4491 1.36997 11.3965 1.34546C11.3549 1.326 11.3124 1.30881 11.2699 1.29138C11.226 1.27318 11.1818 1.2555 11.137 1.23958C11.087 1.22189 11.0365 1.20647 10.9857 1.19131C10.9467 1.17994 10.9078 1.16882 10.8687 1.15897C10.8146 1.14532 10.7598 1.13395 10.7049 1.12334C10.6665 1.11626 10.6281 1.10918 10.5894 1.10337C10.5361 1.09529 10.4825 1.08947 10.4287 1.08442C10.386 1.08038 10.3433 1.07684 10.3009 1.07482C10.2523 1.07229 10.2036 1.07153 10.1548 1.07153C10.106 1.07153 10.0573 1.07229 10.0087 1.07482C9.96604 1.07684 9.92359 1.08038 9.88088 1.08442C9.82706 1.08947 9.77348 1.09529 9.72017 1.10337C9.6815 1.10918 9.64309 1.11626 9.60468 1.12334C9.54985 1.13395 9.49501 1.14532 9.44069 1.15897C9.40177 1.16882 9.36285 1.17994 9.32394 1.19131C9.27315 1.20647 9.22236 1.22189 9.17258 1.23958C9.12785 1.2555 9.08363 1.27318 9.0394 1.29138C8.99695 1.30881 8.95475 1.326 8.91306 1.34546C8.8605 1.36997 8.80869 1.397 8.75689 1.42505C8.72429 1.44274 8.69119 1.45967 8.6591 1.47837C8.60376 1.51097 8.55094 1.54635 8.49864 1.58173C8.47008 1.60118 8.44102 1.61938 8.41323 1.63985C8.36547 1.67472 8.32049 1.71237 8.27551 1.74977C8.24493 1.77504 8.2136 1.7993 8.18403 1.82583C8.14739 1.85893 8.11353 1.89406 8.07866 1.92868C8.04378 1.96355 8.00815 1.99741 7.97505 2.03405C7.94852 2.06336 7.92426 2.09444 7.89899 2.12477C7.86134 2.16975 7.82343 2.21473 7.78831 2.26249C7.76809 2.29003 7.74965 2.31884 7.73044 2.34714C7.69456 2.39945 7.65918 2.45226 7.62633 2.50735C7.10502 3.38749 7.06004 4.5135 7.60965 5.46161L10.1548 9.85396L12.7 5.46161C13.2493 4.5135 13.2043 3.38749 12.6833 2.5076C12.6504 2.45226 12.6148 2.39945 12.5792 2.34714Z" fill="#7AB441"/>
            </svg>
            <span className="text-[16px] font-bold text-[#334155]">15 fontes</span>
          </button>
          <button 
            onClick={() => setIsRaioXOpen(true)}
            className="flex items-center gap-3 px-4 h-[40px] border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors w-fit shadow-sm bg-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M13.333 1.66699C14.7137 1.66699 15.833 2.78628 15.833 4.16699V5.83301C15.833 6.29324 15.4602 6.66699 15 6.66699C14.5398 6.66699 14.167 6.29325 14.167 5.83301V4.16699C14.167 3.70675 13.7932 3.33301 13.333 3.33301H9.16699V6.66699C9.16682 7.58732 8.42037 8.33301 7.5 8.33301H4.16699V15.833C4.16699 16.2932 4.53976 16.667 5 16.667H9.16699C9.62708 16.6672 10 17.0399 10 17.5C10 17.9601 9.62708 18.3328 9.16699 18.333H5C3.61929 18.333 2.5 17.2137 2.5 15.833V7.35742C2.5 6.69438 2.76358 6.05771 3.23242 5.58887L6.42285 2.39844C6.89166 1.92982 7.52756 1.66699 8.19043 1.66699H13.333ZM13.1152 14.4971C13.1842 14.2868 13.4818 14.2868 13.5508 14.4971L13.8428 15.3857C13.911 15.5932 14.0737 15.7561 14.2812 15.8242L15.1699 16.1152C15.3801 16.1842 15.3799 16.4816 15.1699 16.5508L14.2812 16.8428C14.0737 16.911 13.911 17.0737 13.8428 17.2812L13.5508 18.1699C13.4817 18.38 13.1842 18.3802 13.1152 18.1699L12.8242 17.2812C12.756 17.0736 12.5925 16.9109 12.3848 16.8428L11.4971 16.5508C11.2868 16.4818 11.2868 16.1842 11.4971 16.1152L12.3848 15.8242C12.5924 15.7561 12.756 15.5933 12.8242 15.3857L13.1152 14.4971ZM9.16699 13.333C9.62708 13.3332 10 13.7069 10 14.167C9.99982 14.627 9.62697 14.9998 9.16699 15H6.66699C6.20686 15 5.83318 14.6271 5.83301 14.167C5.83301 13.7068 6.20675 13.333 6.66699 13.333H9.16699ZM15.6152 8.99707C15.6842 8.78678 15.9818 8.78678 16.0508 8.99707L16.3428 9.88477C16.4109 10.0925 16.5735 10.256 16.7812 10.3242L17.6699 10.6152C17.8801 10.6843 17.8799 10.9816 17.6699 11.0508L16.7812 11.3428C16.5737 11.411 16.411 11.5737 16.3428 11.7812L16.0508 12.6699C15.9816 12.8799 15.6843 12.8801 15.6152 12.6699L15.3242 11.7812C15.256 11.5735 15.0925 11.4109 14.8848 11.3428L13.9971 11.0508C13.7868 10.9818 13.7868 10.6842 13.9971 10.6152L14.8848 10.3242C15.0925 10.256 15.256 10.0925 15.3242 9.88477L15.6152 8.99707ZM11.667 10C12.127 10.0002 12.4998 10.373 12.5 10.833C12.5 11.2931 12.1271 11.6668 11.667 11.667H6.66699C6.20675 11.667 5.83301 11.2932 5.83301 10.833C5.83318 10.3729 6.20686 10 6.66699 10H11.667ZM4.51172 6.66699H7.5V3.67871L4.51172 6.66699Z" fill="#2B3950"/>
            </svg>
            <span className="text-[16px] font-bold text-[#334155]">Raio-x dos casos</span>
          </button>
        </div>
          
          <div className="flex items-center gap-4 px-1">
            <button className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
              <Copy size={18} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
              <Download size={18} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
              <ThumbsUp size={18} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
              <ThumbsDown size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
