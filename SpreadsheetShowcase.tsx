import type React from 'react';
import { useState } from 'react';
import { SPREADSHEET_SCREENSHOTS, type ScreenshotKey } from '../config/siteConfig';
import { Table, ArrowDownRight, CheckCircle2 } from 'lucide-react';

interface SheetFrameProps {
  slotKey: ScreenshotKey;
}

const SheetGridHeader: React.FC<{ sheetTitle: string; tabName: string }> = ({
  sheetTitle,
  tabName,
}) => (
  <div className="border-b border-slate-200 bg-white">
    <div className="flex items-center justify-between gap-2 bg-[#123D32] px-4 py-2.5 text-white">
      <div className="flex min-w-0 items-center gap-2">
        <Table className="h-4 w-4 shrink-0 text-[#86EFAC]" aria-hidden="true" />
        <span className="truncate text-[13px] font-semibold sm:text-sm">
          {sheetTitle}
        </span>
      </div>
      <span className="font-mono text-[11px] text-[#86EFAC] whitespace-nowrap shrink-0">
        {tabName}
      </span>
    </div>
    <div className="hidden items-center gap-2 border-b border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-[11px] text-[#64748B] sm:flex">
      <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-[#0F172A]">
        fx
      </span>
      <span className="truncate font-mono text-[11px]">
        =SE(ESTRATÉGIA=&quot;Avalanche&quot;;ORDENAR(Dívidas;Juros;FALSO);ORDENAR(Dívidas;Saldo;VERDADEIRO))
      </span>
    </div>
  </div>
);

const DashboardPreviewContent: React.FC = () => (
  <div className="space-y-3.5 bg-[#F8FAFC] p-3.5 sm:space-y-4 sm:p-6">
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <p className="text-[12px] text-[#64748B]">Saldo inicial</p>
        <p className="mt-1 font-mono text-[14px] font-semibold text-[#0F172A] tabular-nums sm:text-base">
          R$ 37.760,00
        </p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <p className="text-[12px] text-[#64748B]">Saldo atual</p>
        <p className="mt-1 font-mono text-[14px] font-semibold text-[#0F172A] tabular-nums sm:text-base">
          R$ 24.850,00
        </p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <p className="text-[12px] text-[#64748B]">Pagamentos extras</p>
        <p className="mt-1 font-mono text-[14px] font-semibold text-[#16A34A] tabular-nums sm:text-base">
          R$ 1.450,00
        </p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <p className="text-[12px] text-[#64748B]">Projeção estimada</p>
        <p className="mt-1 font-mono text-[14px] font-semibold text-[#123D32] tabular-nums sm:text-base">
          18 meses
        </p>
      </div>
    </div>

    <div className="rounded-lg border border-slate-200 bg-white p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-1.5 text-[13px] sm:text-xs">
        <span className="font-semibold text-[#0F172A]">Evolução dos pagamentos realizados</span>
        <span className="font-mono text-[12px] font-semibold text-[#16A34A] tabular-nums">
          34,2% amortizado
        </span>
      </div>
      <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
        <div className="h-full w-[34.2%] rounded-full bg-[#16A34A]" />
      </div>
    </div>

    <div className="rounded-lg border border-slate-200 bg-white p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13px] font-semibold text-[#0F172A] sm:text-xs">
          Projeção de queda do saldo devedor
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#16A34A]">
          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          Rumo a R$ 0
        </span>
      </div>
      <div className="mt-4 grid h-24 grid-cols-7 items-end gap-1.5 border-b border-slate-200 pt-2 sm:gap-2">
        {[
          { label: 'M1', h: 'h-20', val: '24,8k' },
          { label: 'M3', h: 'h-16', val: '21,4k' },
          { label: 'M6', h: 'h-14', val: '16,9k' },
          { label: 'M9', h: 'h-11', val: '12,1k' },
          { label: 'M12', h: 'h-8', val: '7,4k' },
          { label: 'M15', h: 'h-4', val: '2,9k' },
          { label: 'M18', h: 'h-1', val: 'R$ 0' },
        ].map((bar, idx) => (
          <div key={bar.label} className="flex h-full flex-col items-center justify-end">
            <span className="mb-1 font-mono text-[9px] text-[#64748B] tabular-nums sm:text-[10px]">
              {bar.val}
            </span>
            <div
              className={`w-full max-w-[34px] rounded-t ${
                idx === 6 ? 'bg-[#123D32]' : 'bg-[#16A34A]/85'
              } ${bar.h}`}
            />
          </div>
        ))}
      </div>
      <div className="mt-1.5 grid grid-cols-7 gap-1.5 text-center font-mono text-[10px] text-[#64748B] sm:gap-2">
        <span>M1</span>
        <span>M3</span>
        <span>M6</span>
        <span>M9</span>
        <span>M12</span>
        <span>M15</span>
        <span className="font-semibold text-[#123D32]">M18</span>
      </div>
    </div>
  </div>
);

const CadastroPreviewContent: React.FC = () => {
  const rows = [
    {
      nome: 'Cartão de Crédito',
      saldo: 'R$ 6.450,00',
      juros: '11,9% a.m.',
      minimo: 'R$ 320,00',
      prioridade: '1ª Prioridade',
    },
    {
      nome: 'Cheque Especial',
      saldo: 'R$ 2.100,00',
      juros: '8,0% a.m.',
      minimo: 'R$ 140,00',
      prioridade: '2ª Prioridade',
    },
    {
      nome: 'Empréstimo Pessoal',
      saldo: 'R$ 9.800,00',
      juros: '4,2% a.m.',
      minimo: 'R$ 490,00',
      prioridade: '3ª Prioridade',
    },
    {
      nome: 'Carnê / Financiamento',
      saldo: 'R$ 6.500,00',
      juros: '1,8% a.m.',
      minimo: 'R$ 450,00',
      prioridade: '4ª Prioridade',
    },
  ];

  return (
    <div>
      {/* Mobile Native Card Rows */}
      <div className="divide-y divide-slate-200 bg-[#F8FAFC] sm:hidden">
        {rows.map((row) => (
          <div key={row.nome} className="bg-white p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-bold text-[#0F172A]">{row.nome}</span>
              <span className="font-mono text-[12px] font-semibold text-[#123D32]">
                {row.prioridade}
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2 text-[12px]">
              <div>
                <p className="text-[#64748B]">Valor devido</p>
                <p className="mt-0.5 font-mono font-semibold text-[#0F172A] tabular-nums">
                  {row.saldo}
                </p>
              </div>
              <div>
                <p className="text-[#64748B]">Juros</p>
                <p className="mt-0.5 font-mono font-semibold text-[#0F172A] tabular-nums">
                  {row.juros}
                </p>
              </div>
              <div>
                <p className="text-[#64748B]">Mínimo</p>
                <p className="mt-0.5 font-mono font-semibold text-[#0F172A] tabular-nums">
                  {row.minimo}
                </p>
              </div>
            </div>
          </div>
        ))}
        <div className="bg-[#F8FAFC] px-3.5 py-2.5 text-center text-[12px] text-[#64748B]">
          Espaço preparado para cadastrar até 20 dívidas.
        </div>
      </div>

      {/* Desktop / Tablet Spreadsheet Grid */}
      <div className="hidden overflow-x-auto bg-white sm:block">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[#64748B]">
              <th className="w-8 border-r border-slate-200 py-2 text-center font-mono text-[10px]">
                #
              </th>
              <th className="border-r border-slate-200 px-3 py-2 font-semibold">Dívida (até 20)</th>
              <th className="border-r border-slate-200 px-3 py-2 font-semibold">Valor Devido</th>
              <th className="border-r border-slate-200 px-3 py-2 font-semibold">Taxa de Juros</th>
              <th className="border-r border-slate-200 px-3 py-2 font-semibold">Pgto. Mínimo</th>
              <th className="px-3 py-2 font-semibold">Ordem no plano</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((row, index) => (
              <tr key={row.nome} className="hover:bg-slate-50/80">
                <td className="border-r border-slate-200 bg-[#F8FAFC] py-2.5 text-center font-mono text-[10px] text-[#64748B]">
                  {index + 1}
                </td>
                <td className="border-r border-slate-200 px-3 py-2.5 font-medium text-[#0F172A]">
                  {row.nome}
                </td>
                <td className="border-r border-slate-200 px-3 py-2.5 font-mono text-[#0F172A] tabular-nums">
                  {row.saldo}
                </td>
                <td className="border-r border-slate-200 px-3 py-2.5 font-mono text-[#64748B] tabular-nums">
                  {row.juros}
                </td>
                <td className="border-r border-slate-200 px-3 py-2.5 font-mono text-[#0F172A] tabular-nums">
                  {row.minimo}
                </td>
                <td className="px-3 py-2.5 font-medium text-[#123D32]">{row.prioridade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ComparacaoPreviewContent: React.FC = () => (
  <div className="bg-[#F8FAFC] p-3.5 sm:p-6">
    <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <h4 className="font-display text-[15px] font-bold text-[#123D32] sm:text-sm">
            Método Bola de Neve
          </h4>
          <span className="font-mono text-[12px] text-[#64748B] sm:text-[11px]">
            Menores dívidas primeiro
          </span>
        </div>
        <dl className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-[13px] sm:text-xs">
          <div className="flex justify-between gap-2">
            <dt className="text-[#64748B]">1ª prioridade:</dt>
            <dd className="font-medium text-[#0F172A] text-right">Cheque Especial (R$ 2.100)</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-[#64748B]">Projeção estimada:</dt>
            <dd className="font-mono font-semibold text-[#0F172A] tabular-nums">19 meses</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-[#64748B]">Foco:</dt>
            <dd className="font-medium text-[#123D32]">Conquistas rápidas e fôlego</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-lg border border-[#16A34A] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <h4 className="font-display text-[15px] font-bold text-[#123D32] sm:text-sm">
            Método Avalanche
          </h4>
          <span className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-[#16A34A] sm:text-[11px]">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Maiores juros primeiro
          </span>
        </div>
        <dl className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-[13px] sm:text-xs">
          <div className="flex justify-between gap-2">
            <dt className="text-[#64748B]">1ª prioridade:</dt>
            <dd className="font-medium text-[#0F172A] text-right">Cartão (11,9% a.m.)</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-[#64748B]">Projeção estimada:</dt>
            <dd className="font-mono font-semibold text-[#16A34A] tabular-nums">18 meses</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-[#64748B]">Foco:</dt>
            <dd className="font-medium text-[#123D32]">Redução potencial de juros</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
);

const CronogramaPreviewContent: React.FC = () => {
  const months = [
    { mes: 'Mês 01', pago: 'R$ 1.850,00', extra: 'R$ 0,00', juros: 'R$ 612,00', final: 'R$ 23.612,00' },
    { mes: 'Mês 02', pago: 'R$ 1.850,00', extra: 'R$ 350,00', juros: 'R$ 540,00', final: 'R$ 21.952,00' },
    { mes: 'Mês 03', pago: 'R$ 1.850,00', extra: 'R$ 0,00', juros: 'R$ 475,00', final: 'R$ 20.577,00' },
    { mes: 'Mês 17', pago: 'R$ 1.850,00', extra: 'R$ 0,00', juros: 'R$ 58,00', final: 'R$ 1.540,00' },
    { mes: 'Mês 18', pago: 'R$ 1.568,00', extra: 'R$ 0,00', juros: 'R$ 28,00', final: 'R$ 0,00' },
  ];

  return (
    <div>
      {/* Mobile Native Card Rows */}
      <div className="divide-y divide-slate-200 bg-white sm:hidden">
        {months.map((row) => {
          const isZero = row.final === 'R$ 0,00';
          return (
            <div key={row.mes} className={`p-3.5 ${isZero ? 'bg-[#86EFAC]/15' : ''}`}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[13px] font-bold text-[#123D32]">
                  {row.mes}
                </span>
                <span
                  className={`font-mono text-[13px] font-bold tabular-nums ${
                    isZero ? 'text-[#16A34A]' : 'text-[#0F172A]'
                  }`}
                >
                  Restante: {row.final}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 text-[12px]">
                <div>
                  <p className="text-[#64748B]">Pago</p>
                  <p className="mt-0.5 font-mono text-[#0F172A] tabular-nums">{row.pago}</p>
                </div>
                <div>
                  <p className="text-[#64748B]">Extras</p>
                  <p className="mt-0.5 font-mono text-[#16A34A] tabular-nums">{row.extra}</p>
                </div>
                <div>
                  <p className="text-[#64748B]">Juros</p>
                  <p className="mt-0.5 font-mono text-[#64748B] tabular-nums">{row.juros}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop / Tablet Full Spreadsheet Grid */}
      <div className="hidden overflow-x-auto bg-white sm:block">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[#64748B]">
              <th className="border-r border-slate-200 px-3 py-2 font-semibold">Período</th>
              <th className="border-r border-slate-200 px-3 py-2 font-semibold">Pagamento Realizado</th>
              <th className="border-r border-slate-200 px-3 py-2 font-semibold">Pgto. Extra</th>
              <th className="border-r border-slate-200 px-3 py-2 font-semibold">Juros</th>
              <th className="px-3 py-2 font-semibold">Saldo Devedor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {months.map((row) => {
              const isZero = row.final === 'R$ 0,00';
              return (
                <tr key={row.mes} className={isZero ? 'bg-[#86EFAC]/15' : 'hover:bg-slate-50/80'}>
                  <td className="border-r border-slate-200 px-3 py-2.5 font-mono font-semibold text-[#123D32]">
                    {row.mes}
                  </td>
                  <td className="border-r border-slate-200 px-3 py-2.5 font-mono text-[#0F172A] tabular-nums">
                    {row.pago}
                  </td>
                  <td className="border-r border-slate-200 px-3 py-2.5 font-mono font-medium text-[#16A34A] tabular-nums">
                    {row.extra}
                  </td>
                  <td className="border-r border-slate-200 px-3 py-2.5 font-mono text-[#64748B] tabular-nums">
                    {row.juros}
                  </td>
                  <td
                    className={`px-3 py-2.5 font-mono font-semibold tabular-nums ${
                      isZero ? 'text-[#16A34A]' : 'text-[#0F172A]'
                    }`}
                  >
                    {row.final}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const SpreadsheetSlotFrame: React.FC<SheetFrameProps> = ({ slotKey }) => {
  const slot = SPREADSHEET_SCREENSHOTS[slotKey];
  const [imgFailed, setImgFailed] = useState(false);

  const showCustomImage = Boolean(slot.imageUrl && !imgFailed);

  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {showCustomImage ? (
        <div className="bg-[#F8FAFC]">
          <img
            src={slot.imageUrl!}
            alt={slot.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-auto w-full object-contain"
          />
        </div>
      ) : (
        <div>
          <SheetGridHeader sheetTitle={slot.title} tabName={slot.tabName} />
          {slotKey === 'dashboard' && <DashboardPreviewContent />}
          {slotKey === 'cadastro' && <CadastroPreviewContent />}
          {slotKey === 'comparacao' && <ComparacaoPreviewContent />}
          {slotKey === 'cronograma' && <CronogramaPreviewContent />}
        </div>
      )}
    </div>
  );
};

export const SolutionInteractivePreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ScreenshotKey>('dashboard');
  const tabs: { key: ScreenshotKey; label: string }[] = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'cadastro', label: 'Até 20 Dívidas' },
    { key: 'comparacao', label: 'Bola de Neve vs Avalanche' },
    { key: 'cronograma', label: 'Cronograma & Extras' },
  ];

  const activeSlot = SPREADSHEET_SCREENSHOTS[activeTab];

  return (
    <div className="mt-9 sm:mt-10">
      <div
        role="tablist"
        aria-label="Visualizações da planilha"
        className="mx-auto mb-5 grid max-w-2xl grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={`min-h-[44px] rounded-lg px-3 py-2 text-center text-[13px] font-semibold leading-tight transition-colors sm:px-4 sm:text-sm sm:whitespace-nowrap ${
                isActive
                  ? 'bg-white text-[#123D32] shadow-sm'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mx-auto max-w-4xl">
        <SpreadsheetSlotFrame slotKey={activeTab} />
        <p className="mt-3 text-center text-[14px] leading-relaxed text-[#64748B]">
          {activeSlot.caption}
        </p>
      </div>
    </div>
  );
};
