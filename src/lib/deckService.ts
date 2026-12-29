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
import { db, handleFirestoreError, isFirebaseConfigured, OperationType } from '../firebase';
import { generateClaimToken, hashClaimToken } from './crypto';
import {
  clearAllLocalClaimTokens,
  clearCompletedMissions,
  clearLocalClaimToken,
  DEMO_STATE_STORAGE_KEY,
  getAllLocalClaimedIds,
  getLocalClaimToken,
  readDemoDb,
  setLocalClaimToken,
  writeDemoDb,
  type DemoStoredEntry,
} from './storage';

const STATUS_COLLECTION = 'deckA_status';
const CLAIMS_COLLECTION = 'deckA_claims';
const DEMO_EVENT_NAME = 'pinta-bardo-demo-update';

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
  constructor(profileId: number) {
    super(`El perfil ${profileId} ya fue tomado por otro infiltrado.`);
    this.name = 'ProfileAlreadyClaimedError';
  }
}

export class DeviceAlreadyHasProfileError extends Error {
  readonly existingProfileId: number;

  constructor(existingProfileId: number) {
    super(`Este celular ya tiene asignado el perfil ${existingProfileId}.`);
    this.name = 'DeviceAlreadyHasProfileError';
    this.existingProfileId = existingProfileId;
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

function demoDbToStatusMap(demoDb: Record<number, DemoStoredEntry>): Record<number, ProfilePublicStatus> {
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

function notifyDemoListeners(): void {
  window.dispatchEvent(new CustomEvent(DEMO_EVENT_NAME));
}

export function isUsingDemoMode(): boolean {
  return !isFirebaseConfigured || !db;
}

/**
 * Suscripción en tiempo real al estado público de los 20 perfiles.
 * Usa Firestore `onSnapshot` cuando Firebase está conectado, o eventos locales + `storage` en modo demo.
 */
export function subscribeDeckStatus(
  onUpdate: (statuses: Record<number, ProfilePublicStatus>) => void,
  onError?: (message: string) => void
): () => void {
  if (isUsingDemoMode() || !db) {
    const emit = () => onUpdate(demoDbToStatusMap(readDemoDb()));
    emit();
    const handleStorage = (e: StorageEvent) => {
      if (e.key === DEMO_STATE_STORAGE_KEY || e.key === null) {
        emit();
      }
    };
    window.addEventListener(DEMO_EVENT_NAME, emit);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(DEMO_EVENT_NAME, emit);
      window.removeEventListener('storage', handleStorage);
    };
  }

  const q = query(
    collection(db, STATUS_COLLECTION),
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
        onError('No pudimos sincronizar en tiempo real con la mesa. Revisá tu conexión.');
      }
      try {
        handleFirestoreError(error, OperationType.LIST, STATUS_COLLECTION);
      } catch {
        // Logged via handleFirestoreError
      }
    }
  );
}

/**
 * Reclama un perfil mediante transacción atómica.
 * - Verifica que `claimed === false` (o que el documento aún no exista).
 * - Genera un `claimToken` UUID en el dispositivo y guarda solo su hash SHA-256 en Firestore.
 * - Guarda el apodo opcional en `deckA_claims/{id}` (visible únicamente en el panel del anfitrión).
 */
