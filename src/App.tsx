import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Eye,
  KeyRound,
  MessageSquareQuote,
  RotateCcw,
  Settings,
  Theater,
  Users,
} from 'lucide-react';
import { AdminModal, type AdminTabId } from './components/AdminModal';
import { ConfirmClaimModal } from './components/ConfirmClaimModal';
import { DuoCard } from './components/DuoCard';
import { DuoProfileView } from './components/DuoProfileView';
import { DuoRevealModal } from './components/DuoRevealModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { JoinDuoModal } from './components/JoinDuoModal';
import { MysteryCard, type CardVisualState } from './components/MysteryCard';
import { ProfileView } from './components/ProfileView';
import { RulesModal } from './components/RulesModal';
import { WelcomeModal } from './components/WelcomeModal';
import {
  DECK_META,
  getDeckProfileById,
  getDeckProfiles,
  TOTAL_PROFILES,
  type DeckId,
} from './data/decks';
import { getDuoProfileById, MAZO_C_PROFILES, TOTAL_DUO_PROFILES } from './data/mazoC';
import { hashClaimToken } from './lib/crypto';
import {
  claimProfile,
  DeviceAlreadyHasProfileError,
  isUsingDemoMode,
  ProfileAlreadyClaimedError,
  subscribeDeckStatus,
  type ProfilePublicStatus,
} from './lib/deckService';
import {
  DeviceAlreadyInDuoError,
  DuoFullError,
  joinDuoProfile,
  resetDuoDeck,
  subscribeDuoStatus,
  verifyLocalDuoClaim,
  type DuoPublicStatus,
  type LocalDuoClaim,
} from './lib/duoService';
import { getLocalClaimToken } from './lib/storage';

const HERO_BACKDROP = '/src/assets/images/nye_hero_backdrop_1798562108486.jpg';
const CARD_IDS = Array.from({ length: TOTAL_PROFILES }, (_, i) => i + 1);
const DUO_IDS = Array.from({ length: TOTAL_DUO_PROFILES }, (_, i) => i + 1);

interface AppRoute {
  tab: AdminTabId; // 'A' | 'B' | 'C'
  profileId: number | null;
}

