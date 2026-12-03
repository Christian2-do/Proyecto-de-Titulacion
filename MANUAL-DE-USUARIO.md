# Manual de usuario

# Sistema Antifraude TESA

## 1. Propósito del sistema

El Sistema Antifraude TESA permite crear y realizar pruebas académicas, administrar personas y clases, consultar calificaciones, registrar asistencia y supervisar pruebas mediante cámara.

El sistema identifica a los usuarios mediante correo institucional y Firebase Authentication:

- Estudiantes: correo terminado en `@estud.tesa.edu.ec`.
- Maestros: correo terminado en `@tesa.edu.ec`.
- Administrador: cuenta configurada específicamente en el sistema y verificada.

El video se transmite en tiempo real para supervisión. No se graba ni se guarda en Firebase o en el servidor.

## 2. Requisitos

- Navegador moderno: Chrome, Edge o Firefox actualizados.
- Conexión a Internet.
- Sitio abierto mediante HTTPS.
- Cámara y, opcionalmente, conexión activa de red.
- Permiso del navegador para usar la cámara.
- Permiso de notificaciones si se utilizarán alarmas de examen.

Para ejecutar una prueba, el estudiante necesita:

- Perfil con nombre completo registrado.
- Sesión activa.
- Examen disponible por horario o activado por el maestro.
- Al menos una pregunta creada por el maestro.
- Permiso para compartir la cámara.

## 3. Inicio de sesión

1. Abra la página de inicio de sesión.
2. Escriba el correo institucional.
3. Escriba la contraseña.
4. Pulse **Iniciar sesión**.

Si la cuenta todavía no existe, el sistema puede crearla al iniciar sesión por primera vez. Si una cuenta ya existe, el sistema valida las credenciales registradas.

La cuenta administradora debe tener su correo verificado. Si todavía no está verificada, el sistema envía un correo de verificación y impide el acceso hasta completar la comprobación.

### Restablecer la contraseña

1. Escriba el correo institucional.
2. Pulse **¿Olvidaste tu contraseña?**.
3. Revise el correo.
4. Abra el enlace recibido y defina una contraseña nueva.

Firebase puede demorar unos minutos en enviar el correo. Compruebe también la carpeta de spam o correo no deseado.

### Cerrar sesión

1. Pulse el botón de cuenta en la esquina superior.
2. Pulse **Cerrar sesión**.

## 4. Perfil y cuenta

Desde el menú de cuenta puede consultar o modificar:

- Nombre completo.
- Foto de perfil.
- Tema claro u oscuro.
- Estado de la sesión.

### Editar el perfil

1. Abra el menú de cuenta.
2. Escriba el nombre completo.
3. Opcionalmente, seleccione una foto.
4. Pulse **Guardar perfil**.

La fotografía puede eliminarse mediante **Quitar**. El nombre completo es obligatorio antes de realizar una prueba.

## 5. Pantalla principal

Todas las cuentas tienen la vista **Inicio**. La información disponible depende del rol.

Funciones principales del inicio:

- Accesos rápidos.
- Resumen del sistema para el administrador.
- Asistencia del día.
- Vistas previas de roles.
- Estado de las medidas antifraude.

El acceso lateral permite cambiar entre las siguientes secciones:

- Inicio.
- Exámenes.
- Calificaciones, solo estudiantes.
- Clases.
- Reportes de pruebas, maestros y administrador.
- Cámaras en vivo, maestros y administrador.
- Asistencia, maestros y administrador.
- Personas registradas, solo administrador.
- Papelera, maestros y administrador.

## 6. Administrador

El administrador configura personas, clases y supervisión general.

### 6.1 Registrar personas

1. Vaya a **Personas**.
2. Escriba el correo institucional.
3. Seleccione el rol correspondiente:
   - Estudiante: correo terminado en `@estud.tesa.edu.ec`.
   - Maestro: correo terminado en `@tesa.edu.ec`.
4. Pulse **Registrar persona**.

El correo determina automáticamente el rol permitido. No se puede registrar al administrador mediante este formulario.

La persona debe iniciar sesión posteriormente para crear su perfil en Firebase.

