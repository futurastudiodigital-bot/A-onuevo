import { useCallback, useEffect, useState } from 'react';
import { Eye, Loader2, RefreshCw, RotateCcw, Users, X } from 'lucide-react';
import { DIFFICULTY_META } from '../data/mazoA';
import { getDuoProfileById } from '../data/mazoC';
import { fetchAllDuoReveal, resetDuoDeck, type DuoRevealEntry } from '../lib/duoService';

interface DuoRevealModalProps {
  onDeckReset: () => void;
  onClose: () => void;
}

export function DuoRevealModal({ onDeckReset, onClose }: DuoRevealModalProps) {
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [entries, setEntries] = useState<DuoRevealEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);

  const loadReveal = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllDuoReveal();
      setEntries(data);
    } catch {
      setError('No pudimos cargar las parejas del Mazo C. Revisá tu conexión.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (revealed) {
      void loadReveal();
    }
  }, [revealed, loadReveal]);

  const handleResetDeck = async () => {
    setResetting(true);
    setError(null);
    try {
      await resetDuoDeck();
      setConfirmReset(false);
      onDeckReset();
      await loadReveal();
    } catch {
      setError('No se pudo reiniciar el Mazo C. Intentá nuevamente.');
    } finally {
      setResetting(false);
    }
  };

  const occupiedCount = entries.filter((e) => e.occupancy > 0).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="duo-reveal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal relative w-full sm:max-w-2xl max-h-[90dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#1a1d24] border-t sm:border border-[#d98a6c]/35 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-[#eba88e] shrink-0" aria-hidden="true" />
            <div>
              <h2
                id="duo-reveal-title"
                className="font-display text-xl sm:text-2xl font-semibold text-[#f3efe6] leading-tight"
              >
                Cierre de ronda · Mazo C
              </h2>
              <p className="text-xs text-[#9c9890]">
                Revelación de parejas y verificación de misiones
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar cierre de ronda"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#a6a29a] hover:text-[#f3efe6] hover:bg-white/5 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Gate before revealing names */}
        {!revealed ? (
          <div className="p-6 sm:p-8 pb-safe text-center space-y-5">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#261a16] border border-[#d98a6c]/40 flex items-center justify-center">
              <Eye className="w-6 h-6 text-[#eba88e]" aria-hidden="true" />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="font-display text-2xl font-semibold text-[#f3efe6]">
                ¿Revelar todas las duplas ahora?
              </h3>
              <p className="text-sm text-[#c7c2b8] leading-relaxed">
                Esto va a mostrar en esta pantalla qué nombres ocuparon cada uno de los 8 perfiles del Mazo C y sus 3 misiones para validarlas en voz alta.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-1">
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="min-h-[50px] px-6 rounded-xl bg-[#d98a6c] hover:bg-[#eba88e] text-[#0f1115] font-bold text-sm tracking-wide cursor-pointer transition-colors"
              >
                Sí, revelar parejas
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[50px] px-5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-[#f3efe6] font-medium text-sm cursor-pointer transition-colors"
              >
                Todavía no
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Toolbar */}
            <div className="px-6 py-3 border-b border-white/8 bg-[#14171d] flex items-center justify-between gap-3 shrink-0">
              <p className="text-xs sm:text-sm text-[#d6d1c8] tabular-nums">
                <strong className="text-[#f3efe6]">{occupiedCount}</strong> / 8 perfiles con jugadores
              </p>
              <button
                type="button"
                onClick={() => void loadReveal()}
                disabled={loading}
                aria-label="Actualizar revelación"
                className="min-w-[38px] min-h-[38px] rounded-lg bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#d6d1c8] cursor-pointer disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-3">
              {error && (
                <div className="p-3 rounded-xl bg-[#33161c] border border-[#b83b4a]/50 text-xs text-[#f5b4bc]">
                  {error}
                </div>
              )}

              {loading && entries.length === 0 ? (
                <div className="py-10 flex items-center justify-center gap-2 text-sm text-[#a6a29a]">
                  <Loader2 className="w-4 h-4 animate-spin text-[#d98a6c]" aria-hidden="true" />
                  Revelando parejas...
                </div>
              ) : (
                entries.map((entry) => {
                  const profile = getDuoProfileById(entry.profileId);
                  if (!profile) return null;

                  return (
                    <div
                      key={entry.profileId}
                      className={[
                        'rounded-2xl border p-4 space-y-3',
                        entry.occupancy === 2
                          ? 'bg-[#1a1f1d] border-[#5ab883]/35'
                          : entry.occupancy === 1
                            ? 'bg-[#1d1a15] border-[#d4af37]/30'
                            : 'bg-[#13161c] border-white/8 opacity-75',
                      ].join(' ')}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-medium text-[#eba88e] tabular-nums">
                            Perfil {profile.id} · {entry.occupancy}/2
                          </p>
                          <h3 className="font-display text-lg font-semibold text-[#f3efe6]">
                            {profile.name}
                          </h3>
                        </div>
                        <div className="text-right text-xs sm:text-sm space-y-0.5 shrink-0">
                          <p className="text-[#dcd7ce]">
                            <span className="text-[#9c9890]">A:</span>{' '}
                            <strong className={entry.slotA ? 'text-[#f3efe6]' : 'text-[#6c7078] font-normal'}>
                              {entry.slotA?.nickname || 'Libre'}
                            </strong>
                          </p>
                          <p className="text-[#dcd7ce]">
                            <span className="text-[#9c9890]">B:</span>{' '}
                            <strong className={entry.slotB ? 'text-[#f3efe6]' : 'text-[#6c7078] font-normal'}>
                              {entry.slotB?.nickname || 'Libre'}
                            </strong>
                          </p>
                        </div>
                      </div>

                      {entry.occupancy > 0 && (
                        <ul className="space-y-1.5 pt-2 border-t border-white/8 text-xs sm:text-sm text-[#c7c2b8]">
                          {profile.missions.map((m) => {
                            const meta = DIFFICULTY_META[m.difficulty];
                            return (
                              <li key={m.id} className="flex items-start gap-2">
                                <span
                                  className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold shrink-0 mt-0.5 tabular-nums ${meta.bgClass} ${meta.borderClass} ${meta.textClass}`}
                                >
                                  {meta.label}
                                </span>
                                <span className="leading-snug">{m.description}</span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer: Reset Mazo C */}
            <div className="p-4 sm:px-6 pb-safe border-t border-white/10 bg-[#1a1d24] shrink-0 space-y-2">
              {!confirmReset ? (
                <button
                  type="button"
                  disabled={resetting}
                  onClick={() => setConfirmReset(true)}
                  className="w-full min-h-[48px] px-4 rounded-xl bg-[#2a1419] border border-[#8f2534]/55 text-[#f2b3bc] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#381920] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-40"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Reiniciar Mazo C para nueva ronda
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-center text-[#f5b4bc]">
                    ¿Seguro? Esto limpia las 8 duplas del Mazo C (no afecta a los Mazos A ni B).
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={resetting}
                      onClick={() => setConfirmReset(false)}
                      className="min-h-[46px] rounded-xl bg-white/[0.06] text-[#f3efe6] text-sm font-medium hover:bg-white/[0.1] cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      disabled={resetting}
                      onClick={() => void handleResetDeck()}
                      className="min-h-[46px] rounded-xl bg-[#8f2534] text-[#f3efe6] text-sm font-bold hover:bg-[#a62d3f] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {resetting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          Reiniciando...
                        </>
                      ) : (
                        'Sí, reiniciar'
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