function parseRoute(): AppRoute {
  if (typeof window === 'undefined') return { tab: 'A', profileId: null };

  const hash = window.location.hash;
  const path = window.location.pathname;

  // 1) Explicit deck profile route: #/mazo/c/perfil/3, #/mazo/b/perfil/3, /mazo/a/perfil/3
  const hashDeckProfile = hash.match(/^#\/?mazo\/([abc])\/perfil\/(\d{1,2})\/?$/i);
  if (hashDeckProfile) {
    const tab = hashDeckProfile[1].toUpperCase() as AdminTabId;
    const max = tab === 'C' ? TOTAL_DUO_PROFILES : TOTAL_PROFILES;
    const id = Number.parseInt(hashDeckProfile[2], 10);
    return {
      tab,
      profileId: Number.isInteger(id) && id >= 1 && id <= max ? id : -1,
    };
  }

  const pathDeckProfile = path.match(/^\/mazo\/([abc])\/perfil\/(\d{1,2})\/?$/i);
  if (pathDeckProfile) {
    const tab = pathDeckProfile[1].toUpperCase() as AdminTabId;
    const max = tab === 'C' ? TOTAL_DUO_PROFILES : TOTAL_PROFILES;
    const id = Number.parseInt(pathDeckProfile[2], 10);
    return {
      tab,
      profileId: Number.isInteger(id) && id >= 1 && id <= max ? id : -1,
    };
  }

  // 2) Legacy Mazo A profile route: #/perfil/3 or /perfil/3
  const hashLegacy = hash.match(/^#\/?perfil\/(\d{1,2})\/?$/i);
  if (hashLegacy) {
    const id = Number.parseInt(hashLegacy[1], 10);
    return {
      tab: 'A',
      profileId: Number.isInteger(id) && id >= 1 && id <= TOTAL_PROFILES ? id : -1,
    };
  }

  const pathLegacy = path.match(/^\/perfil\/(\d{1,2})\/?$/i);
  if (pathLegacy) {
    const id = Number.parseInt(pathLegacy[1], 10);
    return {
      tab: 'A',
      profileId: Number.isInteger(id) && id >= 1 && id <= TOTAL_PROFILES ? id : -1,
    };
  }

  // 3) Deck home tab route: #/mazo/a | #/mazo/b | #/mazo/c
  const hashDeckHome = hash.match(/^#\/?mazo\/([abc])\/?$/i);
  if (hashDeckHome) {
    return { tab: hashDeckHome[1].toUpperCase() as AdminTabId, profileId: null };
  }

  return { tab: 'A', profileId: null };
}

function navigateToProfile(tab: AdminTabId, id: number): void {
  if (tab === 'A') {
    window.location.hash = `#/perfil/${id}`;
  } else {
    window.location.hash = `#/mazo/${tab.toLowerCase()}/perfil/${id}`;
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function navigateToDeckHome(tab: AdminTabId): void {
  if (window.location.pathname.match(/^\/(mazo\/[abc]\/)?perfil\//i)) {
    window.history.pushState(null, '', '/');
  }
  window.location.hash = tab === 'A' ? '' : `#/mazo/${tab.toLowerCase()}`;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function PintaBardoApp() {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute());
  const activeTab = route.tab;

  // Mazos A & B state
  const [statusesByDeck, setStatusesByDeck] = useState<
    Record<DeckId, Record<number, ProfilePublicStatus>>
  >({ A: {}, B: {} });
  const [loadedByDeck, setLoadedByDeck] = useState<Record<DeckId, boolean>>({
    A: false,
    B: false,
  });
  const [syncErrorsByDeck, setSyncErrorsByDeck] = useState<Record<DeckId, string | null>>({
    A: null,
    B: null,
  });
  const [ownedIdsByDeck, setOwnedIdsByDeck] = useState<Record<DeckId, Set<number>>>({
    A: new Set(),
    B: new Set(),
  });

  // Mazo C state
  const [duoStatuses, setDuoStatuses] = useState<Record<number, DuoPublicStatus>>({});
  const [duoLoaded, setDuoLoaded] = useState(false);
  const [duoSyncError, setDuoSyncError] = useState<string | null>(null);
  const [localDuoClaim, setLocalDuoClaim] = useState<LocalDuoClaim | null>(null);

  // Modals
  const [selectedForClaim, setSelectedForClaim] = useState<{
    deckId: DeckId;
    id: number;
  } | null>(null);
  const [isClaiming, setIsClaiming] = useState(false);
  const [claimError, setClaimError] = useState<string | null>(null);

  const [selectedDuoForJoin, setSelectedDuoForJoin] = useState<number | null>(null);
  const [isJoiningDuo, setIsJoiningDuo] = useState(false);
  const [joinDuoError, setJoinDuoError] = useState<string | null>(null);
  const [showDuoReveal, setShowDuoReveal] = useState(false);
  const [confirmQuickDuoReset, setConfirmQuickDuoReset] = useState(false);
  const [isQuickResettingDuo, setIsQuickResettingDuo] = useState(false);

  const [showRules, setShowRules] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem('mision_imposible_welcome_seen_v1') !== '1';
    } catch {
      return true;
    }
  });
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleDismissWelcome = useCallback(() => {
    setShowWelcome(false);
    try {
      window.sessionStorage.setItem('mision_imposible_welcome_seen_v1', '1');
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const demoMode = isUsingDemoMode();

  // Route sync
  useEffect(() => {
    const handleRouteChange = () => setRoute(parseRoute());
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Real-time listeners for Mazos A, B, and C
  useEffect(() => {
    const unsubA = subscribeDeckStatus(
      'A',
      (next) => {
        setStatusesByDeck((prev) => ({ ...prev, A: next }));
        setLoadedByDeck((prev) => ({ ...prev, A: true }));
        setSyncErrorsByDeck((prev) => ({ ...prev, A: null }));
      },
      (msg) => {
        setSyncErrorsByDeck((prev) => ({ ...prev, A: msg }));
        setLoadedByDeck((prev) => ({ ...prev, A: true }));
      }
    );

    const unsubB = subscribeDeckStatus(
      'B',
      (next) => {
        setStatusesByDeck((prev) => ({ ...prev, B: next }));
        setLoadedByDeck((prev) => ({ ...prev, B: true }));
        setSyncErrorsByDeck((prev) => ({ ...prev, B: null }));
      },
      (msg) => {
        setSyncErrorsByDeck((prev) => ({ ...prev, B: msg }));
        setLoadedByDeck((prev) => ({ ...prev, B: true }));
      }
    );

    const unsubC = subscribeDuoStatus(
      (next) => {
        setDuoStatuses(next);
        setDuoLoaded(true);
        setDuoSyncError(null);
      },
      (msg) => {
        setDuoSyncError(msg);
        setDuoLoaded(true);
      }
    );

    return () => {
      unsubA();
      unsubB();
      unsubC();
    };
  }, []);

  // Compute owned cards independently for Mazos A & B
  useEffect(() => {
    let active = true;
    async function compute(deckId: DeckId, statuses: Record<number, ProfilePublicStatus>) {
      const next = new Set<number>();
      for (const id of CARD_IDS) {
        const st = statuses[id];
        if (!st || !st.claimed || !st.claimHash) continue;
        const token = getLocalClaimToken(id, deckId);
        if (!token) continue;
        const hash = await hashClaimToken(token);
        if (hash === st.claimHash) next.add(id);
      }
      if (active) setOwnedIdsByDeck((prev) => ({ ...prev, [deckId]: next }));
    }
    void compute('A', statusesByDeck.A);
    return () => {
      active = false;
    };
  }, [statusesByDeck.A]);

  useEffect(() => {
    let active = true;
    async function compute(deckId: DeckId, statuses: Record<number, ProfilePublicStatus>) {
      const next = new Set<number>();
      for (const id of CARD_IDS) {
        const st = statuses[id];
        if (!st || !st.claimed || !st.claimHash) continue;
        const token = getLocalClaimToken(id, deckId);
        if (!token) continue;
        const hash = await hashClaimToken(token);
        if (hash === st.claimHash) next.add(id);
      }
      if (active) setOwnedIdsByDeck((prev) => ({ ...prev, [deckId]: next }));
    }
    void compute('B', statusesByDeck.B);
    return () => {
      active = false;
    };
  }, [statusesByDeck.B]);

  // Verify local Mazo C duo claim whenever server status updates
  useEffect(() => {
    if (!duoLoaded) return;
    let active = true;
    async function checkDuo() {
      const verified = await verifyLocalDuoClaim(duoStatuses);
      if (active) setLocalDuoClaim(verified);
    }
    void checkDuo();
    return () => {
      active = false;
    };
  }, [duoStatuses, duoLoaded]);

  const ownedA = useMemo(() => {
    const arr = Array.from(ownedIdsByDeck.A).sort((a, b) => a - b);
    return arr.length > 0 ? arr[0] : null;
  }, [ownedIdsByDeck.A]);

  const ownedB = useMemo(() => {
    const arr = Array.from(ownedIdsByDeck.B).sort((a, b) => a - b);
    return arr.length > 0 ? arr[0] : null;
  }, [ownedIdsByDeck.B]);

  const statsByDeck = useMemo(() => {
    const calc = (statuses: Record<number, ProfilePublicStatus>) => {
      let available = 0;
      let taken = 0;
      for (const id of CARD_IDS) {
        if (statuses[id]?.claimed) taken += 1;
        else available += 1;
      }
      return { available, taken };
    };
    return { A: calc(statusesByDeck.A), B: calc(statusesByDeck.B) };
  }, [statusesByDeck]);

  const duoStats = useMemo(() => {
    let open = 0;
    let waiting = 0;
    let full = 0;
    for (const id of DUO_IDS) {
      const occ = duoStatuses[id]?.occupancy ?? 0;
      if (occ === 2) full += 1;
      else if (occ === 1) waiting += 1;
      else open += 1;
    }
    return { open, waiting, full, availableSlots: open + waiting };
  }, [duoStatuses]);

  // Mazo A/B handlers
  const handleCardSelect = useCallback(
    (id: number) => {
      if (activeTab === 'C') return;
      const currentOwnedId = activeTab === 'A' ? ownedA : ownedB;
      const status = statusesByDeck[activeTab][id];
      if (currentOwnedId !== null) {
        if (id === currentOwnedId) navigateToProfile(activeTab, id);
        return;
      }
      if (status?.claimed) return;
      setClaimError(null);
      setSelectedForClaim({ deckId: activeTab, id });
    },
    [activeTab, ownedA, ownedB, statusesByDeck]
  );

  const handleConfirmClaim = useCallback(
    async (nickname: string) => {
      if (!selectedForClaim) return;
      const { deckId, id: targetId } = selectedForClaim;
      const existingOwned = deckId === 'A' ? ownedA : ownedB;
      if (existingOwned !== null && existingOwned !== targetId) {
        setSelectedForClaim(null);
        navigateToProfile(deckId, existingOwned);
        return;
      }
      setIsClaiming(true);
      setClaimError(null);
      try {
        await claimProfile(targetId, nickname, deckId);
        setOwnedIdsByDeck((prev) => ({ ...prev, [deckId]: new Set([targetId]) }));
        setSelectedForClaim(null);
        navigateToProfile(deckId, targetId);
      } catch (error) {
        if (error instanceof DeviceAlreadyHasProfileError) {
          setOwnedIdsByDeck((prev) => ({
            ...prev,
            [error.deckId]: new Set([error.existingProfileId]),
          }));
          setSelectedForClaim(null);
          navigateToProfile(error.deckId, error.existingProfileId);
        } else if (error instanceof ProfileAlreadyClaimedError) {
          setClaimError(
            'Alguien eligió este perfil un instante antes que vos. Cerrá esta ventana y elegí otro número disponible.'
          );
        } else {
          setClaimError('No pudimos bloquear el perfil. Revisá tu conexión e intentá de nuevo.');
        }
      } finally {
        setIsClaiming(false);
      }
    },
    [selectedForClaim, ownedA, ownedB]
  );

  const handleProfileClaimed = useCallback((deckId: DeckId, id: number) => {
    setOwnedIdsByDeck((prev) => ({ ...prev, [deckId]: new Set([id]) }));
  }, []);

  // Mazo C handlers
  const handleDuoCardSelect = useCallback(
    (id: number) => {
      if (localDuoClaim) {
        if (localDuoClaim.profileId === id) {
          navigateToProfile('C', id);
        }
        return;
      }
      const occ = duoStatuses[id]?.occupancy ?? 0;
      if (occ >= 2) return;
      setJoinDuoError(null);
      setSelectedDuoForJoin(id);
    },
    [localDuoClaim, duoStatuses]
  );

  const handleConfirmJoinDuo = useCallback(
    async (nickname: string) => {
      if (selectedDuoForJoin === null) return;
      const targetId = selectedDuoForJoin;
      setIsJoiningDuo(true);
      setJoinDuoError(null);
      try {
        const claim = await joinDuoProfile(targetId, nickname);
        setLocalDuoClaim(claim);
        setSelectedDuoForJoin(null);
        navigateToProfile('C', targetId);
      } catch (error) {
        if (error instanceof DeviceAlreadyInDuoError) {
          setSelectedDuoForJoin(null);
          navigateToProfile('C', error.existingProfileId);
        } else if (error instanceof DuoFullError) {
          setJoinDuoError(
            'Este perfil ya completó sus 2 cupos justo antes que vos. Elegí otro disponible.'
          );
        } else if (error instanceof Error) {
          setJoinDuoError(error.message);
        } else {
          setJoinDuoError('No pudimos unirte a la dupla. Revisá tu conexión e intentá de nuevo.');
        }
      } finally {
        setIsJoiningDuo(false);
      }
    },
    [selectedDuoForJoin]
  );

  const handleQuickResetDuo = async () => {
    setIsQuickResettingDuo(true);
    try {
      await resetDuoDeck();
      setLocalDuoClaim(null);
      setConfirmQuickDuoReset(false);
    } finally {
      setIsQuickResettingDuo(false);
    }
  };

  // --- ROUTE VIEWS ---
  if (route.profileId !== null) {
    // Mazo C private duo view
    if (route.tab === 'C') {
      if (localDuoClaim && localDuoClaim.profileId === route.profileId) {
        return (
          <DuoProfileView
            claim={localDuoClaim}
            onLeftDuo={() => {
              setLocalDuoClaim(null);
              navigateToDeckHome('C');
            }}
            onBackHome={() => navigateToDeckHome('C')}
          />
        );
      }

      // If opened by direct URL without owning this duo, return gracefully to Mazo C grid
      const occ = duoStatuses[route.profileId]?.occupancy ?? 0;
      const nextRole = duoStatuses[route.profileId]?.slotAHash ? 'B' : 'A';
      const duoProfile = getDuoProfileById(route.profileId);

      return (
        <div className="min-h-dvh bg-[#0f1115] flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-3xl bg-[#1a1d24] border border-[#d98a6c]/35 p-7 text-center space-y-5 animate-settle">
            <p className="text-xs font-medium text-[#eba88e]">Mazo C · Duplas Conocidas</p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#f3efe6]">
              {localDuoClaim
                ? `Ya estás en la Dupla ${localDuoClaim.profileId}`
                : !duoProfile
                  ? 'Dupla no encontrada'
                  : occ >= 2
                    ? `Perfil ${route.profileId} lleno (2/2)`
                    : `Perfil ${route.profileId} · ${occ}/2`}
            </h1>
            <p className="text-sm text-[#c7c2b8] leading-relaxed">
              {localDuoClaim
                ? `Ya ocupás el Rol ${localDuoClaim.role} en otro perfil del Mazo C. Volvé a tu dupla para ver tus misiones o cambiar de perfil.`
                : !duoProfile
                  ? 'El Mazo C tiene 8 duplas numeradas del 1 al 8.'
                  : occ >= 2
                    ? 'Esta dupla ya tiene sus dos integrantes completos.'
                    : `Podés unirte como Rol ${nextRole} ingresando tu nombre.`}
            </p>
            <div className="space-y-2.5">
              {localDuoClaim ? (
                <button
                  type="button"
                  onClick={() => navigateToProfile('C', localDuoClaim.profileId)}
                  className="w-full min-h-[48px] rounded-xl bg-[#d98a6c] hover:bg-[#eba88e] text-[#0f1115] font-bold text-sm cursor-pointer"
                >
                  Ir a mi Dupla {localDuoClaim.profileId}
                </button>
              ) : duoProfile && occ < 2 ? (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDuoForJoin(route.profileId);
                    setJoinDuoError(null);
                  }}
                  className="w-full min-h-[48px] rounded-xl bg-[#d98a6c] hover:bg-[#eba88e] text-[#0f1115] font-bold text-sm cursor-pointer"
                >
                  Unirme como Rol {nextRole}
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => navigateToDeckHome('C')}
                className="w-full min-h-[44px] rounded-xl text-[#c7c2b8] hover:text-[#f3efe6] hover:bg-white/5 text-sm font-medium cursor-pointer"
              >
                Volver al Mazo C
              </button>
            </div>
          </div>

          {selectedDuoForJoin !== null && (
            <JoinDuoModal
              profileId={selectedDuoForJoin}
              teaserTitle={getDuoProfileById(selectedDuoForJoin)?.teaserTitle}
              occupancy={duoStatuses[selectedDuoForJoin]?.occupancy ?? 0}
              nextRole={duoStatuses[selectedDuoForJoin]?.slotAHash ? 'B' : 'A'}
              isSubmitting={isJoiningDuo}
              errorMessage={joinDuoError}
              onConfirm={handleConfirmJoinDuo}
              onCancel={() => {
                if (!isJoiningDuo) setSelectedDuoForJoin(null);
              }}
            />
          )}
        </div>
      );
    }

    // Mazo A or B private profile view
    const targetDeck = route.tab;
    const otherDeck: DeckId = targetDeck === 'A' ? 'B' : 'A';
    const targetOwnedId = targetDeck === 'A' ? ownedA : ownedB;
    const companionOwnedId = otherDeck === 'A' ? ownedA : ownedB;

    return (
      <ProfileView
        deckId={targetDeck}
        profileId={route.profileId}
        status={route.profileId >= 1 ? statusesByDeck[targetDeck][route.profileId] : undefined}
        statusLoaded={loadedByDeck[targetDeck]}
        ownedProfileId={targetOwnedId}
        otherDeckOwnedId={companionOwnedId}
        onProfileClaimed={handleProfileClaimed}
        onGoToProfile={navigateToProfile}
        onGoToOtherDeck={() => {
          if (companionOwnedId !== null) navigateToProfile(otherDeck, companionOwnedId);
          else navigateToDeckHome(otherDeck);
        }}
        onBackHome={navigateToDeckHome}
      />
    );
  }

  // --- HOME SELECTOR VIEW ---
  const isC = activeTab === 'C';
  const isB = activeTab === 'B';
  const currentDeckMeta = !isC ? DECK_META[activeTab] : null;
  const currentOwnedAB = activeTab === 'A' ? ownedA : activeTab === 'B' ? ownedB : null;
  const currentStatsAB = activeTab === 'A' ? statsByDeck.A : activeTab === 'B' ? statsByDeck.B : null;
  const currentLoadedAB = activeTab === 'A' ? loadedByDeck.A : activeTab === 'B' ? loadedByDeck.B : false;
  const currentErrorAB = activeTab === 'A' ? syncErrorsByDeck.A : activeTab === 'B' ? syncErrorsByDeck.B : null;

  return (
    <div className="min-h-dvh bg-[#0f1115] text-[#f3efe6] flex flex-col">
      {demoMode && (
        <div
          role="status"
          className="w-full px-4 py-2 bg-[#2a2210] border-b border-[#d4af37]/30 text-center text-xs text-[#f0dca0]"
        >
          Modo prueba local — Conectá Firebase para bloquear perfiles entre distintos celulares
        </div>
      )}

      {/* Hero Header */}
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

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6 sm:pb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="space-y-2.5 max-w-2xl">
              <p
                className={[
                  'text-xs sm:text-sm font-medium tracking-wide transition-colors',
                  isC ? 'text-[#eba88e]' : isB ? 'text-[#a3d0eb]' : 'text-[#d4af37]',
                ].join(' ')}
              >
                Mazos A, B y C · Edición Año Nuevo
              </p>
              <h1 className="font-display text-[clamp(2rem,5.2vw,3.35rem)] font-bold text-[#f3efe6] leading-[1.08] tracking-tight text-balance">
                MISION IMPOSIBLE{' '}
                <span className="italic font-semibold text-[#e9cf74] text-[0.6em] whitespace-nowrap">
                  by Flor
                </span>
              </h1>
              <p className="text-sm sm:text-[15px] text-[#cbc6bc] leading-relaxed max-w-xl">
                Jugá los <strong className="text-[#f3efe6]">Mazos A y B</strong> en solitario (actitud y palabras) o sumate al <strong className="text-[#f3efe6]">Mazo C</strong> en pareja con compañero conocido.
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

          {/* Quick pills to jump directly back into any active card/duo */}
          {(ownedA !== null || ownedB !== null || localDuoClaim !== null) && (
            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
              {ownedA !== null && (
                <button
                  type="button"
                  onClick={() => navigateToProfile('A', ownedA)}
                  className="min-h-[40px] px-3.5 rounded-lg bg-[#d4af37]/15 hover:bg-[#d4af37]/25 border border-[#d4af37]/45 text-xs sm:text-sm font-semibold text-[#f0da8d] flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <KeyRound className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Mazo A · N.º {ownedA}
                </button>
              )}
              {ownedB !== null && (
                <button
                  type="button"
                  onClick={() => navigateToProfile('B', ownedB)}
                  className="min-h-[40px] px-3.5 rounded-lg bg-[#78b4d6]/15 hover:bg-[#78b4d6]/25 border border-[#78b4d6]/45 text-xs sm:text-sm font-semibold text-[#b7dcf2] flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <KeyRound className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Mazo B · N.º {ownedB}
                </button>
              )}
              {localDuoClaim !== null && (
                <button
                  type="button"
                  onClick={() => navigateToProfile('C', localDuoClaim.profileId)}
                  className="min-h-[40px] px-3.5 rounded-lg bg-[#d98a6c]/18 hover:bg-[#d98a6c]/28 border border-[#d98a6c]/50 text-xs sm:text-sm font-semibold text-[#f4bfa9] flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Mazo C · Dupla {localDuoClaim.profileId} ({localDuoClaim.role})
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* 3-Deck Segmented Selector */}
        <section aria-label="Elegir mazo">
          <div
            role="tablist"
            aria-label="Mazos disponibles"
            className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5 p-1.5 rounded-2xl bg-[#151820] border border-white/10"
          >
            {(['A', 'B', 'C'] as AdminTabId[]).map((tab) => {
              const isSelected = activeTab === tab;
              const badge =
                tab === 'A'
                  ? ownedA !== null
                    ? `N.º ${ownedA}`
                    : `${loadedByDeck.A ? statsByDeck.A.available : TOTAL_PROFILES} disp.`
                  : tab === 'B'
                    ? ownedB !== null
                      ? `N.º ${ownedB}`
                      : `${loadedByDeck.B ? statsByDeck.B.available : TOTAL_PROFILES} disp.`
                    : localDuoClaim !== null
                      ? `D.${localDuoClaim.profileId} · ${localDuoClaim.role}`
                      : `${duoLoaded ? duoStats.availableSlots : TOTAL_DUO_PROFILES} disp.`;

              const hasOwn =
                (tab === 'A' && ownedA !== null) ||
                (tab === 'B' && ownedB !== null) ||
                (tab === 'C' && localDuoClaim !== null);

              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => navigateToDeckHome(tab)}
                  className={[
                    'min-h-[62px] px-3.5 py-2.5 rounded-xl text-left flex items-center justify-between gap-2 transition-all cursor-pointer border',
                    isSelected
                      ? tab === 'C'
                        ? 'bg-[#261a16] border-[#d98a6c]/55 text-[#f3efe6]'
                        : tab === 'B'
                          ? 'bg-[#17222c] border-[#78b4d6]/55 text-[#f3efe6]'
                          : 'bg-[#221e14] border-[#d4af37]/55 text-[#f3efe6]'
                      : 'bg-transparent border-transparent text-[#a6a29a] hover:bg-white/[0.04] hover:text-[#f3efe6]',
                  ].join(' ')}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      {tab === 'A' ? (
                        <Theater
                          className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#e9cf74]' : 'text-[#8e8a82]'}`}
                          aria-hidden="true"
                        />
                      ) : tab === 'B' ? (
                        <MessageSquareQuote
                          className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#a3d0eb]' : 'text-[#8e8a82]'}`}
                          aria-hidden="true"
                        />
                      ) : (
                        <Users
                          className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#eba88e]' : 'text-[#8e8a82]'}`}
                          aria-hidden="true"
                        />
                      )}
                      <span className="font-display text-base font-semibold leading-tight truncate">
                        {tab === 'A' ? 'Mazo A' : tab === 'B' ? 'Mazo B' : 'Mazo C'}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-[#b7b1a5] truncate">
                      {tab === 'A'
                        ? 'Actitud y misiones'
                        : tab === 'B'
                          ? 'Palabras random'
                          : 'Duplas Conocidas'}
                    </p>
                  </div>

                  <span
                    className={[
                      'text-[11px] font-semibold tabular-nums whitespace-nowrap shrink-0 px-2 py-1 rounded-md border',
                      hasOwn
                        ? tab === 'C'
                          ? 'bg-[#d98a6c]/18 border-[#d98a6c]/45 text-[#f4bfa9]'
                          : tab === 'B'
                            ? 'bg-[#78b4d6]/15 border-[#78b4d6]/40 text-[#b7dcf2]'
                            : 'bg-[#d4af37]/15 border-[#d4af37]/40 text-[#f0da8d]'
                        : 'bg-white/[0.04] border-white/10 text-[#c7c2b8]',
                    ].join(' ')}
                  >
                    {badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Deck Description & live counters */}
          {isC ? (
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
              <p className="text-xs sm:text-sm text-[#c7c2b8]">
                <strong className="text-[#eba88e]">Mazo C — Duplas Conocidas:</strong>{' '}
                2 jugadores eligen el mismo número (1 al 8). Los nombres quedan ocultos acá y se revelan solo entre compañeros.
              </p>
              <div className="flex items-center gap-2 text-xs text-[#b7b1a5] tabular-nums shrink-0">
                <span>
                  <strong className="text-[#f3efe6] font-semibold">{duoStats.open}</strong> libres
                </span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>
                  <strong className="text-[#f0da8d] font-semibold">{duoStats.waiting}</strong> esperando
                </span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>
                  <strong className="text-[#e69ca6] font-semibold">{duoStats.full}</strong> llenas
                </span>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
              <p className="text-xs sm:text-sm text-[#c7c2b8]">
                <strong className={isB ? 'text-[#a3d0eb]' : 'text-[#e9cf74]'}>
                  {currentDeckMeta?.label}:
                </strong>{' '}
                {currentDeckMeta?.description}
              </p>
              <div className="flex items-center gap-2 text-xs text-[#b7b1a5] tabular-nums shrink-0">
                <span>
                  <strong className="text-[#f3efe6] font-semibold">
                    {currentLoadedAB && currentStatsAB ? currentStatsAB.available : TOTAL_PROFILES}
                  </strong>{' '}
                  disponibles
                </span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>
                  <strong className="text-[#e69ca6] font-semibold">
                    {currentLoadedAB && currentStatsAB ? currentStatsAB.taken : 0}
                  </strong>{' '}
                  ocupadas
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Sync Errors */}
        {(isC ? duoSyncError : currentErrorAB) && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-[#33161c] border border-[#b83b4a]/50 text-sm text-[#f5b4bc]"
          >
            {isC ? duoSyncError : currentErrorAB}
          </div>
        )}

        {/* --- MAZO C VIEW --- */}
        {isC ? (
          <div className="space-y-6">
            {/* Active Duo Banner */}
            {localDuoClaim && (
              <div className="rounded-2xl bg-[#1a1d24] border border-[#d98a6c]/45 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#d98a6c]/15 border border-[#d98a6c]/35 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-[#eba88e]" aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#f3efe6]">
                      Sos {localDuoClaim.nickname} · Perfil {localDuoClaim.profileId} (Rol {localDuoClaim.role})
                    </p>
                    <p className="text-xs sm:text-sm text-[#c7c2b8]">
                      Entrá a tu dupla para ver tus 3 misiones y saber en tiempo real quién es tu compañero.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToProfile('C', localDuoClaim.profileId)}
                  className="min-h-[44px] px-4 rounded-xl bg-[#d98a6c] hover:bg-[#eba88e] text-[#0f1115] font-bold text-sm active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  Abrir mi dupla
                </button>
              </div>
            )}

            {/* 8 Duo Cards Grid */}
            <section aria-label="Perfiles del Mazo C del 1 al 8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5">
                {MAZO_C_PROFILES.map((profile) => {
                  const status = duoStatuses[profile.id] ?? {
                    id: profile.id,
                    slotAHash: '',
                    slotBHash: '',
                    occupancy: 0 as 0 | 1 | 2,
                  };
                  const ownRole =
                    localDuoClaim?.profileId === profile.id ? localDuoClaim.role : null;
                  const lockedByOtherOwnDuo =
                    localDuoClaim !== null && localDuoClaim.profileId !== profile.id;

                  return (
                    <DuoCard
                      key={profile.id}
                      id={profile.id}
                      teaserTitle={profile.teaserTitle}
                      occupancy={status.occupancy}
                      ownRole={ownRole}
                      lockedByOtherOwnDuo={lockedByOtherOwnDuo}
                      onSelect={handleDuoCardSelect}
                    />
                  );
                })}
              </div>
            </section>

            {/* End-of-round Reveal & Reset actions */}
            <section className="rounded-2xl bg-[#151820] border border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#a6a29a]">
                ¿Terminaron la ronda? Revelen las parejas para validar puntos o reinicien solo el Mazo C.
              </p>

              {!confirmQuickDuoReset ? (
                <div className="flex items-center gap-2 flex-wrap shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowDuoReveal(true)}
                    className="min-h-[44px] px-4 rounded-xl bg-[#d98a6c]/18 hover:bg-[#d98a6c]/28 border border-[#d98a6c]/45 text-xs sm:text-sm font-semibold text-[#f4bfa9] flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    Cierre de ronda
                  </button>
                  <button
                    type="button"
                    disabled={duoStats.waiting === 0 && duoStats.full === 0}
                    onClick={() => setConfirmQuickDuoReset(true)}
                    className="min-h-[44px] px-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-xs sm:text-sm font-medium text-[#d6d1c8] flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reiniciar Mazo C
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 flex-wrap shrink-0">
                  <span className="text-xs text-[#f5b4bc]">¿Limpiar las 8 duplas?</span>
                  <button
                    type="button"
                    disabled={isQuickResettingDuo}
                    onClick={() => void handleQuickResetDuo()}
                    className="min-h-[40px] px-3.5 rounded-xl bg-[#8f2534] hover:bg-[#a62d3f] text-xs font-bold text-[#f3efe6] cursor-pointer disabled:opacity-50"
                  >
                    {isQuickResettingDuo ? 'Limpiando...' : 'Sí, reiniciar'}
                  </button>
                  <button
                    type="button"
                    disabled={isQuickResettingDuo}
                    onClick={() => setConfirmQuickDuoReset(false)}
                    className="min-h-[40px] px-3 rounded-xl text-xs text-[#c7c2b8] hover:text-[#f3efe6] cursor-pointer"
                  >
                    No
                  </button>
                </div>
              )}
            </section>
          </div>
        ) : (
          /* --- MAZO A / B VIEW (100% preserved) --- */
          <>
            {currentOwnedAB !== null && currentDeckMeta && (
              <div
                className={[
                  'rounded-2xl bg-[#1a1d24] border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4',
                  isB ? 'border-[#78b4d6]/40' : 'border-[#d4af37]/35',
                ].join(' ')}
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div
                    className={[
                      'w-10 h-10 rounded-xl border flex items-center justify-center shrink-0',
                      isB
                        ? 'bg-[#78b4d6]/15 border-[#78b4d6]/35'
                        : 'bg-[#d4af37]/15 border-[#d4af37]/35',
                    ].join(' ')}
                  >
                    <KeyRound
                      className={`w-5 h-5 ${isB ? 'text-[#a3d0eb]' : 'text-[#e9cf74]'}`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#f3efe6]">
                      Ya elegiste el Perfil N.º {currentOwnedAB} del {currentDeckMeta.label}
                    </p>
                    <p className="text-xs sm:text-sm text-[#c7c2b8]">
                      Las demás cartas del {currentDeckMeta.label} quedaron deshabilitadas en este celular.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToProfile(activeTab, currentOwnedAB)}
                  className={[
                    'min-h-[44px] px-4 rounded-xl text-[#0f1115] font-bold text-sm active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0',
                    isB
                      ? 'bg-[#78b4d6] hover:bg-[#99cce8]'
                      : 'bg-[#d4af37] hover:bg-[#e9cf74]',
                  ].join(' ')}
                >
                  {isB ? 'Ver mis palabras' : 'Ver mis misiones'}
                </button>
              </div>
            )}

            <section
              aria-label={`Cartas misteriosas del ${currentDeckMeta?.label ?? 'Mazo'}, del 1 al ${TOTAL_PROFILES}`}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-5">
                {getDeckProfiles(activeTab).map((profile) => {
                  const status = statusesByDeck[activeTab][profile.id];
                  let visualState: CardVisualState = 'available';
                  if (currentOwnedAB !== null) {
                    if (profile.id === currentOwnedAB) visualState = 'own';
                    else if (status?.claimed) visualState = 'taken';
                    else visualState = 'lockedByOwn';
                  } else if (status?.claimed) {
                    visualState = 'taken';
                  }
                  return (
                    <MysteryCard
                      key={`${activeTab}-${profile.id}`}
                      id={profile.id}
                      deckId={activeTab}
                      teaserTitle={profile.teaserTitle}
                      state={visualState}
                      onSelect={handleCardSelect}
                    />
                  );
                })}
              </div>
            </section>
          </>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="mt-auto border-t border-white/8 bg-[#0c0e12]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 pb-safe flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#8a867e]">
            <span>MISION IMPOSIBLE by Flor</span>
            <span aria-hidden="true">·</span>
            <span>Mazos A, B y C</span>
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
          profileId={selectedForClaim.id}
          deckId={selectedForClaim.deckId}
          teaserTitle={getDeckProfileById(selectedForClaim.deckId, selectedForClaim.id)?.teaserTitle}
          isSubmitting={isClaiming}
          errorMessage={claimError}
          onConfirm={handleConfirmClaim}
          onCancel={() => {
            if (!isClaiming) setSelectedForClaim(null);
          }}
        />
      )}

      {selectedDuoForJoin !== null && (
        <JoinDuoModal
          profileId={selectedDuoForJoin}
          teaserTitle={getDuoProfileById(selectedDuoForJoin)?.teaserTitle}
          occupancy={duoStatuses[selectedDuoForJoin]?.occupancy ?? 0}
          nextRole={duoStatuses[selectedDuoForJoin]?.slotAHash ? 'B' : 'A'}
          isSubmitting={isJoiningDuo}
          errorMessage={joinDuoError}
          onConfirm={handleConfirmJoinDuo}
          onCancel={() => {
            if (!isJoiningDuo) setSelectedDuoForJoin(null);
          }}
        />
      )}

      {showDuoReveal && (
        <DuoRevealModal
          onDeckReset={() => setLocalDuoClaim(null)}
          onClose={() => setShowDuoReveal(false)}
        />
      )}

      {showRules && <RulesModal onClose={() => setShowRules(false)} />}

      {showWelcome && <WelcomeModal onDismiss={handleDismissWelcome} />}

      {showAdmin && (
        <AdminModal
          initialDeckId={activeTab}
          onDuoReset={() => {
            void verifyLocalDuoClaim().then((v) => setLocalDuoClaim(v));
          }}
          onClose={() => setShowAdmin(false)}
        />
      )}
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