### 6.2 Crear una clase

1. Vaya a **Clases**.
2. Pulse **Nueva clase**.
3. Complete:
   - Carrera.
   - Asignatura.
   - Ciclo o paralelo.
   - Maestro asignado.
4. Pulse **Guardar clase**.

### 6.3 Administrar una clase

En la tarjeta de la clase puede:

- Cambiar el maestro asignado.
- Inscribir estudiantes.
- Eliminar la clase.
- Crear un examen asociado.
- Consultar asistencia.

Para inscribir estudiantes:

1. Pulse **Gestionar**.
2. Escriba un correo por línea en el campo de estudiantes.
3. Pulse **Guardar estudiantes**.

Solo se aceptan correos terminados en `@estud.tesa.edu.ec`.

### 6.4 Consultar asistencia

1. Vaya a **Asistencia**.
2. Seleccione la fecha.
3. Opcionalmente, seleccione una clase.
4. Pulse **Consultar**.

El sistema registra automáticamente el ingreso de cada persona durante el primer acceso del día.

Desde esta pantalla puede:

- Ver presentes y ausentes.
- Filtrar por clase.
- Exportar el reporte como archivo CSV.

### 6.5 Supervisar cámaras

1. Vaya a **Cámaras en vivo**.
2. Pulse **Actualizar** si es necesario.
3. Localice la sesión activa del estudiante.
4. Pulse el botón para abrir su cámara.

El administrador puede ver a los estudiantes que aceptaron compartir su cámara durante una prueba activa.

### 6.6 Consultar reportes

Vaya a **Reportes de pruebas** para consultar todos los intentos entregados. Puede ver respuestas, calificación, duración, cambios de pestaña y variaciones detectadas por cámara.

## 7. Maestro

El maestro administra sus exámenes, reportes, asistencia y supervisión de sus estudiantes.

### 7.1 Crear un examen

1. Vaya a **Exámenes**.
2. Pulse **Agregar examen**.
3. Complete:
   - Clase, opcional.
   - Nombre del examen.
   - Materia.
   - Formato.
   - Descripción.
   - Fecha de apertura.
   - Fecha de cierre.
   - Inicio manual.
   - Límite de tiempo.
4. Pulse **Guardar examen**.

Formatos disponibles:

- **Opción múltiple:** preguntas con cuatro opciones A, B, C y D.
- **Complexiva:** pregunta abierta con respuesta o criterios esperados.

Las fechas y el límite son opcionales.

- Sin fechas: el examen está disponible siempre.
- Sin límite: no hay cuenta regresiva.
- Inicio manual: el maestro debe activar el examen.

### 7.2 Agregar preguntas

1. Abra el examen pulsando su tarjeta.
2. Pulse **Agregar pregunta**.
3. Seleccione el tipo de pregunta.
4. Escriba el enunciado.
5. Para opción múltiple:
   - Complete las opciones A, B, C y D.
   - Las opciones deben ser diferentes.
   - Seleccione la respuesta correcta.
6. Para pregunta complexiva:
   - Escriba la respuesta esperada o los criterios de evaluación.
7. Pulse **Guardar pregunta**.

Puede agregar tantas preguntas como sea necesario. En formato complexivo, o si el examen combina preguntas de ambos tipos, la calificación queda pendiente hasta que el maestro la revise.

### 7.3 Editar disponibilidad

1. Abra el examen.
2. Modifique las fechas de apertura y cierre.
3. Active o desactive el inicio manual.
4. Modifique el límite de tiempo.
5. Pulse **Guardar configuración**.

La fecha de cierre debe ser posterior a la fecha de apertura.

### 7.4 Activar un examen con inicio manual

1. Localice el examen en **Exámenes**.
2. Pulse **Activar examen**.
3. Confirme que aparece como disponible.

Hasta su activación, los estudiantes verán que el examen comenzará cuando el maestro lo habilite.

### 7.5 Descargar un examen

El maestro puede pulsar **Descargar** en la tarjeta del examen para generar un archivo HTML independiente.

Esta opción permite guardar una copia del examen, pero no reemplaza el flujo supervisado realizado desde `prueba.html`.

