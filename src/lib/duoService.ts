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
import { TOTAL_DUO_PROFILES, type DuoRole } from '../data/mazoC';
import { db, handleFirestoreError, isFirebaseConfigured, OperationType } from '../firebase';
import { generateClaimToken, hashClaimToken } from './crypto';

const STATUS_COLLECTION = 'deckC_status';
const SLOTS_COLLECTION = 'deckC_slots';
const DEMO_EVENT_NAME = 'pinta-bardo-mazoC-demo-update';

// LocalStorage keys for Mazo C (independent from Mazo A and B)
const LOCAL_CLAIM_KEY = 'pinta_bardo_mazoC_claim_v1';
const LOCAL_MISSIONS_PREFIX = 'pinta_bardo_mazoC_missions_';
const DEMO_STATUS_KEY = 'pinta_bardo_mazoC_demo_status_v1';
const DEMO_SLOTS_KEY = 'pinta_bardo_mazoC_demo_slots_v1';

export interface LocalDuoClaim {
  profileId: number;
  role: DuoRole;
  token: string;
  nickname: string;
}

export interface DuoPublicStatus {
  id: number;
  slotAHash: string;
  slotBHash: string;
  occupancy: 0 | 1 | 2;
}

export interface DuoSlotRecord {
  profileId: number;
  role: DuoRole;
  nickname: string;
  claimHash: string;
  claimedAtMs: number | null;
}

export interface DuoRevealEntry {
  profileId: number;
  occupancy: 0 | 1 | 2;
  slotA: DuoSlotRecord | null;
  slotB: DuoSlotRecord | null;
}

export class DuoFullError extends Error {
  constructor(profileId: number) {
    super(`El perfil ${profileId} ya está completo (2/2).`);
    this.name = 'DuoFullError';
  }
}

export class DeviceAlreadyInDuoError extends Error {
  readonly existingProfileId: number;
  readonly existingRole: DuoRole;

  constructor(existingProfileId: number, existingRole: DuoRole) {
    super(
      `Ya estás en el Perfil ${existingProfileId} (Rol ${existingRole}) del Mazo C.`
    );
    this.name = 'DeviceAlreadyInDuoError';
    this.existingProfileId = existingProfileId;
    this.existingRole = existingRole;
  }
}

