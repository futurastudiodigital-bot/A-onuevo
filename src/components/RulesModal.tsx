import { EyeOff, ShieldCheck, Trophy, Users, X } from 'lucide-react';

interface RulesModalProps {
  onClose: () => void;
}

export function RulesModal({ onClose }: RulesModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal relative w-full sm:max-w-lg max-h-[88dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#1a1d24] border-t sm:border border-[#d4af37]/30 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-4 border-b border-white/10 shrink-0">
          <div>
            <p className="text-xs font-medium text-[#d4af37]">Mazo A · Año Nuevo</p>
            <h2
              id="rules-modal-title"
              className="font-display text-2xl font-semibold text-[#f3efe6]"
            >
              Cómo jugar
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar reglas"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#a6a29a] hover:text-[#f3efe6] hover:bg-white/5 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 space-y-6 overflow-y-auto text-sm sm:text-[15px] text-[#d6d1c8] leading-relaxed">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#f3efe6] font-semibold">
              <Users className="w-4 h-4 text-[#d4af37]" aria-hidden="true" />
              <span>Dinámica de la noche</span>
            </div>
            <ol className="space-y-2.5 list-decimal list-inside text-[#cbc6bc]">
              <li>
                Cada jugador elige <strong className="text-[#f3efe6]">una sola carta disponible</strong> del 1 al 20. Apenas la confirmás, queda bloqueada para todos los demás celulares.
              </li>
              <li>
                Leé tu rol secreto y tus 5 misiones. Podés cerrar la pestaña y volver a abrir el link desde tu mismo celular cuando quieras.
              </li>
              <li>
                Durante la cena o sobremesa, cumplí tus misiones con naturalidad y sin delatarte. Marcá las que vayas logrando en tu checklist privado.
              </li>
              <li>
                Al cierre, hagan la ronda de acusaciones y revelen sus cartas para validar cada misión en voz alta.
              </li>
            </ol>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-[#f3efe6] font-semibold">
              <Trophy className="w-4 h-4 text-[#d4af37]" aria-hidden="true" />
              <span>Puntaje</span>
            </div>
            <div className="divide-y divide-white/8 rounded-2xl bg-[#13161c] border border-white/8 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-[#86d2a4] font-medium">Misión Fácil</span>
                <span className="font-semibold text-[#f3efe6] tabular-nums">1 pt</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-[#e9cf74] font-medium">Misión Media</span>
                <span className="font-semibold text-[#f3efe6] tabular-nums">2 pts</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-[#f09ca7] font-medium">Misión Difícil</span>
                <span className="font-semibold text-[#f3efe6] tabular-nums">3 pts</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-[#f3efe6] font-medium">Acusación correcta</span>
                <span className="font-semibold text-[#d4af37] tabular-nums">+1 pt</span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-[#f3efe6] font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" aria-hidden="true" />
              <span>Código de honor</span>
            </div>
            <p className="text-[#cbc6bc]">
              Prohibido mirar pantallas ajenas o entrar a números que no elegiste. Si alguien pasa cerca de tu celular, usá el botón{' '}
              <span className="inline-flex items-center gap-1 text-[#f3efe6] font-medium">
                <EyeOff className="w-3.5 h-3.5 text-[#d4af37]" aria-hidden="true" />
                Ocultar pantalla rápido
              </span>
              .
            </p>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 sm:px-6 pb-safe border-t border-white/10 bg-[#1a1d24] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[48px] rounded-xl bg-[#d4af37] text-[#0f1115] font-bold text-sm tracking-wide hover:bg-[#e9cf74] active:scale-[0.98] transition-all cursor-pointer"
          >
            Entendido, a jugar
          </button>
        </div>
      </div>
    </div>
  );
}
