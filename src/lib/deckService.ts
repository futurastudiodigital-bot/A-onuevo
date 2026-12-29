import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import type { DeckId } from '../data/mazoA';
import { db, handleFirestoreError, isFirebaseConfigured, OperationType } from '../firebase';
import { generateClaimToken, hashClaimToken } from './crypto';
import {
  clearAllLocalClaimTokens,
  clearCompletedMissions,
  clearLocalClaimToken,
  getAllLocalClaimedIds,
  getDemoStateStorageKey,
  getLocalClaimToken,
  readDemoDb,
  setLocalClaimToken,
  writeDemoDb,
  type DemoStoredEntry,
} from './storage';

const DECK_COLLECTIONS: Record<DeckId, { status: string; claims: string; demoEvent: string }> = {
  A: {
    status: 'deckA_status',
    claims: 'deckA_claims',
    demoEvent: 'pinta-bardo-demo-update-A',
  },
  B: {
    status: 'deckB_status',
    claims: 'deckB_claims',
    demoEvent: 'pinta-bardo-demo-update-B',
  },
};

export interface ProfilePublicStatus {
  id: number;
  claimed: boolean;
  claimHash: string;
  claimedAtMs: number | null;
}

export interface ProfileAdminRecord {
  id: number;
  claimed: boolean;
  nickname: string;
  claimedAtMs: number | null;
}

export class ProfileAlreadyClaimedError extends Error {
  constructor(profileId: number, deckId: DeckId = 'A') {
    super(`El perfil ${profileId} del Mazo ${deckId} ya fue tomado por otro infiltrado.`);
    this.name = 'ProfileAlreadyClaimedError';
  }
}

export class DeviceAlreadyHasProfileError extends Error {
  readonly existingProfileId: number;
  readonly deckId: DeckId;

  constructor(existingProfileId: number, deckId: DeckId = 'A') {
    super(`Este celular ya tiene asignado el perfil ${existingProfileId} del Mazo ${deckId}.`);
    this.name = 'DeviceAlreadyHasProfileError';
    this.existingProfileId = existingProfileId;
    this.deckId = deckId;
  }
}

function buildEmptyStatusMap(): Record<number, ProfilePublicStatus> {
  const map: Record<number, ProfilePublicStatus> = {};
  for (let id = 1; id <= 20; id += 1) {
    map[id] = {
      id,
      claimed: false,
      claimHash: '',
      claimedAtMs: null,
    };
  }
  return map;
}

function extractMs(val: unknown): number | null {
  if (!val) return null;
  if (typeof val === 'number') return val;
  const maybeTs = val as Partial<Timestamp>;
  if (typeof maybeTs.toMillis === 'function') {
    return maybeTs.toMillis();
  }
  return null;
}

function demoDbToStatusMap(
  demoDb: Record<number, DemoStoredEntry>
): Record<number, ProfilePublicStatus> {
  const map = buildEmptyStatusMap();
  for (let id = 1; id <= 20; id += 1) {
    const entry = demoDb[id];
    if (entry && entry.claimed) {
      map[id] = {
        id,
        claimed: true,
        claimHash: entry.claimHash || '',
        claimedAtMs: entry.claimedAtMs ?? null,
      };
    }
  }
  return map;
}

function notifyDemoListeners(deckId: DeckId): void {
  window.dispatchEvent(new CustomEvent(DECK_COLLECTIONS[deckId].demoEvent));
}

export function isUsingDemoMode(): boolean {
  return !isFirebaseConfigured || !db;
}

/**
 * Suscripción en tiempo real al estado público de los 20 perfiles de un mazo (A o B).
 * Usa Firestore `onSnapshot` cuando Firebase está conectado, o eventos locales + `storage` en modo demo.
 */
