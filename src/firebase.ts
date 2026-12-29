import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  doc,
  getDocFromServer,
  getFirestore,
  type Firestore,
} from 'firebase/firestore';
import appletConfig from '../firebase-applet-config.json';

/**
 * CONFIGURACIÓN DE FIREBASE — Pinta Bardo: El Infiltrado (Mazo A)
 *
 * En AI Studio Build, las credenciales se cargan automáticamente desde
 * `firebase-applet-config.json`.
 *
 * Si desplegás este proyecto por tu cuenta (por ejemplo en Vercel) con tu propio
 * proyecto de Firebase, podés definir las variables de entorno `VITE_FIREBASE_*`
 * o reemplazar los placeholders de abajo:
 *
 * const manualConfig = {
 *   apiKey: 'YOUR_API_KEY',
 *   authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
 *   projectId: 'YOUR_PROJECT_ID',
 *   storageBucket: 'YOUR_PROJECT_ID.firebasestorage.app',
 *   messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
 *   appId: 'YOUR_APP_ID',
 *   firestoreDatabaseId: '(default)',
 * };
 */

interface FirebaseAppConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
  firestoreDatabaseId?: string;
}

const envConfig: Partial<FirebaseAppConfig> = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
  firestoreDatabaseId: import.meta.env.VITE_FIREBASE_DATABASE_ID as string | undefined,
};

function isPlaceholder(value: string | undefined): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  return (
    trimmed.length === 0 ||
    trimmed.startsWith('YOUR_') ||
    trimmed === 'remixed-project-id'
  );
}

const resolvedConfig: FirebaseAppConfig | null = (() => {
  if (
    !isPlaceholder(envConfig.apiKey) &&
    !isPlaceholder(envConfig.projectId) &&
    !isPlaceholder(envConfig.appId)
  ) {
    return {
      apiKey: envConfig.apiKey!,
      authDomain: envConfig.authDomain || `${envConfig.projectId}.firebaseapp.com`,
      projectId: envConfig.projectId!,
      storageBucket: envConfig.storageBucket,
      messagingSenderId: envConfig.messagingSenderId,
      appId: envConfig.appId!,
      firestoreDatabaseId: envConfig.firestoreDatabaseId || '(default)',
    };
  }

  const fileCfg = appletConfig as FirebaseAppConfig | undefined;
  if (
    fileCfg &&
    !isPlaceholder(fileCfg.apiKey) &&
    !isPlaceholder(fileCfg.projectId) &&
    !isPlaceholder(fileCfg.appId)
  ) {
    return fileCfg;
  }

  return null;
})();

export const isFirebaseConfigured = resolvedConfig !== null;

let appInstance: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;

if (resolvedConfig) {
  try {
    appInstance = initializeApp(resolvedConfig);
    dbInstance =
      resolvedConfig.firestoreDatabaseId &&
      resolvedConfig.firestoreDatabaseId !== '(default)'
        ? getFirestore(appInstance, resolvedConfig.firestoreDatabaseId)
        : getFirestore(appInstance);
  } catch (err) {
    console.error('Error inicializando Firebase:', err);
    appInstance = null;
    dbInstance = null;
  }
}

export const firebaseApp = appInstance;
export const db = dbInstance;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: null,
      email: null,
      emailVerified: false,
      isAnonymous: true,
      tenantId: null,
      providerInfo: [],
    },
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Revisá la configuración de Firebase: el cliente está offline.');
    }
  }
}

if (typeof window !== 'undefined' && db) {
  void testConnection();
}
