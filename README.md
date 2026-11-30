# Web de boda · Eva & Sergio

## Música de fondo
Se ha retirado el reproductor de YouTube porque estaba mostrando un error de configuración.

## Fotografía de portada
La fotografía de portada ya está incorporada en `assets/foto-portada.jpg`. La imagen original mide 1649 × 928 píxeles, prácticamente 16:9.

## Ver la web
Descomprime la carpeta, ábrela en Visual Studio Code y ejecuta `index.html` con Live Server.

## Formulario e inscripciones
El formulario personalizado de la web guarda las respuestas en Google Sheets mediante Google Apps Script. No necesita Google Forms: mantiene el diseño integrado en la página y registra una fila por cada componente del equipo.

1. Crea una hoja de cálculo en Google Sheets.
2. En Extensiones > Apps Script, pega `Code.gs`.
3. El archivo `Code.gs` de esta versión ya incluye el ID de la hoja facilitado durante la configuración. Comprueba que coincide con tu hoja antes de volver a implementar.
4. Implementa > Nueva implementación > Aplicación web. Ejecutar como tú. Configura el acceso para que los invitados puedan enviar respuestas.
5. `config.js` de esta versión ya incluye la URL `/exec` que has facilitado.
6. Haz un envío de prueba y comprueba que aparecen las filas en la pestaña Inscripciones.

Importante: el navegador no puede confirmar técnicamente el resultado de una petición `no-cors`; por eso hay que comprobar que el envío de prueba aparece en Sheets antes de publicar.

## Pendiente antes de publicar
- Añadir la foto de portada en `assets/foto-portada.jpg`.
- Confirmar selección de hoteles y posibles acuerdos.
- Revisar y completar el aviso de privacidad.
- Probar formulario en móvil y ordenador.


## Invitación animada para WhatsApp
Abre `invitacion.html` con Live Server para previsualizar el sobre. La postal muestra una cara delantera provisional diseñada con tipografía y colores de la boda, y después gira para mostrar el reverso original exportado de Canva. El botón «DESCUBRE NUESTRA BODA» lleva a `index.html`.

Para publicar ambas páginas, sube toda esta carpeta a la raíz del mismo repositorio de GitHub Pages. Así el enlace relativo funcionará sin cambiarlo. La dirección pública se podrá compartir por WhatsApp cuando GitHub Pages esté activado.
