# Huellitas — Prototipo de gestión de albergue

Prototipo académico de una interfaz web para apoyar la gestión de ingresos de perros y gatos en un albergue.

## 1. Usuario, tarea y dificultades

**Usuario principal:** administrador o encargado de recepción del albergue. También puede ser utilizado por una persona voluntaria autorizada para registrar animales que llegan al centro.

**Tarea seleccionada:** registrar el ingreso de un perro o gato, guardar sus datos básicos y confirmar que el registro fue realizado.

**Dificultades que puede encontrar:**
- No saber qué datos debe completar o cuáles son obligatorios.
- Confundir la especie o el estado de salud del animal.
- Ingresar una fecha incorrecta o dejar campos importantes vacíos.
- No saber si el registro se guardó correctamente.
- Utilizar el sistema desde una pantalla pequeña o con poca experiencia informática.

## 2. Las tres pantallas del prototipo

1. **Inicio / Panel de gestión:** muestra cifras ilustrativas del albergue, ingresos recientes y un acceso visible para registrar un animal.
2. **Registro de ingreso:** formulario para introducir nombre, especie, sexo, edad aproximada, fecha de ingreso, estado de salud y observaciones.
3. **Confirmación:** informa que el registro se guardó, muestra un código y presenta un resumen de los datos ingresados.

## 3. Principios de HCI aplicados

- **Ajuste entre persona, tarea y computadora:** el formulario se centra en una tarea concreta del encargado del albergue y solicita datos relacionados con el ingreso de perros y gatos.
- **Usabilidad:** la navegación es breve, los campos están agrupados y se ofrece una secuencia clara: inicio, registro y confirmación.
- **Accesibilidad:** se usan etiquetas visibles, contraste entre texto y fondo, controles que pueden recorrerse con teclado y mensajes de validación comprensibles.
- **Retroalimentación y prevención de errores:** se señalan los campos obligatorios, se muestra el motivo de los errores y se confirma el guardado con un resumen. No se permite una fecha de ingreso futura.

## 4. Mejora incorporada

Se incorporó validación antes de guardar: cuando falta un dato obligatorio, el sistema señala el campo y explica qué debe corregirse. También se agregó una pantalla de confirmación con el código y el resumen del ingreso, para que el encargado pueda comprobar la información.

Esta mejora forma parte de la versión preparada. La actividad todavía requiere que otro grupo pruebe el enlace publicado y aporte dos observaciones reales; no se deben presentar observaciones inventadas como si fueran resultados de esa prueba.

## 5. Prueba con otro grupo

Pide a una persona que realice esta tarea: **registrar un gato llamado “Milo”, de sexo macho, con edad aproximada de 1 año y estado de salud “En observación”**.

Registra las dos observaciones que el compañero mencione:

- **Observación 1:** [escribir aquí lo que observó el compañero].
- **Observación 2:** [escribir aquí lo que observó el compañero].
- **Cambio realizado a partir de la prueba:** [describir el ajuste y guardar un nuevo commit].

## 6. Archivos y funcionamiento

- `index.html`: estructura y contenido de las tres pantallas.
- `styles.css`: diseño visual adaptable a computadoras y celulares.
- `app.js`: navegación, validación, confirmación y almacenamiento local de demostración.

El prototipo no necesita servidor ni base de datos. Los registros añadidos se guardan en `localStorage` del navegador utilizado. Por eso, los datos no se comparten entre dispositivos ni entre usuarios. Las cifras y los animales que aparecen inicialmente son ficticios; no se deben ingresar datos reales o sensibles.

## 7. Publicación en GitHub Pages

1. Inicia sesión en GitHub y crea un repositorio público, por ejemplo `prototipo-albergue-huellitas`.
2. En el repositorio, selecciona **Add file → Upload files**.
3. Sube `index.html`, `styles.css` y `app.js` (puedes subir también este README).
4. Escribe un mensaje como `Agregar prototipo inicial del albergue` y pulsa **Commit changes**.
5. Abre **Settings → Pages**.
6. En **Build and deployment**, selecciona **Deploy from a branch**; elige la rama `main` y la carpeta `/ (root)`, y guarda.
7. Espera a que GitHub Pages muestre la dirección publicada. Abre el enlace y comprueba que se ven las tres pantallas y que se puede registrar un animal.
8. Comparte ese enlace con otro grupo, recoge dos observaciones, realiza al menos una mejora y guarda el cambio con un commit descriptivo, por ejemplo `Mejorar instrucciones del formulario según prueba de usuario`.

## 8. Evidencias para entregar en Teams

- **Repositorio:** [pegar aquí la URL del repositorio de GitHub].
- **Página publicada:** [pegar aquí la URL de GitHub Pages].
- **Principios HCI:** ajuste entre persona, tarea y computadora; usabilidad; accesibilidad. La validación y la confirmación también aplican retroalimentación y prevención de errores.
- **Mejora realizada:** se añadieron mensajes que identifican los campos incompletos y una pantalla de confirmación con el resumen del animal registrado.
- **Prueba con otro grupo:** completar las dos observaciones y explicar qué cambio se hizo después de recibirlas.
