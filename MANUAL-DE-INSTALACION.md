# Manual de instalación

# Sistema Antifraude TESA

## 1. Descripción del despliegue

El sistema es una aplicación web estática integrada con Firebase Hosting, Firebase Authentication y Cloud Firestore.

No requiere Node.js como dependencia de ejecución ni utiliza Cloud Functions. Node.js y Firebase CLI solo se necesitan en el equipo donde se realizará la configuración o el despliegue.

Servicios necesarios:

- Firebase Hosting.
- Firebase Authentication con el proveedor Email/Password.
- Cloud Firestore.
- Metered Open Relay para conexiones TURN opcionales.

## 2. Requisitos

### Equipo de instalación

- Windows 10 o superior.
- Conexión a Internet.
- Git.
- Node.js 18 o superior.
- Firebase CLI.
- Navegador Chrome, Edge o Firefox actualizado.

### Cuenta Firebase

- Cuenta con acceso al proyecto Firebase.
- Permiso de propietario o editor.
- Facturación no necesaria para Firebase Hosting, Authentication ni las funciones básicas de Firestore.
- El plan Spark puede ser suficiente para la aplicación si no se superan sus cuotas gratuitas.

## 3. Obtener el proyecto

### Descargar con Git

Abra una terminal y ejecute:

```bat
cd C:\ruta\donde\guardar
git clone https://github.com/Christian2-do/Proyecto-de-Titulacion.git
cd Proyecto-de-Titulacion
```

Si ya dispone de una copia del proyecto, abra esa carpeta y evite clonar otra versión.

### Archivos principales

Los archivos principales son:

- `index.html`: inicio de sesión.
- `dashboard.html`: panel de usuarios.
- `prueba.html`: ejecución de pruebas.
- `firebase-config.js`: configuración de Firebase y TURN.
- `script.js`: autenticación, exámenes, calificaciones y supervisión.
- `modulos.js`: clases, asistencia y papelera.
- `ui.js`: tema y elementos visuales.
- `firestore.rules`: reglas de seguridad.
- `firestore.indexes.json`: índices de Firestore.
- `firebase.json`: configuración de Hosting y Firestore.
- `.firebaserc`: proyecto Firebase predeterminado.

## 4. Instalar Node.js y Firebase CLI

Instale Node.js desde:

https://nodejs.org/

Después, abra una terminal nueva y compruebe:

```bat
node --version
npm --version
```

Instale Firebase CLI:

```bat
npm install -g firebase-tools
```

Si Windows bloquea scripts `.ps1`, use `cmd.exe` o ejecute los comandos de Firebase con `npx`:

```bat
npx --yes firebase-tools --version
npx --yes firebase-tools login
```

El comando `firebase login` abre el navegador para iniciar sesión con la cuenta Google asociada al proyecto.

Compruebe el acceso:

```bat
npx --yes firebase-tools projects:list
```

## 5. Configurar Firebase

### Vincular el proyecto

El proyecto ya está declarado en `.firebaserc`:

```text
proyecto-de-titulacion-ca25f
```

Para vincular otra instalación, ejecute:

```bat
npx --yes firebase-tools use --add
```

Seleccione el proyecto nuevo y indique un alias, por ejemplo `default`.

Si cambia de proyecto Firebase, también debe actualizar el objeto `firebaseConfig` en `firebase-config.js`.

### Configuración web

En Firebase Console:

1. Abra **Configuración del proyecto**.
2. Seleccione **Tus aplicaciones**.
3. Cree o seleccione una aplicación web.
4. Copie `apiKey`, `authDomain`, `projectId`, `messagingSenderId`, `appId` y `measurementId`.
5. Actualice `firebase-config.js`.

Ejemplo de estructura:

```javascript
const firebaseConfig = {
    apiKey: "CLAVE_WEB",
    authDomain: "proyecto.firebaseapp.com",
    projectId: "proyecto",
    messagingSenderId: "NUMERO",
    appId: "ID_APLICACION",
    measurementId: "MEDIDA"
};
```

Las claves web de Firebase no sustituyen las reglas de seguridad. No se deben usar credenciales privadas de Firebase en el navegador.

## 6. Activar Firebase Authentication

1. Abra Firebase Console.
2. Seleccione el proyecto.
3. Entre en **Authentication**.
4. Abra **Sign-in method**.
5. Active **Email/Password**.

La aplicación permite estos dominios:

- Estudiantes: `@estud.tesa.edu.ec`.
- Maestros: `@tesa.edu.ec`.
- Administrador: correo definido en `CORREO_ADMINISTRADOR` y en `firestore.rules`.

