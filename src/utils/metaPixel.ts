import type React from 'react';
import { CHECKOUT_URL, META_PIXEL_CONFIG } from '../config/siteConfig';

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
  }
}

let pixelInitialized = false;
let viewContentTracked = false;

export function isMetaPixelConfigured(): boolean {
  const id = META_PIXEL_CONFIG.pixelId.trim();
  return id.length > 0 && /^\d+$/.test(id);
}

/**
 * Inicializa o Meta Pixel dinamicamente apenas quando um Pixel ID válido estiver configurado.
 * Dispara automaticamente o evento PageView na inicialização.
 */
export function initMetaPixel(): void {
  if (typeof window === 'undefined' || pixelInitialized || !isMetaPixelConfigured()) {
    return;
  }

  const pixelId = META_PIXEL_CONFIG.pixelId.trim();

  if (!window.fbq) {
    const fbqStub = function (...args: unknown[]) {
      if (fbqStub.callMethod) {
        fbqStub.callMethod(...args);
      } else {
        fbqStub.queue?.push(args);
      }
    } as NonNullable<Window['fbq']>;

    fbqStub.queue = [];
    fbqStub.loaded = true;
    fbqStub.version = '2.0';
    fbqStub.push = fbqStub;
    window.fbq = fbqStub;
    if (!window._fbq) {
      window._fbq = fbqStub;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const firstScript = document.getElementsByTagName('script')[0];
    firstScript?.parentNode?.insertBefore(script, firstScript);
  }

  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
  pixelInitialized = true;
}

/**
 * Dispara o evento ViewContent quando o visitante visualiza a apresentação do produto/oferta.
 */
export function trackViewContent(): void {
  if (typeof window === 'undefined' || viewContentTracked || !isMetaPixelConfigured() || !window.fbq) {
    return;
  }
  window.fbq('track', 'ViewContent', {
    content_name: META_PIXEL_CONFIG.contentName,
    content_category: META_PIXEL_CONFIG.contentCategory,
    currency: META_PIXEL_CONFIG.currency,
    value: META_PIXEL_CONFIG.value,
  });
  viewContentTracked = true;
}

/**
 * Dispara o evento InitiateCheckout ao clicar nos botões de compra, quando o Pixel estiver configurado.
 */
export function trackInitiateCheckout(ctaLocation: string): void {
  if (typeof window === 'undefined' || !isMetaPixelConfigured() || !window.fbq) {
    return;
  }
  window.fbq('track', 'InitiateCheckout', {
    content_name: META_PIXEL_CONFIG.contentName,
    content_category: META_PIXEL_CONFIG.contentCategory,
    currency: META_PIXEL_CONFIG.currency,
    value: META_PIXEL_CONFIG.value,
    cta_location: ctaLocation,
  });
}

/**
 * Estrutura preparada para o evento Purchase.
 * IMPORTANTE: NÃO chamar na abertura desta página nem no clique dos botões de compra.
 * Este método deve ser utilizado exclusivamente na página de confirmação de pagamento
 * ou via integração server-side (Conversions API) do checkout após aprovação real.
 */
export function trackPurchaseConfirmation(transactionId: string): void {
  if (typeof window === 'undefined' || !isMetaPixelConfigured() || !window.fbq) {
    return;
  }
  window.fbq('track', 'Purchase', {
    content_name: META_PIXEL_CONFIG.contentName,
    currency: META_PIXEL_CONFIG.currency,
    value: META_PIXEL_CONFIG.value,
    transaction_id: transactionId,
  });
}

export function isCheckoutPlaceholder(): boolean {
  return CHECKOUT_URL.startsWith('#');
}

/**
 * Handler centralizado para todos os botões de compra da página.
 */
export function handleCheckoutClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  ctaLocation: string,
  onPlaceholderNotice?: () => void
): void {
  trackInitiateCheckout(ctaLocation);

  if (isCheckoutPlaceholder()) {
    event.preventDefault();
    if (ctaLocation === 'oferta' || ctaLocation === 'cta_final') {
      onPlaceholderNotice?.();
    } else {
      const offerEl = document.getElementById('oferta');
      if (offerEl) {
        offerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      onPlaceholderNotice?.();
    }
  }
}
