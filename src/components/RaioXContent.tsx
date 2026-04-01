import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageSquareText, Info } from 'lucide-react';

export function RaioXContent() {
  const [activeTab, setActiveTab] = useState('Fatos e teses');
  const [currentItemIndex, setCurrentItemIndex] = useState(0);

  const items = [
    {
      title: "Superior Tribunal de Justiça STJ - AGRAVO INTERNO NO AGRAVO EM RECURSO ESPECIAL: AgInt no AREsp XXXXX SP XXXX/XXXXXX-0",
      degree: "2º grau"
    },
    {
      title: "Tribunal de Justiça de Goiás TJ-GO: 5675033-70.2019.8.09.0129",
      degree: "2º grau"
    }
  ];

  const currentItem = items[currentItemIndex];

  const handlePrev = () => {
    setCurrentItemIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
  };

  const handleNext = () => {
    setCurrentItemIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
  };

  const tabs = ['Fatos e teses', 'Segurança e estratégia', 'Pedidos'];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header Info */}
      <div className="px-6 py-4 border-b border-slate-100">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[12px] text-slate-400 uppercase font-medium tracking-wider">{currentItem.degree}</span>
          <div className="flex items-center gap-2">
            <button 
              onClick={handlePrev}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              onClick={handleNext}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <h3 className="text-[16px] font-bold text-slate-900 truncate pr-16" title={currentItem.title}>
          {currentItem.title}
        </h3>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 flex gap-2 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 h-9 rounded-full text-[14px] font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab
                ? 'bg-[#1E293B] text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-4 custom-scrollbar">
        {activeTab === 'Fatos e teses' && (
          <div className="flex flex-col gap-8">
            {/* Resumo */}
            <section>
              <h4 className="text-[18px] font-bold text-slate-900 mb-3">Resumo</h4>
              <p className="text-[15px] leading-relaxed text-slate-700">
                A ausência de comprovação da dívida, somada à negativação indevida, levou o tribunal a aplicar responsabilidade objetiva e reconhecer dano moral presumido.
              </p>
            </section>

            {/* Fatos determinantes */}
            <section>
              <h4 className="text-[16px] font-bold text-slate-900 mb-3">Fatos determinantes</h4>
              <ul className="list-disc pl-5 space-y-2 text-[15px] text-slate-700">
                <li>Consumidor teve nome negativado por dívida já quitada</li>
                <li>Instituição financeira não comprovou a origem da cobrança</li>
                <li>Ausência de notificação prévia antes da negativação</li>
              </ul>
            </section>

            {/* Teses aplicadas */}
            <section>
              <h4 className="text-[16px] font-bold text-slate-900 mb-3">Teses aplicadas</h4>
              <ul className="list-disc pl-5 space-y-2 text-[15px] text-slate-700">
                <li>Responsabilidade objetiva do fornecedor</li>
                <li>Dano moral presumido (in re ipsa) em negativação indevida</li>
              </ul>
            </section>

            <div className="h-px bg-slate-100 my-2" />

            {/* Trechos-chave */}
            <section className="flex flex-col gap-8">
              <h4 className="text-[18px] font-bold text-slate-900">Trechos-chave</h4>
              
              {/* Trecho 1 */}
              <div className="flex flex-col gap-3">
                <h5 className="text-[16px] font-bold text-slate-900">Ausência de comprovação da dívida</h5>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-[14px]">
                    <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 font-bold rounded">STJ — AgInt no REsp 1369260</span>
                    <span className="text-slate-400">—</span>
                    <span className="font-bold text-slate-900">Publicado em 26/06/2017</span>
                  </div>
                  <p className="text-[14px] leading-relaxed text-slate-700">
                    <span className="font-bold">Inteiro teor:</span> “Incumbe ao fornecedor comprovar a existência da relação jurídica que deu origem à cobrança, ônus do qual não se desincumbiu.”
                  </p>
                </div>
              </div>

              {/* Trecho 2 */}
              <div className="flex flex-col gap-3">
                <h5 className="text-[16px] font-bold text-slate-900">Negativação indevida</h5>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-[14px]">
                    <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 font-bold rounded">STJ — AgInt no REsp 1369260</span>
                    <span className="text-slate-400">—</span>
                    <span className="font-bold text-slate-900">Publicado em 26/06/2017</span>
                  </div>
                  <p className="text-[14px] leading-relaxed text-slate-700">
                    <span className="font-bold">Inteiro teor:</span> “A inscrição do nome do consumidor em cadastro restritivo, quando inexistente ou inexigível o débito, configura ato ilícito.”
                  </p>
                </div>
              </div>

              {/* Trecho 3 */}
              <div className="flex flex-col gap-3">
                <h5 className="text-[16px] font-bold text-slate-900">Dano moral presumido</h5>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-[14px]">
                    <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 font-bold rounded">STJ — AgInt no REsp 1369260</span>
                    <span className="text-slate-400">—</span>
                    <span className="font-bold text-slate-900">Publicado em 26/06/2017</span>
                  </div>
                  <p className="text-[14px] leading-relaxed text-slate-700">
                    <span className="font-bold">Inteiro teor:</span> “O dano moral, na hipótese de negativação indevida, prescinde de prova, sendo presumido (in re ipsa).”
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}
        {activeTab === 'Segurança e estratégia' && (
          <div className="flex flex-col gap-8">
            {/* Situação recursal */}
            <section>
              <h4 className="text-[18px] font-bold text-slate-900 mb-3">Situação recursal</h4>
              <div className="mb-3">
                <span className="px-3 py-1 bg-[#FEF9C3] text-[#713F12] text-[13px] font-medium rounded-full">
                  Parcialmente reformada
                </span>
              </div>
              <p className="text-[15px] leading-relaxed text-slate-700">
                O resultado desta decisão foi parcialmente reformado posteriormente, conforme <a href="#" className="text-blue-600 underline">decisão</a>.
              </p>
            </section>

            <div className="h-px bg-slate-100 my-2" />

            {/* Entendimento do tribunal */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <h4 className="text-[18px] font-bold text-slate-900">Entendimento do tribunal</h4>
                <Info size={16} className="text-slate-400" />
              </div>
              <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F0FDF4] text-[#166534] text-[13px] font-medium rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#166534]" />
                  Predominante
                </span>
              </div>
              <p className="text-[15px] leading-relaxed text-slate-700">
                Em casos de <span className="font-bold text-slate-900">dano moral por negativação indevida</span>, este tribunal tende a reconhecer o direito à indenização, mas o resultado pode variar conforme as circunstâncias do caso.
              </p>
            </section>

            <div className="h-px bg-slate-100 my-2" />

            {/* Como este magistrado decide */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <h4 className="text-[18px] font-bold text-slate-900">Como este magistrado decide</h4>
                <Info size={16} className="text-slate-400" />
              </div>
              <p className="text-[15px] text-slate-900 mb-3">
                <span className="font-bold text-slate-900">Relator</span> · Des.(a) Nelson Missias de Morais
              </p>
              <p className="text-[15px] leading-relaxed text-slate-700">
                A negativação indevida do nome do consumidor, sem comprovação da existência da dívida e sem notificação prévia, configura ato ilícito do fornecedor. Nesses casos, aplica-se a responsabilidade objetiva, sendo o dano moral presumido (in re ipsa), dispensando prova de prejuízo concreto.
              </p>
            </section>
          </div>
        )}
        {activeTab === 'Pedidos' && (
          <div className="flex flex-col gap-8">
            {/* Resultado do julgamento */}
            <section>
              <h4 className="text-[18px] font-bold text-slate-900 mb-3">Resultado do julgamento</h4>
              <p className="text-[15px] leading-relaxed text-slate-700">
                O Tribunal reconheceu a falha na prestação do serviço e classificou o evento como fortuito interno, inerente ao risco da atividade. O dano moral foi considerado in re ipsa, presumido pela situação de desgaste e desrespeito ao consumidor. O valor foi fixado em atenção aos princípios da razoabilidade e proporcionalidade.
              </p>
            </section>

            <div className="h-px bg-slate-100 my-2" />

            {/* Pedidos (8) */}
            <section className="flex flex-col gap-8">
              <h4 className="text-[18px] font-bold text-slate-900">Pedidos (8)</h4>

              {/* Pedido 1 */}
              <div className="flex flex-col gap-3">
                <h5 className="text-[16px] font-bold text-slate-900">Indenização por danos materiais</h5>
                <div className="flex items-center gap-2 text-[14px]">
                  <span className="text-slate-600 font-medium">Parte autora</span>
                  <span className="text-slate-300">•</span>
                  <span className="px-2 py-0.5 bg-[#F0FDF4] text-[#166534] text-[12px] font-medium rounded-full">Acolhido</span>
                </div>
                <p className="text-[15px] leading-relaxed text-slate-700">
                  O juízo reconheceu as despesas comprovadas com alimentação e transporte, condenando a ré ao pagamento integral de R$ 2.350,00.
                </p>
                <div className="flex flex-col gap-2">
                  <h6 className="text-[14px] font-bold text-slate-900">Razões de decidir</h6>
                  <p className="text-[14px] leading-relaxed text-slate-700">
                    As despesas apresentadas foram comprovadas documentalmente e possuem relação direta com o fato discutido no processo.
                  </p>
                  <div className="pl-4 border-l-2 border-slate-200 py-1">
                    <p className="text-[14px] leading-relaxed text-slate-600 italic">
                      <span className="font-bold not-italic text-slate-700">Fundamento:</span> O juízo reconheceu as despesas comprovadas com alimentação e transporte, condenando a ré ao pagamento integral de R$ 2.350,00.
                    </p>
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-100 my-2" />

              {/* Pedido 2 */}
              <div className="flex flex-col gap-3">
                <h5 className="text-[16px] font-bold text-slate-900">Dano moral no valor de R$ 50.000,00</h5>
                <div className="flex items-center gap-2 text-[14px]">
                  <span className="text-slate-600 font-medium">Parte autora</span>
                  <span className="text-slate-300">•</span>
                  <span className="px-2 py-0.5 bg-[#FEF9C3] text-[#713F12] text-[12px] font-medium rounded-full">Parcialmente acolhido</span>
                </div>
                <p className="text-[15px] leading-relaxed text-slate-700">
                  O autor requereu indenização por prejuízos materiais decorrentes do evento, porém parte dos valores pleiteados não foi devidamente comprovada.
                </p>
                <div className="flex flex-col gap-2">
                  <h6 className="text-[14px] font-bold text-slate-900">Razões de decidir</h6>
                  <p className="text-[14px] leading-relaxed text-slate-700">
                    Apenas parte das despesas apresentadas possui comprovação suficiente para justificar a reparação integral.
                  </p>
                  <div className="pl-4 border-l-2 border-slate-200 py-1">
                    <p className="text-[14px] leading-relaxed text-slate-600 italic">
                      <span className="font-bold not-italic text-slate-700">Fundamento:</span> O juízo reconheceu parcialmente as despesas comprovadas, limitando a indenização aos valores efetivamente demonstrados nos autos.
                    </p>
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-100 my-2" />

              {/* Pedido 3 */}
              <div className="flex flex-col gap-3">
                <h5 className="text-[16px] font-bold text-slate-900">Devolução em dobro dos valores cobrados</h5>
                <div className="flex items-center gap-2 text-[14px]">
                  <span className="text-slate-600 font-medium">Parte autora</span>
                  <span className="text-slate-300">•</span>
                  <span className="px-2 py-0.5 bg-[#FEF2F2] text-[#991B1B] text-[12px] font-medium rounded-full">Rejeitado</span>
                </div>
                <p className="text-[15px] leading-relaxed text-slate-700">
                  O autor requereu a restituição em dobro dos valores cobrados, alegando cobrança indevida.
                </p>
                <div className="flex flex-col gap-2">
                  <h6 className="text-[14px] font-bold text-slate-900">Razões de decidir</h6>
                  <p className="text-[14px] leading-relaxed text-slate-700">
                    A devolução em dobro exige comprovação de má-fé do fornecedor na cobrança realizada.
                  </p>
                  <div className="pl-4 border-l-2 border-slate-200 py-1">
                    <p className="text-[14px] leading-relaxed text-slate-600 italic">
                      <span className="font-bold not-italic text-slate-700">Fundamento:</span> O pedido foi rejeitado por ausência de comprovação de má-fé da ré, determinando apenas restituição simples.
                    </p>
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-100 my-2" />

              {/* Pedido 4 */}
              <div className="flex flex-col gap-3">
                <h5 className="text-[16px] font-bold text-slate-900">Limitação dos honorários advocatícios</h5>
                <div className="flex items-center gap-2 text-[14px]">
                  <span className="text-slate-600 font-medium">Parte ré</span>
                  <span className="text-slate-300">•</span>
                  <span className="px-2 py-0.5 bg-[#F0FDF4] text-[#166534] text-[12px] font-medium rounded-full">Acolhido</span>
                </div>
                <p className="text-[15px] leading-relaxed text-slate-700">
                  A parte ré requereu a fixação dos honorários advocatícios no percentual mínimo previsto em lei.
                </p>
                <div className="flex flex-col gap-2">
                  <h6 className="text-[14px] font-bold text-slate-900">Razões de decidir</h6>
                  <p className="text-[14px] leading-relaxed text-slate-700">
                    A fixação dos honorários deve observar os parâmetros estabelecidos pelo Código de Processo Civil.
                  </p>
                  <div className="pl-4 border-l-2 border-slate-200 py-1">
                    <p className="text-[14px] leading-relaxed text-slate-600 italic">
                      <span className="font-bold not-italic text-slate-700">Fundamento:</span> O juízo fixou os honorários no percentual mínimo legal, conforme requerido pela ré.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
