# Manual técnico

# Sistema Antifraude TESA

## 1. Alcance

Este documento describe la arquitectura, los componentes, los flujos de datos, la seguridad y el mantenimiento del Sistema Antifraude TESA.

Es una aplicación web estática sin backend propio ni Cloud Functions. Utiliza Firebase Hosting, Firebase Authentication, Cloud Firestore y WebRTC. Firebase CLI se utiliza únicamente durante el despliegue y la administración.

Proyecto Firebase configurado:

- ID: `proyecto-de-titulacion-ca25f`
- Base de datos: `(default)`
- Región configurada: `nam5`
- Hosting: `proyecto-de-titulacion-ca25f.web.app`

## 2. Arquitectura

### 2.1 Componentes

```text
Navegador
├── index.html
│   └── Inicio de sesión
├── dashboard.html
│   └── Panel de administrador, maestro o estudiante
├── prueba.html
│   └── Ejecución supervisada de pruebas
├── firebase-config.js
│   └── SDK e credenciales públicas de Firebase y TURN
├── script.js
│   └── Sesiones, exámenes, resultados y supervisión WebRTC
├── modulos.js
│   └── Navegación, clases, asistencia y papelera
├── ui.js
│   └── Tema, toasts y elementos visuales
└── styles.css
    └── Presentación
```

### 2.2 Servicios externos

- **Firebase Authentication:** creación e identificación de cuentas.
- **Cloud Firestore:** perfiles, exámenes, resultados, clases, asistencia, papelera y señalización WebRTC.
- **Firebase Hosting:** entrega de archivos estáticos.
- **Metered Open Relay:** servidores TURN para NAT y redes restringidas.
- **Google STUN:** `stun:stun.l.google.com:19302` como mecanismo de descubrimiento base.

El sistema no utiliza almacenamiento de video, Cloud Storage, Cloud Functions ni un servidor de base de datos propio.

### 2.3 Carga de scripts

Las páginas HTML cargan:

1. SDK Firebase App Compat.
2. SDK Firebase Authentication Compat.
3. SDK Firebase Firestore Compat.
4. `firebase-config.js`.
5. `ui.js`.
6. `script.js`.

`dashboard.html` también carga `modulos.js`.

No existe un empaquetador ni compilación. Los archivos se sirven directamente desde el directorio configurado como público.

## 3. Archivos del proyecto

| Archivo | Responsabilidad |
|---|---|
| `index.html` | Formulario de inicio de sesión y restablecimiento |
| `dashboard.html` | Panel principal, vistas y formularios administrativos |
| `prueba.html` | Vista de prueba, cámara y supervisión |
| `firebase-config.js` | Inicialización Firebase y configuración TURN |
| `script.js` | Funciones principales de autenticación, exámenes y WebRTC |
| `modulos.js` | Clases, asistencia, navegación y papelera |
| `ui.js` | Tema, confirmaciones, avisos y visuales |
| `styles.css` | Estilos responsivos y componentes |
| `firestore.rules` | Autorización y validación de documentos |
| `firestore.indexes.json` | Índices Firestore |
| `firebase.json` | Configuración de Hosting y Firestore |
| `.firebaserc` | Proyecto Firebase predeterminado |

## 4. Configuración

### 4.1 Firebase

`firebase-config.js` inicializa una aplicación Firebase y expone:

- `firebaseAuth`: instancia de Firebase Authentication.
- `firebaseDb`: instancia de Cloud Firestore.

Se utiliza la API Compat por simplicidad:

- `firebase-app-compat.js`
- `firebase-auth-compat.js`
- `firebase-firestore-compat.js`

La configuración pública puede distribuirse al navegador. Las reglas de seguridad, no las claves web, son las que autorizan las operaciones.

### 4.2 Proyecto Firebase

La selección predeterminada está en `.firebaserc`:

```json
{
  "projects": {
    "default": "proyecto-de-titulacion-ca25f"
  }
}
```

`firebase.json` configura:

- Hosting desde la raíz del repositorio.
- Exclusiones para configuración, Git, caché y dependencias.
- Base de datos `(default)`.
- Reglas Firestore.
- Índices Firestore.
- Región `nam5`.

Debido a que `public` está configurado como `.`, no deben colocarse secretos, exportaciones privadas o bases locales dentro del directorio publicado.