// --- Local storage helpers ---
export function getLocalDuoClaim(): LocalDuoClaim | null {
  try {
    const raw = window.localStorage.getItem(LOCAL_CLAIM_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LocalDuoClaim>;
    if (
      parsed &&
      Number.isInteger(parsed.profileId) &&
      (parsed.profileId as number) >= 1 &&
      (parsed.profileId as number) <= TOTAL_DUO_PROFILES &&
      (parsed.role === 'A' || parsed.role === 'B') &&
      typeof parsed.token === 'string' &&
      parsed.token.length >= 16 &&
      typeof parsed.nickname === 'string'
    ) {
      return parsed as LocalDuoClaim;
    }
    return null;
  } catch {
    return null;
  }
}

function setLocalDuoClaim(claim: LocalDuoClaim): void {
  try {
    window.localStorage.setItem(LOCAL_CLAIM_KEY, JSON.stringify(claim));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearLocalDuoClaim(): void {
  try {
    window.localStorage.removeItem(LOCAL_CLAIM_KEY);
  } catch {
    // Ignore
  }
}

export function getDuoCompletedMissions(profileId: number): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(`${LOCAL_MISSIONS_PREFIX}${profileId}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function setDuoMissionCompleted(
  profileId: number,
  missionId: string,
  completed: boolean
): Record<string, boolean> {
  const next = { ...getDuoCompletedMissions(profileId), [missionId]: completed };
  try {
    window.localStorage.setItem(`${LOCAL_MISSIONS_PREFIX}${profileId}`, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function clearAllDuoLocalData(): void {
  try {
    window.localStorage.removeItem(LOCAL_CLAIM_KEY);
    for (let id = 1; id <= TOTAL_DUO_PROFILES; id += 1) {
      window.localStorage.removeItem(`${LOCAL_MISSIONS_PREFIX}${id}`);
    }
  } catch {
    // Ignore
  }
}

// --- Demo DB helpers ---
function readDemoStatus(): Record<number, DuoPublicStatus> {
  const base = buildEmptyDuoStatusMap();
  try {
    const raw = window.localStorage.getItem(DEMO_STATUS_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Record<number, DuoPublicStatus>;
    for (let id = 1; id <= TOTAL_DUO_PROFILES; id += 1) {
      if (parsed[id]) {
        base[id] = parsed[id];
      }
    }
  } catch {
    // Ignore
  }
  return base;
}

function writeDemoStatus(map: Record<number, DuoPublicStatus>): void {
  try {
    window.localStorage.setItem(DEMO_STATUS_KEY, JSON.stringify(map));
  } catch {
    // Ignore
  }
}

function readDemoSlots(): Record<string, DuoSlotRecord> {
  try {
    const raw = window.localStorage.getItem(DEMO_SLOTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, DuoSlotRecord>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeDemoSlots(map: Record<string, DuoSlotRecord>): void {
  try {
    window.localStorage.setItem(DEMO_SLOTS_KEY, JSON.stringify(map));
  } catch {
    // Ignore
  }
}

function notifyDemoListeners(): void {
  window.dispatchEvent(new CustomEvent(DEMO_EVENT_NAME));
}

function buildEmptyDuoStatusMap(): Record<number, DuoPublicStatus> {
  const map: Record<number, DuoPublicStatus> = {};
  for (let id = 1; id <= TOTAL_DUO_PROFILES; id += 1) {
    map[id] = { id, slotAHash: '', slotBHash: '', occupancy: 0 };
  }
  return map;
}

function extractMs(val: unknown): number | null {
  if (!val) return null;
  if (typeof val === 'number') return val;
  const maybeTs = val as Partial<Timestamp>;
  if (typeof maybeTs.toMillis === 'function') return maybeTs.toMillis();
  return null;
}

function isDemoMode(): boolean {
  return !isFirebaseConfigured || !db;
}

/**
 * Suscripción en tiempo real SOLO a la ocupación pública (0/2, 1/2, 2/2) de los 8 perfiles.
 * Nunca expone nombres en la pantalla general de selección.
 */
export function subscribeDuoStatus(
  onUpdate: (statuses: Record<number, DuoPublicStatus>) => void,
  onError?: (message: string) => void
): () => void {
  if (isDemoMode() || !db) {
    const emit = () => onUpdate(readDemoStatus());
    emit();
    const handleStorage = (e: StorageEvent) => {
      if (e.key === DEMO_STATUS_KEY || e.key === DEMO_SLOTS_KEY || e.key === null) {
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
    where('id', '<=', TOTAL_DUO_PROFILES),
    limit(TOTAL_DUO_PROFILES)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const next = buildEmptyDuoStatusMap();
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const id = Number(data.id);
        if (Number.isInteger(id) && id >= 1 && id <= TOTAL_DUO_PROFILES) {
          const slotAHash = typeof data.slotAHash === 'string' ? data.slotAHash : '';
          const slotBHash = typeof data.slotBHash === 'string' ? data.slotBHash : '';
          const occupancy = ((slotAHash ? 1 : 0) + (slotBHash ? 1 : 0)) as 0 | 1 | 2;
          next[id] = { id, slotAHash, slotBHash, occupancy };
        }
      });
      onUpdate(next);
    },
    (error) => {
      if (onError) {
        onError('No pudimos sincronizar el Mazo C en tiempo real. Revisá tu conexión.');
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
 * Suscripción en tiempo real al documento del compañero dentro de una dupla
 * para revelar al instante el nombre del compañero apenas ambos cupos están ocupados.
 */
export function subscribePartnerSlot(
  profileId: number,
  partnerRole: DuoRole,
  onUpdate: (partner: DuoSlotRecord | null) => void
): () => void {
  const slotId = `${profileId}_${partnerRole}`;

  if (isDemoMode() || !db) {
    const emit = () => {
      const slots = readDemoSlots();
      onUpdate(slots[slotId] ?? null);
    };
    emit();
    const handleStorage = (e: StorageEvent) => {
      if (e.key === DEMO_SLOTS_KEY || e.key === null) emit();
    };
    window.addEventListener(DEMO_EVENT_NAME, emit);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(DEMO_EVENT_NAME, emit);
      window.removeEventListener('storage', handleStorage);
    };
  }

  return onSnapshot(
    doc(db, SLOTS_COLLECTION, slotId),
    (snap) => {
      if (!snap.exists()) {
        onUpdate(null);
        return;
      }
      const data = snap.data();
      onUpdate({
        profileId: Number(data.profileId),
        role: data.role === 'B' ? 'B' : 'A',
        nickname: typeof data.nickname === 'string' ? data.nickname : '',
        claimHash: typeof data.claimHash === 'string' ? data.claimHash : '',
        claimedAtMs: extractMs(data.claimedAt),
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, `${SLOTS_COLLECTION}/${slotId}`);
      } catch {
        // Logged
      }
    }
  );
}

/**
 * Verifica que el token local guardado siga coincidiendo con su slot real en Firestore/demo.
 * Si el anfitrión reinició el mazo, limpia automáticamente el token local vencido.
 */
export async function verifyLocalDuoClaim(
  statusMap?: Record<number, DuoPublicStatus>
): Promise<LocalDuoClaim | null> {
  const local = getLocalDuoClaim();
  if (!local) return null;

  const localHash = await hashClaimToken(local.token);
  let status: DuoPublicStatus | undefined = statusMap?.[local.profileId];

  if (!status) {
    if (isDemoMode() || !db) {
      status = readDemoStatus()[local.profileId];
    } else {
      try {
        const snap = await getDoc(doc(db, STATUS_COLLECTION, String(local.profileId)));
        if (!snap.exists()) {
          clearLocalDuoClaim();
          return null;
        }
        const data = snap.data();
        const slotAHash = typeof data.slotAHash === 'string' ? data.slotAHash : '';
        const slotBHash = typeof data.slotBHash === 'string' ? data.slotBHash : '';
        status = {
          id: local.profileId,
          slotAHash,
          slotBHash,
          occupancy: ((slotAHash ? 1 : 0) + (slotBHash ? 1 : 0)) as 0 | 1 | 2,
        };
      } catch {
        return local;
      }
    }
  }

  const expectedHash = local.role === 'A' ? status.slotAHash : status.slotBHash;
  if (expectedHash && expectedHash === localHash) {
    return local;
  }

  // Only clear when we actually received loaded server status showing slot is empty or replaced
  if (status) {
    clearLocalDuoClaim();
    return null;
  }

  return local;
}

/**
 * Une al jugador al primer cupo libre (Rol A, luego Rol B) en una transacción atómica.
 */
export async function joinDuoProfile(
  profileId: number,
  rawNickname: string
): Promise<LocalDuoClaim> {
  if (!Number.isInteger(profileId) || profileId < 1 || profileId > TOTAL_DUO_PROFILES) {
    throw new Error('Número de perfil inválido.');
  }

  const nickname = rawNickname.trim().slice(0, 40);
  if (!nickname) {
    throw new Error('Ingresá tu nombre o apodo para entrar a la dupla.');
  }

  // Prevent occupying 2 slots from the same device
  const existingLocal = await verifyLocalDuoClaim();
  if (existingLocal && existingLocal.profileId !== profileId) {
    throw new DeviceAlreadyInDuoError(existingLocal.profileId, existingLocal.role);
  }
  if (existingLocal && existingLocal.profileId === profileId) {
    return existingLocal;
  }

  const token = generateClaimToken();
  const claimHash = await hashClaimToken(token);

  if (isDemoMode() || !db) {
    const statusMap = readDemoStatus();
    const slots = readDemoSlots();
    const current = statusMap[profileId] ?? {
      id: profileId,
      slotAHash: '',
      slotBHash: '',
      occupancy: 0 as 0 | 1 | 2,
    };

    let assignedRole: DuoRole;
    if (!current.slotAHash) {
      assignedRole = 'A';
      current.slotAHash = claimHash;
    } else if (!current.slotBHash) {
      assignedRole = 'B';
      current.slotBHash = claimHash;
    } else {
      throw new DuoFullError(profileId);
    }

    current.occupancy = ((current.slotAHash ? 1 : 0) + (current.slotBHash ? 1 : 0)) as 0 | 1 | 2;
    statusMap[profileId] = current;
    slots[`${profileId}_${assignedRole}`] = {
      profileId,
      role: assignedRole,
      nickname,
      claimHash,
      claimedAtMs: Date.now(),
    };

    writeDemoStatus(statusMap);
    writeDemoSlots(slots);

    const claim: LocalDuoClaim = { profileId, role: assignedRole, token, nickname };
    setLocalDuoClaim(claim);
    notifyDemoListeners();
    return claim;
  }

  const firestore = db;
  const statusRef = doc(firestore, STATUS_COLLECTION, String(profileId));

  try {
    const assignedRole = await runTransaction(firestore, async (tx) => {
      const statusSnap = await tx.get(statusRef);
      const currentA = statusSnap.exists() && typeof statusSnap.data().slotAHash === 'string'
        ? (statusSnap.data().slotAHash as string)
        : '';
      const currentB = statusSnap.exists() && typeof statusSnap.data().slotBHash === 'string'
        ? (statusSnap.data().slotBHash as string)
        : '';

      let role: DuoRole;
      let nextA = currentA;
      let nextB = currentB;

      if (!currentA) {
        role = 'A';
        nextA = claimHash;
      } else if (!currentB) {
        role = 'B';
        nextB = claimHash;
      } else {
        throw new DuoFullError(profileId);
      }

      const slotRef = doc(firestore, SLOTS_COLLECTION, `${profileId}_${role}`);
      const slotSnap = await tx.get(slotRef);
      if (slotSnap.exists()) {
        throw new DuoFullError(profileId);
      }

      const nextOccupancy = (nextA ? 1 : 0) + (nextB ? 1 : 0);

      if (statusSnap.exists()) {
        tx.update(statusRef, {
          slotAHash: nextA,
          slotBHash: nextB,
          occupancy: nextOccupancy,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(statusRef, {
          id: profileId,
          slotAHash: nextA,
          slotBHash: nextB,
          occupancy: nextOccupancy,
          updatedAt: serverTimestamp(),
        });
      }

      tx.set(slotRef, {
        profileId,
        role,
        nickname,
        claimHash,
        claimedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      return role;
    });

    const claim: LocalDuoClaim = { profileId, role: assignedRole, token, nickname };
    setLocalDuoClaim(claim);
    return claim;
  } catch (error) {
    if (error instanceof DuoFullError || error instanceof DeviceAlreadyInDuoError) {
      throw error;
    }
    const errMsg = error instanceof Error ? error.message.toLowerCase() : '';
    if (errMsg.includes('already exists') || errMsg.includes('aborted')) {
      throw new DuoFullError(profileId);
    }
    handleFirestoreError(error, OperationType.WRITE, `${STATUS_COLLECTION}/${profileId}`);
  }
}

/**
 * Libera el cupo propio del jugador para poder cambiar de perfil.
 */
export async function leaveDuoProfile(claim: LocalDuoClaim): Promise<void> {
  const { profileId, role, token } = claim;
  const localHash = await hashClaimToken(token);

  if (isDemoMode() || !db) {
    const statusMap = readDemoStatus();
    const slots = readDemoSlots();
    const current = statusMap[profileId];
    if (current) {
      if (role === 'A' && current.slotAHash === localHash) current.slotAHash = '';
      if (role === 'B' && current.slotBHash === localHash) current.slotBHash = '';
      current.occupancy = ((current.slotAHash ? 1 : 0) + (current.slotBHash ? 1 : 0)) as 0 | 1 | 2;
      statusMap[profileId] = current;
      writeDemoStatus(statusMap);
    }
    delete slots[`${profileId}_${role}`];
    writeDemoSlots(slots);
    clearLocalDuoClaim();
    notifyDemoListeners();
    return;
  }

  const statusRef = doc(db, STATUS_COLLECTION, String(profileId));
  const slotRef = doc(db, SLOTS_COLLECTION, `${profileId}_${role}`);

  try {
    await runTransaction(db, async (tx) => {
      const statusSnap = await tx.get(statusRef);
      const slotSnap = await tx.get(slotRef);
      if (statusSnap.exists()) {
        const currentA = typeof statusSnap.data().slotAHash === 'string'
          ? (statusSnap.data().slotAHash as string)
          : '';
        const currentB = typeof statusSnap.data().slotBHash === 'string'
          ? (statusSnap.data().slotBHash as string)
          : '';

        const nextA = role === 'A' && currentA === localHash ? '' : currentA;
        const nextB = role === 'B' && currentB === localHash ? '' : currentB;

        if (nextA !== currentA || nextB !== currentB) {
          tx.update(statusRef, {
            slotAHash: nextA,
            slotBHash: nextB,
            occupancy: (nextA ? 1 : 0) + (nextB ? 1 : 0),
            updatedAt: serverTimestamp(),
          });
        }
      }
      if (slotSnap.exists() && slotSnap.data().claimHash === localHash) {
        tx.delete(slotRef);
      }
    });
    clearLocalDuoClaim();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${STATUS_COLLECTION}/${profileId}`);
  }
}

/**
 * Obtiene todas las duplas completas e incompletas para el Cierre de Ronda / Panel de Anfitrión.
 */
export async function fetchAllDuoReveal(): Promise<DuoRevealEntry[]> {
  const entries: DuoRevealEntry[] = Array.from({ length: TOTAL_DUO_PROFILES }, (_, i) => ({
    profileId: i + 1,
    occupancy: 0,
    slotA: null,
    slotB: null,
  }));

  if (isDemoMode() || !db) {
    const statusMap = readDemoStatus();
    const slots = readDemoSlots();
    for (let id = 1; id <= TOTAL_DUO_PROFILES; id += 1) {
      const s = statusMap[id];
      const slotA = slots[`${id}_A`] ?? null;
      const slotB = slots[`${id}_B`] ?? null;
      entries[id - 1] = {
        profileId: id,
        occupancy: s?.occupancy ?? ((slotA ? 1 : 0) + (slotB ? 1 : 0)) as 0 | 1 | 2,
        slotA,
        slotB,
      };
    }
    return entries;
  }

  try {
    const slotsSnap = await getDocs(
      query(
        collection(db, SLOTS_COLLECTION),
        where('profileId', '>=', 1),
        where('profileId', '<=', TOTAL_DUO_PROFILES),
        limit(TOTAL_DUO_PROFILES * 2)
      )
    );

    slotsSnap.forEach((docSnap) => {
      const data = docSnap.data();
      const profileId = Number(data.profileId);
      const role: DuoRole = data.role === 'B' ? 'B' : 'A';
      if (Number.isInteger(profileId) && profileId >= 1 && profileId <= TOTAL_DUO_PROFILES) {
        const record: DuoSlotRecord = {
          profileId,
          role,
          nickname: typeof data.nickname === 'string' ? data.nickname : '',
          claimHash: typeof data.claimHash === 'string' ? data.claimHash : '',
          claimedAtMs: extractMs(data.claimedAt),
        };
        if (role === 'A') entries[profileId - 1].slotA = record;
        else entries[profileId - 1].slotB = record;
      }
    });

    for (const entry of entries) {
      entry.occupancy = ((entry.slotA ? 1 : 0) + (entry.slotB ? 1 : 0)) as 0 | 1 | 2;
    }
    return entries;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, SLOTS_COLLECTION);
  }
}

