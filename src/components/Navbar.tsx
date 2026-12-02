import type React from 'react';
import { CHECKOUT_URL, BRAND_INFO } from '../config/siteConfig';
import { handleCheckoutClick, isCheckoutPlaceholder } from '../utils/metaPixel';

interface NavbarProps {
  onPlaceholderNotice: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onPlaceholderNotice }) => {
  return (
    <header className="w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:gap-8 sm:px-6 lg:px-8">
        <a
          href="#"
          className="font-display text-[15px] font-bold tracking-tight text-[#123D32] whitespace-nowrap shrink-0 min-[375px]:text-base sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16A34A]"
        >
          {BRAND_INFO.brandName}
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#64748B]"
        >
          <a
            href="#solucao"
            className="hover:text-[#123D32] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            A Planilha
          </a>
          <a
            href="#como-funciona"
            className="hover:text-[#123D32] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Como Funciona
          </a>
          <a
            href="#o-que-recebe"
            className="hover:text-[#123D32] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            O Que Recebe
          </a>
          <a
            href="#faq"
            className="hover:text-[#123D32] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Dúvidas
          </a>
        </nav>

        <div className="shrink-0">
          <a
            href={CHECKOUT_URL}
            target={isCheckoutPlaceholder() ? undefined : '_blank'}
            rel={isCheckoutPlaceholder() ? undefined : 'noopener noreferrer'}
            onClick={(e) => handleCheckoutClick(e, 'navbar', onPlaceholderNotice)}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#16A34A] px-3.5 py-2 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#15803D] whitespace-nowrap shrink-0 sm:px-5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123D32]"
          >
            Quero Começar
          </a>
        </div>
      </div>
    </header>
  );
};