### 4.3 Roles

Los roles se derivan del correo:

| Rol | Patrón |
|---|---|
| Administrador | Correo exacto definido en `CORREO_ADMINISTRADOR` y las reglas |
| Maestro | `^[^@\s]+@tesa\.edu\.ec$` |
| Estudiante | `^[^@\s]+@estud\.tesa\.edu\.ec$` |

El administrador debe tener:

- Correo exacto.
- `emailVerified === true`.
- Rol `admin` en su perfil Firebase.

El correo administrador se debe mantener sincronizado en:

- `script.js`: `CORREO_ADMINISTRADOR`.
- `firestore.rules`: `correoAdminVerificado`.

## 5. Sesión y autenticación

### 5.1 Inicio de sesión

El flujo se encuentra principalmente en `script.js`.

1. Se normaliza el correo.
2. Se determina el rol por dominio.
3. Se intenta `signInWithEmailAndPassword`.
4. Si Firebase devuelve usuario inexistente o credencial inválida, se intenta `createUserWithEmailAndPassword`.
5. Para el administrador se verifica `emailVerified`.
6. Se obtiene o crea el perfil en `/usuarios/{uid}`.
7. Se guarda la sesión ligera en `sessionStorage`.
8. Se redirige a `dashboard.html`.

La aceptación automática de cuentas nuevas se controla por el dominio. Firebase Authentication debe tener habilitado Email/Password.

### 5.2 Perfil de usuario

Cada perfil tiene estas propiedades posibles:

```javascript
{
  correo: "usuario@dominio",
  rol: "estudiante | maestro | admin",
  nombreCompleto: "Nombre completo",
  fotoPerfil: "data:image/jpeg;base64,...",
  primerAcceso: Timestamp,
  ultimoAcceso: Timestamp,
  ultimaActividad: Timestamp,
  enLinea: true,
  cantidadAccesos: 1
}
```

La foto se convierte a una imagen reducida y codificada como Data URL. Las reglas limitan su longitud y contenido.

### 5.3 Presencia

La interfaz actualiza `enLinea` al cargar el panel y al cerrar o ocultar una página. Los estados son aproximados:

- `beforeunload` intenta establecer presencia en falso.
- `visibilitychange` establece presencia según visibilidad.
- `ultimaActividad` registra actividad cuando Firestore permite la operación.

No se usa un sistema heartbeat completo para presencia. Un navegador cerrado inesperadamente puede mantener temporalmente el estado en línea hasta ser actualizado.

### 5.4 Validación de sesión

`sesionFirebaseValida(usuario)` compara:

- UID con el valor almacenado en `sessionStorage`.
- Correo Firebase con el correo guardado.
- Rol derivado del correo con el rol guardado.

Si no coincide, Firebase firma fuera al usuario y redirige a `index.html`.

## 6. Modelo de datos Firestore

### 6.1 `usuarios`

Ruta:

```text
/usuarios/{uid}
```

Uso:

- Perfil.
- Rol.
- Nombre.
- Presencia.
- Contador de accesos.
- Foto.

Restricciones relevantes:

- Solo el propietario puede crear su perfil.
- El correo debe coincidir con el token Firebase.
- El administrador tiene excepciones de actualización.
- Lectura disponible para administrador, maestros y propietario.

### 6.2 `usuariosPendientes`

Ruta:

```text
/usuariosPendientes/{correo}
```

El administrador registra correos permitidos. El documento contiene:

```javascript
{
  correo: "persona@dominio",
  rol: "estudiante | maestro",
  agregadoPor: "uid",
  fechaRegistro: Timestamp
}
```

Solo el administrador puede leer o escribir esta colección.

### 6.3 `examenes`

Ruta:

```text
/examenes/{examenId}
```

Documento típico:

```javascript
{
  nombre: "Nombre",
  materia: "Materia",
  descripcion: "Descripción",
  formato: "opcion-multiple | complexiva",
  maestroUid: "uid",
  maestroCorreo: "correo",
  claseId: "id",
  claseNombre: "Asignatura",
  carrera: "Carrera",
  ciclo: "Ciclo",
  abreEn: "ISO 8601",
  cierraEn: "ISO 8601",
  limiteMinutos: 60,
  inicioManual: false,
  iniciado: true,
  preguntas: []
}
```

