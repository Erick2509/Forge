# FORGE 2.0 — datos de configuración acordados

- Proyecto Firebase (nombre visible): **Forge**
- Dominio: pendiente del primer deploy de Vercel
- Región de Firestore: **us-east1** (Carolina del Sur, EE. UU.)
- Inicio de sesión: teléfono por SMS; habilitar Perú (+51) en SMS region policy.

## Dato que falta para cerrar la conexión
El nombre visible “Forge” no basta para completar `firebase-init.js`. Se necesita el objeto `firebaseConfig` de la aplicación Web creada en Firebase Console, en particular el `projectId` real. Copia el objeto completo en `firebase-init.js`; no inventes el ID.

La región `us-east1` se selecciona al crear Firestore en Firebase Console; no se configura en `firebase-init.js` y no puede cambiarse luego para esa base de datos.

Después del primer deploy, agrega el dominio `*.vercel.app` concreto del proyecto en Firebase Authentication → Settings → Authorized domains.


## Configuración web integrada

Se integró en `firebase-init.js` la configuración web compartida para el proyecto Firebase `forge-5a079` (app web `1:570559951795:web:6d90f72f56048e1891d1c6`). No se han recibido ni se necesitan credenciales de administrador.

**Pendiente en Firebase Console:** habilitar Authentication por teléfono, permitir SMS a Perú (+51), crear/confirmar Firestore en `us-east1`, publicar `firestore.rules` y añadir el dominio real de Vercel a los dominios autorizados de Authentication. La integración de configuración no significa que el despliegue o las pruebas de SMS ya se hayan completado.