export function subscribeDeckStatus(
  deckId: DeckId,
  onUpdate: (statuses: Record<number, ProfilePublicStatus>) => void,
  onError?: (message: string) => void
): () => void {
  const { status: statusCollection, demoEvent } = DECK_COLLECTIONS[deckId];
  const demoStorageKey = getDemoStateStorageKey(deckId);

  if (isUsingDemoMode() || !db) {
    const emit = () => onUpdate(demoDbToStatusMap(readDemoDb(deckId)));
    emit();
    const handleStorage = (e: StorageEvent) => {
      if (e.key === demoStorageKey || e.key === null) {
        emit();
      }
    };
    window.addEventListener(demoEvent, emit);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(demoEvent, emit);
      window.removeEventListener('storage', handleStorage);
    };
  }

  const q = query(
    collection(db, statusCollection),
    where('id', '>=', 1),
    where('id', '<=', 20),
    limit(20)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const next = buildEmptyStatusMap();
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const id = Number(data.id);
        if (Number.isInteger(id) && id >= 1 && id <= 20) {
          next[id] = {
            id,
            claimed: Boolean(data.claimed),
            claimHash: typeof data.claimHash === 'string' ? data.claimHash : '',
            claimedAtMs: extractMs(data.claimedAt),
          };
        }
      });
      onUpdate(next);
    },
    (error) => {
      if (onError) {
        onError(`No pudimos sincronizar el Mazo ${deckId} en tiempo real. Revisá tu conexión.`);
      }
      try {
        handleFirestoreError(error, OperationType.LIST, statusCollection);
      } catch {
        // Logged via handleFirestoreError
      }
    }
  );
}

/**
 * Reclama un perfil mediante transacción atómica dentro del mazo indicado (A o B).
 * - Un celular puede tener exactamente 1 perfil activo en Mazo A Y 1 perfil activo en Mazo B.
 * - Genera un `claimToken` UUID en el dispositivo y guarda solo su hash SHA-256 en Firestore.
 */