Estructura de pregunta de opción múltiple:

```javascript
{
  texto: "Pregunta",
  tipo: "opcion-multiple",
  opciones: ["A", "B", "C", "D"],
  correcta: "A"
}
```

Estructura de pregunta complexiva:

```javascript
{
  texto: "Pregunta",
  tipo: "complexiva",
  respuesta: "Respuesta esperada o criterios"
}
```

Los maestros solo crean exámenes propios. El administrador puede crear o actualizar exámenes según las reglas.

### 6.4 `resultados`

Ruta:

```text
/resultados/{resultadoId}
```

Campos principales:

```javascript
{
  estudianteUid: "uid",
  estudianteCorreo: "correo",
  nombreCompleto: "Nombre",
  maestroUid: "uid",
  maestroCorreo: "correo",
  examenId: "id",
  examenNombre: "Nombre",
  formato: "opcion-multiple | complexiva",
  respuestasCorrectas: 5,
  totalPreguntas: 10,
  calificacion: 5.00,
  respuestas: ["A", "B"],
  respuestasDetalle: [],
  cambiosPestana: 0,
  movimientosCamara: 0,
  eventosSupervision: [],
  eventosOmitidos: 0,
  fechaInicio: Timestamp,
  duracionSegundos: 600,
  motivoEntrega: "entrega_manual",
  estado: "calificada | pendiente",
  fechaEntrega: Timestamp
}
```

Las reglas exigen:

- El estudiante que crea el resultado coincide con el usuario autenticado.
- El correo coincide con el token.
- El nombre coincide con el perfil.
- El examen existe y tiene el maestro indicado.
- Las respuestas contienen el número total de preguntas.
- `fechaEntrega === request.time`.

Las notas complexivas se almacenan en `calificacionesComplexivas`:

```javascript
[
  {
    indicePregunta: 3,
    calificacion: 8.50,
    comentario: "Comentario"
  }
]
```

Solo el maestro propietario puede cambiar respuestas pendientes a calificadas. El administrador tiene permiso de actualización general definido por las reglas.

### 6.5 `clases`

Ruta:

```text
/clases/{claseId}
```

Documento:

```javascript
{
  carrera: "Carrera",
  asignatura: "Asignatura",
  ciclo: "Ciclo",
  maestroCorreo: "maestro@tesa.edu.ec",
  maestroNombre: "Nombre",
  estudiantes: ["estudiante@estud.tesa.edu.ec"],
  creadaPor: "uid",
  creadaEn: Timestamp
}
```

Solo el administrador puede crear, actualizar o eliminar clases. Maestros y estudiantes pueden leer todas las clases, pero la interfaz las filtra según el correo o la asignación.

### 6.6 `asistencias`

Ruta:

```text
/asistencias/{uid}_{dia}
```

Documento:

```javascript
{
  uid: "uid",
  correo: "correo",
  nombre: "Nombre",
  rol: "estudiante | maestro | admin",
  dia: "YYYY-MM-DD",
  fecha: Timestamp
}
```

El documento no puede actualizarse ni eliminarse desde las reglas. El sistema crea como máximo un documento por usuario y día.

La asistencia se determina por el primer ingreso registrado durante el día.

### 6.7 `supervisionesEnVivo`

Ruta:

```text
/supervisionesEnVivo/{sesionId}
```

Documento:

```javascript
{
  examenId: "id",
  examenNombre: "Nombre",
  estudianteUid: "uid",
  estudianteNombre: "Nombre",
  maestroUid: "uid",
  estado: "activa | finalizada",
  actualizadoEn: Timestamp
}
```

Subcolecciones:

```text
/supervisionesEnVivo/{sesionId}/ofertas/{visorId}
/supervisionesEnVivo/{sesionId}/respuestas/{visorId}
```

El visor tiene identificadores `maestro` o `admin`.

Las ofertas contienen SDP y el identificador del visor. Las respuestas contienen SDP generado por el estudiante.

### 6.8 `papelera`

Ruta:

```text
/papelera/{itemId}
```

Contiene una copia del examen eliminado más metadatos:

```javascript
{
  examenIdOriginal: "id",
  eliminadoPorUid: "uid",
  eliminadoPorCorreo: "correo",
  eliminadoEn: Timestamp,
  expiraEn: Timestamp,
  ...
}
```