### 7.6 Eliminar o restaurar un examen

Al eliminar un examen:

1. El sistema lo mueve a la **Papelera**.
2. Se conserva durante 30 días.
3. Puede restaurarse antes de que expire.

Para restaurarlo:

1. Vaya a **Papelera**.
2. Pulse **Restaurar**.

Para eliminarlo definitivamente, pulse **Eliminar definitivamente** y confirme la acción.

### 7.7 Consultar reportes

Vaya a **Reportes de pruebas**. Los reportes muestran:

- Nombre y correo del estudiante.
- Fecha de entrega.
- Duración.
- Nota automática o estado pendiente.
- Respuestas.
- Cambios de pestaña.
- Variaciones detectadas por la cámara.
- Motivo de entrega.

### 7.8 Calificar respuestas complexivas

1. Abra el intento pendiente en **Reportes de pruebas**.
2. Lea cada respuesta.
3. Asigne una nota entre 0 y 10 a cada pregunta.
4. Opcionalmente, escriba un comentario.
5. Pulse **Guardar calificación**.

La nota final combina las respuestas automáticas correctas y las notas complexivas.

### 7.9 Activar alarmas

1. Vaya a **Exámenes**.
2. Pulse **Activar alarmas**.
3. Autorice las notificaciones del navegador.

El navegador puede mostrar una alerta aproximadamente 10 minutos antes de la apertura y otra al inicio.

Las alarmas son locales al dispositivo. El navegador debe permanecer abierto y las notificaciones deben estar habilitadas.

### 7.10 Consultar clases y asistencia

Desde **Clases** puede:

- Ver las asignaturas asignadas.
- Crear un examen para una clase.
- Consultar su asistencia.

Desde **Asistencia** puede filtrar por fecha y clase, y exportar un CSV.

### 7.11 Supervisar cámaras

1. Vaya a **Cámaras en vivo**.
2. Pulse **Actualizar**.
3. Seleccione la cámara de una sesión activa.

Solo podrá supervisar sesiones cuyo examen le pertenece. El administrador puede supervisar todas las sesiones habilitadas.

## 8. Estudiante

### 8.1 Completar el perfil

Antes de rendir:

1. Abra el menú de cuenta.
2. Escriba nombres y apellidos completos.
3. Pulse **Guardar perfil**.

Sin el nombre completo, el sistema impide iniciar una prueba.

### 8.2 Consultar exámenes

Vaya a **Exámenes**. La tarjeta indica:

- Nombre y materia.
- Clase.
- Formato.
- Tiempo disponible.
- Estado disponible o no disponible.

La disponibilidad puede depender de:

- Fecha de apertura.
- Fecha de cierre.
- Activación manual del maestro.
- Examen ya eliminado o sin preguntas.

### 8.3 Iniciar una prueba

1. Pulse **Realizar** en el examen disponible.
2. Permita las ventanas emergentes si el navegador lo solicita.
3. Lea el aviso de supervisión.
4. Pulse **Acepto y comenzar**.
5. Permita el acceso a la cámara.

La prueba se abre en una pestaña nueva. La pestaña del panel continúa disponible.

La prueba no inicia si:

- Se rechaza la supervisión.
- No se concede permiso a la cámara.
- El navegador no admite acceso a cámara mediante HTTPS.
- Falta el nombre completo.
- El examen no tiene preguntas.
- El horario ya venció o todavía no inicia.
- El maestro no activó el inicio manual.

### 8.4 Responder

- Use **Anterior** y **Siguiente** para navegar.
- Las preguntas de opción múltiple permiten seleccionar una sola respuesta.
- Las preguntas complexivas permiten escribir texto libre.
- Puede cambiar respuestas mientras la prueba siga activa.

Antes de entregar, todas las preguntas deben tener respuesta.

### 8.5 Entrega manual

Pulse **Entregar prueba** después de responder todas las preguntas.

El sistema puede mostrar:

- Calificación automática sobre 10 para exámenes de opción múltiple.
- Calificación pendiente si existe al menos una respuesta complexiva.
- Informes de cambios de pestaña y variaciones detectadas.

