/**
 * Persistencia local por navegador/dispositivo:
 * - claimToken secreto de cada perfil reclamado por este celular
 * - Estado de misiones completadas (solo visible para el jugador)
 * - Almacenamiento del modo prueba local (si Firebase no está configurado)
 */

const TOKEN_PREFIX = 'pinta_bardo_mazoA_token_';
const LAST_PROFILE_KEY = 'pinta_bardo_mazoA_last_profile';
const MISSION_PREFIX = 'pinta_bardo_mazoA_missions_';
const DEMO_STATE_KEY = 'pinta_bardo_mazoA_demo_db_v1';
const TOTAL_PROFILES = 20;

export function getLocalClaimToken(profileId: number): string | null {
  try {
    return window.localStorage.getItem(`${TOKEN_PREFIX}${profileId}`);
  } catch {
    return null;
  }
}

export function setLocalClaimToken(profileId: number, token: string): void {
  try {
    window.localStorage.setItem(`${TOKEN_PREFIX}${profileId}`, token);
    window.localStorage.setItem(LAST_PROFILE_KEY, String(profileId));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function clearLocalClaimToken(profileId: number): void {
  try {
    window.localStorage.removeItem(`${TOKEN_PREFIX}${profileId}`);
    if (window.localStorage.getItem(LAST_PROFILE_KEY) === String(profileId)) {
      window.localStorage.removeItem(LAST_PROFILE_KEY);
    }
  } catch {
    // Ignore
  }
}

export function clearAllLocalClaimTokens(): void {
  try {
    for (let id = 1; id <= TOTAL_PROFILES; id += 1) {
      window.localStorage.removeItem(`${TOKEN_PREFIX}${id}`);
      window.localStorage.removeItem(`${MISSION_PREFIX}${id}`);
    }
    window.localStorage.removeItem(LAST_PROFILE_KEY);
  } catch {
    // Ignore
  }
}

export function getLastClaimedProfileId(): number | null {
  try {
    const raw = window.localStorage.getItem(LAST_PROFILE_KEY);
    if (!raw) return null;
    const n = Number.parseInt(raw, 10);
    return Number.isInteger(n) && n >= 1 && n <= TOTAL_PROFILES ? n : null;
  } catch {
    return null;
  }
}

export function getAllLocalClaimedIds(): number[] {
  const result: number[] = [];
  for (let id = 1; id <= TOTAL_PROFILES; id += 1) {
    if (getLocalClaimToken(id)) {
      result.push(id);
    }
  }
  return result;
}

export function getCompletedMissions(profileId: number): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(`${MISSION_PREFIX}${profileId}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, boolean>;
    }
    return {};
  } catch {
    return {};
  }
}

export function setMissionCompleted(
  profileId: number,
  missionId: string,
  completed: boolean
): Record<string, boolean> {
  const current = getCompletedMissions(profileId);
  const next = { ...current, [missionId]: completed };
  try {
    window.localStorage.setItem(`${MISSION_PREFIX}${profileId}`, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function clearCompletedMissions(profileId: number): void {
  try {
    window.localStorage.removeItem(`${MISSION_PREFIX}${profileId}`);
  } catch {
    // Ignore
  }
}

// --- Demo / Preview local database helpers ---
export interface DemoStoredEntry {
  id: number;
  claimed: boolean;
  claimHash: string;
  nickname: string;
  claimedAtMs: number | null;
}

export function readDemoDb(): Record<number, DemoStoredEntry> {
  try {
    const raw = window.localStorage.getItem(DEMO_STATE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<number, DemoStoredEntry>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function writeDemoDb(state: Record<number, DemoStoredEntry>): void {
  try {
    window.localStorage.setItem(DEMO_STATE_KEY, JSON.stringify(state));
  } catch {
    // Ignore
  }
}

export const DEMO_STATE_STORAGE_KEY = DEMO_STATE_KEY;
