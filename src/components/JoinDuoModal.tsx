import { useState } from 'react';
import { AlertTriangle, Loader2, Users, X } from 'lucide-react';

interface JoinDuoModalProps {
  profileId: number;
  teaserTitle?: string;
  occupancy: 0 | 1 | 2;
  nextRole: 'A' | 'B';
  isSubmitting: boolean;
  errorMessage: string | null;
  onConfirm: (nickname: string) => void;
  onCancel: () => void;
}

export function JoinDuoModal({
  profileId,
  teaserTitle,
  occupancy,
  nextRole,
  isSubmitting,
  errorMessage,
  onConfirm,
  onCancel,
}: JoinDuoModalProps) {
  const [nickname, setNickname] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = nickname.trim();
    if (!clean) {
      setLocalError('Ingresá tu nombre o apodo para que tu compañero sepa con quién juega.');
      return;
    }
    setLocalError(null);
    onConfirm(clean);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-duo-modal-title"
      onClick={() => {
        if (!isSubmitting) onCancel();
      }}
    >
      <div
        className="animate-modal relative w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#1a1d24] border-t sm:border border-[#d98a6c]/35 p-6 pb-safe shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="sm:hidden w-10 h-1 rounded-full bg-white/15 mx-auto mb-5"
        />

        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          aria-label="Cerrar"
          className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#a6a29a] hover:text-[#f3efe6] hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-40"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center text-center pt-1">
          <div className="w-14 h-14 rounded-2xl border border-[#d98a6c]/40 bg-[#231814] mb-4 flex items-center justify-center">
            <Users className="w-6 h-6 text-[#eba88e]" aria-hidden="true" />
          </div>

          <p className="text-xs font-medium text-[#eba88e] tracking-wide mb-1 tabular-nums">
            Mazo C · Dupla {profileId}
            {teaserTitle ? ` · ${teaserTitle}` : ''} · {occupancy}/2
          </p>
          <h2
            id="join-duo-modal-title"
            className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#f3efe6] leading-tight text-balance"
          >
            Unirte como Rol {nextRole}
          </h2>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#c7c2b8] leading-relaxed max-w-sm">
            {nextRole === 'A'
              ? 'Sos el primero en entrar a esta dupla. Tu nombre NO aparece en la pantalla general: solo lo verá tu compañero cuando entre al Rol B.'
              : 'Hay un compañero esperándote en Rol A. Al confirmar, ambos verán sus nombres al instante para coordinar sus misiones.'}
          </p>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="duo-nickname"
              className="block text-xs font-medium text-[#c7c2b8] mb-2"
            >
              Tu nombre o apodo (obligatorio)
            </label>
            <input
              id="duo-nickname"
              type="text"
              maxLength={40}
              autoComplete="nickname"
              autoFocus
              placeholder="Ej. Juli, Tío Martín, Valen..."
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                if (localError) setLocalError(null);
              }}
              disabled={isSubmitting}
              className="w-full min-h-[48px] px-4 rounded-xl bg-[#0f1115] border border-white/15 text-[#f3efe6] placeholder:text-[#6f6c66] text-base focus:outline-none focus:border-[#d98a6c] focus:ring-1 focus:ring-[#d98a6c] transition-colors disabled:opacity-50"
            />
          </div>

          {(localError || errorMessage) && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#33161c] border border-[#b83b4a]/50 text-[#f5b4bc] text-sm leading-snug"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#f09ca7]" aria-hidden="true" />
              <span>{localError || errorMessage}</span>
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[52px] px-5 rounded-xl bg-[#d98a6c] hover:bg-[#eba88e] text-[#0f1115] font-bold text-sm sm:text-[15px] tracking-wide flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-wait"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  Asignando rol...
                </>
              ) : (
                `ENTRAR COMO ROL ${nextRole}`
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
