import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Copy, ThumbsUp, ThumbsDown, Download, Check, Layers } from 'lucide-react';
import { SnippetItem } from '../SnippetList';

interface SimulatedResponseProps {
  onComplete?: () => void;
  setIsBuildOpen: (open: boolean) => void;
  setIsRaioXOpen: (open: boolean) => void;
  responseType?: string;
}

export function SimulatedResponse({ onComplete, setIsBuildOpen, setIsRaioXOpen, responseType = 'Resposta essencial' }: SimulatedResponseProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const getFullContent = () => {
    if (responseType === 'Resposta objetiva') {
      return 'Claro, aqui está uma análise simples e direta sobre dano moral por atraso de voo, focada no entendimento do Tribunal de Justiça de São Paulo (TJSP).';
    }
    if (responseType === 'Resposta completa') {
      return 'Com certeza. Apresento uma análise jurídica aprofundada e abrangente sobre a questão da responsabilidade civil das companhias aéreas por atraso de voo, com perspectiva integrada dos fundamentos legais, jurisprudência consolidada e estratégias de argumentação.';
    }
    return 'Com certeza. Apresento uma análise jurídica aprofundada sobre a questão do dano moral por atraso de voo, com foco na perspectiva do Tribunal de Justiça de São Paulo (TJSP), abordando os fundamentos, as tendências e os argumentos mais comuns.';
  };

  const fullContent = getFullContent();

  useEffect(() => {
    setDisplayedText('');
    let index = 0;
    let isMounted = true;

    const interval = setInterval(() => {
      if (!isMounted) return;
      
      if (index < fullContent.length) {
        setDisplayedText(fullContent.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
        if (onComplete) onComplete();
      }
    }, 10);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [fullContent]);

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
            {responseType === 'Resposta objetiva' ? (
              <>
                <h3 className="text-[18px] font-bold mb-4 text-slate-900">Análise Simplificada: Dano Moral por Atraso de Voo no TJSP</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Sim, o atraso de voo pode gerar o dever de a companhia aérea pagar uma indenização por danos morais. O TJSP costuma proteger o passageiro nessas situações, e a lógica é bastante clara.
                </p>

                <h3 className="text-[18px] font-bold mb-4 mt-8 text-slate-900">1. Por que a Companhia Aérea é Responsável?</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  A relação entre você e a companhia aérea é uma relação de consumo. Por isso, a principal lei que se aplica é o Código de Defesa do Consumidor (CDC).
                </p>
                <ul className="list-disc pl-5 mb-8 space-y-3 text-[15px]">
                  <li><span className="font-bold">Responsabilidade Objetiva:</span> A lei diz que a responsabilidade da empresa é "objetiva". Isso significa que a companhia é responsável pelos problemas no serviço que oferece, mesmo que não tenha tido culpa direta. Se o voo atrasou, o serviço falhou, e a empresa deve reparar os transtornos causados.</li>
                  <li><span className="font-bold">Desculpas que não funcionam:</span> Desculpas comuns como "manutenção não programada", "problemas com a tripulação" ou "readequação da malha aérea" geralmente não são aceitas pela Justiça. Entende-se que esses são problemas internos e riscos do negócio, que não podem ser repassados ao consumidor.</li>
                </ul>

                <h3 className="text-[18px] font-bold mb-4 mt-8 text-slate-900">2. Quando o Atraso Gera Dano Moral?</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Para a Justiça, o dano moral acontece quando o problema ultrapassa um "mero aborrecimento" e causa um estresse, angústia ou transtorno significativo. Os juízes do TJSP costumam analisar os seguintes pontos:
                </p>
                <ul className="list-disc pl-5 mb-8 space-y-3 text-[15px]">
                  <li><span className="font-bold">Tempo de Atraso:</span> Este é o fator mais importante. Atrasos longos, especialmente superiores a 4 horas, são quase sempre considerados dano moral.</li>
                  <li><span className="font-bold">Falta de Assistência:</span> Se a companhia não ofereceu ajuda, como alimentação, acesso à comunicação ou hospedagem em caso de pernoite, isso agrava a situação e fortalece o pedido de dano moral.</li>
                  <li><span className="font-bold">Perda de Conexão:</span> Se o atraso fez você perder o voo seguinte, a chance de conseguir a indenização é muito alta.</li>
                  <li><span className="font-bold">Perda de Compromissos Importantes:</span> Se você provar que perdeu um evento significativo (um casamento, uma reunião de trabalho, um funeral, diárias de hotel, etc.), o dano moral fica claramente caracterizado.</li>
                </ul>

                <h3 className="text-[18px] font-bold mb-4 mt-8 text-slate-900">3. Qual a Defesa da Companhia Aérea?</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  A única defesa que pode funcionar para a companhia aérea é provar que o atraso ocorreu por um motivo de "força maior" ou "caso fortuito". Isso seria um evento totalmente fora de seu controle, imprevisível e inevitável, como um desastre natural que fechou o aeroporto para todas as empresas.
                </p>

                <h3 className="text-[18px] font-bold mb-4 mt-8 text-slate-900">Conclusão</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Se o seu voo sofreu um atraso considerável (especialmente mais de 4 horas), a companhia não prestou a assistência devida ou você perdeu um compromisso importante por causa disso, a jurisprudência do TJSP indica que você tem um bom direito a receber uma indenização por danos morais.
                </p>
                <p className="text-[15px] leading-relaxed text-slate-800">
                  <span className="font-bold">Recomendação:</span> Guarde todas as provas possíveis: cartões de embarque (original e do novo voo), fotos dos painéis do aeroporto mostrando o atraso, e-mails, recibos de gastos com alimentação e transporte, e qualquer outra prova do compromisso que você perdeu.
                </p>
              </>
            ) : responseType === 'Resposta completa' ? (
              <>
                <h3 className="text-[18px] font-bold mb-4 text-slate-900">Análise Jurídica Aprofundada: A Responsabilidade Civil das Companhias Aéreas por Atraso de Voo na Perspectiva do TJSP</h3>
                <p className="mb-6 text-[15px] leading-relaxed text-slate-800">
                  O transporte aéreo, pilar da mobilidade na sociedade contemporânea, representa um campo fértil para complexas disputas jurídicas, especialmente quando a execução do contrato de transporte se mostra defeituosa. O atraso de voo, uma das falhas mais comuns, expõe a tensão entre a lógica empresarial das companhias aéreas e os direitos fundamentais do consumidor. O Tribunal de Justiça de São Paulo, como o maior tribunal do país em volume de processos, tem desenvolvido uma jurisprudência robusta e majoritariamente protetiva ao passageiro, cujos contornos merecem uma análise detalhada.
                </p>

                <h3 className="text-[16px] font-bold mb-4 mt-8 text-slate-900">I. Fundamentos Jurídicos da Responsabilidade Civil</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  A obrigação de indenizar não surge do vácuo, mas de um arcabouço normativo sólido que prioriza a proteção da parte vulnerável da relação contratual.
                </p>

                <h4 className="text-[15px] font-bold mb-3 text-slate-800">1.1. A Prevalência do Microssistema Consumerista</h4>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  O contrato de transporte aéreo é, inequivocamente, uma relação de consumo. Como tal, atrai a incidência do <a href="#" className="text-blue-600 underline hover:text-blue-800 bg-green-200 rounded px-1">Código de Defesa do Consumidor (Lei nº 8.078/90)</a>, que dialoga com o <a href="#" className="text-blue-600 underline hover:text-blue-800 bg-green-200 rounded px-1">Código Civil</a> e as regulações setoriais (como as da ANAC) para formar um microssistema de proteção. O pilar central dessa proteção é o artigo <span className="text-blue-600 bg-green-200 rounded px-1">14</span> do <a href="#" className="text-blue-600 underline hover:text-blue-800">CDC</a>, que consagra a responsabilidade objetiva pelo fato do serviço.
                </p>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Isso significa que a companhia aérea responde pela reparação dos danos causados aos consumidores por defeitos relativos à prestação dos serviços, independentemente da existência de culpa. O "defeito" no serviço de transporte aéreo se materializa quando ele não fornece a segurança e a eficiência que o consumidor dele pode esperar, sendo a pontualidade um dos seus atributos essenciais. Para que o dever de indenizar se configure, basta a comprovação da falha (o atraso), do dano (moral e/ou material) e do nexo de causalidade entre eles.
                </p>

                <h4 className="text-[15px] font-bold mb-3 text-slate-800">1.2. O Conflito Aparente de Normas: CDC vs. Convenções de Montreal e Varsóvia</h4>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Historicamente, a principal linha de defesa das companhias aéreas foi a invocação das Convenções de Varsóvia e Montreal, tratados internacionais que limitam a responsabilidade das transportadoras. Contudo, o Supremo Tribunal Federal (STF) pôs fim à controvérsia de forma definitiva.
                </p>
                <p className="mb-3 text-[15px] leading-relaxed text-slate-800">
                  No julgamento do <span className="text-blue-600 bg-green-200 rounded px-1">RE 636.331 (Tema 210)</span>, o STF decidiu que as convenções prevalecem sobre o <a href="#" className="text-blue-600 underline hover:text-blue-800">CDC</a>, mas exclusivamente para fins de limitação da indenização por danos materiais (como extravio de bagagem).
                </p>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Posteriormente, no RE 1.394.401 (Tema 1.240), a Corte Suprema foi ainda mais clara, fixando a tese de que "Não se aplicam as Convenções de Varsóvia e Montreal às hipóteses de danos extrapatrimoniais decorrentes de contrato de transporte aéreo internacional". A razão para a distinção é que a reparação por dano moral no Brasil tem assento constitucional (art. <span className="text-blue-600 bg-green-200 rounded px-1">5º</span>, V e X, da CF) e se rege pelo princípio da reparação integral, sendo incompatível com as tabelas e limites previstos nos tratados internacionais. Portanto, hoje, é pacífico que qualquer pleito de dano moral por atraso de voo é regido integralmente pelo <a href="#" className="text-blue-600 underline hover:text-blue-800">CDC</a> e pela legislação civil brasileira.
                </p>

                <h3 className="text-[16px] font-bold mb-4 mt-8 text-slate-900">II. Tendências Jurisprudenciais e Teses Contemporâneas no TJSP</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  O TJSP, ao aplicar esses fundamentos, tem delineado tendências claras, embora com espaço para nuances e debates.
                </p>

                <h4 className="text-[15px] font-bold mb-3 text-slate-800">2.1. A Modulação da Teoria do Dano Moral In Re Ipsa</h4>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  A tese do dano moral <span className="italic">in re ipsa</span> (presumido, que decorre da própria gravidade do ato ilícito) é frequentemente aplicada pelo TJSP. A premissa é que a aflição, o estresse e a angústia de ficar retido em um aeroporto, com a vida em suspenso, são consequências tão diretas e óbvias do atraso que dispensam prova do sofrimento.
                </p>
                <div className="bg-white border-l-2 border-slate-300 pl-4 p-0 mb-4">
                  <a href="#" className="inline m-0 text-blue-600 underline hover:text-blue-800 font-semibold text-[13px] bg-green-200 rounded px-1">TJ-SP — Apelação Cível 10165654620228260068 Barueri — Publicado em 06/02/2024</a>
                  <p className="m-0 mt-2 text-[13px] text-slate-700">"DANO MORAL. Ocorrência. Dano 'in re ipsa'. Indenização majorada para R$ 10.000,00 para cada autor (...), em atenção as circunstâncias do caso, ao caráter punitivo da medida, ao poderio econômico da companhia aérea e em obediência aos princípios da equidade, razoabilidade e proporcionalidade."</p>
                </div>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Contudo, essa presunção não é absoluta. Influenciado pela jurisprudência do Superior Tribunal de Justiça (STJ), o TJSP tem adotado uma abordagem mais factual, condicionando a presunção a certos fatores, principalmente o tempo de atraso:
                </p>
                <ul className="list-disc pl-5 mb-6 space-y-3 text-[15px]">
                  <li><span className="font-bold">Atrasos Superiores a 4 Horas:</span> A jurisprudência é quase unânime em considerar que atrasos dessa magnitude, especialmente em voos longos, com perda de conexão ou que resultam em pernoite não programado, geram dano moral presumido.</li>
                  <li><span className="font-bold">Atrasos Inferiores a 4 Horas:</span> Nesses casos, a tendência é afastar a presunção. O ônus da prova se inverte, e o passageiro precisa demonstrar que, apesar do atraso relativamente curto, sofreu um abalo excepcional que transcendeu o mero dissabor (ex: perdeu o início de um evento para o qual era palestrante).</li>
                </ul>

                <h4 className="text-[15px] font-bold mb-3 text-slate-800">2.2. A Consolidação da Tese do Desvio Produtivo do Consumidor</h4>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Uma das teses mais modernas e eficazes é a do "desvio produtivo" ou "perda do tempo útil". Desenvolvida pela doutrina, ela sustenta que o tempo é um recurso finito e valioso, protegido juridicamente. Quando o consumidor é forçado a desviar seu tempo produtivo (de trabalho, lazer, descanso) para resolver problemas criados exclusivamente pelo fornecedor, esse tempo "roubado" constitui um dano autônomo e indenizável. A situação do passageiro preso em um aeroporto, peregrinando entre guichês e passando horas em filas e telefonemas, é o exemplo paradigmático de desvio produtivo.
                </p>

                <h3 className="text-[16px] font-bold mb-4 mt-8 text-slate-900">III. A Batalha Argumentativa: Dialética entre Acusação e Defesa</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  O desfecho de uma ação de indenização por atraso de voo depende da força dos argumentos e das provas apresentadas por cada parte.
                </p>

                <h4 className="text-[15px] font-bold mb-3 text-slate-800">3.1. Argumentos Essenciais da Parte Autora (Passageiro)</h4>
                <ul className="list-disc pl-5 mb-6 space-y-4 text-[15px]">
                  <li><span className="font-bold">Falha na Prestação do Serviço (Art. <span className="text-blue-600 bg-green-200 rounded px-1">14</span>, <a href="#" className="text-blue-600 underline hover:text-blue-800">CDC</a>):</span> Ponto de partida. A prova se faz com a demonstração do contrato (bilhete aéreo) e da falha (cartão de embarque com horário original, painéis do aeroporto, notícias, etc.).</li>
                  <li><span className="font-bold">Omissão de Assistência Material (Violação da <span className="text-blue-600 bg-green-200 rounded px-1">Resolução 400/ANAC</span>):</span> A falha da companhia em prover comunicação (a partir de 1h de atraso), alimentação (a partir de 2h) e hospedagem/transporte (a partir de 4h, se necessário pernoite) é um poderoso argumento. Demonstra o descaso da empresa e agrava a falha inicial, justificando uma indenização maior.</li>
                  <li><span className="font-bold">Prova do Dano Concreto e da Perda de Oportunidades:</span> Essencial para maximizar o valor da indenização e para garantir o sucesso em casos de atrasos menores. Provas como convites de casamento, inscrições em congressos, e-mails de reuniões de negócios perdidas, reservas de hotéis e passeios não utilizados são fundamentais.</li>
                </ul>

                <h4 className="text-[15px] font-bold mb-3 text-slate-800">3.2. Principais Linhas de Defesa da Parte Ré (Companhia Aérea)</h4>
                <ul className="list-disc pl-5 mb-6 space-y-4 text-[15px]">
                  <li><span className="font-bold">Excludente de Responsabilidade por Fortuito Externo/Força Maior:</span> É a única defesa com real potencial de sucesso, embora de difícil comprovação. A companhia precisa provar que o atraso foi causado por um evento totalmente alheio à sua operação, imprevisível e inevitável. Exemplos clássicos são condições climáticas extremas que fecham o aeroporto para todas as companhias, ou uma determinação súbita da autoridade aeronáutica.</li>
                  <li><span className="font-bold">Fortuito Interno (Tese Consistentemente Rejeitada):</span> A defesa mais comum, e também a mais rechaçada pelo TJSP, é a alegação de fortuito interno. Problemas como "manutenção não programada", "necessidade de troca de tripulação", "tráfego aéreo intenso" ou "readequação da malha aérea" são considerados parte do risco do negócio (risco do empreendimento). A jurisprudência entende que o ônus desses riscos operacionais não pode ser transferido ao consumidor.
                  </li>
                </ul>
                <div className="bg-white border-l-2 border-slate-300 pl-4 p-0 mb-6">
                  <a href="#" className="inline m-0 text-blue-600 underline hover:text-blue-800 font-semibold text-[13px] bg-green-200 rounded px-1">TJ-SP — Apelação Cível 10131152820248260003 São Paulo — Publicado em 28/01/2025</a>
                  <p className="m-0 mt-2 text-[13px] text-slate-700">"O atraso do voo em razão de problemas técnicos e operacionais caracteriza fortuito interno, inerente à atividade de transporte aéreo, o que atrai a responsabilidade da companhia aérea pelos danos causados aos passageiros."</p>
                </div>
                <ul className="list-disc pl-5 mb-6 space-y-4 text-[15px]">
                  <li><span className="font-bold">Alegação de Mero Aborrecimento:</span> Focada em atrasos de curta duração, a defesa argumenta que a situação não passou de um dissabor cotidiano, incapaz de gerar lesão a direitos da personalidade.</li>
                </ul>

                <h3 className="text-[16px] font-bold mb-4 mt-8 text-slate-900">IV. Conclusão Estratégica</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  A análise da jurisprudência do TJSP revela um cenário favorável ao consumidor em casos de atraso de voo, desde que a ação seja bem fundamentada. A responsabilidade objetiva é a regra, e as defesas das companhias aéreas encontram barreiras sólidas na jurisprudência.
                </p>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Para o advogado do passageiro, a chave do sucesso reside na produção probatória meticulosa: documentar não apenas o atraso em si, mas a omissão na assistência, os compromissos perdidos e todo o tempo desperdiçado na tentativa de solucionar o problema. A articulação da tese do desvio produtivo pode agregar valor e robustez à petição inicial.
                </p>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Para o advogado da companhia aérea, a defesa exige um realismo estratégico. Insistir na tese do fortuito interno é, na maioria dos casos, infrutífero. O foco deve ser em casos onde é possível comprovar inequivocamente um fortuito externo ou, alternativamente, em demonstrar que a companhia foi exemplar na prestação de assistência, buscando a caracterização do evento como mero aborrecimento e, assim, afastar ou ao menos minimizar a condenação.
                </p>
                <p className="text-[15px] leading-relaxed text-slate-800">
                  Em suma, o tema do dano moral por atraso de voo é um microcosmo da evolução do direito do consumidor, onde a dignidade e o tempo do indivíduo são cada vez mais valorizados pelo Judiciário em face das falhas operacionais das grandes corporações.
                </p>
              </>
            ) : (
              <>
                <h3 className="text-[18px] font-bold mb-4 text-slate-900">Análise Jurídica: Dano Moral por Atraso de Voo no TJSP</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  A judicialização de casos envolvendo atraso de voo é um tema recorrente no TJSP, que tem consolidado seu entendimento com base em uma interpretação protetiva do consumidor, alinhada às diretrizes dos tribunais superiores.
                </p>

                <h3 className="text-[18px] font-bold mb-4 mt-8 text-slate-900">1. Fundamentos Legais</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  A base para a responsabilização das companhias aéreas reside principalmente na legislação consumerista e civil.
                </p>
                <ul className="list-disc pl-5 mb-8 space-y-3 text-[15px]">
                  <li><span className="font-bold">Código de Defesa do Consumidor (<a href="#" className="text-blue-600 underline hover:text-blue-800 bg-green-200 rounded px-1">CDC</a>):</span> O principal fundamento é o <span className="font-bold">artigo <span className="text-blue-600 bg-green-200 rounded px-1">14</span> do <a href="#" className="text-blue-600 underline hover:text-blue-800 bg-green-200 rounded px-1">CDC</a></span>, que estabelece a <span className="font-bold">responsabilidade objetiva</span> do fornecedor por falhas na prestação de serviços. No transporte aéreo, isso significa que a companhia responde pelos danos causados ao passageiro independentemente da comprovação de culpa. A simples ocorrência do atraso, o dano (transtorno, perda de compromisso, etc.) e o nexo causal entre eles são suficientes para gerar o dever de indenizar. <span className="inline-block ml-1 px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[12px]">1. TJ-SP</span> <span className="inline-block ml-1 px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[12px]">6. TJ-SP</span></li>
                  <li><span className="font-bold"><a href="#" className="text-blue-600 underline hover:text-blue-800 bg-green-200 rounded px-1">Código Civil</a> (<a href="#" className="text-blue-600 underline hover:text-blue-800 bg-green-200 rounded px-1">CC</a>):</span> O Código Civil complementa essa proteção, especialmente através do <span className="font-bold">artigo <span className="text-blue-600 bg-green-200 rounded px-1">737</span></span>, que prevé a responsabilidade do transportador desde o embarque até o desembarque, e do <span className="font-bold">artigo <span className="text-blue-600 bg-green-200 rounded px-1">927</span></span>, que trata da obrigação de reparar o dano causado por ato ilícito.</li>
                  <li><span className="font-bold">Conflito com Normas Internacionais (Tema 210 do STF):</span> Por muito tempo, as companhias aéreas invocavam as <span className="font-bold">Convenções de Varsóvia e Montreal</span> para limitar sua responsabilidade. Contudo, o Supremo Tribunal Federal (STF), ao julgar o <span className="font-bold">Tema 210 da Repercussão Geral</span> e, posteriormente, reafirmou sua jurisprudência, pacificou o entendimento de que tais convenções se aplicam <span className="font-bold">apenas a danos materiais</span>. Para os <span className="font-bold">danos morais</span>, prevalece a legislação interna, notadamente o <span className="font-bold">Código de Defesa do Consumidor</span>. <span className="inline-block ml-1 px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[12px]">10. STF</span></li>
                </ul>

                <h3 className="text-[18px] font-bold mb-4 mt-8 text-slate-900">2. Tendências Recentes da Jurisprudência do TJSP</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  A jurisprudência do TJSP reflete as direções dos tribunais superiores, mas com nuances importantes.
                </p>
                <ul className="list-disc pl-5 mb-8 space-y-4 text-[15px]">
                  <li><span className="font-bold">Flexibilização de Dano Moral In Re Ipsa (Pressumo):</span> Embora o TJSP ainda aplique com frequência a tese do dano moral <span className="italic">in re ipsa</span> — onde o dano é presumido pela própria ocorrência do fato (atraso significativo, perda de conexão, etc.) — há uma tendência de análise mais rigorosa. O tribunal busca examinar os fatos concretos de cada caso, considerando se houve efetivamente desconforto ou prejuízo.
                    <div className="mt-2 space-y-1">
                      <div className="bg-green-200 rounded inline-block mr-2">
                        <a href="#" className="text-blue-600 underline hover:text-blue-800 font-semibold text-[14px] px-1">TJ-SP — Apelação Civil 10165654620228260068 Barueri — Publicado em 06/02/2024</a>
                      </div>
                      <div className="text-[13px] mt-1">
                        <span className="font-bold">DANO MORAL.</span> Ocorrência. Dano "in re ipsa". <span className="inline-block ml-1 px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[11px]">2. TJ-SP</span>
                      </div>
                      <div className="bg-green-200 rounded inline-block mr-2 mt-1">
                        <a href="#" className="text-blue-600 underline hover:text-blue-800 font-semibold text-[14px] px-1">TJ-SP — Apelação Civil 10269347220223260001 São Paulo — Publicado em 13/12/2024</a>
                      </div>
                      <div className="text-[13px] mt-1">
                        Falha na prestação do serviço. Dano moral "in re ipsa". <span className="inline-block ml-1 px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[11px]">5. TJ-SP</span>
                      </div>
                    </div>
                  </li>
                  <li><span className="font-bold">Análise do Tempo de Atraso:</span> Atrasos de curta duração (geralmente abaixo de 4 horas), sem a comprovação de um desvio produtivo do consumidor (como a perda de um evento importante), têm sido cada vez mais considerados como mero aborrecimento, não passível de indenização. Atrasos superiores a 4 horas, por outro lado, costumam ser suficientes para a condenação, especialmente se houver falha na prestação de assistência material.</li>
                  <li><span className="font-bold">Valorização da Perda de Tempo Útil:</span> A tese da "perda do tempo útil" ou "desvio produtivo do consumidor" tem ganhado força. Argumenta-se que o tempo que o passageiro é forçado a despender em aeroportos, filas e telefonemas para resolver um problema causado pela companhia aérea é um bem jurídico valioso e sua perda deve ser indenizada.</li>
                </ul>

                <h3 className="text-[18px] font-bold mb-4 mt-8 text-slate-900">3. Principais Argumentos das Partes</h3>
                
                <h4 className="text-[16px] font-bold mb-4 mt-6 text-slate-800">Argumentos dos Passageiros (Acusação):</h4>
                <ol className="list-decimal pl-5 mb-8 space-y-4 text-[15px]">
                  <li><span className="font-bold">Falha na Prestação do Serviço (Art. 14 do CDC):</span> Argumento central de que o serviço de transporte não foi prestado de forma adequada, gerando o dever de indenizar.</li>
                  <li><span className="font-bold">Dano Moral In Re Ipsa:</span> Sustentação de que o estresse, a angústia e o desconforto de um atraso prolongado são presumidos e não necessitam de prova.</li>
                  <li><span className="font-bold">Falta de Assistência Material:</span> A violação da <span className="font-bold text-blue-600 bg-green-200 rounded px-1">Resolução nº 400 da ANAC</span>, que obriga a companhia a fornecer comunicação, alimentação e acomodação a depender do tempo de espera, é um forte argumento para agravar a conduta da empresa e justificar a indenização. <span className="inline-block ml-1 px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[12px]">8. TJ-SP</span></li>
                  <li><span className="font-bold">Perda de Compromissos:</span> A comprovação da perda de eventos importantes (reuniões de negócios, casamentos, funerais, diárias de hotel, etc.) é um fator decisivo para a caracterização do dano e para a fixação de um valor de indenização mais elevado.</li>
                </ol>

                <h4 className="text-[16px] font-bold mb-4 mt-6 text-slate-800">Argumentos das Companhias Aéreas (Defesa):</h4>
                <ol className="list-decimal pl-5 mb-8 space-y-4 text-[15px]">
                  <li><span className="font-bold">Fortuito Externo ou Força Maior:</span> Tentativa de enquadrar o motivo do atraso como um evento inevitável e imprevisível, que romperia o nexo causal e excluiria a responsabilidade (ex: condições meteorológicas severas e imprevistos, fechamento do aeroporto por determinação de autoridades).</li>
                  <li><span className="font-bold">Fortuito Interno (Argumento Rejeitado):</span> Alegações como "manutenção não programada", "problemas técnicos" ou "readequação da malha aérea" são consistentemente rejeitadas pelo TJSP, que as classifica como <span className="font-bold">fortuito interno</span>. Ou seja, são riscos inerentes à própria atividade empresarial e não excluem o dever de indenizar. <span className="inline-block ml-1 px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[12px]">2. TJ-SP</span> <span className="inline-block ml-1 px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[12px]">4. TJ-SP</span></li>
                  <li><span className="font-bold">Prestação de Assistência Material:</span> A companhia busca demonstrar que cumpriu as obrigações da <span className="font-bold text-blue-600 bg-green-200 rounded px-1">Resolução 400 da ANAC</span>, oferecendo vouchers de alimentação, transporte e hospedagem, para mitigar sua responsabilidade e afastar ou reduzir a indenização.</li>
                  <li><span className="font-bold">Mero Aborreimento:</span> Argumento de que o atraso foi de curta duração e não gerou transtornos que extrapolassem os dissabores cotidianos, não configurando, portanto, um dano moral.</li>
                </ol>

                <h3 className="text-[18px] font-bold mb-4 mt-8 text-slate-900">Síntese Estratégica</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Para o advogado que representa o passageiro, a estratégia mais eficaz é focar na <span className="font-bold">responsabilidade objetiva (CDC)</span>, documentar detalhadamente o <span className="font-bold">tempo de atraso</span>, a <span className="font-bold">falha na prestação de assistência material</span> e, crucialmente, comprovar qualquer <span className="font-bold">prejuízo concreto</span> decorrente da espera.
                </p>
                <p className="mb-4 text-[15px] leading-relaxed text-slate-800">
                  Para a defesa da companhia aérea, o maior desafio é provar a ocorrência de um <span className="font-bold">fortuito externo</span>, uma vez que as justificativas operacionais são, em regra, desconsideradas pela jurisprudência consolidada do TJSP.
                </p>
                <p className="text-[15px] leading-relaxed text-slate-800">
                  Lembre-se que, como advogado, é seu papel analisar as particularidades do caso para aplicar a tese mais adequada, sendo esta análise um panorama geral da situação no TJSP.
                </p>
              </>
            )}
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