Después de guardar el resultado, la página vuelve automáticamente al inicio del panel.

### 8.6 Consultar calificaciones

1. Vaya a **Calificaciones**.
2. Revise las pruebas entregadas.
3. Consulte la nota o el estado pendiente.

Las revisiones complexivas también pueden mostrar comentarios enviados por el maestro.

## 9. Medidas antifraude durante las pruebas

### Cambios de pestaña

El sistema detecta cuando el usuario abandona la pestaña de la prueba.

- Primer cambio: primer aviso.
- Segundo cambio: segundo aviso.
- Tercer cambio: la prueba se entrega automáticamente.

### Copiar y pegar

Durante una prueba se bloquean:

- Copiar.
- Cortar.
- Pegar.
- Menú contextual del botón derecho.

### Movimiento de cámara

El sistema analiza localmente variaciones de imagen mediante canvas.

Las variaciones se registran como eventos en el informe. Este análisis no utiliza reconocimiento facial ni identifica personas.

### Temporalizador

Si el examen tiene límite de tiempo:

- Se muestra el tiempo restante.
- Al llegar a cero, el sistema entrega automáticamente la prueba.
- El motivo de entrega se registra como tiempo agotado.

### Cámara en vivo

Durante la prueba:

- El estudiante comparte su cámara.
- El maestro responsable puede verla.
- El administrador verificado puede verla.
- El maestro y el administrador no envían video al estudiante.
- El video no se graba ni se almacena.
- Firestore se utiliza únicamente para señalización técnica.

## 10. Problemas frecuentes

### No puedo iniciar sesión

- Compruebe el correo institucional.
- Compruebe mayúsculas y espacios.
- Restablezca la contraseña.
- Para el administrador, complete la verificación del correo.

### La cámara no se activa

- Abra el sitio mediante HTTPS.
- Permita la cámara en el navegador.
- Cierre otras aplicaciones que estén usando la cámara.
- Compruebe que el dispositivo tenga cámara disponible.
- Pruebe en Chrome o Edge actualizados.
- Recargue la página y vuelva a aceptar el permiso.

### El maestro no puede ver la cámara

- Confirme que el estudiante aceptó compartirla.
- Confirme que ambos están en el sitio HTTPS.
- Pulse **Actualizar** en **Cámaras en vivo**.
- Compruebe que el examen pertenece al maestro.
- Revise la conexión de red y, si la falla continúa, contacte al administrador técnico.

### El examen no aparece disponible

- Revise la fecha de apertura.
- Revise la fecha de cierre.
- Compruebe si requiere activación manual.
- Confirme que el maestro agregó al menos una pregunta.
- Recargue el panel.

### No puedo entregar la prueba

- Responda todas las preguntas.
- Compruebe que el formulario no indica preguntas pendientes.
- Para preguntas complexivas, escriba texto en el campo de respuesta.
- Compruebe que la sesión de Firebase siga activa.

### No puedo guardar un examen o una persona

- Compruebe que inició sesión.
- Para maestros, confirme que su correo termina en `@tesa.edu.ec`.
- Para estudiantes, confirme que el correo termina en `@estud.tesa.edu.ec`.
- Compruebe que la información cumple los límites de caracteres.
- Recargue la página y vuelva a iniciar sesión si la sesión expiró.

### No recibo alarmas

- Pulse **Activar alarmas** nuevamente.
- Permita las notificaciones del navegador.
- Mantenga el navegador abierto.
- Compruebe que el sistema operativo no bloquea notificaciones.
- Las alarmas no llegan como notificaciones push del servidor.

## 11. Recomendaciones de uso

- Usar una conexión estable y una pantalla sin interrupciones.
- Mantener el navegador abierto durante toda la prueba.
- No cambiar de pestaña.
- No cerrar la ventana antes de guardar la entrega.
- Permitir la cámara antes de comenzar.
- Guardar el perfil antes de rendir.
- Los estudiantes deben responder con su cuenta individual.
- Los maestros deben confirmar la fecha, hora y preguntas antes de publicar.
- El administrador debe retirar o cambiar las cuentas temporales después de una revisión.
