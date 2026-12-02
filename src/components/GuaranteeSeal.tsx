import type React from 'react';

const GUARANTEE_SEAL_IMAGE =
  '/assets/aistudio/Selo-de-Garantia-de-7-Dias-PNG-Transparente-Sem-Fundo-1_695a26c0.png';

export const GuaranteeSeal: React.FC = () => {
  return (
    <div className="mx-auto flex shrink-0 items-center justify-center">
      <img
        src={GUARANTEE_SEAL_IMAGE}
        alt="Selo de Garantia de 7 Dias"
        loading="lazy"
        decoding="async"
        className="h-36 w-36 object-contain drop-shadow-[0_10px_22px_rgba(15,23,42,0.12)] sm:h-44 sm:w-44"
      />
    </div>
  );
};
