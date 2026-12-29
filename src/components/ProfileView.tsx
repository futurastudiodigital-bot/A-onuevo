import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Sparkles,
} from 'lucide-react';
import {
  DIFFICULTY_META,
  getProfileById,
  type Mission,
} from '../data/mazoA';
import {
  claimProfile,
  DeviceAlreadyHasProfileError,
  ProfileAlreadyClaimedError,
  verifyOwnershipForProfile,
  type ProfilePublicStatus,
} from '../lib/deckService';
import { getCompletedMissions, setMissionCompleted } from '../lib/storage';
import { ConfirmClaimModal } from './ConfirmClaimModal';

interface ProfileViewProps {
  profileId: number;
  status: ProfilePublicStatus | undefined;
  statusLoaded: boolean;
  ownedProfileId: number | null;
  onProfileClaimed: (id: number) => void;
  onGoToProfile: (id: number) => void;
  onBackHome: () => void;
}

export function ProfileView({
  profileId,
  status,
  statusLoaded,
  ownedProfileId,
  onProfileClaimed,
  onGoToProfile,
  onBackHome,
}: ProfileViewProps) {
  const profile = getProfileById(profileId);
  const [authState, setAuthState] = useState<
    'checking' | 'owner' | 'blocked' | 'alreadyHasOther' | 'unclaimed'
  >('checking');
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});
  const [expandedTips, setExpandedTips] = useState<Record<string, boolean>>({});
  const [privacyScreen, setPrivacyScreen] = useState(false);

  // Direct-URL claim modal state
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [claimError, setClaimError] = useState<string | null>(null);

  useEffect(() => {
    setCompletedMap(getCompletedMissions(profileId));
    setExpandedTips({});
    setPrivacyScreen(false);
  }, [profileId]);

  // Verify local claimToken against Firestore status whenever status updates
  useEffect(() => {
    let active = true;
    async function check() {
      if (!profile) return;
      if (ownedProfileId !== null && ownedProfileId !== profileId) {
        setAuthState('alreadyHasOther');
        setShowClaimModal(false);
        return;
      }
      if (!statusLoaded && !status) {
        setAuthState('checking');
        return;
      }
      const result = await verifyOwnershipForProfile(profileId, status);
      if (!active) return;
      if (!result.claimed) {
        setAuthState('unclaimed');
      } else if (result.isOwner) {
        setAuthState('owner');
        setShowClaimModal(false);
      } else {
        setAuthState('blocked');
        setShowClaimModal(false);
      }
    }
    void check();
    return () => {
      active = false;
    };
  }, [profileId, status, statusLoaded, profile, ownedProfileId]);

  const handleToggleMission = (mission: Mission) => {
    const nextValue = !completedMap[mission.id];
    const updated = setMissionCompleted(profileId, mission.id, nextValue);
    setCompletedMap(updated);
  };

  const handleToggleTip = (missionId: string) => {
    setExpandedTips((prev) => ({
      ...prev,
      [missionId]: !prev[missionId],
    }));
  };

  const handleClaimConfirm = async (nickname: string) => {
    if (ownedProfileId !== null && ownedProfileId !== profileId) {
      setShowClaimModal(false);
      setAuthState('alreadyHasOther');
      return;
    }
    setIsClaiming(true);
    setClaimError(null);
    try {
      await claimProfile(profileId, nickname);
      onProfileClaimed(profileId);
      setAuthState('owner');
      setShowClaimModal(false);
    } catch (error) {
      if (error instanceof DeviceAlreadyHasProfileError) {
        onProfileClaimed(error.existingProfileId);
        setShowClaimModal(false);
        setAuthState('alreadyHasOther');
      } else if (error instanceof ProfileAlreadyClaimedError) {
        setAuthState('blocked');
        setShowClaimModal(false);
      } else {
        setClaimError('No se pudo bloquear el perfil. Revisá tu conexión e intentá de nuevo.');
      }
    } finally {
      setIsClaiming(false);
    }
  };

  // Invalid URL ID guard
  if (!profile) {
    return (
      <div className="min-h-dvh bg-[#0f1115] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl bg-[#1a1d24] border border-white/10 p-7 text-center space-y-5 animate-settle">
          <p className="text-xs font-medium text-[#d4af37] tracking-wide">
            Mazo A · Año Nuevo
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#f3efe6]">
            Perfil no encontrado
          </h1>
          <p className="text-sm text-[#c7c2b8] leading-relaxed">
            Este mazo tiene perfiles numerados del 1 al 20. Volvé al inicio para elegir una carta disponible.
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="w-full min-h-[48px] rounded-xl bg-[#d4af37] text-[#0f1115] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#e9cf74] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  // Checking ownership spinner (never leaks profile name or missions)
  if (authState === 'checking') {
    return (
      <div className="min-h-dvh bg-[#0f1115] flex flex-col items-center justify-center p-6 text-center gap-4">
        <Loader2 className="w-7 h-7 text-[#d4af37] animate-spin" aria-hidden="true" />
        <p className="text-sm text-[#c7c2b8]">Verificando llave secreta del perfil {profileId}...</p>
      </div>
    );
  }

  // Blocked view: player already owns a different profile on this device
  if (authState === 'alreadyHasOther' && ownedProfileId !== null) {
    return (
      <div className="min-h-dvh bg-[#0f1115] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl bg-[#1a1d24] border border-[#d4af37]/35 p-7 sm:p-8 text-center space-y-5 animate-settle shadow-2xl">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-[#2a2210] border border-[#d4af37]/45 flex items-center justify-center">
            <Lock className="w-7 h-7 text-[#e9cf74]" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-[#d4af37] tracking-wide tabular-nums">
              Perfil {profileId} · Bloqueado en este celular
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#f3efe6] text-balance">
              Ya elegiste tu perfil
            </h1>
          </div>

          <p className="text-[15px] text-[#d6d1c8] leading-relaxed">
            En este celular ya tenés asignado el <strong className="text-[#f3efe6]">Perfil N.º {ownedProfileId}</strong>. No podés elegir un segundo perfil ni cambiarlo durante esta partida.
          </p>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() => onGoToProfile(ownedProfileId)}
              className="w-full min-h-[50px] px-5 rounded-xl bg-[#d4af37] text-[#0f1115] font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-[#e9cf74] active:scale-[0.98] transition-all cursor-pointer"
            >
              Ir a mi Perfil N.º {ownedProfileId}
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="w-full min-h-[44px] px-4 rounded-xl text-[#c7c2b8] hover:text-[#f3efe6] hover:bg-white/5 text-sm font-medium transition-colors cursor-pointer"
            >
              Volver al inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Blocked view: claimed by another device / claimToken mismatch
  if (authState === 'blocked') {
    return (
      <div className="min-h-dvh bg-[#0f1115] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl bg-[#181216] border border-[#8f2534]/55 p-7 sm:p-8 text-center space-y-5 animate-settle shadow-2xl">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-[#33161c] border border-[#b83b4a]/50 flex items-center justify-center">
            <Lock className="w-7 h-7 text-[#f09ca7]" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-[#e69ca6] tracking-wide tabular-nums">
              Perfil {profileId} · Bloqueado
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#f3efe6] text-balance">
              Carta no disponible
            </h1>
          </div>

          <p className="text-[15px] text-[#e0d6d8] leading-relaxed">
            Este perfil ya fue tomado por otro infiltrado. Volvé al inicio y elegí otro número disponible.
          </p>

          <button
            type="button"
            onClick={onBackHome}
            className="w-full min-h-[50px] px-5 rounded-xl bg-[#d4af37] text-[#0f1115] font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-[#e9cf74] active:scale-[0.98] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  // Unclaimed view (player opened /perfil/X directly before claiming)
  // Still MUST NOT reveal profile name or missions until claimed!
  if (authState === 'unclaimed') {
    return (
      <div className="min-h-dvh bg-[#0f1115] flex flex-col">
        <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between border-b border-white/10 bg-[#0f1115]/90 backdrop-blur-md">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[44px] px-2 -ml-2 flex items-center gap-1.5 text-sm font-medium text-[#c7c2b8] hover:text-[#f3efe6] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver
          </button>
          <span className="text-sm font-medium text-[#f3efe6] tabular-nums whitespace-nowrap shrink-0">
            Carta {profileId}
          </span>
          <div className="w-16" aria-hidden="true" />
        </header>

        <main className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-3xl bg-[#1a1d24] border border-[#d4af37]/30 p-7 sm:p-8 text-center space-y-5 animate-settle card-grain">
            <p className="text-xs font-medium text-[#d4af37] tracking-wide">
              Mazo A · Carta disponible
            </p>
            <div className="space-y-2 py-1">
              <div className="font-display text-7xl font-bold text-[#f3efe6] tabular-nums leading-none">
                {profileId}
              </div>
              <p className="font-display text-xl text-[#e9cf74] font-semibold">
                {profile.teaserTitle}
              </p>
            </div>
            <p className="text-sm sm:text-[15px] text-[#c7c2b8] leading-relaxed">
              Este perfil todavía está disponible. Para descubrir tu identidad secreta y tus {profile.missions.length} misiones, tenés que bloquearlo para vos.
            </p>
            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setClaimError(null);
                  setShowClaimModal(true);
                }}
                className="w-full min-h-[52px] px-5 rounded-xl bg-[#d4af37] text-[#0f1115] font-bold text-sm tracking-wide hover:bg-[#e9cf74] active:scale-[0.98] transition-all cursor-pointer"
              >
                ELEGIR ESTE PERFIL Y VER MIS MISIONES
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="w-full min-h-[44px] px-4 rounded-xl text-[#c7c2b8] hover:text-[#f3efe6] hover:bg-white/5 text-sm font-medium transition-colors cursor-pointer"
              >
                Ver las 20 cartas
              </button>
            </div>
          </div>
        </main>

        {showClaimModal && (
          <ConfirmClaimModal
            profileId={profileId}
            teaserTitle={profile.teaserTitle}
            isSubmitting={isClaiming}
            errorMessage={claimError}
            onConfirm={handleClaimConfirm}
            onCancel={() => setShowClaimModal(false)}
          />
        )}
      </div>
    );
  }

  // --- OWNER VIEW: Private missions unlocked ---
  const totalMissions = profile.missions.length;
  const totalPoints = profile.missions.reduce((sum, m) => sum + m.points, 0);
  const completedCount = profile.missions.filter((m) => completedMap[m.id]).length;
  const earnedPoints = profile.missions.reduce(
    (sum, m) => (completedMap[m.id] ? sum + m.points : sum),
    0
  );

  // Instant privacy screen overlay (neutral cover when someone looks over shoulder)
  if (privacyScreen) {
    return (
      <button
        type="button"
        onClick={() => setPrivacyScreen(false)}
        aria-label="Pantalla oculta. Tocá para volver a tus misiones."
        className="fixed inset-0 z-50 w-full h-full bg-[#0f1115] flex flex-col items-center justify-center p-8 text-center cursor-pointer focus:outline-none"
      >
        <div className="max-w-xs space-y-4">
          <div className="mx-auto w-14 h-14 rounded-full bg-[#1a1d24] border border-white/10 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#d4af37]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-3xl font-semibold text-[#f3efe6]">
            ¡Feliz Año Nuevo!
          </h2>
          <p className="text-sm text-[#8e8b84] leading-relaxed">
            Que el 2027 llegue lleno de salud, risas y buenos brindis en familia.
          </p>
          <p className="pt-6 text-xs text-[#6e6b65] flex items-center justify-center gap-1.5">
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            Tocá en cualquier lugar para volver
          </p>
        </div>
      </button>
    );
  }

  return (
    <div className="min-h-dvh bg-[#0f1115] text-[#f3efe6] flex flex-col pb-28 sm:pb-16">
      {/* Compact sticky top bar (<= 56px, well under 15% mobile viewport cap) */}
      <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0f1115]/92 backdrop-blur-md">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[44px] px-2 -ml-2 flex items-center gap-1.5 text-sm font-medium text-[#c7c2b8] hover:text-[#f3efe6] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Inicio
        </button>

        <span className="text-xs sm:text-sm font-medium text-[#e9cf74] tracking-wide whitespace-nowrap truncate">
          Tu perfil secreto
        </span>

        <button
          type="button"
          onClick={() => setPrivacyScreen(true)}
          aria-label="Ocultar pantalla rápido"
          className="min-h-[44px] px-2.5 -mr-2 rounded-lg flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#f3efe6] hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          <EyeOff className="w-4 h-4 text-[#d4af37]" aria-hidden="true" />
          <span className="hidden sm:inline">Ocultar</span>
        </button>
      </header>

      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 space-y-6 sm:space-y-8 animate-settle">
        {/* Role Header */}
        <section className="rounded-3xl bg-[#1a1d24] border border-[#d4af37]/30 p-6 sm:p-8 card-grain">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-[#d4af37] font-medium">
                <span className="tabular-nums">Perfil {profile.id}</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>Mazo A</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#f3efe6] leading-tight text-balance">
                Perfil {profile.id}: {profile.name}
              </h1>
              <p className="text-[15px] sm:text-base text-[#cbc6bc] leading-relaxed max-w-2xl">
                {profile.intro}
              </p>
            </div>

            {/* Quiet personal progress readout (no fake scores, real local checklist) */}
            <div className="sm:text-right shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/10">
              <div className="font-display text-2xl font-bold text-[#e9cf74] tabular-nums">
                {earnedPoints} / {totalPoints} pts
              </div>
              <p className="text-xs text-[#a6a29a] tabular-nums mt-0.5">
                {completedCount} de {totalMissions} cumplidas (solo vos ves esto)
              </p>
            </div>
          </div>
        </section>

        {/* Missions List */}
        <section aria-label={`Tus ${totalMissions} misiones secretas`} className="space-y-4 sm:space-y-5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-semibold text-[#d4af37] tracking-wide">
              Tus {totalMissions} misiones secretas
            </h2>
            <span className="text-xs text-[#9c9890]">
              Guardado solo en este celular
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5">
            {profile.missions.map((mission) => {
              const meta = DIFFICULTY_META[mission.difficulty];
              const isDone = Boolean(completedMap[mission.id]);
              const isExpanded = Boolean(expandedTips[mission.id]);

              return (
                <article
                  key={mission.id}
                  className={[
                    'rounded-2xl bg-[#1a1d24] border transition-colors p-5 sm:p-6 space-y-4',
                    isDone
                      ? 'border-[#d4af37]/30 opacity-90'
                      : 'border-white/10',
                  ].join(' ')}
                >
                  {/* Top row: difficulty & points badge + mission title */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2 min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span
                          className={[
                            'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold whitespace-nowrap tabular-nums',
                            meta.bgClass,
                            meta.borderClass,
                            meta.textClass,
                          ].join(' ')}
                        >
                          {meta.label} · {meta.pointsLabel}
                        </span>
                        <span className="text-xs text-[#8f8c85] tabular-nums">
                          Misión {mission.order}
                        </span>
                      </div>

                      <h3
                        className={[
                          'font-display text-xl sm:text-2xl font-semibold leading-snug',
                          isDone
                            ? 'text-[#b7b1a5] line-through decoration-[#d4af37]/60'
                            : 'text-[#f3efe6]',
                        ].join(' ')}
                      >
                        “{mission.title}”
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[15px] sm:text-base text-[#dcd7ce] leading-relaxed">
                    {mission.description}
                  </p>

                  {/* Actions row: personal checkbox + tip toggle */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/8">
                    <button
                      type="button"
                      onClick={() => handleToggleMission(mission)}
                      aria-pressed={isDone}
                      className="min-h-[44px] flex items-center gap-3 text-left group cursor-pointer"
                    >
                      <span
                        className={[
                          'w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all shrink-0',
                          isDone
                            ? meta.checkActiveClass
                            : 'border-white/30 bg-[#0f1115] group-hover:border-[#d4af37]',
                        ].join(' ')}
                      >
                        {isDone && <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />}
                      </span>
                      <span
                        className={[
                          'text-sm font-medium transition-colors',
                          isDone ? 'text-[#e9cf74]' : 'text-[#f3efe6]',
                        ].join(' ')}
                      >
                        {isDone ? 'Ya la cumplí' : 'Marcar como cumplida'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleTip(mission.id)}
                      aria-expanded={isExpanded}
                      className="min-h-[44px] px-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm font-medium text-[#d4af37] flex items-center justify-between sm:justify-center gap-2 transition-colors cursor-pointer shrink-0"
                    >
                      <span>Cómo ejecutarla sin quemarte</span>
                      <ChevronDown
                        className={[
                          'w-4 h-4 transition-transform duration-200',
                          isExpanded ? 'rotate-180' : '',
                        ].join(' ')}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Collapsible tip & validation rule */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-white/8 space-y-3 text-sm leading-relaxed animate-settle">
                      <div className="rounded-xl bg-[#13161c] p-4 space-y-1.5">
                        <p className="text-xs font-semibold text-[#e9cf74]">
                          Estrategia discreta
                        </p>
                        <p className="text-[#d6d1c8]">{mission.tip}</p>
                      </div>
                      <div className="rounded-xl bg-[#13161c] p-4 space-y-1.5">
                        <p className="text-xs font-semibold text-[#b9c6d6]">
                          Validación para el cierre
                        </p>
                        <p className="text-[#d6d1c8]">{mission.validationRule}</p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Quiet honor reminder */}
        <p className="text-center text-xs text-[#8a867e] px-4 leading-relaxed">
          Código de honor: no mostrés tu pantalla ni mires la de otros. Al cierre de la cena, sumá +1 pt por cada acusación correcta.
        </p>
      </main>

      {/* Mobile thumb-zone privacy cover CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 p-4 pb-safe bg-gradient-to-t from-[#0f1115] via-[#0f1115]/95 to-transparent sm:hidden">
        <button
          type="button"
          onClick={() => setPrivacyScreen(true)}
          className="w-full min-h-[50px] px-5 rounded-xl bg-[#222630] border border-[#d4af37]/35 text-[#f3efe6] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-all cursor-pointer"
        >
          <EyeOff className="w-4 h-4 text-[#d4af37]" aria-hidden="true" />
          Ocultar pantalla rápido
        </button>
      </div>
    </div>
  );
}
