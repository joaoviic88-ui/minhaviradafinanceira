/**
 * Configurações centralizadas da página de vendas — Minha Virada Financeira
 */

/**
 * URL centralizada de checkout.
 * Substitua pelo link real do seu checkout (ex.: Hotmart, Kiwify, Eduzz, Stripe).
 * Todos os botões de compra da página direcionam para esta variável.
 */
export const CHECKOUT_URL = 'https://pay.cakto.com.br/zjs9cpk_1399388';

export const HERO_MOCKUP_IMAGE =
  '/assets/aistudio/Minha_Virada_Financeira__Dashboard_de_D_vidas_557ddc64.png';

/**
 * Configuração do Meta Pixel.
 * Insira seu Pixel ID numérico (ex.: '123456789012345') quando for publicar.
 * Enquanto estiver vazio, nenhum script externo será carregado.
 */
export const META_PIXEL_CONFIG = {
  pixelId: '',
  contentName: 'Planilha Minha Virada Financeira',
  contentCategory: 'Ferramenta Digital',
  currency: 'BRL',
  value: 27.9,
} as const;

/**
 * Espaços preparados para capturas de tela reais da planilha.
 * Para exibir uma imagem real em qualquer aba, preencha `imageUrl` com o caminho da imagem
 * (ex.: '/screenshots/dashboard.png'). Enquanto `imageUrl` for `null`, a página exibe
 * a visualização fiel da interface do Google Sheets correspondente àquela aba.
 */
export type ScreenshotKey = 'dashboard' | 'cadastro' | 'comparacao' | 'cronograma';

export interface ScreenshotSlotConfig {
  id: ScreenshotKey;
  tabName: string;
  title: string;
  caption: string;
  imageUrl: string | null;
  alt: string;
}

export const SPREADSHEET_SCREENSHOTS: Record<ScreenshotKey, ScreenshotSlotConfig> = {
  dashboard: {
    id: 'dashboard',
    tabName: 'Dashboard',
    title: 'Dashboard com visão geral',
    caption:
      'Acompanhe em um painel central o saldo devedor total, percentual amortizado, total pago no mês, pagamentos extras e projeção de quitação.',
    imageUrl: null,
    alt: 'Dashboard financeiro da Planilha Minha Virada Financeira no Google Sheets',
  },
  cadastro: {
    id: 'cadastro',
    tabName: 'Dívidas (até 20)',
    title: 'Cadastro de até 20 dívidas',
    caption:
      'Organize cartões de crédito, empréstimos, cheque especial, financiamentos e carnês com valor devido, taxa de juros e pagamento mínimo.',
    imageUrl: null,
    alt: 'Aba de cadastro de até 20 dívidas na Planilha Minha Virada Financeira',
  },
  comparacao: {
    id: 'comparacao',
    tabName: 'Estratégias',
    title: 'Comparação Bola de Neve vs Avalanche',
    caption:
      'Visualize como cada prioridade altera a ordem das dívidas, o ritmo das quitações e o impacto estimado dos juros no seu planejamento.',
    imageUrl: null,
    alt: 'Comparação entre os métodos Bola de Neve e Avalanche na planilha',
  },
  cronograma: {
    id: 'cronograma',
    tabName: 'Cronograma & Extras',
    title: 'Cronograma mensal e pagamentos extras',
    caption:
      'Registre os pagamentos realizados, controle aportes extras quando puder acelerar e acompanhe a redução mês a mês do saldo devedor.',
    imageUrl: null,
    alt: 'Cronograma mensal de pagamentos e controle de pagamentos extras na planilha',
  },
};

export const BRAND_INFO = {
  brandName: 'Minha Virada Financeira',
  productName: 'Planilha Minha Virada Financeira',
  slogan: 'Seu dinheiro. Seu plano. Sua virada.',
  contactEmail: 'contato@minhaviradafinanceira.com.br',
  priceOffer: 'R$ 27,90',
} as const;
