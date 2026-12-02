import type React from 'react';
import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BRAND_INFO } from '../config/siteConfig';

export type LegalDocType = 'privacidade' | 'termos' | 'contato' | 'reembolso' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<Exclude<LegalDocType, null>, { title: string; paragraphs: string[] }> = {
  privacidade: {
    title: 'Política de Privacidade',
    paragraphs: [
      `A ${BRAND_INFO.brandName} respeita a privacidade dos visitantes desta página. Os dados informados no momento da compra são processados exclusivamente pela plataforma de pagamento selecionada no checkout para liberação do acesso digital e cumprimento de obrigações legais.`,
      'Sua planilha no Google Sheets fica armazenada em sua própria conta do Google, garantindo que apenas você tenha acesso aos seus registros financeiros pessoais.',
    ],
  },
  termos: {
    title: 'Termos de Uso',
    paragraphs: [
      `Ao adquirir a ${BRAND_INFO.productName}, você recebe uma licença de uso pessoal e intransferível para utilizar a planilha e os materiais digitais complementares.`,
      'Não é permitida a redistribuição, revenda ou compartilhamento comercial dos arquivos. A ferramenta possui caráter organizacional e as projeções dependem exclusivamente das informações preenchidas, das taxas de juros e dos pagamentos efetivamente realizados por você.',
    ],
  },
  contato: {
    title: 'Contato e Suporte',
    paragraphs: [
      `Caso tenha dúvidas sobre o acesso à ${BRAND_INFO.productName}, compatibilidade com o Google Sheets ou sobre sua compra, entre em contato com nossa equipe de atendimento.`,
      `E-mail de suporte: ${BRAND_INFO.contactEmail}`,
    ],
  },
  reembolso: {
    title: 'Política de Reembolso',
    paragraphs: [
      `Você conta com garantia de 7 dias a partir da confirmação da compra da ${BRAND_INFO.productName}.`,
      'Se dentro desse prazo você decidir que a ferramenta não é para você, poderá solicitar o reembolso conforme as condições da plataforma de pagamento.',
    ],
  },
};

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const content = LEGAL_CONTENT[docType];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <h3 id="legal-modal-title" className="font-display text-lg font-bold text-[#123D32]">
            {content.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#64748B]">
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg bg-[#123D32] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0D2E25] transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