/**
 * Libera completamente un perfil del Mazo C (ambos cupos A y B) desde el panel de anfitrión.
 */
export async function releaseDuoProfile(profileId: number): Promise<void> {
  if (!Number.isInteger(profileId) || profileId < 1 || profileId > TOTAL_DUO_PROFILES) {
    throw new Error('Número de perfil inválido.');
  }

  if (isDemoMode() || !db) {
    const statusMap = readDemoStatus();
    const slots = readDemoSlots();
    statusMap[profileId] = { id: profileId, slotAHash: '', slotBHash: '', occupancy: 0 };
    delete slots[`${profileId}_A`];
    delete slots[`${profileId}_B`];
    writeDemoStatus(statusMap);
    writeDemoSlots(slots);
    const local = getLocalDuoClaim();
    if (local?.profileId === profileId) {
      clearLocalDuoClaim();
    }
    notifyDemoListeners();
    return;
  }

  const statusRef = doc(db, STATUS_COLLECTION, String(profileId));
  const slotARef = doc(db, SLOTS_COLLECTION, `${profileId}_A`);
  const slotBRef = doc(db, SLOTS_COLLECTION, `${profileId}_B`);

  try {
    await runTransaction(db, async (tx) => {
      const statusSnap = await tx.get(statusRef);
      const slotASnap = await tx.get(slotARef);
      const slotBSnap = await tx.get(slotBRef);

      if (statusSnap.exists()) {
        tx.update(statusRef, {
          slotAHash: '',
          slotBHash: '',
          occupancy: 0,
          updatedAt: serverTimestamp(),
        });
      }
      if (slotASnap.exists()) tx.delete(slotARef);
      if (slotBSnap.exists()) tx.delete(slotBRef);
    });
    const local = getLocalDuoClaim();
    if (local?.profileId === profileId) {
      clearLocalDuoClaim();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${STATUS_COLLECTION}/${profileId}`);
  }
}

/**
 * Reinicia todas las asignaciones del Mazo C para comenzar una ronda nueva.
 */
export async function resetDuoDeck(): Promise<void> {
  if (isDemoMode() || !db) {
    writeDemoStatus(buildEmptyDuoStatusMap());
    writeDemoSlots({});
    clearAllDuoLocalData();
    notifyDemoListeners();
    return;
  }

  try {
    const [statusSnap, slotsSnap] = await Promise.all([
      getDocs(
        query(
          collection(db, STATUS_COLLECTION),
          where('id', '>=', 1),
          where('id', '<=', TOTAL_DUO_PROFILES),
          limit(TOTAL_DUO_PROFILES)
        )
      ),
      getDocs(
        query(
          collection(db, SLOTS_COLLECTION),
          where('profileId', '>=', 1),
          where('profileId', '<=', TOTAL_DUO_PROFILES),
          limit(TOTAL_DUO_PROFILES * 2)
        )
      ),
    ]);

    const batch = writeBatch(db);
    let ops = 0;

    statusSnap.forEach((docSnap) => {
      const data = docSnap.data();
      if (Number(data.occupancy) > 0 || data.slotAHash || data.slotBHash) {
        batch.update(docSnap.ref, {
          slotAHash: '',
          slotBHash: '',
          occupancy: 0,
          updatedAt: serverTimestamp(),
        });
        ops += 1;
      }
    });

    slotsSnap.forEach((docSnap) => {
      batch.delete(docSnap.ref);
      ops += 1;
    });

    if (ops > 0) {
      await batch.commit();
    }
    clearAllDuoLocalData();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, STATUS_COLLECTION);
  }
}
