# FORGE 2.0 — Firebase + Vercel

PWA personal de hipertrofia con inicio de sesión por teléfono (SMS), Firestore, modo local de respaldo, Vercel y service worker.

## Configuración elegida para este proyecto
- Nombre visible del proyecto: **Forge**.
- Región de Firestore solicitada: **`us-east1` (Carolina del Sur, EE. UU.)**.
- Dominio Vercel: pendiente de crear el despliegue.

> Importante: “Forge” puede ser el nombre visible del proyecto, pero Firebase también asigna un **Project ID** único, normalmente en minúsculas y posiblemente con sufijo. No escribas `Forge` a ciegas como `projectId`: copia el ID real que aparece en Configuración del proyecto.

## 1. Crear / revisar el proyecto Firebase
1. Abre https://console.firebase.google.com y selecciona el proyecto **Forge** (o créalo con ese nombre visible).
2. En ⚙️ Configuración del proyecto → General → Tus aplicaciones, registra una aplicación Web (`</>`), por ejemplo `forge-web`.
3. Copia el objeto `firebaseConfig` que Firebase muestra. En `firebase-init.js`, reemplaza los valores de ejemplo por los valores exactos: `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId` y `appId`. El `projectId` debe ser el ID real, no necesariamente el nombre visible Forge.
4. En Authentication → Sign-in method, activa **Phone**.
5. En Authentication → Settings → SMS region policy, permite **Peru (+51)** (y solo otros países que realmente quieras admitir). Los proyectos nuevos pueden bloquear todos los países hasta configurar esta política. Configura también límites y alertas de uso/costos.
6. En Firestore Database → Create database, elige **`us-east1`**. Esta ubicación es permanente y no se puede cambiar después de crear la base de datos. Si la base de datos predeterminada ya tiene una ubicación asignada, no podrás cambiarla desde este flujo; revisa antes de confirmar.
7. En Firestore → Rules, pega el contenido de `firestore.rules` y pulsa Publish.

## 2. Probar la autenticación
Phone Auth requiere reCAPTCHA, un dominio autorizado y conexión a internet. Para evitar confusiones con la validación del dominio, haz primero un despliegue de prueba en Vercel y autoriza ese dominio en Firebase. Para pruebas sin SMS real, puedes configurar números de teléfono de prueba en Authentication → Phone. No publiques credenciales ni códigos de prueba reales.

## 3. Publicar en Vercel
1. Sube esta carpeta a un repositorio GitHub.
2. En https://vercel.com importa el repositorio.
3. Framework Preset: **Other**. Build Command: vacío. Output Directory: `.`. Install Command: vacío.
4. Pulsa Deploy.
5. Copia el dominio generado (por ejemplo `forge-xxxxx.vercel.app`) y añádelo en Firebase Authentication → Settings → Authorized domains. Si usas Preview Deployments, autoriza el dominio de preview que usarás para probar.

También puedes desplegar con Vercel CLI desde esta carpeta: `vercel` y luego `vercel --prod`.

## 4. Cómo se guardan los datos
Cada usuario guarda su objeto de aplicación en `users/{uid}` de Firestore. La app carga los datos de la nube al iniciar sesión y sincroniza cambios tras una pausa breve. Si no hay red, conserva los cambios en LocalStorage; al volver a conectarse, los siguientes cambios se sincronizan. No es todavía una cola offline transaccional ni un sistema de resolución de conflictos entre varios dispositivos editando a la vez.

## 5. Seguridad y privacidad
- No publiques reglas Firestore abiertas. Usa las reglas incluidas.
- La configuración Firebase Web no es una contraseña; nunca añadas claves privadas de Admin SDK al frontend.
- Limita países SMS, controla cuotas y protege el proyecto frente a abuso/cargos inesperados.
- Los números de teléfono son datos personales: añade una política de privacidad y explica el uso de SMS/datos antes de publicar.
- Para producción revisa consentimiento, política de privacidad y requisitos legales aplicables.

## 6. Checklist antes de abrir al público
- Verifica que el acceso SMS funcione desde el dominio Vercel autorizado.
- Comprueba que un usuario solo pueda leer y escribir `users/{su UID}`.
- Añade política de privacidad y consentimiento para SMS.
- Configura cuotas, alertas de facturación y países permitidos.

## 7. Nota PWA
Se requiere HTTPS en producción para instalación y Service Worker. En iPhone, abrir en Safari → Compartir → Añadir a pantalla de inicio. En Android, Chrome → Instalar aplicación. La autenticación SMS necesita conexión a internet.