La expiración se calcula en 30 días. La eliminación definitiva no es automática mediante una función; el sistema elimina documentos vencidos al cargarlos.

## 7. Seguridad Firestore

Las reglas definen funciones para:

- Confirmar autenticación.
- Identificar al administrador verificado.
- Validar el dominio maestro.
- Validar el dominio estudiante.
- Comprobar propiedad de supervisiones.
- Validar el tamaño y formato de fotografías.

### 7.1 Reglas principales

#### Usuarios

- Crear: usuario autenticado, UID propio y rol permitido.
- Leer: administrador, maestro o propio usuario.
- Actualizar: propietario para campos de sesión/perfil o administrador verificado.

#### Exámenes

- Leer: usuarios autenticados.
- Crear: maestro propietario o administrador.
- Actualizar y eliminar: administrador o maestro propietario.

#### Resultados

- Crear: estudiante válido que coincide con el UID autenticado.
- Leer: administrador, maestro propietario o estudiante propietario.
- Actualizar: calificación complexiva limitada a campos específicos.

#### Supervisiones

- Crear: estudiante válido y maestro propietario del examen.
- Leer: administrador, maestro propietario o estudiante propietario.
- Actualizar: estudiante propietario o administrador.
- Eliminar: estudiante propietario.

#### Ofertas y respuestas

- Maestro: solo puede crear la oferta `maestro`.
- Administrador: solo puede crear la oferta `admin`.
- Estudiante: crea las respuestas.
- Lectura: participantes autorizados.

### 7.2 Validación

Las reglas tienen límites para:

- Nombres completos: 120 caracteres.
- Foto: máximo 150 000 caracteres.
- Nombre de examen: 120 caracteres.
- Descripción: 1 000 caracteres.
- Texto de pregunta: 1 000 caracteres.
- Respuesta complexiva: 3 000 caracteres.
- Opción: 300 caracteres.
- SDP: 120 000 caracteres.

## 8. Flujo de exámenes

### 8.1 Creación

1. El maestro abre el formulario.
2. Se valida el texto.
3. Se leen fecha, cierre y límite.
4. Se asigna `maestroUid`.
5. Si hay clase, se copian carrera y asignatura.
6. Se crea el documento en Firestore.
7. Se añade el ID generado al objeto local.
8. Se almacena una copia en `localStorage`.

### 8.2 Disponibilidad

La disponibilidad se calcula por:

- Fecha de apertura.
- Fecha de cierre.
- Inicio manual.
- Bandera `iniciado`.

No hay una máquina de estados automática en servidor. Todas las comprobaciones también se realizan desde el navegador al abrir `prueba.html`.

### 8.3 Inicio de prueba

1. `prueba.html` obtiene el ID mediante query string.
2. Comprueba la sesión Firebase.
3. Obtiene el examen y el perfil.
4. Exige nombre completo.
5. Comprueba disponibilidad y preguntas.
6. Solicita aceptación de supervisión.
7. Solicita cámara.
8. Inicia temporizador y análisis local.
9. Crea o reutiliza una sesión en `supervisionesEnVivo`.

El objeto `examenPruebaEnVentana` representa el examen activo. Las respuestas se conservan en memoria y se entregan al presionar el botón.

### 8.4 Entrega

Antes de la entrega manual se verifica que todas las preguntas estén respondidas.

Motivos posibles:

- `entrega_manual`.
- `tiempo_agotado`.
- `bloqueada_por_cambios`.

El sistema calcula:

- Respuestas correctas.
- Nota automática.
- Duración.
- Cambios de pestaña.
- Variaciones detectadas.
- Eventos de supervisión.

Para opción múltiple la nota inicial es:

```text
(respuestas correctas / total preguntas) * 10
```

El valor se redondea a dos decimales.

Para respuestas complexivas, el resultado queda `pendiente` y la calificación final se calcula al revisar:

```text
(respuestasCorrectas * 10 + sumaNotasComplexivas) / totalPreguntas
```

Las reglas exigen que el número de respuestas complexivas más las preguntas correctas corresponda al total.

### 8.5 Antifraude

El navegador implementa:

- Bloqueo de copiar, cortar y pegar.
- Bloqueo del menú contextual.
- Detección de cambio de pestaña.
- Entrega automática después de tres cambios.
- Captura local a canvas cada segundo.
- Registro de diferencias de imagen.
- Advertencias visuales.

El umbral de movimiento compara píxeles RGB en una matriz reducida de 32 × 24. Solo se registra un evento cada cinco segundos.

Esta detección es una medida auxiliar. No constituye identificación biométrica ni prueba irrefutable de fraude.

## 9. Arquitectura WebRTC

### 9.1 Objetivo

Transmitir la cámara del estudiante únicamente al maestro propietario y al administrador verificado durante una prueba activa.

El flujo no transmite ni muestra la cámara del supervisor al estudiante.

### 9.2 Servidores ICE

Por defecto se utiliza:

```text
STUN: stun.l.google.com:19302
```

Luego se solicita información TURN a Metered:

```text
https://{appName}.metered.live/api/v1/turn/credentials?apiKey={apiKey}
```

El sistema selecciona preferentemente:

- TURN UDP en puerto 80.
- TURN TLS en puerto 443.

Si no encuentra credenciales válidas, conserva STUN y permite conexión directa.

### 9.3 Creación de sesión

El estudiante crea:

```text
supervisionesEnVivo/{sessionId}
```

Después escucha:

```text
.../ofertas/maestro
.../ofertas/admin
```

Cuando el maestro o administrador crea una oferta SDP, el estudiante crea una respuesta `answer` y publica:

```text
.../respuestas/{visorId}
```

### 9.4 Visor maestro

El maestro:

1. Filtra sesiones por `maestroUid`.
2. Crea `RTCPeerConnection`.
3. Agrega un transceiver `recvonly`.
4. Espera candidatos ICE.
5. Crea una oferta.
6. Publica la oferta en `ofertas/maestro`.
7. Escucha `respuestas/maestro`.
8. Aplica el SDP remoto.
9. Recibe el track de video.

El administrador usa `admin` como `visorId`.

### 9.5 Candidato ICE

El sistema espera un máximo de diez segundos y recopila tipos de candidatos:

- Host.
- SRFLX.
- Relay.
- Otros.

Si no obtiene candidatos válidos, no crea una ruta utilizable y muestra un error.

### 9.6 Ciclo de vida

El estudiante:

- Actualiza `actualizadoEn` cada 15 segundos.
- Mantiene un mapa de conexiones por visor.
- Elimina documentos SDP al cerrar.
- Marca la sesión como finalizada.
- Elimina la sesión al cerrar la cámara.

El visor elimina tarjetas y conexiones cuando una sesión deja de aparecer o finaliza.

Las sesiones con `actualizadoEn` con más de 45 segundos se consideran fuera de la ventana activa.

### 9.7 Limitaciones

- Depende de permisos de cámara y red.
- TURN puede tener cuota mensual.
- Firestore no transporta video.
- No se garantiza conexión en redes que bloquean WebRTC.
- Un docente puede perder el video si el navegador limita reproducción remota.
- El heartbeat no reemplaza detección de desconexión del navegador.

## 10. Clases y asistencia

### 10.1 Clases

`modulos.js` administra:

- Creación.
- Cambio de maestro.
- Inscripción de estudiantes.
- Eliminación.
- Asociación de examen.

Las clases se consultan por rol:

- Maestro: coincide `maestroCorreo`.
- Estudiante: el correo debe estar en `estudiantes`.
- Administrador: todas.

### 10.2 Asistencia

Al iniciar el panel se calcula la clave local:

```text
YYYY-MM-DD
```

Se intenta leer:

```text
/asistencias/{uid}_{día}
```

Si no existe, se crea una vez con datos del perfil.

El reporte puede:

- Filtrar por fecha.
- Filtrar por clase.
- Mostrar presentes y ausentes.
- Exportar a CSV.

## 11. Navegación y estado

`modulos.js` actúa como controlador de vistas. Define `mostrarVista(nombre)` y modifica:

- Secciones `.vista`.
- Navegación lateral.
- Título superior.
- URL mediante hash.
- Carga diferida de los datos correspondientes.

La vista se puede seleccionar mediante hash:

```text
dashboard.html#reportes
dashboard.html#monitoreo
dashboard.html#asistencia
```

