import { useState } from 'react';
import { AlertTriangle, Loader2, Lock, X } from 'lucide-react';
import { DECK_META, type DeckId } from '../data/decks';

const SEAL_IMAGE = '/src/assets/images/secret_seal_emblem_1798562117370.jpg';

interface ConfirmClaimModalProps {
  profileId: number;
  deckId?: DeckId;
  teaserTitle?: string;
  isSubmitting: boolean;
  errorMessage: string | null;
  onConfirm: (nickname: string) => void;
  onCancel: () => void;
}

export function ConfirmClaimModal({
  profileId,
  deckId = 'A',
  teaserTitle,
  isSubmitting,
  errorMessage,
  onConfirm,
  onCancel,
}: ConfirmClaimModalProps) {
  const [nickname, setNickname] = useState('');
  const [sealFailed, setSealFailed] = useState(false);

  const isB = deckId === 'B';
  const deckMeta = DECK_META[deckId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={() => {
        if (!isSubmitting) onCancel();
      }}
    >
      <div
        className={[
          'animate-modal relative w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#1a1d24] border-t sm:border p-6 pb-safe shadow-2xl',
          isB ? 'border-[#78b4d6]/35' : 'border-[#d4af37]/30',
        ].join(' ')}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div
          aria-hidden="true"
          className="sm:hidden w-10 h-1 rounded-full bg-white/15 mx-auto mb-5"
        />

        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          aria-label="Cerrar confirmación"
          className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#a6a29a] hover:text-[#f3efe6] hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-40"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Seal + heading */}
        <div className="flex flex-col items-center text-center pt-1">
          <div
            className={[
              'w-16 h-16 rounded-2xl overflow-hidden border bg-[#0f1115] mb-4 flex items-center justify-center',
              isB ? 'border-[#78b4d6]/40' : 'border-[#d4af37]/35',
            ].join(' ')}
          >
            {!sealFailed ? (
              <img
                src={SEAL_IMAGE}
                alt="Sello secreto"
                referrerPolicy="no-referrer"
                onError={() => setSealFailed(true)}
                className={[
                  'w-full h-full object-cover',
                  isB ? 'hue-rotate-[165deg] saturate-75' : '',
                ].join(' ')}
              />
            ) : (
              <Lock
                className={`w-7 h-7 ${isB ? 'text-[#78b4d6]' : 'text-[#d4af37]'}`}
                aria-hidden="true"
              />
            )}
          </div>

          <p
            className={[
              'text-xs font-medium tracking-wide mb-1 tabular-nums',
              isB ? 'text-[#a3d0eb]' : 'text-[#d4af37]',
            ].join(' ')}
          >
            {deckMeta.label} · Carta N.º {profileId}
            {teaserTitle ? ` · ${teaserTitle}` : ''}
          </p>
          <h2
            id="confirm-modal-title"
            className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#f3efe6] leading-tight text-balance"
          >
            ¿Elegir el perfil {profileId}?
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#c7c2b8] leading-relaxed max-w-sm">
            ¿Seguro? Una vez que entrés,{' '}
            <strong className="text-[#f3efe6] font-semibold">
              nadie más va a poder elegirlo ni verlo
            </strong>
            . Tampoco vas a poder cambiar tu carta en el{' '}
            <strong className="text-[#f3efe6] font-semibold">{deckMeta.label}</strong>{' '}
            (tu elección del {isB ? 'Mazo A' : 'Mazo B'} sigue independiente).
          </p>
        </div>

        {/* Optional nickname */}
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            onConfirm(nickname);
          }}
        >
          <div>
            <label
              htmlFor="player-nickname"
              className="block text-xs font-medium text-[#c7c2b8] mb-2"
            >
              Tu nombre o apodo (opcional · solo lo ve el anfitrión)
            </label>
            <input
              id="player-nickname"
              type="text"
              maxLength={40}
              autoComplete="nickname"
              placeholder="Ej. Tío Martín, Sofi..."
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              disabled={isSubmitting}
              className={[
                'w-full min-h-[48px] px-4 rounded-xl bg-[#0f1115] border border-white/15 text-[#f3efe6] placeholder:text-[#6f6c66] text-base focus:outline-none focus:ring-1 transition-colors disabled:opacity-50',
                isB
                  ? 'focus:border-[#78b4d6] focus:ring-[#78b4d6]'
                  : 'focus:border-[#d4af37] focus:ring-[#d4af37]',
              ].join(' ')}
            />
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#33161c] border border-[#b83b4a]/50 text-[#f5b4bc] text-sm leading-snug"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#f09ca7]" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className={[
                'w-full min-h-[52px] px-5 rounded-xl text-[#0f1115] font-bold text-sm sm:text-[15px] tracking-wide flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-wait',
                isB
                  ? 'bg-[#78b4d6] hover:bg-[#99cce8]'
                  : 'bg-[#d4af37] hover:bg-[#e9cf74]',
              ].join(' ')}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  Bloqueando perfil...
                </>
              ) : isB ? (
                'ELEGIR Y VER MIS 5 PALABRAS'
              ) : (
                'ELEGIR Y VER MIS 5 MISIONES'
              )}
            </button>

            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="w-full min-h-[44px] px-4 rounded-xl text-[#c7c2b8] hover:text-[#f3efe6] hover:bg-white/5 font-medium text-sm transition-colors cursor-pointer disabled:opacity-40"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