export async function claimProfile(
  profileId: number,
  rawNickname?: string,
  deckId: DeckId = 'A'
): Promise<string> {
  if (!Number.isInteger(profileId) || profileId < 1 || profileId > 20) {
    throw new Error('Número de perfil inválido.');
  }

  const { status: statusCollection, claims: claimsCollection } = DECK_COLLECTIONS[deckId];

  // Enforce one active profile per device per deck before claiming
  const localIds = getAllLocalClaimedIds(deckId);
  for (const otherId of localIds) {
    if (otherId === profileId) continue;
    const otherToken = getLocalClaimToken(otherId, deckId);
    if (!otherToken) continue;
    const otherHash = await hashClaimToken(otherToken);

    if (isUsingDemoMode() || !db) {
      const entry = readDemoDb(deckId)[otherId];
      if (entry?.claimed && entry.claimHash === otherHash) {
        throw new DeviceAlreadyHasProfileError(otherId, deckId);
      }
      if (!entry?.claimed) {
        clearLocalClaimToken(otherId, deckId);
      }
    } else {
      const otherSnap = await getDoc(doc(db, statusCollection, String(otherId)));
      if (otherSnap.exists() && otherSnap.data().claimed === true) {
        if (otherSnap.data().claimHash === otherHash) {
          throw new DeviceAlreadyHasProfileError(otherId, deckId);
        }
      } else {
        clearLocalClaimToken(otherId, deckId);
      }
    }
  }

  const nickname = (rawNickname || '').trim().slice(0, 40);
  const claimToken = generateClaimToken();
  const claimHash = await hashClaimToken(claimToken);

  if (isUsingDemoMode() || !db) {
    const demoDb = readDemoDb(deckId);
    const current = demoDb[profileId];
    if (current && current.claimed) {
      throw new ProfileAlreadyClaimedError(profileId, deckId);
    }
    demoDb[profileId] = {
      id: profileId,
      claimed: true,
      claimHash,
      nickname,
      claimedAtMs: Date.now(),
    };
    writeDemoDb(demoDb, deckId);
    setLocalClaimToken(profileId, claimToken, deckId);
    notifyDemoListeners(deckId);
    return claimToken;
  }

  const statusRef = doc(db, statusCollection, String(profileId));
  const claimRef = doc(db, claimsCollection, String(profileId));

  try {
    await runTransaction(db, async (tx) => {
      const statusSnap = await tx.get(statusRef);
      if (statusSnap.exists() && statusSnap.data().claimed === true) {
        throw new ProfileAlreadyClaimedError(profileId, deckId);
      }

      const claimSnap = await tx.get(claimRef);
      if (claimSnap.exists()) {
        throw new ProfileAlreadyClaimedError(profileId, deckId);
      }

      const payloadStatus = {
        id: profileId,
        claimed: true,
        claimHash,
        claimedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const payloadClaim = {
        id: profileId,
        claimHash,
        nickname,
        claimedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      if (statusSnap.exists()) {
        tx.update(statusRef, {
          claimed: true,
          claimHash,
          claimedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(statusRef, payloadStatus);
      }
      tx.set(claimRef, payloadClaim);
    });

    setLocalClaimToken(profileId, claimToken, deckId);
    return claimToken;
  } catch (error) {
    if (error instanceof ProfileAlreadyClaimedError) {
      throw error;
    }
    const errMessage = error instanceof Error ? error.message.toLowerCase() : '';
    if (errMessage.includes('already exists') || errMessage.includes('aborted')) {
      throw new ProfileAlreadyClaimedError(profileId, deckId);
    }
    handleFirestoreError(error, OperationType.WRITE, `${statusCollection}/${profileId}`);
  }
}

/**
 * Verifica si el dispositivo actual posee el `claimToken` válido para el perfil indicado del mazo.
 */
export async function verifyOwnershipForProfile(
  profileId: number,
  knownStatus?: ProfilePublicStatus,
  deckId: DeckId = 'A'
): Promise<{ isOwner: boolean; claimed: boolean }> {
  const { status: statusCollection } = DECK_COLLECTIONS[deckId];
  const localToken = getLocalClaimToken(profileId, deckId);

  let status = knownStatus;
  if (!status) {
    if (isUsingDemoMode() || !db) {
      const entry = readDemoDb(deckId)[profileId];
      status = {
        id: profileId,
        claimed: Boolean(entry?.claimed),
        claimHash: entry?.claimHash || '',
        claimedAtMs: entry?.claimedAtMs ?? null,
      };
    } else {
      try {
        const snap = await getDoc(doc(db, statusCollection, String(profileId)));
        if (!snap.exists()) {
          return { isOwner: false, claimed: false };
        }
        const data = snap.data();
        status = {
          id: profileId,
          claimed: Boolean(data.claimed),
          claimHash: typeof data.claimHash === 'string' ? data.claimHash : '',
          claimedAtMs: extractMs(data.claimedAt),
        };
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `${statusCollection}/${profileId}`);
      }
    }
  }

  if (!status.claimed) {
    return { isOwner: false, claimed: false };
  }

  if (!localToken || !status.claimHash) {
    return { isOwner: false, claimed: true };
  }

  const localHash = await hashClaimToken(localToken);
  return {
    isOwner: localHash === status.claimHash,
    claimed: true,
  };
}

/**
 * Obtiene el listado completo (incluyendo apodos opcionales y hora exacta) para el panel de Anfitrión.
 */
export async function fetchAdminRecords(deckId: DeckId = 'A'): Promise<ProfileAdminRecord[]> {
  const { status: statusCollection, claims: claimsCollection } = DECK_COLLECTIONS[deckId];
  const records: ProfileAdminRecord[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    claimed: false,
    nickname: '',
    claimedAtMs: null,
  }));

  if (isUsingDemoMode() || !db) {
    const demoDb = readDemoDb(deckId);
    for (let id = 1; id <= 20; id += 1) {
      const entry = demoDb[id];
      if (entry && entry.claimed) {
        records[id - 1] = {
          id,
          claimed: true,
          nickname: entry.nickname || '',
          claimedAtMs: entry.claimedAtMs ?? null,
        };
      }
    }
    return records;
  }

  try {
    const [statusSnap, claimsSnap] = await Promise.all([
      getDocs(
        query(
          collection(db, statusCollection),
          where('id', '>=', 1),
          where('id', '<=', 20),
          limit(20)
        )
      ),
      getDocs(
        query(
          collection(db, claimsCollection),
          where('id', '>=', 1),
          where('id', '<=', 20),
          limit(20)
        )
      ),
    ]);

    const statusById = new Map<number, { claimed: boolean; claimedAtMs: number | null }>();
    statusSnap.forEach((docSnap) => {
      const data = docSnap.data();
      const id = Number(data.id);
      if (Number.isInteger(id) && id >= 1 && id <= 20) {
        statusById.set(id, {
          claimed: Boolean(data.claimed),
          claimedAtMs: extractMs(data.claimedAt),
        });
      }
    });

    const claimsById = new Map<number, { nickname: string; claimedAtMs: number | null }>();
    claimsSnap.forEach((docSnap) => {
      const data = docSnap.data();
      const id = Number(data.id);
      if (Number.isInteger(id) && id >= 1 && id <= 20) {
        claimsById.set(id, {
          nickname: typeof data.nickname === 'string' ? data.nickname : '',
          claimedAtMs: extractMs(data.claimedAt),
        });
      }
    });

    for (let id = 1; id <= 20; id += 1) {
      const s = statusById.get(id);
      const c = claimsById.get(id);
      if (s?.claimed) {
        records[id - 1] = {
          id,
          claimed: true,
          nickname: c?.nickname || '',
          claimedAtMs: c?.claimedAtMs ?? s.claimedAtMs ?? null,
        };
      }
    }
    return records;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, claimsCollection);
  }
}