Los elementos con `data-roles` se ocultan según el rol derivado.

## 12. Persistencia local

Se utilizan:

| Mecanismo | Uso |
|---|---|
| `localStorage.examenes` | Caché local de exámenes |
| `localStorage.usuariosSistema` | Caché local histórica de usuarios |
| `localStorage.tema` | Tema visual |
| `sessionStorage.sesionSistema` | Validación ligera de sesión |
| `sessionStorage.resultadoPruebaPendiente` | Aviso temporal después de entregar |
| `localStorage.alarmasExamenActivadas` | Estado de alarmas locales |
| Claves `alarma:*` | Evitar repeticiones de avisos |

Firestore es la fuente de verdad. Las copias locales pueden quedar desactualizadas si otra cuenta modifica datos.

La aplicación elimina el examen predemo llamado `Examen de cultura general` al cargar exámenes locales.

## 13. Alarmas locales

Las notificaciones usan la API `Notification` del navegador.

- Permiso solicitada por el usuario.
- Intervalo de revisión: 30 segundos.
- Aviso entre 10 minutos y 30 segundos antes.
- Aviso entre 30 segundos antes y 30 segundos después.

No existen notificaciones push del servidor. Las alarmas solo funcionan mientras el dispositivo y el navegador están activos y permiten notificaciones.

## 14. Interfaz y ciclo de carga

`ui.js` configura:

- Tema claro u oscuro.
- Persistencia del tema.
- Confirmaciones modales.
- Toasts.
- Fondo decorativo con canvas.

`modulos.js` protege su inicialización:

- Requiere el elemento `#sidebar`.
- Evita iniciar módulos más de una vez.
- Espera `firebaseAuth.onAuthStateChanged`.
- Valida el rol con `sesionFirebaseValida`.

## 15. Despliegue

### 15.1 Requisitos

- Node.js y npm.
- Firebase CLI.
- Usuario autenticado con permisos sobre el proyecto.
- Git opcional.

### 15.2 Validación

```bat
node --check firebase-config.js
node --check script.js
node --check modulos.js
node --check ui.js

npx --yes firebase-tools deploy --only hosting --dry-run
npx --yes firebase-tools deploy --only firestore:rules --dry-run
```

### 15.3 Despliegue

```bat
npx --yes firebase-tools use default
npx --yes firebase-tools deploy --only hosting
npx --yes firebase-tools deploy --only firestore:rules,firestore:indexes
```

El despliegue completo puede realizarse con:

```bat
npx --yes firebase-tools deploy
```

`cleanUrls: true` permite rutas limpias, aunque el código actual usa nombres `.html` explícitos.

### 15.4 Caché

Las referencias HTML incluyen parámetros de versión en algunos archivos. Después de cambios puede ser necesario aumentar:

- `?v=13` en `firebase-config.js`.
- `?v=30` o posteriores en CSS/UI.
- `?v=40` en JS.
- `?v=33` en `modulos.js`.

Esto reduce el uso de archivos antiguos en caché del navegador.

## 16. Diagnóstico

### 16.1 Firebase Auth

Revise:

- Proveedor Email/Password.
- Cuentas creadas.
- Verificación del administrador.
- Dominio del correo.
- Mensajes `auth/invalid-credential`.
- Mensajes `auth/too-many-requests`.

### 16.2 Firestore

Revise:

- Usuario autenticado.
- Token actualizado.
- Código `permission-denied`.
- Campos enviados.
- Campos requeridos por las reglas.
- Nombre de colección.
- UID coincidente.

Las reglas pueden validar en Firebase Console mediante Rules Playground.

### 16.3 WebRTC

Revise:

- `RTCPeerConnection` disponible.
- Permiso de cámara.
- Página HTTPS.
- API TURN disponible.
- Credenciales TURN válidas.
- Candidatos ICE.
- Firewall y NAT.
- Política de puertos.
- Documento de supervisión activo.
- Heartbeat menor a 45 segundos.

### 16.4 Consola

Use `F12` y revise:

- Consola.
- Red.
- Aplicación, para `localStorage` y `sessionStorage`.
- Permisos del sitio.

## 17. Pruebas técnicas recomendadas

### 17.1 Sintaxis

Ejecutar `node --check` sobre:

