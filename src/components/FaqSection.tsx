import type React from 'react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Preciso entender de planilhas para utilizar?',
    answer:
      'Não. A ferramenta foi pensada para ser prática e organizada. Você só precisa preencher as informações solicitadas e acompanhar os resultados.',
  },
  {
    question: 'A planilha funciona no celular?',
    answer:
      'Pode ser acessada pelo Google Sheets em dispositivos compatíveis. Para preencher e visualizar todas as informações com mais conforto, recomendamos o uso de computador.',
  },
  {
    question: 'Quantas dívidas posso cadastrar?',
    answer: 'A planilha permite cadastrar até 20 dívidas.',
  },
  {
    question: 'Posso utilizar para cartão de crédito, empréstimos e financiamentos?',
    answer:
      'Sim. Você pode organizar diferentes tipos de dívidas, desde que tenha as informações necessárias para preencher os campos da planilha.',
  },
  {
    question: 'Qual é a diferença entre Bola de Neve e Avalanche?',
    answer:
      'Bola de Neve prioriza as menores dívidas. Avalanche prioriza as dívidas com maiores taxas de juros.',
  },
  {
    question: 'Preciso pagar mensalidade?',
    answer:
      'Não. O pagamento é único, sem mensalidade para adquirir o produto.',
  },
  {
    question: 'Quando receberei o acesso?',
    answer:
      'Após a confirmação do pagamento, você receberá as instruções de acesso conforme o fluxo da plataforma de pagamento.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="mx-auto mt-8 max-w-3xl space-y-3 sm:mt-10 sm:space-y-0 sm:divide-y sm:divide-slate-200 sm:rounded-xl sm:border sm:border-slate-200 sm:bg-white">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div
            key={item.question}
            className="rounded-xl border border-slate-200 bg-white px-4.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-7"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-[15.5px] font-semibold leading-snug text-[#0F172A] transition-colors hover:text-[#123D32] sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#16A34A]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-4.5 pr-2 text-[15px] leading-relaxed text-[#64748B] sm:pb-5 sm:pr-8 sm:text-base"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
};
