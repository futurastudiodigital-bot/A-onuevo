import { useState } from 'react';
import { Lock, Users } from 'lucide-react';
import type { DuoRole } from '../data/mazoC';

const CARD_BACK_IMAGE = '/src/assets/images/card_back_pattern_1798562108026.jpg';

interface DuoCardProps {
  id: number;
  teaserTitle: string;
  occupancy: 0 | 1 | 2;
  ownRole: DuoRole | null; // non-null if THIS device belongs to this profile
  lockedByOtherOwnDuo: boolean; // true if THIS device already belongs to a different duo
  onSelect: (id: number) => void;
}

export function DuoCard({
  id,
  teaserTitle,
  occupancy,
  ownRole,
  lockedByOtherOwnDuo,
  onSelect,
}: DuoCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const isOwn = ownRole !== null;
  const isFull = occupancy === 2 && !isOwn;
  const isWaiting = occupancy === 1 && !isOwn;
  const isDisabled = isFull || lockedByOtherOwnDuo;

  const occupancyBadge = `${occupancy}/2`;

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-label={
        isOwn
          ? `Mazo C, Perfil ${id}, tu dupla (Rol ${ownRole}), ${occupancyBadge} ocupados. Tocar para abrir.`
          : isFull
            ? `Mazo C, Perfil ${id}, lleno (2 de 2).`
            : lockedByOtherOwnDuo
              ? `Mazo C, Perfil ${id}, bloqueado porque ya elegiste otra dupla.`
              : `Mazo C, Perfil ${id}, ${teaserTitle}, ${occupancyBadge}, ${isWaiting ? 'esperando compañero' : 'libre'}.`
      }
      onClick={() => {
        if (!isDisabled) onSelect(id);
      }}
      className={[
        'group relative w-full aspect-[3/4] rounded-2xl overflow-hidden text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a6c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1115]',
        isFull
          ? 'cursor-not-allowed opacity-65 border border-[#7a1f2b]/50 bg-[#141015]'
          : lockedByOtherOwnDuo
            ? 'cursor-not-allowed opacity-45 border border-white/10 bg-[#12141a]'
            : isOwn
              ? 'cursor-pointer bg-[#1a1d24] own-card-ring-c hover:-translate-y-0.5 active:scale-[0.98]'
              : isWaiting
                ? 'cursor-pointer border border-[#d98a6c]/55 bg-[#1c1614] hover:border-[#eba88e] hover:-translate-y-0.5 active:scale-[0.98]'
                : 'cursor-pointer border border-[#d98a6c]/25 bg-[#1a1d24] hover:border-[#d98a6c]/65 hover:-translate-y-0.5 active:scale-[0.98]',
      ].join(' ')}
    >
      {/* Background texture */}
      {!imgFailed ? (
        <img
          src={CARD_BACK_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={[
            'absolute inset-0 w-full h-full object-cover transition-transform duration-300',
            !isDisabled ? 'hue-rotate-[-22deg] saturate-90' : '',
            isDisabled
              ? 'grayscale opacity-15 scale-105'
              : isOwn
                ? 'opacity-45 group-hover:scale-105'
                : 'opacity-35 group-hover:opacity-50 group-hover:scale-105',
          ].join(' ')}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,138,108,0.16),transparent_68%)]"
        />
      )}

      {/* Scrim */}
      <div
        aria-hidden="true"
        className={[
          'absolute inset-0',
          isFull
            ? 'bg-gradient-to-b from-[#170e12]/80 via-[#120c0f]/85 to-[#0f0a0c]/95'
            : lockedByOtherOwnDuo
              ? 'bg-gradient-to-b from-[#111318]/85 via-[#0f1115]/90 to-[#0d0f13]/95'
              : isOwn
                ? 'bg-gradient-to-b from-[#231814]/70 via-[#171516]/75 to-[#0f1115]/95'
                : 'bg-gradient-to-b from-[#191514]/75 via-[#151418]/78 to-[#0f1115]/95',
        ].join(' ')}
      />

      {/* Inner frame */}
      <div
        aria-hidden="true"
        className={[
          'absolute inset-2 rounded-[10px] border pointer-events-none',
          isFull
            ? 'border-[#8f2534]/30'
            : lockedByOtherOwnDuo
              ? 'border-white/8'
              : isOwn
                ? 'border-[#d98a6c]/55'
                : isWaiting
                  ? 'border-[#eba88e]/40'
                  : 'border-[#d98a6c]/18 group-hover:border-[#d98a6c]/40',
        ].join(' ')}
      />

      {/* Content — NEVER renders player names on the selection grid */}
      <div className="relative z-10 h-full w-full p-3.5 sm:p-4 flex flex-col items-center justify-between text-center">
        {/* Top row: subtle label + occupancy fraction */}
        <div className="w-full flex items-center justify-between gap-1 px-0.5">
          <span
            className={[
              'text-[11px] font-medium tracking-wide',
              isFull
                ? 'text-[#c98b93]/80'
                : lockedByOtherOwnDuo
                  ? 'text-[#73767d]'
                  : isOwn
                    ? 'text-[#eba88e]'
                    : 'text-[#b7b1a5]',
            ].join(' ')}
          >
            Dupla
          </span>
          <span
            className={[
              'text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded border',
              isFull
                ? 'border-[#8f2534]/45 bg-[#33161c]/80 text-[#f09ca7]'
                : lockedByOtherOwnDuo
                  ? 'border-white/10 bg-white/[0.04] text-[#7f838b]'
                  : isOwn
                    ? 'border-[#d98a6c]/50 bg-[#d98a6c]/15 text-[#f4bfa9]'
                    : isWaiting
                      ? 'border-[#e9cf74]/45 bg-[#2e2615]/80 text-[#f0da8d]'
                      : 'border-white/12 bg-white/[0.04] text-[#d6d1c8]',
            ].join(' ')}
          >
            {occupancyBadge}
          </span>
        </div>

        {/* Center dominant number + non-spoiler teaser */}
        <div className="flex flex-col items-center justify-center gap-2 px-1">
          <span
            className={[
              'font-display text-4xl sm:text-5xl font-bold leading-none tabular-nums tracking-tight',
              isFull
                ? 'text-[#7c6a6f]'
                : lockedByOtherOwnDuo
                  ? 'text-[#5b5e66]'
                  : isOwn
                    ? 'text-[#f3efe6] drop-shadow-[0_2px_12px_rgba(217,138,108,0.38)]'
                    : 'text-[#f3efe6] group-hover:text-[#fad5c5] transition-colors',
            ].join(' ')}
          >
            {id}
          </span>
          <span
            className={[
              'text-[12px] sm:text-[13px] font-medium leading-snug text-balance max-w-[14ch]',
              isFull
                ? 'text-[#8c777c]'
                : lockedByOtherOwnDuo
                  ? 'text-[#6c7078]'
                  : isOwn
                    ? 'text-[#f7d0c0]'
                    : 'text-[#dfd8cb] group-hover:text-[#f8f3e8] transition-colors',
            ].join(' ')}
          >
            {teaserTitle}
          </span>
        </div>

        {/* Bottom status line */}
        <div className="flex items-center justify-center gap-1.5 min-h-[22px]">
          {isOwn ? (
            <>
              <Users className="w-3.5 h-3.5 text-[#eba88e] shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-semibold text-[#eba88e] whitespace-nowrap">
                Tu dupla · {ownRole}
              </span>
            </>
          ) : isFull ? (
            <>
              <Lock className="w-3.5 h-3.5 text-[#d97b87] shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-medium text-[#e69ca6] whitespace-nowrap">
                Lleno
              </span>
            </>
          ) : lockedByOtherOwnDuo ? (
            <>
              <Lock className="w-3.5 h-3.5 text-[#7c8089] shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-medium text-[#8a8e98] whitespace-nowrap">
                Bloqueado
              </span>
            </>
          ) : isWaiting ? (
            <span className="text-[12px] font-medium text-[#f0da8d] whitespace-nowrap">
              Esperando compañero
            </span>
          ) : (
            <span className="text-[12px] font-medium text-[#eba88e] group-hover:text-[#fad5c5] whitespace-nowrap transition-colors">
              Libre
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