- `firebase-config.js`
- `script.js`
- `modulos.js`
- `ui.js`

### 17.2 Reglas

- Compilación de `firestore.rules`.
- Simulación para crear perfiles.
- Simulación para maestro y estudiante.
- Prueba de acceso cruzado a supervisiones.
- Prueba de calificación por maestro ajeno.
- Prueba de eliminación de exámenes.

### 17.3 Flujo completo

1. Crear administrador.
2. Crear maestro.
3. Crear estudiante.
4. Crear clase.
5. Inscribir estudiante.
6. Crear examen.
7. Crear preguntas.
8. Activar examen si requiere inicio manual.
9. Rendir desde otra sesión.
10. Aceptar cámara.
11. Supervisar desde maestro y administrador.
12. Entregar.
13. Revisar reporte.
14. Calificar complexivas.
15. Consultar asistencia.
16. Eliminar y restaurar examen.

### 17.4 Compatibilidad

Comprobar:

- HTTPS.
- Chrome.
- Edge.
- Firefox.
- Resoluciones móviles y escritorio.
- Permisos de cámara.
- VPN y NAT.
- NAT simétrico.
- TURN UDP y TURN TLS.

## 18. Limitaciones conocidas

- No existe backend para verificar el tiempo desde el servidor.
- El reloj del cliente controla temporizador y disponibilidad.
- Las opciones se almacenan junto con la respuesta correcta en el documento Firestore.
- Un usuario con acceso al navegador puede inspeccionar el código o el documento de un examen.
- Las reglas impiden modificar exámenes sin autorización, pero no impiden el acceso autenticado a lectura.
- Las medidas de cambio de pestaña dependen de eventos del navegador.
- El análisis de movimiento no identifica conductas reales.
- El video no se guarda, pero sí existe temporalmente en memoria y como flujo WebRTC.
- El sistema no registra una cadena de auditoría inmutable independiente de Firestore.
- `usuariosSistema` y `examenes` pueden contener datos locales desactualizados.
- La interfaz usa claves públicas de configuración de web y TURN.
- Firestore debe contar con índices necesarios si se agregan nuevas consultas compuestas.

## 19. Mantenimiento

### 19.1 Revisión periódica

- Actualizar Firebase SDK.
- Revisar reglas.
- Revisar cuentas y permisos.
- Revisar cuotas TURN.
- Revisar uso de Firebase Hosting.
- Revisar sesiones antiguas.
- Revisar documentos vencidos en la papelera.

### 19.2 Rotación de TURN

Si se sospecha abuso:

1. Crear una nueva API key dedicada.
2. Actualizar `firebase-config.js`.
3. Desplegar Hosting.
4. Revocar o eliminar la clave anterior.
5. Verificar el flujo de supervisión.

### 19.3 Cambio de proyecto

1. Crear o seleccionar otro proyecto Firebase.
2. Actualizar `.firebaserc`.
3. Actualizar `firebaseConfig`.
4. Actualizar administrador.
5. Activar Authentication.
6. Crear Firestore.
7. Desplegar reglas e índices.
8. Actualizar TURN.
9. Desplegar Hosting.

### 19.4 Copias de seguridad

Firebase no tiene una copia incluida para este proyecto. Para producción se recomienda:

- Exportación periódica de Firestore.
- Copia del repositorio.
- Registro de cambios de reglas.
- Inventario de usuarios.
- Exportación de índices.
- Documento de configuración TURN sin guardar claves privadas innecesarias.

## 20. Convenciones de desarrollo

- JavaScript sin módulo ni TypeScript.
- Compat API de Firebase.
- HTML, CSS y JavaScript directos.
- Funciones globales para integrarse entre archivos.
- `sessionStorage` para sesión temporal.
- `localStorage` como caché auxiliar.
- Firestore como fuente persistente.
- Nombres de funciones y variables en español.
- Escapado HTML antes de mostrar texto dinámico.
- Confirmaciones modales para acciones destructivas.
- Mensajes `role="alert"` o `role="status"` para estados.

Antes de agregar funciones se deben actualizar:

- Archivo HTML correspondiente.
- Reglas Firestore.
- Índices si hay consultas compuestas.
- Manual técnico y manual de usuario.
- Pruebas técnicas manuales o automatizadas.
