import { useEffect, useRef, useState } from 'react';
import {
  Check,
  AlertCircle,
  ClipboardList,
  SlidersHorizontal,
  LineChart,
  ArrowRight,
  Lock,
  ListChecks,
  Wallet,
  CalendarClock,
  CalendarRange,
  CheckSquare,
  GitCompare,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_INFO,
  CHECKOUT_URL,
  HERO_MOCKUP_IMAGE,
} from './config/siteConfig';
import {
  handleCheckoutClick,
  initMetaPixel,
  isCheckoutPlaceholder,
  trackViewContent,
} from './utils/metaPixel';
import { Navbar } from './components/Navbar';
import { UrgencyBar } from './components/UrgencyBar';
import { ProductMockupGallery } from './components/ProductMockupGallery';
import { BonusCoverMockup } from './components/BonusCoverMockup';
import { GuaranteeSeal } from './components/GuaranteeSeal';
import { FaqSection } from './components/FaqSection';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { MobileStickyBar } from './components/MobileStickyBar';

const PROBLEM_CARDS = [
  {
    index: '01',
    title: 'Você não sabe exatamente quanto deve.',
    description:
      'As dívidas estão espalhadas entre cartões, empréstimos, financiamentos e outras contas.',
  },
  {
    index: '02',
    title: 'Não sabe qual dívida pagar primeiro.',
    description: 'Cada mês parece uma tentativa de apagar incêndios.',
  },
  {
    index: '03',
    title: 'Os juros dificultam seu planejamento.',
    description:
      'Mesmo pagando, você sente que o saldo não diminui como deveria.',
  },
  {
    index: '04',
    title: 'Não consegue enxergar o fim dessa situação.',
    description:
      'Sem um plano organizado, fica difícil acompanhar seu progresso.',
  },
];

const SOLUTION_FEATURES = [
  {
    icon: ListChecks,
    text: 'Organize até 20 dívidas em um só lugar.',
  },
  {
    icon: Wallet,
    text: 'Veja quanto ainda falta pagar.',
  },
  {
    icon: CalendarClock,
    text: 'Saiba quando conseguirá quitar suas dívidas.',
  },
  {
    icon: CalendarRange,
    text: 'Tenha um calendário com seus pagamentos.',
  },
  {
    icon: CheckSquare,
    text: 'Marque as contas que você já pagou.',
  },
  {
    icon: GitCompare,
    text: 'Compare as duas formas de quitar dívidas: Bola de Neve e Avalanche',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 'Passo 1',
    title: 'Cadastre suas dívidas',
    description:
      'Informe quanto deve, os juros e o valor mínimo de cada pagamento',
    icon: ClipboardList,
  },
  {
    step: 'Passo 2',
    title: 'Escolha como vai pagar',
    description:
      'Compare os métodos Bola de Neve e Avalanche e escolha o melhor para você',
    icon: SlidersHorizontal,
  },
  {
    step: 'Passo 3',
    title: 'Acompanhe a sua evolução',
    description:
      'Veja seu calendário de pagamentos, marque o que já pagou e acompanhe quanto falta para quitar suas dívidas',
    icon: LineChart,
  },
];

