import type React from 'react';
import { CHECKOUT_URL } from '../config/siteConfig';
import { handleCheckoutClick, isCheckoutPlaceholder } from '../utils/metaPixel';

interface MobileStickyBarProps {
  visible: boolean;
  onPlaceholderNotice: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  visible,
  onPlaceholderNotice,
}) => {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Acesso rápido à oferta"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-2.5 shadow-[0_-8px_24px_-8px_rgba(15,23,42,0.12)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto max-w-lg">
        <a
          href={CHECKOUT_URL}
          target={isCheckoutPlaceholder() ? undefined : '_blank'}
          rel={isCheckoutPlaceholder() ? undefined : 'noopener noreferrer'}
          onClick={(e) => handleCheckoutClick(e, 'sticky_mobile', onPlaceholderNotice)}
          className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border-b-4 border-[#14532D] bg-[#16A34A] px-4 py-3 text-center text-[14px] font-bold tracking-wide text-white shadow-sm transition-all duration-150 hover:bg-[#15803D] active:translate-y-[1px] active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123D32]"
        >
          QUERO MINHA PLANILHA AGORA!
        </a>
      </div>
    </div>
  );
};
