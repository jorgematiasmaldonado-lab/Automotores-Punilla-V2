# Conectar la app con Firebase (datos compartidos entre celular y PC)

Sin Firebase la app funciona en **modo local** (los datos quedan solo en el navegador de cada dispositivo).
Con Firebase, todos los usuarios con permiso ven y cargan los mismos datos, y los cambios aparecen en tiempo real.

## 1. Crear el proyecto
1. Entrá a https://console.firebase.google.com y creá un proyecto nuevo (por ejemplo `automotores-punilla`).
   Conviene un proyecto **separado** de tus otras apps: las reglas de seguridad son una sola por base de datos.
2. Google Analytics: no hace falta.

## 2. Activar el inicio de sesión
1. **Build → Authentication → Comenzar → Email/Contraseña → Habilitar → Guardar**.
2. En la pestaña **Users → Add user**, creá un usuario con email y contraseña para cada persona
   (el encargado, la jefatura, vos). Pasales la contraseña por un medio privado; pueden cambiarla desde "Olvidé mi contraseña".
3. En **Settings → User actions**, si aparece la opción "Enable create (sign-up)", desactivala para que nadie pueda registrarse solo.

## 3. Crear la base de datos
1. **Build → Firestore Database → Crear base de datos**.
2. Ubicación: `southamerica-east1` (São Paulo), la más cercana. **No se puede cambiar después.**
3. Modo **producción**.

## 4. Pegar las reglas de seguridad
1. Pestaña **Reglas** de Firestore.
2. Copiá el contenido de `firestore.rules` de este repositorio y reemplazá los emails de ejemplo por los reales:
   - `esEditor`: pueden ver, cargar, corregir y borrar (encargado y vos).
   - `esLector`: solo ven datos e informes (jefatura).
3. **Publicar**. Sin este paso, nadie puede leer ni escribir.

## 5. Copiar la configuración en la app
1. **Configuración del proyecto (engranaje) → Tus apps → Web (`</>`)** → registrá la app → copiá el objeto `firebaseConfig`.
2. Pegá esos valores en `index.html`, en la constante `FIREBASE_CONFIG` (al principio del `<script>`):
   ```js
   const FIREBASE_CONFIG = { apiKey:'...', authDomain:'...', projectId:'...', storageBucket:'...', messagingSenderId:'...', appId:'...' };
   ```
   Estos valores no son secretos: la seguridad la dan el inicio de sesión y las reglas del paso 4.
3. Subí el `index.html` al repositorio (o pasale la configuración a Claude para que lo haga).
4. Si el inicio de sesión da un error de dominio, en **Authentication → Settings → Authorized domains** agregá `jorgematiasmaldonado-lab.github.io`.

## 6. Primer uso
1. Abrí la página e ingresá con un usuario **editor**.
2. Con "Elegir archivo" importá el Excel del historial (hoja "Control móviles"): se sube una sola vez; si se vuelve a importar, no se duplica nada.
3. A partir de ahí, el encargado pega cada mensaje de WhatsApp en "Cargar controles del día".

## Datos útiles
- Los datos viven en la colección `controles` (un documento por control, con las mismas columnas del Excel).
- Las alertas solucionadas, borradas y cargadas a mano viven en la colección `alertas`; los services en `services`; los comprobantes (fotos y PDF de los recibos de service, hasta 650 KB cada uno) en `comprobantes`, y los intervalos/avisos en `config` (documento `servicios`). No hace falta activar Firebase Storage. Las reglas de `firestore.rules` ya contemplan las tres: tenés que volver a pegarlas en Firestore → Reglas → Publicar.
- El botón **Descargar Excel** genera el historial completo con el formato de la hoja "Control móviles".
- El plan gratuito (Spark) alcanza de sobra para este uso (límite de 50.000 lecturas por día).
- Si un usuario ve el mensaje "no tiene permiso", su email no está en las listas de `firestore.rules`.