export default function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false);
  const [hasPassedHero, setHasPassedHero] = useState(false);
  const [isPrimaryCtaInView, setIsPrimaryCtaInView] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const offerRef = useRef<HTMLElement | null>(null);
  const finalCtaRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    initMetaPixel();
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    const offerEl = offerRef.current;
    const finalEl = finalCtaRef.current;
    if (typeof IntersectionObserver === 'undefined') return;

    const heroObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        setHasPassedHero(passed);
      },
      { threshold: 0.05 }
    );

    let offerVisible = false;
    let finalVisible = false;

    const ctaObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === offerEl) {
            offerVisible = entry.isIntersecting;
            if (entry.isIntersecting) {
              trackViewContent();
            }
          }
          if (entry.target === finalEl) {
            finalVisible = entry.isIntersecting;
          }
        }
        setIsPrimaryCtaInView(offerVisible || finalVisible);
      },
      { threshold: 0.1 }
    );

    if (heroEl) heroObserver.observe(heroEl);
    if (offerEl) ctaObserver.observe(offerEl);
    if (finalEl) ctaObserver.observe(finalEl);

    return () => {
      heroObserver.disconnect();
      ctaObserver.disconnect();
    };
  }, []);

  const handlePlaceholderNotice = () => {
    setShowCheckoutNotice(true);
  };

  const showStickyBar = hasPassedHero && !isPrimaryCtaInView && legalDoc === null;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F8FAFC] text-[#0F172A]">
      <UrgencyBar />
      <Navbar onPlaceholderNotice={handlePlaceholderNotice} />

      <main>
        {/* SEÇÃO 1 — HERO (PRIMEIRA DOBRA) */}
        <section ref={heroRef} className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-4xl px-5 pt-8 pb-11 text-center sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <h1 className="mx-auto max-w-3xl font-display text-[25px] font-bold uppercase leading-[1.18] tracking-tight text-[#123D32] text-balance min-[375px]:text-[28px] min-[414px]:text-[30px] sm:text-[36px] lg:text-[42px] lg:leading-[1.15]">
              CHEGA DE OLHAR PARA SUAS DÍVIDAS SEM SABER POR ONDE COMEÇAR.
            </h1>

            <div className="mt-6 sm:mt-8">
              <img
                src={HERO_MOCKUP_IMAGE}
                alt="Planilha Minha Virada Financeira aberta no notebook e celular exibindo dashboard de dívidas, evolução mensal e cronograma"
                referrerPolicy="no-referrer"
                className="mx-auto h-auto w-full max-w-[680px] rounded-2xl border border-slate-200/80 object-contain shadow-[0_18px_42px_-16px_rgba(18,61,50,0.18)]"
              />
            </div>

            <p className="mx-auto mt-6 max-w-2xl text-[15.5px] leading-[1.6] text-[#64748B] min-[375px]:text-[16px] sm:mt-8 sm:text-lg">
              Organize todas as suas dívidas em um só lugar, descubra quanto precisa pagar por
              mês e visualize um caminho para conquistar sua liberdade financeira.
            </p>

            <div className="mt-6 sm:mt-7">
              <a
                href={CHECKOUT_URL}
                target={isCheckoutPlaceholder() ? undefined : '_blank'}
                rel={isCheckoutPlaceholder() ? undefined : 'noopener noreferrer'}
                onClick={(e) =>
                  handleCheckoutClick(e, 'hero', handlePlaceholderNotice)
                }
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-6 py-4 text-center text-[15px] font-bold tracking-wide text-white shadow-sm transition-colors duration-150 hover:bg-[#15803D] min-[375px]:text-[16px] sm:w-auto sm:px-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123D32]"
              >
                <span>QUERO ORGANIZAR MINHAS DÍVIDAS</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-[#64748B] sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                  Acesso digital.
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                  Pagamento único.
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                  Utilize no Google Sheets.
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                  Comece no seu ritmo.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 2 — IDENTIFICAÇÃO COM O PROBLEMA */}
        <section className="py-12 sm:py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-[24px] font-bold leading-[1.22] tracking-tight text-[#123D32] text-balance min-[390px]:text-[26px] sm:text-3xl">
                Você sente que está pagando suas dívidas, mas nunca sai do lugar?
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
              {PROBLEM_CARDS.map((card) => (
                <div
                  key={card.index}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.06)] sm:gap-4 sm:p-6"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DC2626]/10 text-[#DC2626]">
                    <AlertCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[17px] font-bold leading-snug text-[#123D32] sm:text-[18px]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.58] text-[#64748B] sm:text-[15.5px]">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-slate-200 bg-white px-5 py-5 text-center shadow-[0_4px_16px_-8px_rgba(15,23,42,0.06)] sm:mt-10 sm:px-7 sm:py-6">
              <p className="text-[16px] font-semibold leading-[1.58] text-[#123D32] sm:text-lg">
                Você não precisa resolver tudo de uma vez. Precisa começar com clareza e um
                plano que consiga acompanhar.
              </p>
            </div>
          </div>
        </section>

        {/* SEÇÃO 3 — APRESENTAÇÃO DA SOLUÇÃO */}
        <section id="solucao" className="border-y border-slate-200/80 bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-[24px] font-bold leading-[1.22] tracking-tight text-[#123D32] text-balance min-[390px]:text-[26px] sm:text-3xl">
                Conheça a ferramenta que transforma suas dívidas em um plano de ação.
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-[1.6] text-[#64748B] min-[375px]:text-[16px] sm:mt-4 sm:text-lg">
                A <strong className="font-semibold text-[#123D32]">Planilha Minha Virada Financeira</strong>{' '}
                foi criada para organizar suas contas em um único lugar, acompanhar cada pagamento
                e planejar a quitação das suas dívidas com clareza.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {SOLUTION_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.text}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4.5 sm:p-5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#123D32] text-[#86EFAC]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </div>
                    <p className="text-[14.5px] font-medium leading-[1.5] text-[#0F172A] sm:text-[15px]">
                      {feature.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <ProductMockupGallery />
          </div>
        </section>

        {/* SEÇÃO 4 — COMO FUNCIONA */}
        <section id="como-funciona" className="py-12 sm:py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-[24px] font-bold leading-[1.22] tracking-tight text-[#123D32] text-balance min-[390px]:text-[26px] sm:text-3xl">
                Comece a organizar sua vida financeira em 3 passos.
              </h2>
            </div>

            <div className="relative mt-8 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-3 md:gap-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-slate-200 md:block"
              />

              {HOW_IT_WORKS_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="relative rounded-xl border border-slate-200 bg-white p-5 text-left shadow-[0_4px_16px_-8px_rgba(15,23,42,0.06)] sm:p-6 md:text-center"
                  >
                    <div className="flex items-center gap-3 md:flex-col md:gap-4">
                      <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#123D32] text-[#86EFAC] shadow-sm sm:h-12 sm:w-12">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[13px] font-semibold tracking-wider uppercase text-[#16A34A] sm:text-xs">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-display text-[18px] font-bold leading-snug text-[#123D32] sm:mt-4 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.58] text-[#64748B] sm:mt-2 sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SEÇÃO 6 — O QUE VOCÊ RECEBE */}
        <section id="o-que-recebe" className="border-t border-slate-200/80 bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-[24px] font-bold leading-[1.22] tracking-tight text-[#123D32] text-balance min-[390px]:text-[26px] sm:text-3xl">
                Tudo o que você precisa para começar sua virada financeira.
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-[1.6] text-[#64748B] min-[375px]:text-[16px] sm:mt-4 sm:text-lg">
                Levando a{' '}
                <strong className="font-semibold text-[#123D32]">
                  Planilha Minha Virada Financeira
                </strong>{' '}
                hoje, você ainda ganha estes dois bônus:
              </p>
            </div>

            {/* Dois Bônus */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 lg:grid-cols-2 lg:gap-8">
              <div className="flex flex-col items-center gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.06)] sm:flex-row sm:items-start sm:gap-6 sm:p-7">
                <BonusCoverMockup variant="desafio" />
                <div className="text-center sm:text-left">
                  <p className="font-mono text-[12.5px] font-semibold tracking-wider uppercase text-[#16A34A]">
                    BÔNUS 1
                  </p>
                  <h3 className="mt-2 font-display text-[19px] font-bold leading-snug text-[#123D32] sm:text-xl">
                    Desafio 7 Dias para Organizar sua Vida Financeira
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#64748B] sm:mt-3">
                    Um roteiro prático para começar a organizar suas finanças, identificar
                    despesas e estabelecer prioridades.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.06)] sm:flex-row sm:items-start sm:gap-6 sm:p-7">
                <BonusCoverMockup variant="negociacao" />
                <div className="text-center sm:text-left">
                  <p className="font-mono text-[12.5px] font-semibold tracking-wider uppercase text-[#16A34A]">
                    BÔNUS 2
                  </p>
                  <h3 className="mt-2 font-display text-[19px] font-bold leading-snug text-[#123D32] sm:text-xl">
                    Guia Prático para Negociar suas Dívidas
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#64748B] sm:mt-3">
                    Orientações para se preparar antes de negociar, entender propostas e avaliar
                    alternativas de pagamento.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 7 — OFERTA */}
        <section
          id="oferta"
          ref={offerRef}
          className="border-y border-slate-200/80 bg-[#123D32] py-12 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
            <div className="w-full rounded-2xl border border-[#86EFAC]/50 bg-white p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] min-[375px]:p-6 sm:p-10">
              {/* Headline */}
              <div className="text-center">
                <h2 className="mx-auto max-w-2xl font-display text-[24px] font-bold uppercase leading-[1.18] tracking-tight text-[#123D32] text-balance min-[390px]:text-[26px] sm:text-[32px]">
                  OFERTA ESPECIAL POR TEMPO LIMITADO
                </h2>
              </div>

              {/* Preço Promocional */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-5 py-7 text-center sm:mt-7 sm:px-8">
                <p className="text-[13px] font-bold tracking-wider uppercase text-[#123D32] sm:text-sm">
                  OFERTA ESPECIAL DE LANÇAMENTO
                </p>

                <p className="mt-2 text-[18px] font-semibold text-[#DC2626] line-through tabular-nums sm:text-xl">
                  R$ 59,90
                </p>

                <p className="mt-3 text-[13px] font-bold tracking-wider uppercase text-[#64748B]">
                  HOJE POR APENAS
                </p>

                <p className="mt-1 font-display text-[52px] font-extrabold leading-none tracking-tight text-[#16A34A] tabular-nums min-[390px]:text-[58px] sm:text-[68px]">
                  {BRAND_INFO.priceOffer}
                </p>

                <div className="mt-3">
                  <span className="inline-block rounded-lg bg-[#123D32] px-3.5 py-1.5 text-[12px] font-bold tracking-wider uppercase text-[#86EFAC] sm:text-xs">
                    MAIS DE 50% DE DESCONTO
                  </span>
                </div>

                <p className="mx-auto mt-4 max-w-md text-[14.5px] font-medium leading-relaxed text-[#0F172A]">
                  1 planilha + 2 bônus completos por{' '}
                  <strong className="font-bold text-[#123D32]">R$ 27,90</strong>, pagando uma
                  única vez.
                </p>
              </div>

              {/* Botão de Compra 3D com pulsação suave */}
              <div className="mt-7">
                <a
                  href={CHECKOUT_URL}
                  target={isCheckoutPlaceholder() ? undefined : '_blank'}
                  rel={isCheckoutPlaceholder() ? undefined : 'noopener noreferrer'}
                  onClick={(e) =>
                    handleCheckoutClick(e, 'oferta', handlePlaceholderNotice)
                  }
                  className="cta-gentle-pulse inline-flex min-h-[58px] w-full items-center justify-center gap-2 rounded-xl border-b-4 border-[#14532D] bg-[#16A34A] px-5 py-4 text-center text-[15.5px] font-bold tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] active:translate-y-[2px] active:border-b-2 min-[375px]:text-[16.5px] sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123D32]"
                >
                  <span>QUERO COMEÇAR MINHA VIRADA AGORA →</span>
                </a>
              </div>

              {/* 4 informações de garantia e segurança */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 text-[13px] font-semibold text-[#123D32] sm:grid-cols-4 sm:text-[13.5px]">
                <span className="inline-flex items-center justify-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                  <span>Pagamento único.</span>
                </span>
                <span className="inline-flex items-center justify-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                  <span>Acesso vitalício.</span>
                </span>
                <span className="inline-flex items-center justify-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                  <span>Produto 100% digital.</span>
                </span>
                <span className="inline-flex items-center justify-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                  <span>Garantia de 7 dias.</span>
                </span>
              </div>

              {showCheckoutNotice && isCheckoutPlaceholder() && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left text-[13px] leading-relaxed text-[#64748B]"
                >
                  Link de checkout em modo de preparação. Para ativar o redirecionamento real
                  deste botão e dos demais CTAs, substitua{' '}
                  <code className="font-mono font-semibold text-[#123D32]">CHECKOUT_URL</code>{' '}
                  em <code className="font-mono text-[#123D32]">src/config/siteConfig.ts</code>.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SEÇÃO 8 — GARANTIA */}
        <section className="bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 text-center sm:flex-row sm:gap-8 sm:p-10 sm:text-left">
              <GuaranteeSeal />
              <div>
                <h2 className="font-display text-[23px] font-bold leading-[1.22] tracking-tight text-[#123D32] min-[390px]:text-[26px] sm:text-3xl">
                  Sua compra é protegida por 7 dias. Experimente sem preocupações!
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-[#64748B] min-[375px]:text-[16px]">
                  Você tem 7 dias para conhecer a Minha Virada Financeira e descobrir como ela pode
                  ajudar a organizar suas dívidas, planejar seus pagamentos e acompanhar seu
                  progresso.
                </p>
                <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#64748B] min-[375px]:text-[16px]">
                  Se dentro desse prazo você perceber que a ferramenta não é para você, poderá
                  solicitar o reembolso conforme as condições da plataforma de pagamento.
                </p>
                <p className="mt-2.5 text-[15.5px] font-medium leading-[1.6] text-[#0F172A] min-[375px]:text-[16px]">
                  Você compra com tranquilidade e decide sem pressão.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#16A34A]/25 bg-[#F0FDF4] px-3.5 py-2 text-[14px] font-bold text-[#123D32]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                  <span>7 dias de garantia. Sua compra protegida!</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 9 — PERGUNTAS FREQUENTES */}
        <section id="faq" className="border-t border-slate-200/80 py-12 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-display text-[24px] font-bold leading-[1.22] tracking-tight text-[#123D32] min-[390px]:text-[26px] sm:text-3xl">
                Perguntas frequentes
              </h2>
              <p className="mt-2 text-[14.5px] text-[#64748B] sm:text-base">
                Tire suas dúvidas sobre a Planilha Minha Virada Financeira.
              </p>
            </div>

            <FaqSection />
          </div>
        </section>

        {/* SEÇÃO 10 — CTA FINAL */}
        <section
          ref={finalCtaRef}
          className="border-t border-slate-200/80 bg-white py-12 sm:py-20"
        >
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-[25px] font-bold leading-[1.2] tracking-tight text-[#123D32] text-balance min-[390px]:text-[28px] sm:text-4xl">
              Você não precisa continuar no escuro. Comece a enxergar o caminho para sair das
              dívidas.
            </h2>
            <p className="mx-auto mt-3.5 max-w-2xl text-[15.5px] leading-[1.6] text-[#64748B] min-[375px]:text-[16px] sm:mt-4 sm:text-lg">
              Organize suas contas, escolha sua estratégia e acompanhe sua evolução. Sua virada
              começa com o primeiro passo.
            </p>

            <div className="mt-7 sm:mt-8">
              <a
                href={CHECKOUT_URL}
                target={isCheckoutPlaceholder() ? undefined : '_blank'}
                rel={isCheckoutPlaceholder() ? undefined : 'noopener noreferrer'}
                onClick={(e) =>
                  handleCheckoutClick(e, 'cta_final', handlePlaceholderNotice)
                }
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-6 py-4 text-center text-[15.5px] font-bold tracking-wide text-white shadow-sm transition-colors duration-150 hover:bg-[#15803D] min-[375px]:text-[16px] sm:w-auto sm:px-8 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123D32]"
              >
                <span>QUERO MINHA PLANILHA AGORA</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="border-t border-slate-200 bg-[#123D32] text-white">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-24 sm:px-6 md:pb-10 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-white uppercase">
                MINHA VIRADA FINANCEIRA
              </p>
              <p className="mt-1 text-[15px] text-[#86EFAC] sm:text-sm">
                {BRAND_INFO.slogan}
              </p>
            </div>

            <nav
              aria-label="Links institucionais"
              className="flex flex-col items-start gap-1 text-[15px] text-slate-200 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2 sm:text-sm"
            >
              <button
                type="button"
                onClick={() => setLegalDoc('privacidade')}
                className="inline-flex min-h-[44px] items-center hover:text-white hover:underline underline-offset-4 transition-colors sm:min-h-0"
              >
                Política de Privacidade
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('termos')}
                className="inline-flex min-h-[44px] items-center hover:text-white hover:underline underline-offset-4 transition-colors sm:min-h-0"
              >
                Termos de Uso
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('contato')}
                className="inline-flex min-h-[44px] items-center hover:text-white hover:underline underline-offset-4 transition-colors sm:min-h-0"
              >
                Contato
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('reembolso')}
                className="inline-flex min-h-[44px] items-center hover:text-white hover:underline underline-offset-4 transition-colors sm:min-h-0"
              >
                Política de Reembolso
              </button>
            </nav>
          </div>

          <div className="mt-6 space-y-2 border-t border-white/15 pt-6 text-[13px] leading-relaxed text-slate-300 sm:mt-8 sm:text-xs">
            <p>
              As projeções exibidas pela planilha dependem das informações preenchidas, das
              taxas de juros e dos pagamentos efetivamente realizados.
            </p>
            <p>
              © {new Date().getFullYear()} {BRAND_INFO.brandName}. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      <MobileStickyBar
        visible={showStickyBar}
        onPlaceholderNotice={handlePlaceholderNotice}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
