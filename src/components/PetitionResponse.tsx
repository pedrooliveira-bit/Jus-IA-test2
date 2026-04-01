import React from 'react';
import { motion } from 'motion/react';
import { Copy, Download, ThumbsUp, ThumbsDown, Check, Scale } from 'lucide-react';
import { SnippetItem } from '../SnippetList';

const LawChip = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-blue-50 text-[#0088cc] border border-blue-100 rounded text-[13px] font-medium cursor-pointer hover:bg-blue-100 transition-colors mx-0.5">
    <Scale size={12} className="shrink-0" />
    {children}
  </span>
);

interface PetitionResponseProps {
  setIsBuildOpen: (open: boolean) => void;
  setIsRaioXOpen: (open: boolean) => void;
}

export function PetitionResponse({ setIsBuildOpen, setIsRaioXOpen }: PetitionResponseProps) {
  return (
    <div className="flex flex-col gap-4 w-full text-slate-800">
      <div className="text-[12px] font-semibold text-slate-400">Resposta</div>
      
      <div className="flex items-center gap-2 text-[13px] text-slate-600 mb-2">
        <div className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center">
          <Check size={10} className="text-slate-500" />
        </div>
        <span>Usou: busca jurídica no Jusbrasil</span>
      </div>
      
      <div className="flex flex-col gap-4 text-[14px] leading-relaxed text-slate-800">
        <p>Excelente! Recebi todas as informações.</p>
        <p>Preparei a versão final e completa da petição inicial, com todos os dados do caso do seu cliente devidamente inseridos e prontos para o protocolo.</p>
        <p>A petição está robusta e alinhada com o entendimento dos tribunais, o que aumenta significativamente as chances de êxito.</p>
        <p className="mb-2">Veja como ficou o documento final:</p>

        <div className="flex flex-col gap-5">
          <p className="font-bold uppercase">EXCELENTÍSSIMO(A) SENHOR(A) DOUTOR(A) JUIZ(A) DE DIREITO DO JUIZADO ESPECIAL CÍVEL DA COMARCA DE BELO HORIZONTE/MG</p>
          
          <p>
            <span className="font-bold uppercase">LUCAS HENRIQUE ALMEIDA PEREIRA</span>, brasileiro, solteiro, analista de sistemas, portador da Cédula de Identidade RG nº MG-16.482.921 e inscrito no CPF/MF sob o nº 384.219.560-82, residente e domiciliado na Rua Professor Moraes, 214, apto 302, Savassi, Belo Horizonte – MG, CEP 30150-370, por seu advogado que esta subscreve (procuração anexa), vem, respeitosamente, à presença de Vossa Excelência, propor a presente
          </p>

          <p className="font-bold text-lg uppercase">AÇÃO DE INDENIZAÇÃO POR DANOS MORAIS</p>

          <p>
            em face de <span className="font-bold uppercase">GOL LINHAS AÉREAS S.A.</span>, pessoa jurídica de direito privado, inscrita no CNPJ/MF sob o nº 07.575.651/0001-59, com sede na Praça Comandante Linneu Gomes, s/n, Aeroporto de Congonhas, São Paulo – SP, CEP 04626-020, pelos fatos e fundamentos a seguir expostos.
          </p>

          <p className="font-bold uppercase">I. DOS FATOS</p>
          <p>
            O Autor adquiriu passagem aérea da companhia Ré (reserva XZ7LQ9) para o trecho Belo Horizonte/CNF – Florianópolis/FLN, com conexão em São Paulo/CGH, para o dia 12 de setembro de 2024, conforme bilhetes eletrônicos anexos. O voo original, <span className="font-bold">G3 1432</span>, tinha partida prevista para as 18h40.
          </p>
          <p>
            O objetivo principal e inadiável da viagem era participar da comemoração dos 60 anos de seu pai, o Sr. Carlos Roberto Pereira, que ocorreria em Florianópolis – SC, com início às 20h00 do mesmo dia 12 de setembro. Com o horário original do voo, o Autor chegaria ao seu destino final às 21h10, a tempo de participar de grande parte da celebração.
          </p>
          <p>
            Ocorre que, ao chegar ao aeroporto, o Autor foi surpreendido com a notícia de que seu voo estava substancialmente atrasado. Em decorrência da falha operacional da Ré, o Autor foi reacomodado em um novo voo que partiu somente às <span className="font-bold">00h15 do dia 13/09/2024</span>, chegando em Florianópolis apenas às 02h15 da madrugada.
          </p>
          <p>
            O atraso total de <span className="font-bold">5 horas e 35 minutos</span> impossibilitou por completo a presença do Autor no evento, que já havia terminado quando de sua chegada. A assistência material prestada pela Ré foi ínfima e adequada, limitando-se a um voucher de alimentação no valor de R$ 25,00, sem qualquer auxílio para transporte, comunicação ou acomodação digna durante as longas horas de espera.
          </p>
          <p>
            A situação gerou no Autor um sentimento avassalador de frustração, impotência e tristeza, por ter sido privado de celebrar uma data tão importante e única junto de seu pai e familiares por culpa exclusiva da companhia aérea.
          </p>

          <p className="font-bold uppercase">II. DO DIREITO</p>
          <p className="font-bold">
            II.I. Da Aplicação do <LawChip>Código de Defesa do Consumidor</LawChip> e da Responsabilidade Objetiva
          </p>
          <p>
            A relação jurídica entre as partes é de consumo, sendo imperativa a aplicação do <LawChip>Código de Defesa do Consumidor</LawChip>. O contrato de transporte aéreo constitui uma obrigação de resultado, na qual a Ré se compromete a transportar o passageiro incólume e no horário previsto ao seu destino.
          </p>
          <p>
            A responsabilidade da Ré é objetiva, nos termos do <LawChip>art. 14</LawChip> do <LawChip>CDC</LawChip>, respondendo pela reparação dos danos causados por falhas na prestação do serviço, independentemente da existência de culpa, conforme preceituam os <LawChip>art. 186</LawChip> e <LawChip>art. 927</LawChip> do <LawChip>Código Civil</LawChip>. A falha é manifesta, pois o serviço foi prestado de forma defeituosa e em total desacordo com o contratado.
          </p>

          <p className="font-bold uppercase">II.II. Do Dano Moral In Re Ipsa e Sua Majoração Pela Perda de Evento Familiar</p>
          <p>
            O Superior Tribunal de Justiça já pacificou o entendimento de que o atraso de voo superior a 4 (quatro) horas gera dano moral presumido (in re ipsa), que decorre do próprio fato, dispensando a comprovação do abalo psicológico.
          </p>
          
          <div>
            <SnippetItem 
              snippet={{
                id: 1,
                title: "STJ — REsp: 1280372 SP 2011/0193563-5 — Publicado em 10/10/2014",
                meta: "Jurisprudência • Acórdão • publicado em 10/10/2014",
                ementa: "O dano moral decorrente de atraso de voo prescinde de prova e a responsabilidade de seu causador opera-se in re ipsa em virtude do desconforto, da aflição e dos transtornos suportados pelo passageiro."
              }} 
            />
          </div>

          <p>
            No presente caso, o dano é qualificado. A finalidade da viagem era a participação em um momento familiar singular. A impossibilidade de comparecer ao aniversário de 60 anos do próprio pai, em razão de falha da Ré, representa uma grave ofensa aos direitos da personalidade do Autor.
          </p>
          <p>
            A jurisprudência pátria é uníssona em reconhecer a majoração do dano moral em situações como esta:
          </p>

          <div>
            <SnippetItem 
              snippet={{
                id: 2,
                title: "TJ-RS — Apelação Cível: AC 50000050420188210144 CARLOS BARBOSA",
                meta: "Jurisprudência • Acórdão • publicado em 08/03/2022",
                ementa: "Inegáveis os transtornos vivenciados pelos autores, que tiveram a comemoração de aniversário planejada comprometida pelo atraso de 18 horas na chegada ao destino, devendo ser mantida a condenação ao pagamento de indenização por danos morais."
              }} 
            />
          </div>

          <p>
            Portanto, a conduta da Ré causou um dano que ultrapassa o mero dissabor, devendo ser exemplarmente condenada a repará-lo.
          </p>

          <p className="font-bold uppercase">III. DOS PEDIDOS</p>
          <p>Ante o exposto, requer a Vossa Excelência:</p>
          <p>a) A citação da Ré, no endereço indicado no preâmbulo, para, querendo, apresentar contestação, sob pena de revelia;</p>
          <p>b) A inversão do ônus da prova, nos termos do <LawChip>art. 6º, VIII</LawChip>, do <LawChip>CDC</LawChip>;</p>
          <p>c) A total procedência da presente ação para condenar a Ré ao pagamento de indenização por danos morais no valor de R$ 15.000,00 (quinze mil reais), considerando a gravidade da falha, o abalo sofrido pela perda do evento familiar e o caráter pedagógico-punitivo da medida;</p>
          <p>d) A condenação da Ré ao pagamento das custas processuais e honorários advocatícios, na base de 20% sobre o valor da condenação.</p>

          <p>
            Protesta provar o alegado por todos os meios de prova em direito admitidos, em especial pela juntada dos cartões de embarque (original e remarcado), e-mail da companhia, comprovante do voucher, convite da festa e fotos da comemoração.
          </p>

          <p>Dá-se à causa o valor de R$ 15.000,00 (quinze mil reais).</p>

          <p>Nestes termos,</p>
          <p>Pede deferimento.</p>

          <p>Belo Horizonte, 27 de março de 2026.</p>
          <p className="font-bold uppercase">[NOME DO ADVOGADO]</p>
          <p className="text-sm">OAB/[UF] nº [número da OAB]</p>
        </div>

        <p className="mt-8 mb-0">O documento está pronto. Caso precise de algum ajuste ou de uma nova peça processual, basta solicitar.</p>
      </div>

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
    </div>
  );
}
