import { useState } from 'react';
import { KeyRound, Lock } from 'lucide-react';

const CARD_BACK_IMAGE = '/src/assets/images/card_back_pattern_1798562108026.jpg';

export type CardVisualState = 'available' | 'own' | 'taken' | 'lockedByOwn';

interface MysteryCardProps {
  id: number;
  teaserTitle: string;
  state: CardVisualState;
  onSelect: (id: number) => void;
}

export function MysteryCard({ id, teaserTitle, state, onSelect }: MysteryCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const isTaken = state === 'taken';
  const isLockedByOwn = state === 'lockedByOwn';
  const isDisabled = isTaken || isLockedByOwn;
  const isOwn = state === 'own';

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-label={
        isOwn
          ? `Perfil ${id}, ${teaserTitle}, tu perfil secreto. Tocar para abrir tus misiones.`
          : isTaken
            ? `Perfil ${id}, ${teaserTitle}, ya elegido y bloqueado.`
            : isLockedByOwn
              ? `Perfil ${id}, ${teaserTitle}, bloqueado porque ya elegiste tu perfil.`
              : `Perfil ${id}, ${teaserTitle}, disponible para elegir.`
      }
      onClick={() => {
        if (!isDisabled) {
          onSelect(id);
        }
      }}
      className={[
        'group relative w-full aspect-[3/4] rounded-2xl overflow-hidden text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1115]',
        isTaken
          ? 'cursor-not-allowed opacity-65 border border-[#7a1f2b]/50 bg-[#141015]'
          : isLockedByOwn
            ? 'cursor-not-allowed opacity-45 border border-white/10 bg-[#12141a]'
            : isOwn
              ? 'cursor-pointer own-card-ring bg-[#1a1d24] hover:-translate-y-0.5 active:scale-[0.98]'
              : 'cursor-pointer border border-[#d4af37]/25 bg-[#1a1d24] hover:border-[#d4af37]/65 hover:-translate-y-0.5 active:scale-[0.98]',
      ].join(' ')}
    >
      {/* Background art texture */}
      {!imgFailed ? (
        <img
          src={CARD_BACK_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={[
            'absolute inset-0 w-full h-full object-cover transition-transform duration-300',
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
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14),transparent_68%)]"
        />
      )}

      {/* Measured dark scrim for high-contrast legibility */}
      <div
        aria-hidden="true"
        className={[
          'absolute inset-0',
          isTaken
            ? 'bg-gradient-to-b from-[#170e12]/80 via-[#120c0f]/85 to-[#0f0a0c]/95'
            : isLockedByOwn
              ? 'bg-gradient-to-b from-[#111318]/85 via-[#0f1115]/90 to-[#0d0f13]/95'
              : isOwn
                ? 'bg-gradient-to-b from-[#1c1a12]/70 via-[#14161b]/75 to-[#0f1115]/95'
                : 'bg-gradient-to-b from-[#16181f]/75 via-[#13151b]/78 to-[#0f1115]/95',
        ].join(' ')}
      />

      {/* Inner hairline frame */}
      <div
        aria-hidden="true"
        className={[
          'absolute inset-2 rounded-[10px] border pointer-events-none',
          isTaken
            ? 'border-[#8f2534]/30'
            : isLockedByOwn
              ? 'border-white/8'
              : isOwn
                ? 'border-[#d4af37]/50'
                : 'border-[#d4af37]/15 group-hover:border-[#d4af37]/35',
        ].join(' ')}
      />

      {/* Card content */}
      <div className="relative z-10 h-full w-full p-3.5 sm:p-4 flex flex-col items-center justify-between text-center">
        {/* Top micro label */}
        <span
          className={[
            'text-[11px] font-medium tracking-wide',
            isTaken
              ? 'text-[#c98b93]/80'
              : isLockedByOwn
                ? 'text-[#73767d]'
                : isOwn
                  ? 'text-[#e9cf74]'
                  : 'text-[#b7b1a5]',
          ].join(' ')}
        >
          Carta
        </span>

        {/* Center dominant number + orienting funny teaser */}
        <div className="flex flex-col items-center justify-center gap-2 px-1">
          <span
            className={[
              'font-display text-4xl sm:text-5xl font-bold leading-none tabular-nums tracking-tight',
              isTaken
                ? 'text-[#7c6a6f]'
                : isLockedByOwn
                  ? 'text-[#5b5e66]'
                  : isOwn
                    ? 'text-[#f3efe6] drop-shadow-[0_2px_12px_rgba(212,175,55,0.35)]'
                    : 'text-[#f3efe6] group-hover:text-[#f8ebc2] transition-colors',
            ].join(' ')}
          >
            {id}
          </span>
          <span
            className={[
              'text-[12px] sm:text-[13px] font-medium leading-snug text-balance max-w-[14ch]',
              isTaken
                ? 'text-[#8c777c]'
                : isLockedByOwn
                  ? 'text-[#6c7078]'
                  : isOwn
                    ? 'text-[#f4e5b2]'
                    : 'text-[#dfd8cb] group-hover:text-[#f8f3e8] transition-colors',
            ].join(' ')}
          >
            {teaserTitle}
          </span>
        </div>

        {/* Bottom status line (clean unboxed metadata + icon, never hue-only) */}
        <div className="flex items-center justify-center gap-1.5 min-h-[22px]">
          {isTaken ? (
            <>
              <Lock className="w-3.5 h-3.5 text-[#d97b87] shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-medium text-[#e69ca6] whitespace-nowrap">
                Ya elegido
              </span>
            </>
          ) : isLockedByOwn ? (
            <>
              <Lock className="w-3.5 h-3.5 text-[#7c8089] shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-medium text-[#8a8e98] whitespace-nowrap">
                Bloqueado
              </span>
            </>
          ) : isOwn ? (
            <>
              <KeyRound className="w-3.5 h-3.5 text-[#e9cf74] shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-semibold text-[#e9cf74] whitespace-nowrap">
                Tu perfil
              </span>
            </>
          ) : (
            <span className="text-[12px] font-medium text-[#d8c481] group-hover:text-[#f3df98] whitespace-nowrap transition-colors">
              Disponible
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
