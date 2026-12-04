import type React from 'react';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

interface MockupItem {
  id: number;
  src: string;
  label: string;
  title: string;
  alt: string;
}

const PRODUCT_MOCKUPS: MockupItem[] = [
  {
    id: 1,
    src: '/assets/aistudio/Img1_0b607007.jfif',
    label: '01 · Início',
    title: 'Comece em 5 passos simples',
    alt: 'Mockup 1 da planilha por dentro: aba inicial com instruções em 5 passos e legenda de cores',
  },
  {
    id: 2,
    src: '/assets/aistudio/Img2_73c0c946.jfif',
    label: '02 · Painel',
    title: 'Painel financeiro com visão geral',
    alt: 'Mockup 2 da planilha por dentro: painel financeiro mostrando total de dívidas, saldo atual e evolução',
  },
  {
    id: 3,
    src: '/assets/aistudio/Img3_0ba5d432.jfif',
    label: '03 · Dívidas',
    title: 'Cadastro de até 20 dívidas',
    alt: 'Mockup 3 da planilha por dentro: aba Minhas Dívidas para cadastrar saldo, juros, parcela mínima e vencimento',
  },
  {
    id: 4,
    src: '/assets/aistudio/Img4_532e9ab3.jfif',
    label: '04 · Estratégia',
    title: 'Escolha entre Bola de Neve e Avalanche',
    alt: 'Mockup 4 da planilha por dentro: aba Estratégia de Quitação com configuração de método e ordem de pagamento',
  },
  {
    id: 5,
    src: '/assets/aistudio/Img5_798e6369.jfif',
    label: '05 · Cronograma',
    title: 'Cronograma completo mês a mês',
    alt: 'Mockup 5 da planilha por dentro: aba Cronograma de Quitação com resumo mês a mês e saldo projetado',
  },
];

export const ProductMockupGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const currentMockup = PRODUCT_MOCKUPS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PRODUCT_MOCKUPS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === PRODUCT_MOCKUPS.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === 0 ? PRODUCT_MOCKUPS.length - 1 : prev - 1));
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === PRODUCT_MOCKUPS.length - 1 ? 0 : prev + 1));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen]);

  return (
    <div className="mt-10 sm:mt-14">
      <div className="mx-auto max-w-2xl text-center">
        <h3 className="font-display text-[20px] font-bold leading-snug text-[#123D32] sm:text-2xl">
          Veja a planilha por dentro
        </h3>
      </div>

      {/* Visualizador principal com setas de navegação e clique para ampliar */}
      <div className="mx-auto mt-6 max-w-4xl">
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-[0_12px_32px_-16px_rgba(18,61,50,0.16)]">
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label={`Ampliar imagem: ${currentMockup.title}`}
              className="group block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
            >
              <img
                src={currentMockup.src}
                alt={currentMockup.alt}
                loading="lazy"
                decoding="async"
                className="h-auto max-h-[480px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#123D32]/90 px-3 py-1.5 text-[12px] font-semibold text-white shadow-sm backdrop-blur-xs sm:right-4 sm:bottom-4 sm:text-[13px]">
                <ZoomIn className="h-3.5 w-3.5 text-[#86EFAC]" aria-hidden="true" />
                <span>Clique para ampliar</span>
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Mockup anterior"
              className="absolute top-1/2 left-2.5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-[#123D32] shadow-md transition-colors hover:bg-[#123D32] hover:text-white sm:left-4 sm:h-11 sm:w-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo mockup"
              className="absolute top-1/2 right-2.5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-[#123D32] shadow-md transition-colors hover:bg-[#123D32] hover:text-white sm:right-4 sm:h-11 sm:w-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 sm:px-6 sm:py-3.5">
            <div className="min-w-0 text-left">
              <p className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[#16A34A] sm:text-xs">
                {currentMockup.label}
              </p>
              <p className="truncate font-display text-[15px] font-bold text-[#123D32] sm:text-base">
                {currentMockup.title}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Voltar para imagem anterior"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#123D32] transition-colors hover:border-[#123D32] hover:bg-[#123D32] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-[12px] font-semibold text-[#64748B] tabular-nums">
                {activeIndex + 1}/{PRODUCT_MOCKUPS.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Avançar para próxima imagem"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#123D32] transition-colors hover:border-[#123D32] hover:bg-[#123D32] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal ampliado (Lightbox) com setas para analisar os detalhes da planilha */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${currentMockup.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[#16A34A] sm:text-xs">
                  {currentMockup.label} · {activeIndex + 1} de {PRODUCT_MOCKUPS.length}
                </p>
                <p className="truncate font-display text-[15px] font-bold text-[#123D32] sm:text-lg">
                  {currentMockup.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Fechar visualização ampliada"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#123D32] transition-colors hover:bg-slate-200"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-[#0F172A] p-2 sm:p-4">
              <img
                src={currentMockup.src}
                alt={currentMockup.alt}
                className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Mockup anterior"
                className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#123D32] shadow-lg transition-colors hover:bg-[#16A34A] hover:text-white sm:left-4"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Próximo mockup"
                className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#123D32] shadow-lg transition-colors hover:bg-[#16A34A] hover:text-white sm:right-4"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
