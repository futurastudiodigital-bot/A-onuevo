import { MessageSquareQuote, Sparkles, Theater, Users, X } from 'lucide-react';

interface WelcomeModalProps {
  onDismiss: () => void;
}

export function WelcomeModal({ onDismiss }: WelcomeModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      onClick={onDismiss}
    >
      <div
        className="animate-modal relative w-full max-w-md rounded-3xl bg-[#1a1d24] border border-[#d4af37]/40 p-6 sm:p-7 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Cerrar aviso de bienvenida"
          className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#a6a29a] hover:text-[#f3efe6] hover:bg-white/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center text-center pt-1 space-y-2.5">
          <div className="w-14 h-14 rounded-2xl bg-[#2a2210] border border-[#d4af37]/40 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#e9cf74]" aria-hidden="true" />
          </div>

          <p className="text-xs font-semibold tracking-widest uppercase text-[#d4af37]">
            MISION IMPOSIBLE <span className="normal-case italic text-[#f0da8d]">by Flor</span>
          </p>

          <h2
            id="welcome-modal-title"
            className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#f3efe6] leading-tight text-balance"
          >
            ¡Elegí una tarjeta de cada mazo!
          </h2>

          <p className="text-sm sm:text-[15px] text-[#cbc6bc] leading-relaxed">
            Para jugar, tenés que seleccionar <strong className="text-[#f3efe6]">una carta en el Mazo A</strong>,{' '}
            <strong className="text-[#f3efe6]">una en el Mazo B</strong> y{' '}
            <strong className="text-[#f3efe6]">una dupla en el Mazo C</strong>.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-3 rounded-2xl bg-[#161511] border border-[#d4af37]/28 p-3.5">
            <Theater className="w-5 h-5 text-[#e9cf74] shrink-0" aria-hidden="true" />
            <div className="text-left">
              <p className="text-sm font-semibold text-[#f3efe6]">Mazo A · 1 carta</p>
              <p className="text-xs text-[#b7b1a5]">5 misiones secretas de actitud y acción</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-[#11161b] border border-[#78b4d6]/28 p-3.5">
            <MessageSquareQuote className="w-5 h-5 text-[#a3d0eb] shrink-0" aria-hidden="true" />
            <div className="text-left">
              <p className="text-sm font-semibold text-[#f3efe6]">Mazo B · 1 carta</p>
              <p className="text-xs text-[#b7b1a5]">5 palabras random para colar en charlas</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-[#1d1512] border border-[#d98a6c]/30 p-3.5">
            <Users className="w-5 h-5 text-[#eba88e] shrink-0" aria-hidden="true" />
            <div className="text-left">
              <p className="text-sm font-semibold text-[#f3efe6]">Mazo C · 1 dupla</p>
              <p className="text-xs text-[#b7b1a5]">3 misiones en pareja con compañero conocido</p>
            </div>
          </div>
        </div>

        <p className="text-xs text-center text-[#9c9890] leading-relaxed">
          Código de honor: no mostrés tu pantalla ni mires las ajenas.
        </p>

        <button
          type="button"
          onClick={onDismiss}
          className="w-full min-h-[52px] px-5 rounded-xl bg-[#d4af37] hover:bg-[#e9cf74] text-[#0f1115] font-bold text-sm sm:text-[15px] tracking-wide active:scale-[0.98] transition-all cursor-pointer"
        >
          ¡Entendido, a elegir!
        </button>
      </div>
    </div>
  );
}
