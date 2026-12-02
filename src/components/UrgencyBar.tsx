import type React from 'react';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'mvf_offer_countdown_deadline';
const INITIAL_SECONDS = 59 * 60 + 59; // 59:59

function getTargetTimestamp(): number {
  if (typeof window === 'undefined') {
    return Date.now() + INITIAL_SECONDS * 1000;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = Number(saved);
      if (Number.isFinite(parsed) && parsed > 0) {
        return parsed;
      }
    }

    const newDeadline = Date.now() + INITIAL_SECONDS * 1000;
    window.localStorage.setItem(STORAGE_KEY, String(newDeadline));
    return newDeadline;
  } catch {
    return Date.now() + INITIAL_SECONDS * 1000;
  }
}

function getRemainingSeconds(deadline: number): number {
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export const UrgencyBar: React.FC = () => {
  const [deadline] = useState<number>(() => getTargetTimestamp());
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    getRemainingSeconds(deadline)
  );

  useEffect(() => {
    const updateTimer = () => {
      const next = getRemainingSeconds(deadline);
      setRemainingSeconds(next);
      return next;
    };

    if (updateTimer() <= 0) {
      return;
    }

    const intervalId = window.setInterval(() => {
      const next = updateTimer();
      if (next <= 0) {
        window.clearInterval(intervalId);
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [deadline]);

  const isExpired = remainingSeconds <= 0;

  return (
    <div
      role="region"
      aria-label="Aviso de oferta por tempo limitado"
      className="sticky top-0 z-50 w-full bg-[#DC2626] px-3 py-2.5 text-center text-white shadow-md sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12px] font-bold tracking-wide uppercase leading-tight min-[375px]:text-[13px] sm:text-sm">
        {isExpired ? (
          <span>ÚLTIMAS VAGAS COM DESCONTO!</span>
        ) : (
          <>
            <span>🔥 OFERTA DE LANÇAMENTO ENCERRA EM:</span>
            <span
              aria-live="off"
              className="inline-block rounded bg-black/25 px-2 py-0.5 font-mono text-[13px] font-extrabold tracking-wider tabular-nums whitespace-nowrap min-[375px]:text-[13.5px] sm:text-sm"
            >
              {formatTime(remainingSeconds)}
            </span>
          </>
        )}
      </div>
    </div>
  );
};