/**
 * Libera un perfil individual del mazo indicado para que pueda volver a ser elegido (acción de Anfitrión).
 */
export async function releaseProfile(profileId: number, deckId: DeckId = 'A'): Promise<void> {
  if (!Number.isInteger(profileId) || profileId < 1 || profileId > 20) {
    throw new Error('Número de perfil inválido.');
  }

  const { status: statusCollection, claims: claimsCollection } = DECK_COLLECTIONS[deckId];

  if (isUsingDemoMode() || !db) {
    const demoDb = readDemoDb(deckId);
    delete demoDb[profileId];
    writeDemoDb(demoDb, deckId);
    clearLocalClaimToken(profileId, deckId);
    clearCompletedMissions(profileId, deckId);
    notifyDemoListeners(deckId);
    return;
  }

  const statusRef = doc(db, statusCollection, String(profileId));
  const claimRef = doc(db, claimsCollection, String(profileId));

  try {
    await runTransaction(db, async (tx) => {
      const statusSnap = await tx.get(statusRef);
      const claimSnap = await tx.get(claimRef);
      if (statusSnap.exists() && statusSnap.data().claimed === true) {
        tx.update(statusRef, {
          claimed: false,
          claimHash: '',
          claimedAt: null,
          updatedAt: serverTimestamp(),
        });
      } else if (!statusSnap.exists()) {
        tx.set(statusRef, {
          id: profileId,
          claimed: false,
          claimHash: '',
          claimedAt: null,
          updatedAt: serverTimestamp(),
        });
      }
      if (claimSnap.exists()) {
        tx.delete(claimRef);
      }
    });
    clearLocalClaimToken(profileId, deckId);
    clearCompletedMissions(profileId, deckId);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${statusCollection}/${profileId}`);
  }
}

/**
 * Reinicia todos los perfiles de un mazo (A o B).
 */
export async function resetAllProfiles(deckId: DeckId = 'A'): Promise<void> {
  const { status: statusCollection, claims: claimsCollection } = DECK_COLLECTIONS[deckId];

  if (isUsingDemoMode() || !db) {
    writeDemoDb({}, deckId);
    clearAllLocalClaimTokens(deckId);
    notifyDemoListeners(deckId);
    return;
  }

  try {
    const [statusSnap, claimsSnap] = await Promise.all([
      getDocs(
        query(
          collection(db, statusCollection),
          where('id', '>=', 1),
          where('id', '<=', 20),
          limit(20)
        )
      ),
      getDocs(
        query(
          collection(db, claimsCollection),
          where('id', '>=', 1),
          where('id', '<=', 20),
          limit(20)
        )
      ),
    ]);

    const batch = writeBatch(db);
    let ops = 0;

    statusSnap.forEach((docSnap) => {
      if (docSnap.data().claimed === true) {
        batch.update(docSnap.ref, {
          claimed: false,
          claimHash: '',
          claimedAt: null,
          updatedAt: serverTimestamp(),
        });
        ops += 1;
      }
    });

    claimsSnap.forEach((docSnap) => {
      batch.delete(docSnap.ref);
      ops += 1;
    });

    if (ops > 0) {
      await batch.commit();
    }
    clearAllLocalClaimTokens(deckId);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, statusCollection);
  }
}
