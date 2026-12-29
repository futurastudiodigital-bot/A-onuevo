import type { DeckId } from '../data/mazoA';

/**
 * Persistencia local por navegador/dispositivo y por mazo (A y B independientes):
 * - claimToken secreto de cada perfil reclamado por este celular
 * - Estado de misiones/palabras completadas (solo visible para el jugador)
 * - Almacenamiento del modo prueba local (si Firebase no está configurado)
 *
 * Mazo A conserva exactamente sus claves originales para no afectar sesiones activas.
 */

const TOTAL_PROFILES = 20;

interface DeckStorageKeys {
  tokenPrefix: string;
  lastProfileKey: string;
  missionPrefix: string;
  demoStateKey: string;
}

const STORAGE_KEYS: Record<DeckId, DeckStorageKeys> = {
  A: {
    tokenPrefix: 'pinta_bardo_mazoA_token_',
    lastProfileKey: 'pinta_bardo_mazoA_last_profile',
    missionPrefix: 'pinta_bardo_mazoA_missions_',
    demoStateKey: 'pinta_bardo_mazoA_demo_db_v1',
  },
  B: {
    tokenPrefix: 'pinta_bardo_mazoB_token_',
    lastProfileKey: 'pinta_bardo_mazoB_last_profile',
    missionPrefix: 'pinta_bardo_mazoB_missions_',
    demoStateKey: 'pinta_bardo_mazoB_demo_db_v1',
  },
};

export function getDemoStateStorageKey(deckId: DeckId): string {
  return STORAGE_KEYS[deckId].demoStateKey;
}

export function getLocalClaimToken(profileId: number, deckId: DeckId = 'A'): string | null {
  try {
    return window.localStorage.getItem(`${STORAGE_KEYS[deckId].tokenPrefix}${profileId}`);
  } catch {
    return null;
  }
}

export function setLocalClaimToken(profileId: number, token: string, deckId: DeckId = 'A'): void {
  try {
    const keys = STORAGE_KEYS[deckId];
    window.localStorage.setItem(`${keys.tokenPrefix}${profileId}`, token);
    window.localStorage.setItem(keys.lastProfileKey, String(profileId));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function clearLocalClaimToken(profileId: number, deckId: DeckId = 'A'): void {
  try {
    const keys = STORAGE_KEYS[deckId];
    window.localStorage.removeItem(`${keys.tokenPrefix}${profileId}`);
    if (window.localStorage.getItem(keys.lastProfileKey) === String(profileId)) {
      window.localStorage.removeItem(keys.lastProfileKey);
    }
  } catch {
    // Ignore
  }
}

export function clearAllLocalClaimTokens(deckId: DeckId = 'A'): void {
  try {
    const keys = STORAGE_KEYS[deckId];
    for (let id = 1; id <= TOTAL_PROFILES; id += 1) {
      window.localStorage.removeItem(`${keys.tokenPrefix}${id}`);
      window.localStorage.removeItem(`${keys.missionPrefix}${id}`);
    }
    window.localStorage.removeItem(keys.lastProfileKey);
  } catch {
    // Ignore
  }
}

export function getLastClaimedProfileId(deckId: DeckId = 'A'): number | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS[deckId].lastProfileKey);
    if (!raw) return null;
    const n = Number.parseInt(raw, 10);
    return Number.isInteger(n) && n >= 1 && n <= TOTAL_PROFILES ? n : null;
  } catch {
    return null;
  }
}

export function getAllLocalClaimedIds(deckId: DeckId = 'A'): number[] {
  const result: number[] = [];
  for (let id = 1; id <= TOTAL_PROFILES; id += 1) {
    if (getLocalClaimToken(id, deckId)) {
      result.push(id);
    }
  }
  return result;
}

export function getCompletedMissions(
  profileId: number,
  deckId: DeckId = 'A'
): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_KEYS[deckId].missionPrefix}${profileId}`);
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
  completed: boolean,
  deckId: DeckId = 'A'
): Record<string, boolean> {
  const current = getCompletedMissions(profileId, deckId);
  const next = { ...current, [missionId]: completed };
  try {
    window.localStorage.setItem(
      `${STORAGE_KEYS[deckId].missionPrefix}${profileId}`,
      JSON.stringify(next)
    );
  } catch {
    // Ignore
  }
  return next;
}

export function clearCompletedMissions(profileId: number, deckId: DeckId = 'A'): void {
  try {
    window.localStorage.removeItem(`${STORAGE_KEYS[deckId].missionPrefix}${profileId}`);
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

export function readDemoDb(deckId: DeckId = 'A'): Record<number, DemoStoredEntry> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS[deckId].demoStateKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<number, DemoStoredEntry>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function writeDemoDb(
  state: Record<number, DemoStoredEntry>,
  deckId: DeckId = 'A'
): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS[deckId].demoStateKey, JSON.stringify(state));
  } catch {
    // Ignore
  }
}

export const DEMO_STATE_STORAGE_KEY = STORAGE_KEYS.A.demoStateKey;
