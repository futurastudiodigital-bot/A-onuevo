import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, KeyRound, Settings } from 'lucide-react';
import { AdminModal } from './components/AdminModal';
import { ConfirmClaimModal } from './components/ConfirmClaimModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MysteryCard, type CardVisualState } from './components/MysteryCard';
import { ProfileView } from './components/ProfileView';
import { RulesModal } from './components/RulesModal';
import { hashClaimToken } from './lib/crypto';
import {
  claimProfile,
  DeviceAlreadyHasProfileError,
  isUsingDemoMode,
  ProfileAlreadyClaimedError,
  subscribeDeckStatus,
  type ProfilePublicStatus,
} from './lib/deckService';
import { getLocalClaimToken } from './lib/storage';

import { getProfileById, MAZO_A_PROFILES, TOTAL_PROFILES } from './data/mazoA';

const HERO_BACKDROP = '/src/assets/images/nye_hero_backdrop_1798562108486.jpg';
const CARD_IDS = Array.from({ length: TOTAL_PROFILES }, (_, i) => i + 1);

function parseProfileRoute(): number | null {
  if (typeof window === 'undefined') return null;

  // 1) Support hash routes: #/perfil/3 or #perfil/3
  const hashMatch = window.location.hash.match(/^#\/?perfil\/(\d{1,2})\/?$/i);
  if (hashMatch) {
    const id = Number.parseInt(hashMatch[1], 10);
    if (Number.isInteger(id) && id >= 1 && id <= TOTAL_PROFILES) return id;
    return -1; // invalid profile number sentinel
  }

  // 2) Support direct path routes: /perfil/3 (for Vercel SPA rewrites)
  const pathMatch = window.location.pathname.match(/^\/perfil\/(\d{1,2})\/?$/i);
  if (pathMatch) {
    const id = Number.parseInt(pathMatch[1], 10);
    if (Number.isInteger(id) && id >= 1 && id <= TOTAL_PROFILES) return id;
    return -1;
  }

  return null;
}

function navigateToProfile(id: number): void {
  window.location.hash = `#/perfil/${id}`;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function navigateHome(): void {
  if (window.location.pathname.match(/^\/perfil\//i)) {
    window.history.pushState(null, '', '/');
  }
  window.location.hash = '';
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function PintaBardoApp() {
  const [routeProfileId, setRouteProfileId] = useState<number | null>(() =>
    parseProfileRoute()
  );
  const [statuses, setStatuses] = useState<Record<number, ProfilePublicStatus>>({});
  const [statusLoaded, setStatusLoaded] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  // Locally owned profile IDs whose SHA-256 hash matches Firestore's claimHash
  const [ownedIds, setOwnedIds] = useState<Set<number>>(new Set());

  // Modals
  const [selectedForClaim, setSelectedForClaim] = useState<number | null>(null);
  const [isClaiming, setIsClaiming] = useState(false);
  const [claimError, setClaimError] = useState<string | null>(null);
  const [showRules, setShowRules] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const demoMode = isUsingDemoMode();

  // Sync route changes from browser back/forward or manual hash edits
  useEffect(() => {
    const handleRouteChange = () => {
      setRouteProfileId(parseProfileRoute());
    };
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Real-time Firestore listener (or local demo listener)
  useEffect(() => {
    const unsubscribe = subscribeDeckStatus(
      (nextStatuses) => {
        setStatuses(nextStatuses);
        setStatusLoaded(true);
        setSyncError(null);
      },
      (msg) => {
        setSyncError(msg);
        setStatusLoaded(true);
      }
    );
    return unsubscribe;
  }, []);

  // Compute which claimed cards belong to THIS phone (matching local claimToken hash)
  useEffect(() => {
    let active = true;
    async function computeOwned() {
      const nextOwned = new Set<number>();
      for (const id of CARD_IDS) {
        const status = statuses[id];
        if (!status || !status.claimed || !status.claimHash) continue;
        const localToken = getLocalClaimToken(id);
        if (!localToken) continue;
        const localHash = await hashClaimToken(localToken);
        if (localHash === status.claimHash) {
          nextOwned.add(id);
        }
      }
      if (active) {
        setOwnedIds(nextOwned);
      }
    }
    void computeOwned();
    return () => {
      active = false;
    };
  }, [statuses]);

  const firstOwnedId = useMemo(() => {
    const arr = Array.from(ownedIds).sort((a, b) => a - b);
    return arr.length > 0 ? arr[0] : null;
  }, [ownedIds]);

  const handleCardSelect = useCallback(
    (id: number) => {
      const status = statuses[id];
      if (firstOwnedId !== null) {
        if (id === firstOwnedId) {
          navigateToProfile(id);
        }
        return;
      }
      if (status?.claimed) {
        // Double safety guard: never open a taken card's claim modal
        return;
      }
      setClaimError(null);
      setSelectedForClaim(id);
    },
    [statuses, firstOwnedId]
  );

  const handleConfirmClaim = useCallback(
    async (nickname: string) => {
      if (!selectedForClaim) return;
      const targetId = selectedForClaim;
      if (firstOwnedId !== null && firstOwnedId !== targetId) {
        setSelectedForClaim(null);
        navigateToProfile(firstOwnedId);
        return;
      }
      setIsClaiming(true);
      setClaimError(null);
      try {
        await claimProfile(targetId, nickname);
        setOwnedIds(new Set([targetId]));
        setSelectedForClaim(null);
        navigateToProfile(targetId);
      } catch (error) {
        if (error instanceof DeviceAlreadyHasProfileError) {
          setOwnedIds(new Set([error.existingProfileId]));
          setSelectedForClaim(null);
          navigateToProfile(error.existingProfileId);
        } else if (error instanceof ProfileAlreadyClaimedError) {
          setClaimError(
            'Alguien eligió este perfil un instante antes que vos. Cerrá esta ventana y elegí otro número disponible.'
          );
        } else {
          setClaimError(
            'No pudimos bloquear el perfil. Revisá tu conexión e intentá de nuevo.'
          );
        }
      } finally {
        setIsClaiming(false);
      }
    },
    [selectedForClaim, firstOwnedId]
  );

  const stats = useMemo(() => {
    let available = 0;
    let taken = 0;
    for (const id of CARD_IDS) {
      if (statuses[id]?.claimed) {
        taken += 1;
      } else {
        available += 1;
      }
    }
    return { available, taken };
  }, [statuses]);

  const handleProfileClaimed = useCallback((id: number) => {
    setOwnedIds(new Set([id]));
  }, []);

  // Render private profile view when navigating to /perfil/:id
  if (routeProfileId !== null) {
    return (
      <ProfileView
        profileId={routeProfileId}
        status={routeProfileId >= 1 ? statuses[routeProfileId] : undefined}
        statusLoaded={statusLoaded}
        ownedProfileId={firstOwnedId}
        onProfileClaimed={handleProfileClaimed}
        onGoToProfile={navigateToProfile}
        onBackHome={navigateHome}
      />
    );
  }

  return (
    <div className="min-h-dvh bg-[#0f1115] text-[#f3efe6] flex flex-col">
      {/* Subtle Demo Mode Banner (only shown if Firebase credentials are placeholders) */}
      {demoMode && (
        <div
          role="status"
          className="w-full px-4 py-2 bg-[#2a2210] border-b border-[#d4af37]/30 text-center text-xs text-[#f0dca0]"
        >
          Modo prueba local — Conectá Firebase para bloquear perfiles entre distintos celulares
        </div>
      )}

      {/* Hero Header with moody New Year's Eve candlelit backdrop */}
      <header className="relative overflow-hidden border-b border-white/8">
        {!heroImgFailed && (
          <img
            src={HERO_BACKDROP}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0f1115]/60 via-[#0f1115]/78 to-[#0f1115]"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-7 sm:pb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#d4af37] tracking-wide">
                Mazo A · Edición Año Nuevo
              </p>
              <h1 className="font-display text-[clamp(2rem,5.2vw,3.35rem)] font-bold text-[#f3efe6] leading-[1.08] tracking-tight text-balance">
                Pinta Bardo — El Infiltrado
              </h1>
              <p className="text-sm sm:text-[15px] text-[#cbc6bc] leading-relaxed max-w-xl">
                Elegí una carta misteriosa del 1 al {TOTAL_PROFILES}. Cuando confirmás tu número, queda bloqueado al instante para todos los demás celulares.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowRules(true)}
                className="min-h-[44px] px-4 rounded-xl bg-[#1a1d24]/85 hover:bg-[#242934] border border-[#d4af37]/30 text-sm font-medium text-[#f3efe6] flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap backdrop-blur-sm"
              >
                <BookOpen className="w-4 h-4 text-[#d4af37]" aria-hidden="true" />
                Cómo jugar
              </button>
            </div>
          </div>

          {/* Quiet status strip (unboxed typographic metadata with separator) */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#c7c2b8] tabular-nums">
              <span>
                <strong className="text-[#f3efe6] font-semibold">
                  {statusLoaded ? stats.available : String(TOTAL_PROFILES)}
                </strong>{' '}
                disponibles
              </span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>
                <strong className="text-[#e69ca6] font-semibold">
                  {statusLoaded ? stats.taken : '0'}
                </strong>{' '}
                ocupadas
              </span>
            </div>

            {firstOwnedId !== null && (
              <button
                type="button"
                onClick={() => navigateToProfile(firstOwnedId)}
                className="min-h-[40px] px-3.5 rounded-lg bg-[#d4af37]/15 hover:bg-[#d4af37]/25 border border-[#d4af37]/45 text-xs sm:text-sm font-semibold text-[#f0da8d] flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <KeyRound className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Volver a tu perfil N.º {firstOwnedId}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Card Selection Grid */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-10">
        {syncError && (
          <div
            role="alert"
            className="mb-5 p-4 rounded-2xl bg-[#33161c] border border-[#b83b4a]/50 text-sm text-[#f5b4bc]"
          >
            {syncError}
          </div>
        )}

        {firstOwnedId !== null && (
          <div className="mb-6 rounded-2xl bg-[#1a1d24] border border-[#d4af37]/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center shrink-0">
                <KeyRound className="w-5 h-5 text-[#e9cf74]" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#f3efe6]">
                  Ya elegiste el Perfil N.º {firstOwnedId}
                </p>
                <p className="text-xs sm:text-sm text-[#c7c2b8]">
                  Las demás cartas quedaron deshabilitadas en este celular para que no puedas elegir ni cambiar de perfil.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigateToProfile(firstOwnedId)}
              className="min-h-[44px] px-4 rounded-xl bg-[#d4af37] text-[#0f1115] font-bold text-sm hover:bg-[#e9cf74] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Ver mis misiones
            </button>
          </div>
        )}

        <section aria-label={`Cartas misteriosas del 1 al ${TOTAL_PROFILES}`}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-5">
            {MAZO_A_PROFILES.map((profile) => {
              const status = statuses[profile.id];
              let visualState: CardVisualState = 'available';
              if (firstOwnedId !== null) {
                if (profile.id === firstOwnedId) {
                  visualState = 'own';
                } else if (status?.claimed) {
                  visualState = 'taken';
                } else {
                  visualState = 'lockedByOwn';
                }
              } else if (status?.claimed) {
                visualState = 'taken';
              }
              return (
                <MysteryCard
                  key={profile.id}
                  id={profile.id}
                  teaserTitle={profile.teaserTitle}
                  state={visualState}
                  onSelect={handleCardSelect}
                />
              );
            })}
          </div>
        </section>
      </main>

      {/* Quiet Footer with discreet host admin gear */}
      <footer className="mt-auto border-t border-white/8 bg-[#0c0e12]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 pb-safe flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#8a867e]">
            <span>Pinta Bardo</span>
            <span aria-hidden="true">·</span>
            <span>Mazo A</span>
            <span aria-hidden="true">·</span>
            <span>Año Nuevo</span>
          </div>

          <button
            type="button"
            onClick={() => setShowAdmin(true)}
            aria-label="Abrir panel de anfitrión"
            title="Panel de anfitrión"
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-[#7d7a74] hover:text-[#d4af37] hover:bg-white/5 transition-colors cursor-pointer"
          >
            <Settings className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>
      </footer>

      {/* Modals */}
      {selectedForClaim !== null && (
        <ConfirmClaimModal
          profileId={selectedForClaim}
          teaserTitle={getProfileById(selectedForClaim)?.teaserTitle}
          isSubmitting={isClaiming}
          errorMessage={claimError}
          onConfirm={handleConfirmClaim}
          onCancel={() => {
            if (!isClaiming) setSelectedForClaim(null);
          }}
        />
      )}

      {showRules && <RulesModal onClose={() => setShowRules(false)} />}

      {showAdmin && <AdminModal onClose={() => setShowAdmin(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PintaBardoApp />
    </ErrorBoundary>
  );
}