## 7. Configurar la cuenta administradora

La cuenta administradora actual está configurada en dos lugares:

- `script.js`: constante `CORREO_ADMINISTRADOR`.
- `firestore.rules`: función `correoAdminVerificado`.

Debe ser idéntica en ambos archivos.

1. Cree el usuario en Firebase Authentication.
2. Active el proveedor Email/Password.
3. Registre el correo exacto.
4. Verifique el correo desde el enlace enviado por Firebase.

Si se necesita otra cuenta administradora:

1. Reemplace el correo en `script.js`.
2. Reemplace el correo en `firestore.rules`.
3. Revise las demás referencias al correo y la cuenta.
4. Use el correo exactamente en minúsculas si la aplicación lo acepta como cadena.

Si se cambia el correo administrador, el usuario anterior pierde los permisos de la función administrador.

## 8. Configurar Firestore

1. Abra Firebase Console.
2. Entre en **Firestore Database**.
3. Cree la base de datos si todavía no existe.
4. Seleccione la región o ubicación definida en `firebase.json`.
5. Mantenga el nombre de base de datos `(default)`.

La ubicación configurada es `nam5`.

Después despliegue las reglas e índices:

```bat
npx --yes firebase-tools deploy --only firestore:rules,firestore:indexes
```

Antes de desplegar, puede validar las reglas:

```bat
npx --yes firebase-tools deploy --only firestore:rules --dry-run
```

Las reglas esperan que los usuarios tengan perfiles en `/usuarios/{uid}` y permiten operaciones según rol y dominio.

No desactive temporalmente las reglas para realizar pruebas en producción. Si aparece una denegación de permisos, revise:

- El correo del usuario.
- El usuario autenticado.
- El dominio permitido.
- La verificación del correo administrador.
- Los campos enviados por la aplicación.

## 9. Configurar TURN con Metered

El servicio TURN mejora la conexión de cámara entre redes. La configuración se encuentra en `firebase-config.js`:

```javascript
const meteredTurnConfig = {
    appName: "NOMBRE-DE-LA-APLICACION",
    apiKey: "CLAVE-DE-TURN"
};
```

### Crear las credenciales

1. Cree una cuenta en Metered Open Relay.
2. Cree o seleccione una aplicación TURN.
3. Obtenga el nombre de la aplicación.
4. Obtenga una API key dedicada a TURN.
5. Complete `meteredTurnConfig.appName`.
6. Complete `meteredTurnConfig.apiKey`.

La API key se descarga al navegador junto con la configuración web y no debe tratarse como clave secreta de cuenta.

Use una clave limitada a TURN y revise periódicamente su consumo. El nivel gratuito anunciado por el proveedor puede tener límites mensuales.

Si no configura TURN, el sistema intenta una conexión directa. Esta conexión puede fallar en redes con NAT, firewall o CGNAT.

## 10. Desplegar el sitio

Desde la carpeta raíz del proyecto:

```bat
npx --yes firebase-tools use default
npx --yes firebase-tools deploy --only hosting
```

Para desplegar Hosting y Firestore al mismo tiempo:

```bat
npx --yes firebase-tools deploy
```

Firebase desplegará el directorio configurado como público en `firebase.json`. Su contenido actual es la carpeta raíz `.`, por lo que no se debe colocar información privada dentro de ella.

Al finalizar, Firebase mostrará una URL como:

```text
https://proyecto-de-titulacion-ca25f.web.app
```

## 11. Ejecutar una copia local

Para pruebas locales:

```bat
cd C:\ruta\Proyecto-de-Titulacion
python -m http.server 4173 --bind 127.0.0.1
```

Luego abra:

```text
http://127.0.0.1:4173/index.html
```

La cámara requiere HTTPS o `localhost`. Al usar una dirección distinta de localhost, ejecute el sitio mediante HTTPS.

No confíe en el servidor local para pruebas públicas. Todas las conexiones reales deben realizarse mediante Hosting y HTTPS.

## 12. Comprobar la instalación

### Hosting

1. Abra la URL de Firebase Hosting.
2. Compruebe que se muestra el inicio de sesión.
3. Abra el desarrollador de navegador con `F12`.
4. Revise la consola por errores de Firebase o scripts.

### Authentication

1. Cree una cuenta de prueba con correo institucional.
2. Inicie sesión.
3. Confirme que se abre `dashboard.html`.

Si es administrador:

1. Cree o identifique el usuario administrador.
2. Complete la verificación del correo.
3. Inicie sesión nuevamente.
4. Confirme que aparecen **Personas** y las opciones administrativas.

