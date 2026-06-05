# 🌍 CountryGame — Adivina el País

¡Poné a prueba tus conocimientos geográficos! **CountryGame** es una aplicación web interactiva y dinámica donde el objetivo es adivinar la mayor cantidad de países posibles de forma consecutiva basándote únicamente en su bandera. 

El proyecto cuenta con un diseño **Cyber-Dark** moderno, limpio y completamente adaptado para dispositivos móviles.

---

## 🚀 Características

* **Datos en Tiempo Real:** Consume la API pública [RestCountries](https://restcountries.com/) para obtener banderas y nombres traducidos al español de manera dinámica.
* **Diseño Cyber-Dark:** Interfaz premium con degradados sutiles, efectos de desenfoque (`backdrop-filter`) en ventanas modales y una paleta de colores optimizada para no cansar la vista.
* **Validación Inteligente:** El juego ignora automáticamente acentos, tildes y mayúsculas/minúsculas para evitar que pierdas por un error de tipeo.
* **Sin Repeticiones:** Cada bandera acertada se elimina temporalmente de la lista actual, asegurando que no te toque el mismo país dos veces en la misma partida.
* **Totalmente Responsivo:** Adaptado con Media Queries para que la experiencia de juego sea excelente tanto en celulares como en tablets y computadoras.

---

## 🛠️ Tecnologías Utilizadas

* **HTML5** – Estructura semántica del tablero de juego y ventanas de resultados.
* **CSS3 (Custom Variables & Flexbox)** – Estilo moderno basado en componentes, animaciones suaves y transiciones de estado (`hover`, `active`).
* **JavaScript (Vanilla)** – Lógica del juego, manejo de estado local (puntuación), manipulación del DOM y consumo asíncrono de APIs mediante `Async/Await`.

---

## 🕹️ Cómo Jugar

1.  Al cargar la página, se mostrará una bandera aleatoria en el centro del tablero.
2.  Escribí el nombre del país en el campo de texto (en español).
3.  Presioná el botón **"OK"** o simplemente dale a la tecla **Enter**.
4.  Si acertás, sumás un punto, la bandera se actualiza y continuás tu racha.
5.  Si te equivocás... ¡Juego Terminado! Se abrirá un modal mostrando tu récord de aciertos consecutivos y la opción de volver a intentar.

---

## 📦 Estructura del Código Clave

El núcleo de la lógica se encuentra en el archivo `script.js`. Algunas de las funciones principales implementadas son:

* **`getCountries()`**: Realiza el fetch a la API filtrando únicamente los campos necesarios (`name`, `translations`, `flags`) para optimizar el rendimiento de la carga.
* **`paintFlag()`**: Selecciona un índice aleatorio del array, inyecta la imagen de la bandera y almacena el nombre oficial en español.
* **`comprobar()`**: Normaliza las cadenas de texto utilizando `.normalize('NFD').replace(/[\u0300-\u036f]/g, '')` para remover acentos antes de comparar la respuesta del usuario con la solución.

---



