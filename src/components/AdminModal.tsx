import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Loader2,
  Lock,
  RefreshCw,
  RotateCcw,
  Shield,
  Unlock,
  X,
} from 'lucide-react';
import { DECK_META, type DeckId } from '../data/decks';
import {
  fetchAdminRecords,
  isUsingDemoMode,
  releaseProfile,
  resetAllProfiles,
  type ProfileAdminRecord,
} from '../lib/deckService';
import {
  fetchAllDuoReveal,
  releaseDuoProfile,
  resetDuoDeck,
  type DuoRevealEntry,
} from '../lib/duoService';

const HOST_PIN = '2026';

export type AdminTabId = 'A' | 'B' | 'C';

interface AdminModalProps {
  initialDeckId?: AdminTabId;
  onDuoReset?: () => void;
  onClose: () => void;
}

function formatClaimTime(ms: number | null): string {
  if (!ms) return '—';
  try {
    return new Intl.DateTimeFormat('es-AR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date(ms));
  } catch {
    return '—';
  }
}

export function AdminModal({ initialDeckId = 'A', onDuoReset, onClose }: AdminModalProps) {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTabId>(initialDeckId);

  const [records, setRecords] = useState<ProfileAdminRecord[]>([]);
  const [duoEntries, setDuoEntries] = useState<DuoRevealEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [resettingAll, setResettingAll] = useState(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const [confirmReleaseId, setConfirmReleaseId] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const isC = activeTab === 'C';
  const deckLabel = isC ? 'Mazo C' : DECK_META[activeTab as DeckId].label;

  const loadTab = useCallback(async (tab: AdminTabId) => {
    setLoading(true);
    setActionError(null);
    try {
      if (tab === 'C') {
        const data = await fetchAllDuoReveal();
        setDuoEntries(data);
      } else {
        const data = await fetchAdminRecords(tab);
        setRecords(data);
      }
    } catch {
      setActionError(`No pudimos cargar el estado del Mazo ${tab}. Intentá nuevamente.`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (unlocked) {
      setConfirmReleaseId(null);
      setConfirmResetAll(false);
      void loadTab(activeTab);
    }
  }, [unlocked, activeTab, loadTab]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === HOST_PIN) {
      setPinError(false);
      setUnlocked(true);
    } else {
      setPinError(true);
      setPinInput('');
    }
  };

  const handleReleaseOne = async (profileId: number) => {
    setBusyId(profileId);
    setActionError(null);
    try {
      if (activeTab === 'C') {
        await releaseDuoProfile(profileId);
        onDuoReset?.();
      } else {
        await releaseProfile(profileId, activeTab);
      }
      setConfirmReleaseId(null);
      await loadTab(activeTab);
    } catch {
      setActionError(`No se pudo liberar el perfil ${profileId} del ${deckLabel}.`);
    } finally {
      setBusyId(null);
    }
  };

  const handleResetAll = async () => {
    setResettingAll(true);
    setActionError(null);
    try {
      if (activeTab === 'C') {
        await resetDuoDeck();
        onDuoReset?.();
      } else {
        await resetAllProfiles(activeTab);
      }
      setConfirmResetAll(false);
      await loadTab(activeTab);
    } catch {
      setActionError(`No se pudo reiniciar el ${deckLabel}. Revisá la conexión.`);
    } finally {
      setResettingAll(false);
    }
  };

  const handleCopyShareLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  const claimedCount = isC
    ? duoEntries.filter((e) => e.occupancy > 0).length
    : records.filter((r) => r.claimed).length;
  const maxCount = isC ? 8 : 20;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal relative w-full sm:max-w-xl max-h-[90dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#1a1d24] border-t sm:border border-[#d4af37]/30 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#d4af37] shrink-0" aria-hidden="true" />
            <div>
              <h2
                id="admin-modal-title"
                className="font-display text-xl sm:text-2xl font-semibold text-[#f3efe6] leading-tight"
              >
                Panel de Anfitrión
              </h2>
              <p className="text-xs text-[#9c9890]">
                {unlocked
                  ? isUsingDemoMode()
                    ? 'Modo prueba local'
                    : 'Sincronizado con Firestore'
                  : 'Acceso protegido con PIN'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de anfitrión"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#a6a29a] hover:text-[#f3efe6] hover:bg-white/5 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Locked: PIN Gate */}
        {!unlocked ? (
          <form onSubmit={handlePinSubmit} className="p-6 pb-safe space-y-5">
            <div className="text-center space-y-2">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-[#0f1115] border border-[#d4af37]/25 flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#d4af37]" aria-hidden="true" />
              </div>
              <p className="text-sm text-[#c7c2b8]">
                Ingresá el PIN de anfitrión para administrar los Mazos A, B y C, liberar lugares o reiniciar una ronda.
              </p>
            </div>

            <div className="max-w-[220px] mx-auto space-y-2">
              <label htmlFor="admin-pin-input" className="sr-only">
                PIN de anfitrión
              </label>
              <input
                id="admin-pin-input"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                maxLength={6}
                placeholder="••••"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError(false);
                }}
                autoFocus
                className={[
                  'w-full min-h-[54px] text-center font-mono text-2xl tracking-[0.5em] rounded-xl bg-[#0f1115] border text-[#f3efe6] placeholder:text-[#4e4c48] focus:outline-none transition-colors',
                  pinError
                    ? 'border-[#b83b4a] focus:border-[#d46170]'
                    : 'border-white/15 focus:border-[#d4af37]',
                ].join(' ')}
              />
              {pinError && (
                <p role="alert" className="text-xs text-center text-[#f09ca7]">
                  PIN incorrecto. Probá de nuevo.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full min-h-[50px] rounded-xl bg-[#d4af37] text-[#0f1115] font-bold text-sm tracking-wide hover:bg-[#e9cf74] active:scale-[0.98] transition-all cursor-pointer"
            >
              Desbloquear panel
            </button>
          </form>
        ) : (
          <>
            {/* 3-Deck Switcher inside Admin Panel */}
            <div className="px-6 pt-3.5 pb-3 border-b border-white/8 bg-[#14171d] space-y-3 shrink-0">
              <div
                role="tablist"
                aria-label="Seleccionar mazo para administrar"
                className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#0f1115] border border-white/10"
              >
                {(['A', 'B', 'C'] as AdminTabId[]).map((tab) => {
                  const selected = activeTab === tab;
                  const label =
                    tab === 'A' ? 'Mazo A' : tab === 'B' ? 'Mazo B' : 'Mazo C';
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab)}
                      className={[
                        'min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer',
                        selected
                          ? tab === 'C'
                            ? 'bg-[#d98a6c]/20 text-[#eba88e] border border-[#d98a6c]/45'
                            : tab === 'B'
                              ? 'bg-[#78b4d6]/20 text-[#a3d0eb] border border-[#78b4d6]/40'
                              : 'bg-[#d4af37]/18 text-[#e9cf74] border border-[#d4af37]/40'
                          : 'text-[#9c9890] hover:text-[#f3efe6] border border-transparent',
                      ].join(' ')}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Toolbar */}
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm text-[#d6d1c8] tabular-nums">
                  <strong className="text-[#f3efe6] font-semibold">{claimedCount}</strong> / {maxCount}{' '}
                  {isC ? 'duplas activas' : 'elegidos'}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="min-h-[38px] px-3 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-[#f3efe6] flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#86d2a4]" aria-hidden="true" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#d4af37]" aria-hidden="true" />
                        Copiar link
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => void loadTab(activeTab)}
                    disabled={loading}
                    aria-label="Actualizar lista"
                    className="min-w-[38px] min-h-[38px] rounded-lg bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#d6d1c8] cursor-pointer transition-colors disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Records List */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-2">
              {actionError && (
                <div className="p-3 rounded-xl bg-[#33161c] border border-[#b83b4a]/50 text-xs text-[#f5b4bc] mb-3">
                  {actionError}
                </div>
              )}

              {loading && (isC ? duoEntries.length === 0 : records.length === 0) ? (
                <div className="py-10 flex items-center justify-center gap-2 text-sm text-[#a6a29a]">
                  <Loader2
                    className={`w-4 h-4 animate-spin ${isC ? 'text-[#d98a6c]' : activeTab === 'B' ? 'text-[#78b4d6]' : 'text-[#d4af37]'}`}
                    aria-hidden="true"
                  />
                  Cargando cartas...
                </div>
              ) : isC ? (
                <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#13161c] overflow-hidden">
                  {duoEntries.map((entry) => (
                    <div
                      key={entry.profileId}
                      className="flex items-center justify-between gap-3 px-4 py-3 min-h-[62px]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={[
                            'w-8 h-8 rounded-lg flex items-center justify-center font-display text-base font-bold tabular-nums shrink-0 border',
                            entry.occupancy === 2
                              ? 'bg-[#2c151b] border-[#8f2534]/50 text-[#f09ca7]'
                              : entry.occupancy === 1
                                ? 'bg-[#2e2615] border-[#d4af37]/45 text-[#e9cf74]'
                                : 'bg-[#1a1d24] border-white/10 text-[#9c9890]',
                          ].join(' ')}
                        >
                          {entry.profileId}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#f3efe6] truncate">
                            A: {entry.slotA?.nickname || 'Libre'} · B:{' '}
                            {entry.slotB?.nickname || 'Libre'}
                          </p>
                          <p className="text-xs text-[#8f8c85] tabular-nums">
                            {entry.occupancy}/2 cupos ocupados
                          </p>
                        </div>
                      </div>

                      {entry.occupancy > 0 && (
                        <div className="shrink-0">
                          {confirmReleaseId === entry.profileId ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={busyId === entry.profileId}
                                onClick={() => void handleReleaseOne(entry.profileId)}
                                className="min-h-[36px] px-2.5 rounded-lg bg-[#8f2534] text-[#f3efe6] text-xs font-semibold hover:bg-[#a62d3f] cursor-pointer disabled:opacity-50 whitespace-nowrap"
                              >
                                {busyId === entry.profileId ? 'Liberando...' : 'Confirmar'}
                              </button>
                              <button
                                type="button"
                                disabled={busyId === entry.profileId}
                                onClick={() => setConfirmReleaseId(null)}
                                className="min-h-[36px] px-2 rounded-lg text-[#a6a29a] hover:text-[#f3efe6] text-xs cursor-pointer"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmReleaseId(entry.profileId)}
                              className="min-h-[38px] px-3 rounded-lg border border-white/12 bg-white/[0.04] hover:border-[#d98a6c]/55 hover:text-[#eba88e] text-xs font-medium text-[#d6d1c8] flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                            >
                              <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                              Vaciar
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#13161c] overflow-hidden">
                  {records.map((rec) => (
                    <div
                      key={rec.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 min-h-[58px]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={[
                            'w-8 h-8 rounded-lg flex items-center justify-center font-display text-base font-bold tabular-nums shrink-0 border',
                            rec.claimed
                              ? 'bg-[#2c151b] border-[#8f2534]/50 text-[#f09ca7]'
                              : 'bg-[#1a1d24] border-white/10 text-[#9c9890]',
                          ].join(' ')}
                        >
                          {rec.id}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#f3efe6] truncate">
                            {rec.claimed ? rec.nickname || 'Sin apodo' : 'Disponible'}
                          </p>
                          <p className="text-xs text-[#8f8c85] tabular-nums">
                            {rec.claimed
                              ? `Tomado · ${formatClaimTime(rec.claimedAtMs)}`
                              : 'Libre'}
                          </p>
                        </div>
                      </div>

                      {rec.claimed && (
                        <div className="shrink-0">
                          {confirmReleaseId === rec.id ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={busyId === rec.id}
                                onClick={() => void handleReleaseOne(rec.id)}
                                className="min-h-[36px] px-2.5 rounded-lg bg-[#8f2534] text-[#f3efe6] text-xs font-semibold hover:bg-[#a62d3f] cursor-pointer disabled:opacity-50 whitespace-nowrap"
                              >
                                {busyId === rec.id ? 'Liberando...' : 'Confirmar'}
                              </button>
                              <button
                                type="button"
                                disabled={busyId === rec.id}
                                onClick={() => setConfirmReleaseId(null)}
                                className="min-h-[36px] px-2 rounded-lg text-[#a6a29a] hover:text-[#f3efe6] text-xs cursor-pointer"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmReleaseId(rec.id)}
                              className="min-h-[38px] px-3 rounded-lg border border-white/12 bg-white/[0.04] hover:border-[#d4af37]/50 hover:text-[#e9cf74] text-xs font-medium text-[#d6d1c8] flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                            >
                              <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                              Liberar
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Reset Active Deck */}
            <div className="p-4 sm:px-6 pb-safe border-t border-white/10 bg-[#1a1d24] shrink-0 space-y-2">
              {!confirmResetAll ? (
                <button
                  type="button"
                  disabled={claimedCount === 0 || resettingAll}
                  onClick={() => setConfirmResetAll(true)}
                  className="w-full min-h-[48px] px-4 rounded-xl bg-[#2a1419] border border-[#8f2534]/55 text-[#f2b3bc] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#381920] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Reiniciar todo el {deckLabel}
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-center text-[#f5b4bc]">
                    ¿Seguro? Esto libera todas las cartas del {deckLabel} sin afectar a los otros mazos.
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={resettingAll}
                      onClick={() => setConfirmResetAll(false)}
                      className="min-h-[46px] rounded-xl bg-white/[0.06] text-[#f3efe6] text-sm font-medium hover:bg-white/[0.1] cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      disabled={resettingAll}
                      onClick={() => void handleResetAll()}
                      className="min-h-[46px] rounded-xl bg-[#8f2534] text-[#f3efe6] text-sm font-bold hover:bg-[#a62d3f] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {resettingAll ? (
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
