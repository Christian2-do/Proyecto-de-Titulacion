# Cuenta docente de prueba

La aplicación autentica con Firebase Authentication y no contiene credenciales demo incrustadas. Para revisar el rol docente sin debilitar la seguridad, crea un usuario de prueba en Firebase Console → Authentication → Users (proveedor Email/Password habilitado) con correo que termine en `@tesa.edu.ec` y una contraseña temporal que controles. Luego inicia sesión desde `index.html` con esas credenciales.

Al primer ingreso la aplicación registra el rol docente a partir del dominio institucional. Puedes asignarle asignaturas desde la cuenta administradora en **Clases y maestros**. La cuenta debe eliminarse o cambiar su contraseña al terminar la revisión.

La función **Activar alarmas** solicita permiso al navegador y programa avisos locales en ese dispositivo para exámenes con fecha de apertura. El navegador debe permanecer abierto; no equivale a notificaciones push del servidor.

Durante una prueba, el estudiante debe aceptar el aviso de cámara para que el maestro propietario y el administrador verificado puedan abrir **Cámaras en vivo** desde el panel. Solo ellos reciben video: no transmiten su cámara a los estudiantes. El video se envía en tiempo real y no se graba ni se guarda. La conexión usa Metered Open Relay para TURN (hasta 20 GB mensuales en el nivel gratuito) y Firestore para señalización. Si el relay no está configurado o no responde, se intenta conexión directa, que puede fallar en algunas redes. Ambos equipos deben abrir el sitio mediante HTTPS y permitir el uso de cámara.

## Configuración gratuita de TURN

1. Crea una cuenta gratuita en [Metered Open Relay](https://dashboard.metered.ca/signup?tool=turnserver) y obtén el nombre de la aplicación y la API key de TURN.
2. En `firebase-config.js`, rellena `meteredTurnConfig.appName` con el nombre de la aplicación y `meteredTurnConfig.apiKey` con esa API key. Esta configuración se descarga en el navegador; usa una clave dedicada a TURN y vigila el límite gratuito de 20 GB al mes. No pongas una clave secreta de cuenta.
3. Publica el sitio:

   ```text
   firebase deploy --only hosting
   ```

No requiere Cloud Functions ni cambiar del plan Spark de Firebase.
