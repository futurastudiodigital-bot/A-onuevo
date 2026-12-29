# Pinta Bardo — El Infiltrado (Mazo A)

Aplicación web *mobile-first* para jugar en familia en Año Nuevo desde los celulares. Incluye los 20 perfiles del **Mazo A**, 5 misiones actitudinales y graciosas por rol (100 misiones únicas en total), pantalla de privacidad instantánea, panel de anfitrión con PIN **`2026`** y bloqueo real entre dispositivos mediante **Firebase Firestore** (`runTransaction` + `onSnapshot`).

## Características principales

- **Cartas misteriosas del 1 al 20:** en la pantalla principal solo se ve el número, un subtítulo sutil y el estado (*Disponible*, *Ya elegido* o *Tu perfil*). No se filtra ni el nombre del rol ni las misiones antes de elegir.
- **Bloqueo atómico entre celulares:** al confirmar una carta se ejecuta una transacción de Firestore que verifica `claimed === false` y bloquea el número al instante en las pantallas del resto de la familia mediante `onSnapshot`.
- **Llave secreta en el dispositivo:** se genera un `claimToken` (UUID) guardado exclusivamente en el `localStorage` del jugador; a Firestore se envía únicamente su hash SHA-256 (`claimHash`) para validar propiedad al reabrir el perfil desde el mismo celular.
- **Vistas independientes `/perfil/1` hasta `/perfil/20`:** compatibles con rutas directas y hash (`#/perfil/X`). Si otro celular abre un perfil tomado, se muestra la pantalla bloqueada sin renderizar las misiones.
- **Checklist personal y cortina de privacidad:** cada jugador puede tachar sus misiones cumplidas (guardado solo en su celular) y ocultar la pantalla con un toque si alguien pasa por detrás.
- **Panel de anfitrión (ícono de engranaje en el footer, PIN `2026`):** permite ver qué números fueron elegidos, a qué hora, el apodo opcional, liberar un perfil individual o reiniciar los 20 perfiles para jugar una nueva ronda.

## Despliegue en Vercel