export async function claimProfile(
  profileId: number,
  rawNickname?: string
): Promise<string> {
  if (!Number.isInteger(profileId) || profileId < 1 || profileId > 20) {
    throw new Error('Número de perfil inválido.');
  }

  // Enforce one active profile per device before claiming
  const localIds = getAllLocalClaimedIds();
  for (const otherId of localIds) {
    if (otherId === profileId) continue;
    const otherToken = getLocalClaimToken(otherId);
    if (!otherToken) continue;
    const otherHash = await hashClaimToken(otherToken);

    if (isUsingDemoMode() || !db) {
      const entry = readDemoDb()[otherId];
      if (entry?.claimed && entry.claimHash === otherHash) {
        throw new DeviceAlreadyHasProfileError(otherId);
      }
      if (!entry?.claimed) {
        clearLocalClaimToken(otherId);
      }
    } else {
      const otherSnap = await getDoc(doc(db, STATUS_COLLECTION, String(otherId)));
      if (otherSnap.exists() && otherSnap.data().claimed === true) {
        if (otherSnap.data().claimHash === otherHash) {
          throw new DeviceAlreadyHasProfileError(otherId);
        }
      } else {
        clearLocalClaimToken(otherId);
      }
    }
  }

  const nickname = (rawNickname || '').trim().slice(0, 40);
  const claimToken = generateClaimToken();
  const claimHash = await hashClaimToken(claimToken);

  if (isUsingDemoMode() || !db) {
    const demoDb = readDemoDb();
    const current = demoDb[profileId];
    if (current && current.claimed) {
      throw new ProfileAlreadyClaimedError(profileId);
    }
    demoDb[profileId] = {
      id: profileId,
      claimed: true,
      claimHash,
      nickname,
      claimedAtMs: Date.now(),
    };
    writeDemoDb(demoDb);
    setLocalClaimToken(profileId, claimToken);
    notifyDemoListeners();
    return claimToken;
  }

  const statusRef = doc(db, STATUS_COLLECTION, String(profileId));
  const claimRef = doc(db, CLAIMS_COLLECTION, String(profileId));

  try {
    await runTransaction(db, async (tx) => {
      const statusSnap = await tx.get(statusRef);
      if (statusSnap.exists() && statusSnap.data().claimed === true) {
        throw new ProfileAlreadyClaimedError(profileId);
      }

      const claimSnap = await tx.get(claimRef);
      if (claimSnap.exists()) {
        throw new ProfileAlreadyClaimedError(profileId);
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

    setLocalClaimToken(profileId, claimToken);
    return claimToken;
  } catch (error) {
    if (error instanceof ProfileAlreadyClaimedError) {
      throw error;
    }
    const errMessage = error instanceof Error ? error.message.toLowerCase() : '';
    if (errMessage.includes('already exists') || errMessage.includes('aborted')) {
      throw new ProfileAlreadyClaimedError(profileId);
    }
    handleFirestoreError(error, OperationType.WRITE, `${STATUS_COLLECTION}/${profileId}`);
  }
}

/**
 * Verifica si el dispositivo actual posee el `claimToken` válido para el perfil indicado.
 */
export async function verifyOwnershipForProfile(
  profileId: number,
  knownStatus?: ProfilePublicStatus
): Promise<{ isOwner: boolean; claimed: boolean }> {
  const localToken = getLocalClaimToken(profileId);

  let status = knownStatus;
  if (!status) {
    if (isUsingDemoMode() || !db) {
      const entry = readDemoDb()[profileId];
      status = {
        id: profileId,
        claimed: Boolean(entry?.claimed),
        claimHash: entry?.claimHash || '',
        claimedAtMs: entry?.claimedAtMs ?? null,
      };
    } else {
      try {
        const snap = await getDoc(doc(db, STATUS_COLLECTION, String(profileId)));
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
        handleFirestoreError(error, OperationType.GET, `${STATUS_COLLECTION}/${profileId}`);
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
export async function fetchAdminRecords(): Promise<ProfileAdminRecord[]> {
  const records: ProfileAdminRecord[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    claimed: false,
    nickname: '',
    claimedAtMs: null,
  }));

  if (isUsingDemoMode() || !db) {
    const demoDb = readDemoDb();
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
          collection(db, STATUS_COLLECTION),
          where('id', '>=', 1),
          where('id', '<=', 20),
          limit(20)
        )
      ),
      getDocs(
        query(
          collection(db, CLAIMS_COLLECTION),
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
    handleFirestoreError(error, OperationType.LIST, CLAIMS_COLLECTION);
  }
}

/**
 * Libera un perfil individual para que pueda volver a ser elegido (acción de Anfitrión).
 */
export async function releaseProfile(profileId: number): Promise<void> {
  if (!Number.isInteger(profileId) || profileId < 1 || profileId > 20) {
    throw new Error('Número de perfil inválido.');
  }

  if (isUsingDemoMode() || !db) {
    const demoDb = readDemoDb();
    delete demoDb[profileId];
    writeDemoDb(demoDb);
    clearLocalClaimToken(profileId);
    clearCompletedMissions(profileId);
    notifyDemoListeners();
    return;
  }

  const statusRef = doc(db, STATUS_COLLECTION, String(profileId));
  const claimRef = doc(db, CLAIMS_COLLECTION, String(profileId));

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
    clearLocalClaimToken(profileId);
    clearCompletedMissions(profileId);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${STATUS_COLLECTION}/${profileId}`);
  }
}

/**
 * Reinicia toda la partida: libera los 20 perfiles para comenzar una nueva ronda.
 */
export async function resetAllProfiles(): Promise<void> {
  if (isUsingDemoMode() || !db) {
    writeDemoDb({});
    clearAllLocalClaimTokens();
    notifyDemoListeners();
    return;
  }

  try {
    const [statusSnap, claimsSnap] = await Promise.all([
      getDocs(
        query(
          collection(db, STATUS_COLLECTION),
          where('id', '>=', 1),
          where('id', '<=', 20),
          limit(20)
        )
      ),
      getDocs(
        query(
          collection(db, CLAIMS_COLLECTION),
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
    clearAllLocalClaimTokens();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, STATUS_COLLECTION);
  }
}
