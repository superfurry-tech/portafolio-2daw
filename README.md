# Portafolio de Francisco Puñal

Página web personal realizada para la asignatura de Competencias de 2.º de Desarrollo de Aplicaciones Web.

## Tecnologías

- HTML5 para la estructura y el contenido.
- CSS3 para los estilos, con Flexbox y Grid para la distribución.
- JavaScript vanilla para el selector de tema claro/oscuro, con preferencia guardada mediante `localStorage`, y el indicador de disponibilidad de infraestructura.
- Sin frameworks ni librerías externas.

Los iconos son SVG de Bootstrap Icons, con licencia MIT incluida en `assets/img/licencia-iconos.txt`. No se utiliza el framework Bootstrap.

## Contenido

- Presentación personal, imagen y enlaces de contacto.
- Descarga del currículum en PDF.
- Proyectos con previsualizaciones y enlaces: ListApp, una aplicación web progresiva (PWA) desplegada en un servidor Linux propio; Hundir la Flota y CV web.
- Experiencia laboral y formación.

## Estructura

- `index.html`: página principal.
- `style.css`: hoja de estilos.
- `tema.js`: selección del tema y comprobación de disponibilidad de infraestructura.
- `assets/`: recursos de la web, como imágenes y currículum.
- `fuentes/`: enunciado y wireframe de referencia.

## Cómo verlo

Versión pública: [https://superfurry-tech.github.io/portafolio-2daw/](https://superfurry-tech.github.io/portafolio-2daw/)

Abrir `index.html` en un navegador. Los recursos deben conservarse dentro de sus carpetas para que los enlaces funcionen.

## Health check de infraestructura

El [endpoint público de ListApp](https://lista.superfurri.com/lista-compra/health.php) comprueba la conexión a MariaDB mediante `SELECT 1`, sin acceder a las listas familiares. El indicador de «Infraestructura propia» realiza una petición GET automática al cargar y permite repetirla mediante «Comprobar ahora». Cada petición evita la caché y tiene un timeout de 5 segundos; no hay peticiones periódicas ni simultáneas.

Muestra «Comprobando infraestructura…» en gris, «Infraestructura operativa» (verde) o «Disponibilidad no verificada» (ámbar). Solo considera un éxito una respuesta HTTP correcta con JSON `{"status":"ok"}`. Un fallo no implica que el servidor esté apagado; se informa de posibles bloqueos temporales de IP durante los partidos de LaLiga, sin atribuirles necesariamente la causa.

El estado utiliza texto en seminegrita y puntos de 10 px, con colores adaptados a ambos temas. Debajo de las tecnologías se muestran la hora de finalización (HH:mm:ss), destacada en seminegrita, y el botón con icono de actualización, deshabilitado durante la petición. La hora se actualiza tanto al acertar como al fallar.

CORS permite únicamente el origen `https://superfurry-tech.github.io`. Por ello, desde localhost la comprobación no se verifica aunque el endpoint esté operativo.

## Estado

Comprobados en local el diseño responsive, los temas claro y oscuro, la persistencia del tema, los enlaces y la descarga del CV.

La versión entregada está publicada en GitHub Pages. La primera versión del health check se verificó satisfactoriamente desde la URL pública. Las pruebas locales y simuladas cubren presentación, control por teclado, éxito, errores HTTP/JSON, conexión, timeout, hora y prevención de peticiones simultáneas.

Pendiente únicamente de publicar y verificar desde GitHub Pages esta versión definitiva, con los últimos ajustes visuales y la comprobación manual.

## Uso de inteligencia artificial

Durante el desarrollo del portafolio se ha utilizado ChatGPT como herramienta de apoyo en el diseño, la implementación, la revisión del código y la documentación.

Las decisiones de diseño y funcionalidad, así como las pruebas y la validación del resultado final, han sido realizadas por el autor.
