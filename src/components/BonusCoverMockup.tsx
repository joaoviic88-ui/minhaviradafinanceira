import type React from 'react';

interface BonusCoverProps {
  variant: 'desafio' | 'negociacao';
}

export const BonusCoverMockup: React.FC<BonusCoverProps> = ({ variant }) => {
  const isDesafio = variant === 'desafio';
  const coverImage = isDesafio
    ? '/assets/aistudio/Desafio_7_Dias__Organize_as_Finan_as_841bde26.png'
    : '/assets/aistudio/Guia_Pr_tico_para_Negociar_D_vidas_70d95412.png';

  const altText = isDesafio
    ? 'Capa do Bônus 1: Desafio 7 Dias para Organizar sua Vida Financeira'
    : 'Capa do Bônus 2: Guia Prático para Negociar suas Dívidas';

  return (
    <div className="mx-auto w-full max-w-[240px] shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_12px_28px_-12px_rgba(18,61,50,0.2)] sm:w-[215px]">
      <img
        src={coverImage}
        alt={altText}
        referrerPolicy="no-referrer"
        className="aspect-square h-auto w-full object-contain"
      />
    </div>
  );
};