1. Subí el repositorio a GitHub e importalo en [Vercel](https://vercel.com/).
2. El archivo `vercel.json` ya incluye las reglas de *rewrite* para que las URLs `/perfil/:id` funcionen al recargar.
3. Si querés conectar tu propio proyecto de Firebase en lugar del provisto automáticamente, configurá estas variables de entorno en Vercel:

```env
VITE_FIREBASE_API_KEY="TU_API_KEY"
VITE_FIREBASE_AUTH_DOMAIN="TU_PROYECTO.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="TU_PROYECTO"
VITE_FIREBASE_STORAGE_BUCKET="TU_PROYECTO.firebasestorage.app"
VITE_FIREBASE_MESSAGING_SENDER_ID="TU_SENDER_ID"
VITE_FIREBASE_APP_ID="TU_APP_ID"
VITE_FIREBASE_DATABASE_ID="(default)"
```

Si las credenciales son placeholders o no están definidas, la aplicación inicia automáticamente en **modo prueba local (`localStorage`)** con un aviso sutil en la parte superior.

## Reglas de Firestore (`firestore.rules`)

<!--
Pegá estas reglas en Firebase Console -> Firestore Database -> Rules.
Nota de seguridad: estas reglas están pensadas para una partida familiar sin login de usuario.
Si alguna vez compartís la app de forma pública fuera de tu grupo de confianza,
se recomienda revisar y endurecer el acceso de liberación/reinicio del panel de anfitrión
detrás de Firebase Authentication (ej. isAdmin()).

rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }

    function incoming() {
      return request.resource.data;
    }

    function existing() {
      return resource.data;
    }

    function isValidProfileId(profileId) {
      return profileId is string
        && profileId.size() <= 2
        && profileId.matches('^(20|1[0-9]|[1-9])$');
    }

    function isValidClaimHash(h) {
      return h is string
        && h.size() >= 16
        && h.size() <= 64
        && h.matches('^[a-f0-9]+$');
    }

    function isValidStatus(data, profileId) {
      return data.keys().hasAll(['id', 'claimed', 'claimHash', 'claimedAt', 'updatedAt'])
        && data.keys().hasOnly(['id', 'claimed', 'claimHash', 'claimedAt', 'updatedAt'])
        && data.id is int
        && data.id >= 1
        && data.id <= 20
        && string(data.id) == profileId
        && data.claimed is bool
        && data.claimHash is string
        && data.claimHash.size() <= 64
        && (
          (data.claimed == false
            && data.claimHash == ''
            && data.claimedAt == null)
          ||
          (data.claimed == true
            && isValidClaimHash(data.claimHash)
            && data.claimedAt is timestamp)
        )
        && data.updatedAt == request.time;
    }

    function isValidClaim(data, profileId) {
      return data.keys().hasAll(['id', 'claimHash', 'nickname', 'claimedAt', 'updatedAt'])
        && data.keys().hasOnly(['id', 'claimHash', 'nickname', 'claimedAt', 'updatedAt'])
        && data.id is int
        && data.id >= 1
        && data.id <= 20
        && string(data.id) == profileId
        && isValidClaimHash(data.claimHash)
        && data.nickname is string
        && data.nickname.size() <= 40
        && data.claimedAt == request.time
        && data.updatedAt == request.time;
    }

    match /test/{docId} {
      allow get: if docId == 'connection';
    }

    match /deckA_status/{profileId} {
      allow list: if resource.data.id >= 1 && resource.data.id <= 20;
      allow get: if isValidProfileId(profileId);

      allow create: if isValidProfileId(profileId)
        && isValidStatus(incoming(), profileId)
        && (
          (incoming().claimed == false)
          ||
          (
            incoming().claimed == true
            && incoming().claimedAt == request.time
            && existsAfter(/databases/$(database)/documents/deckA_claims/$(profileId))
            && getAfter(/databases/$(database)/documents/deckA_claims/$(profileId)).data.claimHash == incoming().claimHash
          )
        );

      allow update: if isValidProfileId(profileId)
        && isValidStatus(incoming(), profileId)
        && incoming().id == existing().id
        && incoming().diff(existing()).affectedKeys().hasOnly(['claimed', 'claimHash', 'claimedAt', 'updatedAt'])
        && (
          (
            existing().claimed == false
            && incoming().claimed == true
            && incoming().claimedAt == request.time
            && existsAfter(/databases/$(database)/documents/deckA_claims/$(profileId))
            && getAfter(/databases/$(database)/documents/deckA_claims/$(profileId)).data.claimHash == incoming().claimHash
          )
          ||
          (
            existing().claimed == true
            && incoming().claimed == false
            && incoming().claimHash == ''
            && incoming().claimedAt == null
            && !existsAfter(/databases/$(database)/documents/deckA_claims/$(profileId))
          )
        );

      allow delete: if false;
    }

    match /deckA_claims/{profileId} {
      allow list: if resource.data.id >= 1 && resource.data.id <= 20;
      allow get: if isValidProfileId(profileId);

      allow create: if isValidProfileId(profileId)
        && isValidClaim(incoming(), profileId)
        && existsAfter(/databases/$(database)/documents/deckA_status/$(profileId))
        && getAfter(/databases/$(database)/documents/deckA_status/$(profileId)).data.claimed == true
        && getAfter(/databases/$(database)/documents/deckA_status/$(profileId)).data.claimHash == incoming().claimHash;

      allow update: if false;

      allow delete: if isValidProfileId(profileId)
        && existsAfter(/databases/$(database)/documents/deckA_status/$(profileId))
        && getAfter(/databases/$(database)/documents/deckA_status/$(profileId)).data.claimed == false;
    }
  }
}
-->

## Seguridad en producción

Recordá revisar y endurecer `firestore.rules` antes de compartir la app masivamente fuera de tu familia. Si necesitás restringir las acciones de liberación y reinicio exclusivamente al anfitrión en el backend, agregá inicio de sesión con Firebase Authentication (`GoogleAuthProvider`) y exigí `isAdmin()` en la rama de liberación y borrado.
