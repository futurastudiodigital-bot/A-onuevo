import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  Sparkles,
  Users,
} from 'lucide-react';
import { DIFFICULTY_META } from '../data/mazoA';
import { getDuoProfileById, type DuoMission, type DuoRole } from '../data/mazoC';
import {
  getDuoCompletedMissions,
  leaveDuoProfile,
  setDuoMissionCompleted,
  subscribePartnerSlot,
  type DuoSlotRecord,
  type LocalDuoClaim,
} from '../lib/duoService';

interface DuoProfileViewProps {
  claim: LocalDuoClaim;
  onLeftDuo: () => void;
  onBackHome: () => void;
}

export function DuoProfileView({ claim, onLeftDuo, onBackHome }: DuoProfileViewProps) {
  const profile = getDuoProfileById(claim.profileId);
  const partnerRole: DuoRole = claim.role === 'A' ? 'B' : 'A';

  const [partnerSlot, setPartnerSlot] = useState<DuoSlotRecord | null>(null);
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});
  const [privacyScreen, setPrivacyScreen] = useState(false);

  const [confirmLeave, setConfirmLeave] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [leaveError, setLeaveError] = useState<string | null>(null);

  useEffect(() => {
    setCompletedMap(getDuoCompletedMissions(claim.profileId));
    setPrivacyScreen(false);
    setConfirmLeave(false);
    setLeaveError(null);
  }, [claim.profileId]);

  // Real-time listener on partner's slot document only
  useEffect(() => {
    const unsub = subscribePartnerSlot(claim.profileId, partnerRole, (slot) => {
      setPartnerSlot(slot);
    });
    return unsub;
  }, [claim.profileId, partnerRole]);

  const handleToggleMission = (mission: DuoMission) => {
    const nextVal = !completedMap[mission.id];
    const updated = setDuoMissionCompleted(claim.profileId, mission.id, nextVal);
    setCompletedMap(updated);
  };

  const handleConfirmLeave = async () => {
    setIsLeaving(true);
    setLeaveError(null);
    try {
      await leaveDuoProfile(claim);
      onLeftDuo();
    } catch {
      setLeaveError('No pudimos salir de la dupla. Revisá tu conexión e intentá de nuevo.');
    } finally {
      setIsLeaving(false);
    }
  };

  if (!profile) {
    return (
      <div className="min-h-dvh bg-[#0f1115] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl bg-[#1a1d24] border border-white/10 p-7 text-center space-y-5">
          <h1 className="font-display text-2xl font-semibold text-[#f3efe6]">
            Dupla no encontrada
          </h1>
          <button
            type="button"
            onClick={onBackHome}
            className="w-full min-h-[48px] rounded-xl bg-[#d98a6c] text-[#0f1115] font-semibold text-sm cursor-pointer"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  // Instant privacy cover
  if (privacyScreen) {
    return (
      <button
        type="button"
        onClick={() => setPrivacyScreen(false)}
        aria-label="Pantalla oculta. Tocá para volver a tu dupla."
        className="fixed inset-0 z-50 w-full h-full bg-[#0f1115] flex flex-col items-center justify-center p-8 text-center cursor-pointer focus:outline-none"
      >
        <div className="max-w-xs space-y-4">
          <div className="mx-auto w-14 h-14 rounded-full bg-[#1a1d24] border border-white/10 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#d98a6c]" aria-hidden="true" />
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

  const totalPoints = profile.missions.reduce((sum, m) => sum + m.points, 0);
  const completedCount = profile.missions.filter((m) => completedMap[m.id]).length;
  const earnedPoints = profile.missions.reduce(
    (sum, m) => (completedMap[m.id] ? sum + m.points : sum),
    0
  );

  return (
    <div className="min-h-dvh bg-[#0f1115] text-[#f3efe6] flex flex-col pb-28 sm:pb-16">
      {/* Top sticky bar */}
      <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0f1115]/92 backdrop-blur-md">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[44px] px-2 -ml-2 flex items-center gap-1.5 text-sm font-medium text-[#c7c2b8] hover:text-[#f3efe6] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Inicio
        </button>

        <span className="text-xs sm:text-sm font-medium text-[#eba88e] tracking-wide whitespace-nowrap truncate">
          Mazo C · Rol {claim.role}
        </span>

        <button
          type="button"
          onClick={() => setPrivacyScreen(true)}
          aria-label="Ocultar pantalla rápido"
          className="min-h-[44px] px-2.5 -mr-2 rounded-lg flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#f3efe6] hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          <EyeOff className="w-4 h-4 text-[#d98a6c]" aria-hidden="true" />
          <span className="hidden sm:inline">Ocultar</span>
        </button>
      </header>

      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 space-y-6 animate-settle">
        {/* Profile Header + Real-time Partner Card */}
        <section className="rounded-3xl bg-[#1a1d24] border border-[#d98a6c]/35 p-5 sm:p-8 card-grain-c space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#eba88e]">
                <span className="tabular-nums">Perfil {profile.id}</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>Mazo C · Duplas Conocidas</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#f3efe6] leading-tight text-balance">
                {profile.name}
              </h1>
              <p className="text-[15px] text-[#cbc6bc] leading-relaxed max-w-2xl">
                {profile.intro}
              </p>
            </div>

            <div className="sm:text-right shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/10">
              <div className="font-display text-2xl font-bold text-[#f4bfa9] tabular-nums">
                {earnedPoints} / {totalPoints} pts
              </div>
              <p className="text-xs text-[#a6a29a] tabular-nums mt-0.5">
                {completedCount} de {profile.missions.length} cumplidas (local)
              </p>
            </div>
          </div>

          {/* Live Partner Reveal Status */}
          {partnerSlot ? (
            <div className="rounded-2xl bg-[#1a2822]/80 border border-[#5ab883]/45 p-4 flex items-start sm:items-center gap-3.5">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#2e7d52]/25 border border-[#5ab883]/50 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                <Users className="w-5 h-5 text-[#86d2a4]" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#86d2a4]">
                    ¡Dupla completa!
                  </p>
                  <p className="text-xs text-[#b7cfc2] break-words leading-snug">
                    Vos sos {claim.nickname}{' '}
                    <span className="whitespace-nowrap">(Rol {claim.role})</span>
                  </p>
                </div>
                <div className="pt-1 border-t border-[#5ab883]/20 space-y-0.5">
                  <p className="text-xs sm:text-sm text-[#c7d7cf]">
                    Tu compañero de dupla es:
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-[#f3efe6] break-words leading-snug">
                    {partnerSlot.nickname}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#261f14]/80 border border-[#d4af37]/35 p-4 flex items-start sm:items-center gap-3.5">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                <Clock className="w-5 h-5 text-[#e9cf74] animate-pulse" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-xs font-medium text-[#e9cf74] break-words leading-snug">
                  Vos sos {claim.nickname}{' '}
                  <span className="whitespace-nowrap">(Rol {claim.role})</span>
                </p>
                <p className="text-sm sm:text-[15px] font-medium text-[#f3efe6] leading-snug">
                  Esperando a tu compañero{' '}
                  <span className="whitespace-nowrap">(Rol {partnerRole})...</span>
                </p>
              </div>
            </div>
          )}
        </section>

        {/* 3 Cooperative Missions */}
        <section aria-label="Misiones cooperativas de la dupla" className="space-y-4 sm:space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 px-1">
            <h2 className="text-sm font-semibold text-[#eba88e] tracking-wide">
              Sus 3 misiones en pareja
            </h2>
            <span className="text-xs text-[#9c9890]">Checklist local en este celular</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5">
            {profile.missions.map((mission) => {
              const meta = DIFFICULTY_META[mission.difficulty];
              const isDone = Boolean(completedMap[mission.id]);

              return (
                <article
                  key={mission.id}
                  className={[
                    'rounded-2xl bg-[#1a1d24] border transition-colors p-5 sm:p-6 space-y-4',
                    isDone ? 'border-[#d98a6c]/40 opacity-90' : 'border-white/10',
                  ].join(' ')}
                >
                  <div className="space-y-2">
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
                          ? 'text-[#c2b5ae] line-through decoration-[#d98a6c]/70'
                          : 'text-[#f3efe6]',
                      ].join(' ')}
                    >
                      “{mission.title}”
                    </h3>
                  </div>

                  <p className="text-[15px] sm:text-base text-[#dcd7ce] leading-relaxed">
                    {mission.description}
                  </p>

                  {/* Explicit Rol A & Rol B task split (highlights YOUR role) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div
                      className={[
                        'rounded-xl p-3.5 border space-y-1',
                        claim.role === 'A'
                          ? 'bg-[#261a16] border-[#d98a6c]/55'
                          : 'bg-[#13161c] border-white/8',
                      ].join(' ')}
                    >
                      <p
                        className={`text-xs font-semibold ${claim.role === 'A' ? 'text-[#f4bfa9]' : 'text-[#9c9890]'}`}
                      >
                        Rol A {claim.role === 'A' ? '· Te toca a vos' : partnerSlot?.role === 'A' ? `· ${partnerSlot.nickname}` : ''}
                      </p>
                      <p className="text-sm text-[#dcd7ce] leading-relaxed">
                        {mission.roleATask}
                      </p>
                    </div>

                    <div
                      className={[
                        'rounded-xl p-3.5 border space-y-1',
                        claim.role === 'B'
                          ? 'bg-[#261a16] border-[#d98a6c]/55'
                          : 'bg-[#13161c] border-white/8',
                      ].join(' ')}
                    >
                      <p
                        className={`text-xs font-semibold ${claim.role === 'B' ? 'text-[#f4bfa9]' : 'text-[#9c9890]'}`}
                      >
                        Rol B {claim.role === 'B' ? '· Te toca a vos' : partnerSlot?.role === 'B' ? `· ${partnerSlot.nickname}` : ''}
                      </p>
                      <p className="text-sm text-[#dcd7ce] leading-relaxed">
                        {mission.roleBTask}
                      </p>
                    </div>
                  </div>

                  {/* Validation rule */}
                  <p className="text-xs sm:text-sm text-[#a8a49c] leading-relaxed">
                    <strong className="text-[#c9d4e0]">Validación al cierre:</strong>{' '}
                    {mission.validationRule}
                  </p>

                  {/* Toggle complete */}
                  <div className="pt-2 border-t border-white/8">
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
                            : 'border-white/30 bg-[#0f1115] group-hover:border-[#d98a6c]',
                        ].join(' ')}
                      >
                        {isDone && <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />}
                      </span>
                      <span
                        className={`text-sm font-medium transition-colors ${isDone ? 'text-[#f4bfa9]' : 'text-[#f3efe6]'}`}
                      >
                        {isDone ? 'Ya la cumplimos' : 'Marcar como cumplida'}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Leave / Change Profile section */}
        <section className="rounded-2xl bg-[#151820] border border-white/10 p-4 sm:p-5 space-y-3">
          {!confirmLeave ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#a6a29a]">
                ¿Te equivocaste de número? Podés liberar tu lugar (Rol {claim.role}) para elegir otra dupla.
              </p>
              <button
                type="button"
                onClick={() => setConfirmLeave(true)}
                className="min-h-[44px] px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-xs sm:text-sm font-medium text-[#f2b3bc] flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                Salir / Cambiar de perfil
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-[#f5b4bc] text-center sm:text-left">
                ¿Seguro que querés salir del Perfil {profile.id} (Rol {claim.role})? Tu cupo volverá a quedar libre para otro jugador.
              </p>
              {leaveError && (
                <p role="alert" className="text-xs text-[#f09ca7]">
                  {leaveError}
                </p>
              )}
              <div className="flex flex-col sm:flex-row gap-2.5 sm:justify-end">
                <button
                  type="button"
                  disabled={isLeaving}
                  onClick={() => setConfirmLeave(false)}
                  className="min-h-[44px] px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm font-medium text-[#f3efe6] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={isLeaving}
                  onClick={() => void handleConfirmLeave()}
                  className="min-h-[44px] px-4 rounded-xl bg-[#8f2534] hover:bg-[#a62d3f] text-sm font-bold text-[#f3efe6] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {isLeaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Saliendo...
                    </>
                  ) : (
                    'Sí, salir de esta dupla'
                  )}
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Mobile thumb-zone privacy cover CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 p-4 pb-safe bg-gradient-to-t from-[#0f1115] via-[#0f1115]/95 to-transparent sm:hidden">
        <button
          type="button"
          onClick={() => setPrivacyScreen(true)}
          className="w-full min-h-[50px] px-5 rounded-xl bg-[#222630] border border-[#d98a6c]/40 text-[#f3efe6] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-all cursor-pointer"
        >
          <EyeOff className="w-4 h-4 text-[#d98a6c]" aria-hidden="true" />
          Ocultar pantalla rápido
        </button>
      </div>
    </div>
  );
}