### Firestore

Compruebe en Firebase Console que se crean documentos en:

- `usuarios`.
- `examenes`.
- `resultados`.
- `clases`.
- `asistencias`.
- `supervisionesEnVivo`.

No espere documentos en todas las colecciones hasta completar el flujo correspondiente.

### Reglas

Ejecute:

```bat
npx --yes firebase-tools deploy --only firestore:rules --dry-run
```

El resultado esperado contiene:

```text
rules file firestore.rules compiled successfully
```

### Cámara

1. Inicie sesión como estudiante.
2. Complete el nombre completo.
3. Abra una prueba disponible.
4. Acepte el aviso de supervisión.
5. Permita el acceso a cámara.
6. Abra la prueba como maestro propietario o administrador.
7. Entre en **Cámaras en vivo**.
8. Confirme que aparece el video remoto.

Ambos equipos deben usar HTTPS y permitir la cámara.

## 13. Comandos útiles

Comprobar Firebase CLI:

```bat
npx --yes firebase-tools --version
```

Comprobar proyecto activo:

```bat
npx --yes firebase-tools use
```

Comprobar sintaxis JavaScript básica:

```bat
node --check firebase-config.js
node --check script.js
node --check modulos.js
node --check ui.js
```

Simular despliegue de Hosting:

```bat
npx --yes firebase-tools deploy --only hosting --dry-run
```

Simular despliegue de reglas:

```bat
npx --yes firebase-tools deploy --only firestore:rules --dry-run
```

## 14. Actualizar el sistema

Antes de actualizar:

1. Exporte o respalde cualquier información necesaria.
2. Revise cambios pendientes:

```bat
git --no-pager status
git --no-pager pull
```

3. Vuelva a comprobar `firebase-config.js`.
4. Compruebe las cuentas administrativas.
5. Realice una simulación del despliegue.
6. Despliegue primero Hosting.
7. Despliegue reglas solo después de validar que corresponden al proyecto.

Para actualizar Hosting:

```bat
npx --yes firebase-tools deploy --only hosting
```

Para actualizar reglas e índices:

```bat
npx --yes firebase-tools deploy --only firestore:rules,firestore:indexes
```

## 15. Solución de problemas

### Firebase CLI no reconoce el proyecto

- Confirme que inició sesión.
- Verifique que `.firebaserc` contiene el proyecto correcto.
- Revise que su cuenta tiene permisos sobre el proyecto.
- Ejecute `npx --yes firebase-tools projects:list`.

### PowerShell bloquea Firebase

Use `cmd.exe`:

```bat
cmd /c "npx --yes firebase-tools --version"
```

También puede ejecutar Firebase como un comando temporal mediante `npx`.

### La página carga, pero Firebase no funciona

- Compruebe `firebase-config.js`.
- Verifique que los SDK compatibles de Firebase están cargados.
- Revise el proyecto seleccionado.
- Abra la consola del navegador.
- Confirme que Authentication y Firestore están habilitados.

### La cuenta administradora no aparece como administrador

- Compruebe que el correo está verificado.
- Compare el correo con `CORREO_ADMINISTRADOR`.
- Compare el correo con `correoAdminVerificado` en las reglas.
- Cierre sesión y vuelva a iniciarla.
- Refresque el token del usuario.

### La cámara no funciona

- Use HTTPS o localhost.
- Permita el acceso a cámara.
- Cierre otros programas que estén usando la cámara.
- Compruebe que el navegador admite WebRTC.
- Compruebe TURN si hay firewall o NAT.
- Habilite micrófono solo si fuera necesario; la aplicación solicita únicamente video.

### Las reglas rechazan una operación

- Compruebe que el usuario inició sesión.
- Confirme el dominio del correo.
- Confirme que el perfil contiene el rol correcto.
- Revise la colección y los campos incluidos.
- Utilice la pestaña Rules Playground de Firebase Console para reproducir la operación.

### El despliegue usa el proyecto incorrecto

Ejecute:

```bat
npx --yes firebase-tools use
npx --yes firebase-tools use proyecto-de-titulacion-ca25f
```

Después vuelva a ejecutar el despliegue.

## 16. Seguridad de operación

- No suba cuentas de servicio ni claves privadas.
- No guarde contraseñas de usuarios en el repositorio.
- Revise periódicamente Firebase Authentication.
- No desactive las reglas de Firestore.
- Mantenga actualizado el navegador y Firebase CLI.
- Retire las cuentas temporales de prueba al finalizar una revisión.
- Vigile el consumo de TURN.
- Cambie la API key dedicada si se sospecha su uso indebido.
