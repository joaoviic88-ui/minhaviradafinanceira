import type React from 'react';

interface SheetScreen {
  id: number;
  src: string;
  alt: string;
  width: number;
  height: number;
}

const SHEET_SCREENS: SheetScreen[] = [
  {
    id: 1,
    src: '/assets/aistudio/1_79fbda0d.jpeg',
    alt: 'Planilha Inteligente Livre de Dívidas: guia de início em 5 passos e legenda de cores',
    width: 1100,
    height: 761,
  },
  {
    id: 2,
    src: '/assets/aistudio/2_ed352118.jpeg',
    alt: 'Painel Financeiro com visão geral das dívidas, saldo devedor, progresso e gráficos',
    width: 1100,
    height: 792,
  },
  {
    id: 3,
    src: '/assets/aistudio/3_ce97e75e.jpeg',
    alt: 'Aba Minhas Dívidas para cadastrar até 25 dívidas com juros, pagamento mínimo e prioridade',
    width: 1100,
    height: 479,
  },
  {
    id: 4,
    src: '/assets/aistudio/4_da5f0645.jpeg',
    alt: 'Aba Estratégia de Quitação com configuração de método, orçamento mensal e ordem de pagamento',
    width: 1100,
    height: 501,
  },
  {
    id: 5,
    src: '/assets/aistudio/5_2988b90b.jpeg',
    alt: 'Aba Cronograma de Quitação mostrando evolução mês a mês do saldo e das parcelas',
    width: 1100,
    height: 429,
  },
  {
    id: 6,
    src: '/assets/aistudio/6_7bf3bf98.jpeg',
    alt: 'Cadastro detalhado de dívidas com atualização automática de saldo pago e prioridade',
    width: 1100,
    height: 573,
  },
  {
    id: 7,
    src: '/assets/aistudio/7_693398d2.jpeg',
    alt: 'Comparador de Estratégias lado a lado entre Bola de Neve e Avalanche',
    width: 1100,
    height: 818,
  },
];

const MarqueeGroup: React.FC<{ isDuplicate?: boolean }> = ({ isDuplicate = false }) => (
  <div
    aria-hidden={isDuplicate ? true : undefined}
    className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6"
  >
    {SHEET_SCREENS.map((screen) => (
      <div
        key={`${isDuplicate ? 'dup' : 'orig'}-${screen.id}`}
        className="shrink-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-[0_12px_30px_-14px_rgba(18,61,50,0.18)] sm:p-2"
      >
        <img
          src={screen.src}
          alt={isDuplicate ? '' : screen.alt}
          width={screen.width}
          height={screen.height}
          loading="eager"
          decoding="async"
          draggable={false}
          className="block h-[215px] w-auto max-w-none rounded-xl object-contain select-none min-[375px]:h-[235px] sm:h-[300px] lg:h-[340px]"
        />
      </div>
    ))}
  </div>
);

export const InsideSpreadsheetMarquee: React.FC = () => {
  return (
    <section
      aria-labelledby="veja-planilha-por-dentro-titulo"
      className="border-b border-slate-200/80 bg-[#F8FAFC] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
        <h2
          id="veja-planilha-por-dentro-titulo"
          className="font-display text-[24px] font-bold uppercase leading-[1.2] tracking-tight text-[#123D32] text-balance min-[390px]:text-[26px] sm:text-3xl"
        >
          VEJA A PLANILHA QUE VOCÊ VAI RECEBER NA PRÁTICA
        </h2>
      </div>

      <div className="mt-8 w-full overflow-hidden sm:mt-11">
        <div className="animate-marquee-scroll">
          <MarqueeGroup />
          <MarqueeGroup isDuplicate />
        </div>
      </div>
    </section>
  );
};
