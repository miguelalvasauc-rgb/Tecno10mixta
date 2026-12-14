# 📊 Secuencia 4 · Ciencia de Datos — Temas escritos

**Estado:** borrador 1 para revisión de Hiram (13-dic-2026). Nada de esto está en el sitio todavía.
**Fuente:** `SECUENCIA_4_CIENCIA_DE_DATOS.docx` + temario del sitio (`tm2-1`, `tm2-2`, `tm2-3`) + glosario (`gl-b2-1` a `gl-b2-11`). Amplié ejemplos, pasos y errores comunes; las cifras sueltas las dejé solo cuando son verificables.
**Formato por tema:** lo que lleva la página del lienzo (idea clave, secciones, pasos, ejemplo de tu vida, palabras clave, "ya lo leíste", anterior/siguiente).
**Presentación de clase (Gamma):** una por secuencia: https://gamma.app/embed/ukyk4c216565162

> ⚠️ **Para decidir (marcadas con 🔶):** 1) la tarea "Datos abiertos y Big Data" (a-s4-4) no tiene tema; propongo que cuelgue de **Tema 1** porque Big Data y datos abiertos se explican ahí. 2) Predicción la puse en el Tema 2 (algoritmos). 3) Las notas "Se cuenta que…" son anécdotas conocidas, no datos oficiales; dime si prefieres quitarlas.

---

## 🧩 Tema 1 · ¿Qué es la ciencia de datos?
- **id:** `tm2-1` · **Secuencia 4 · Tema 1 de 3** · **Lectura:** ~8 min
- **Trabajos relacionados (por temaId):** Detective de datos en mi vida (t-s4-1), Mi Semana en Números (t-s4-2), La fábrica de datos del grupo (a-s4-1) y, 🔶, Datos abiertos y Big Data (a-s4-4).

### 💡 Idea clave
La ciencia de datos usa información para encontrar patrones y tomar mejores decisiones. Es como ser detective, pero con números.

### ¿Qué es un dato?
Un **dato** es un hecho que se puede anotar: tu edad, la hora en que te duermes, cuántos videos ves al día o tu calificación de un examen. Un dato solo no dice mucho. Si anotas que hoy dormiste 6 horas, nadie saca conclusiones. Pero si anotas tus horas de sueño durante un mes, puedes descubrir cuándo duermes mal y por qué.

Hay varios tipos de datos:

| Tipo | Qué representa | Ejemplo |
|---|---|---|
| Numérico | Cantidades que se pueden medir | Edad: 14 años · Calificación: 8.5 · 23 °C |
| Categórico | Características que no son números | Color: azul · Resultado: aprobado |
| Temporal | Fechas y horas | 15/03/2026 · 14:30 |
| Geoespacial | Lugares en el mapa | Latitud y longitud de tu escuela |
| Texto | Palabras y frases | "Me gustó la clase" |
| Imagen, audio o video | Contenido multimedia | Una foto, una nota de voz |

**Truco para reconocerlos:** si puedes sumarlos o promediarlos, son numéricos. Si solo puedes contarlos o agruparlos (cuántos dijeron "azul"), son categóricos.

### De dato a conocimiento (la pirámide)
Los datos se transforman en cuatro niveles:
1. **Dato bruto:** "Ticket 001: 2 tortas, $35".
2. **Dato organizado:** una lista de ventas: 500, 900, 300, 700…
3. **Información:** "El lunes se vendió $500 y el martes $900".
4. **Conocimiento:** "La cafetería vende más los martes porque hay examen y los alumnos compran más".

El valor está en subir por la pirámide. Los datos por sí solos no sirven; lo que sirve es lo que descubrimos con ellos.

### Los 5 pasos de los datos
Todo proyecto de datos sigue las mismas etapas, como una fábrica:
1. **Recolección:** se juntan datos (encuestas, sensores, redes, formularios).
2. **Limpieza:** se quitan errores, repetidos y respuestas vacías. Si alguien escribió "doce" y otro "12", hay que unificarlos.
3. **Análisis:** se buscan patrones, promedios y diferencias.
4. **Visualización:** se hacen gráficas para entenderlos de un vistazo.
5. **Decisión:** una persona (o un algoritmo) decide qué hacer.

**Error común:** saltarse la limpieza. Si hay datos mal escritos o repetidos, todo el análisis sale mal, aunque la gráfica se vea bonita.

### 🔶 Cuando los datos son enormes: Big Data
**Big Data** son conjuntos de datos tan grandes y complejos que una computadora normal no los puede manejar. Se describen con las **5 V**:

| V | Significa | Ejemplo escolar |
|---|---|---|
| Volumen | Cantidad enorme | Las calificaciones de un millón de alumnos de México |
| Velocidad | Llegan muy rápido | Mensajes de WhatsApp en tiempo real |
| Variedad | De muchos tipos | Números, fotos, videos, textos, audios |
| Veracidad | Qué tan confiables son | ¿La encuesta se respondió en serio o al azar? |
| Valor | Que sirvan para algo | Datos que de verdad ayudan a mejorar la escuela |

No todo lo grande es Big Data: un Excel de 500 filas no lo es, aunque se vea largo. Y un dato falso (poca veracidad) no vale aunque sea muy grande.

### 🔶 Datos abiertos
Los **datos abiertos** son información pública que cualquier persona puede consultar y usar, por ejemplo la que publica el INEGI o el gobierno de tu estado. Con ellos se puede responder: ¿dónde hacen falta escuelas o clínicas?, ¿qué zonas tienen menos internet?, ¿cuánto cambió la temperatura en tu ciudad? Son una buena fuente para tus proyectos, siempre que revises de dónde vienen y de qué año son.

### 🎯 Un ejemplo de tu vida
YouTube guarda qué videos ves, cuánto tiempo te quedas y cuáles saltas. Cada vez que abres la app generas datos. Con ellos, su sistema aprende qué te gusta y decide qué video mostrarte después.

### ✅ Para recordar
- Un dato solo no basta: muchos datos juntos cuentan una historia.
- Los datos pasan por 5 etapas: recolectar, limpiar, analizar, visualizar y decidir.
- Big Data = Volumen, Velocidad, Variedad, Veracidad y Valor.
- Los datos abiertos son públicos, pero hay que revisar su fuente.

### 🤔 Piensa
Si anotaras tus datos de una semana (sueño, pasos, tiempo en el celular), ¿qué pregunta te gustaría responder con ellos?

### 🔑 Palabras clave (Glosario)
Dato (`gl-b2-1`) · Base de datos (`gl-b2-2`) · Big Data (`gl-b2-3`) · Ciencia de Datos (`gl-b2-5`) · Datos abiertos (`gl-b2-11`) · Patrón (`gl-b2-7`)

### ➡️ Navegación
Anterior: — · Siguiente: **Algoritmos y decisiones**

---

## 🧩 Tema 2 · Algoritmos y decisiones
- **id:** `tm2-2` · **Secuencia 4 · Tema 2 de 3** · **Lectura:** ~8 min
- **Trabajos relacionados (por temaId):** El Algoritmo me Vigila (t-s4-3) y El reclutador robot (a-s4-3).

### 💡 Idea clave
Un algoritmo es una receta de pasos que usa datos para decidir. Si los datos están mal o incompletos, la decisión puede ser injusta.

### ¿Qué es un algoritmo?
Un **algoritmo** es un conjunto de instrucciones, paso a paso, ordenadas y con un final, que resuelven un problema. Es como una receta de cocina: los ingredientes son los datos, los pasos son las instrucciones y el resultado es la decisión. Si sigues la receta igual, siempre sale igual.

No hace falta una computadora para tener un algoritmo. Las instrucciones para lavarte las manos o resolver una división son algoritmos. Lo especial de los algoritmos de las apps es que trabajan con millones de datos en segundos.

### Cómo decide Netflix qué recomendarte
1. **Recopila tus datos:** qué viste, qué géneros te gustan, a qué hora ves series.
2. **Busca patrones:** encuentra usuarios parecidos a ti y qué vieron.
3. **Calcula probabilidades:** por ejemplo, 87 % de que te guste una serie de suspenso y 12 % de que te guste una comedia romántica.
4. **Muestra la recomendación:** "Porque viste esto, te recomendamos aquello".
5. **Aprende del resultado:** si la viste, refuerza el patrón; si no, prueba otra cosa.

Este mismo método lo usan YouTube, TikTok, Spotify y las tiendas en línea. Se cuenta que Netflix estimó que su sistema de recomendaciones le ahorra más de mil millones de dólares al año, porque evita que las personas cancelen por no encontrar qué ver.

### Cuando el algoritmo se equivoca: sesgos
Un **sesgo algorítmico** ocurre cuando un algoritmo produce resultados injustos porque aprendió de datos incompletos, viejos o discriminatorios. El algoritmo no "odia" a nadie: repite lo que vio en los datos.

| Sesgo | Qué pasa | Ejemplo |
|---|---|---|
| De género | Asocia profesiones con hombres o mujeres | Traductores que traducen "doctor" en masculino y "enfermera" en femenino |
| Racial | Falla más con ciertos grupos | Reconocimiento facial que identifica peor a personas de piel oscura |
| Económico | Favorece a quienes ya tienen más | Créditos negados a ciertas zonas por sus datos del pasado |
| De confirmación | Solo te muestra lo que ya piensas | Redes sociales que repiten el mismo tipo de contenido |
| Histórico | Repite injusticias del pasado | Sistemas de contratación entrenados con datos de épocas discriminatorias |

**Cómo se reduce:** usar datos variados y recientes, revisar los resultados con personas distintas y permitir que una persona corrija al algoritmo.

### El filtro burbuja
Si te gusta el fútbol, el algoritmo te muestra más fútbol: noticias, goles, memes. Entre más interactúas, menos ves de otros temas (ciencia, música, otros deportes). Sin darte cuenta, vives en una "burbuja" donde todo se parece a lo que ya piensas.

**Cómo salir:** busca temas distintos a propósito, sigue cuentas con ideas diferentes, revisa quién te muestra qué y no te quedes con una sola fuente.

### Predecir con datos
Los algoritmos también sirven para **predecir**, es decir, estimar lo que puede pasar usando datos del pasado:

| Área | Qué se predice | Con qué datos |
|---|---|---|
| Clima | Lluvias y huracanes | Satélites, sensores, historial |
| Salud | Brotes de enfermedades | Búsquedas en internet y datos de hospitales |
| Educación | Alumnos en riesgo de reprobar | Asistencia, tareas, calificaciones |
| Tiendas | Qué se venderá más | Ventas anteriores y temporada |

Una predicción **no es una certeza**: dice qué es probable, no qué va a pasar con seguridad. Y siempre hay que preguntar quién usa la predicción y qué hace con ella (ayudar a un alumno a tiempo es muy distinto de etiquetarlo).

### 🎯 Un ejemplo de tu vida
Cuando una app te sugiere "videos que te pueden gustar", un algoritmo está decidiendo con tus datos. Prueba esto: abre la pantalla de inicio de tu app favorita y piensa qué datos tuyos habrá usado para mostrarte esos videos.

### ✅ Para recordar
- Algoritmo = receta de pasos que usa datos para decidir.
- Los algoritmos aprenden de los datos que reciben; si son injustos, el resultado también.
- El filtro burbuja te muestra solo lo que ya te gusta.
- Una predicción dice lo probable, no lo seguro.

### 🤔 Piensa
Si un algoritmo predijera que vas a reprobar, ¿te ayudaría a estudiar más o te desanimaría? ¿Quién debería decidir qué hacer con esa predicción?

### 🔑 Palabras clave (Glosario)
Algoritmo (`gl-b2-4`) · Sesgo algorítmico (`gl-b2-9`) · Filtro burbuja (`gl-b2-10`) · Predicción (`gl-b2-8`) · Patrón (`gl-b2-7`)

### ➡️ Navegación
Anterior: **¿Qué es la ciencia de datos?** · Siguiente: **Visualizando datos**

---

## 🧩 Tema 3 · Visualizando datos
- **id:** `tm2-3` · **Secuencia 4 · Tema 3 de 3** · **Lectura:** ~7 min
- **Trabajos relacionados (por temaId):** Analiza y grafica (a-s4-2) y el proyecto "Mi Análisis de Datos Escolar" (p-s4).

### 💡 Idea clave
Una buena gráfica comunica en segundos lo que una tabla de 50 filas no logra explicar.

### ¿Por qué visualizar?
Las personas entendemos mejor lo que vemos que lo que leemos en una lista de números. Una **visualización** representa los datos de forma gráfica (una gráfica, un mapa, una infografía) para encontrar patrones y contar una historia clara. La misma información puede perderse en una tabla o entenderse en 3 segundos en una gráfica de barras.

### ¿Qué tipo de gráfica uso?
La clave es preguntarte **qué quieres mostrar**:

| Quiero mostrar… | Uso… | Ejemplo escolar |
|---|---|---|
| Datos exactos para consultar | Tabla | Calificaciones por alumno |
| Comparar cantidades entre grupos | Gráfica de barras | Ventas de la cafetería por producto |
| Cómo se reparte un total | Gráfica circular | % de alumnos que prefieren cada deporte |
| Cómo cambia algo con el tiempo | Gráfica de líneas | Promedio del grupo por bimestre |
| Dónde se concentra algo | Mapa de calor | Horas con más gente en la biblioteca |
| Contar una historia completa | Infografía | "Mi escuela en números" |

**Regla rápida:** barras para comparar, círculo para partes de un total (pocas partes, máximo 5 o 6), líneas para tiempo.

### Mala vs. buena visualización
❌ **Mala:** tabla con 50 filas y 20 columnas en letra pequeña; gráfica sin título; colores que se confunden; demasiadas cosas en una sola gráfica.
✅ **Buena:** un título que dice la conclusión ("El martes es el día más concurrido"), ejes con nombre y unidades, colores que contrastan, y **una sola idea** por gráfica.

### Lista para revisar tu gráfica
1. ¿Tiene **título** que diga qué muestra?
2. ¿Los **ejes** tienen nombre y unidad (alumnos, pesos, días)?
3. ¿Se ve la **fuente** de los datos?
4. ¿Los **colores** se distinguen entre sí y se leen en pantalla y en papel?
5. ¿Tiene una **sola idea** clara?
6. ¿Una persona que no vio tus datos la entiende en 5 segundos?

### Cuidado: gráficas que engañan
Una gráfica puede ser correcta y aun así engañar si cambias la escala (por ejemplo, empezar el eje en 90 en lugar de 0 para que una diferencia pequeña parezca enorme) o si omites datos. Visualizar bien también es **ser honesto** con lo que muestras.

### Infografía: una historia con datos
Una **infografía** combina textos cortos, datos y dibujos para explicar algo. Tiene: un título, un mensaje principal, 3 o 4 datos destacados con números grandes, gráficas simples, íconos o ilustraciones y la fuente al final. Se lee de arriba a abajo en el orden en que quieres contar la historia.

### 🎯 Un ejemplo de tu vida
Imagina que preguntas a tu grupo "¿qué deporte prefieres?" y en vez de entregar una lista de 35 respuestas, muestras una gráfica circular con "45 % prefiere fútbol". Con un vistazo se entiende más que con toda la lista. Eso es lo que harás en tu proyecto de la secuencia.

### ✅ Para recordar
- Elige la gráfica según lo que quieres mostrar.
- Título claro, ejes con nombre, colores legibles y una sola idea.
- Una gráfica honesta no cambia la escala para exagerar.
- La infografía cuenta una historia con datos, dibujos y mensaje principal.

### 🤔 Piensa
Piensa en una gráfica que hayas visto en redes o en las noticias: ¿te ayudó a entender mejor el tema o te pudo confundir?

### 🔑 Palabras clave (Glosario)
Visualización (`gl-b2-6`) · Patrón (`gl-b2-7`) · Dato (`gl-b2-1`) · Ciencia de Datos (`gl-b2-5`)

### ➡️ Navegación
Anterior: **Algoritmos y decisiones** · Siguiente: **Primeros pasos en Excel** (Secuencia 5)

---

## 🔎 Pendientes de verificación antes de pasar al sitio
- Ids de glosario (`gl-b2-1` a `gl-b2-11`) y trabajos por tema ya verificados contra `DATOS_GLOSARIO` y `temaId` del código actual; solo falta definir 🔶 el de a-s4-4.
- Revisar con Hiram las cifras y anécdotas ("se cuenta que…") y los tiempos de lectura (estimados a ~150 palabras/min).
- Imágenes/ilustraciones por tema: pendiente (el lienzo no las exige).

---

## 🖼️ Imágenes e ilustraciones propuestas (S4)
**Criterio:** diagramas dibujados en SVG (ligeros, se adaptan a los 20 temas de color, sin archivos pesados) y a lo mucho 1 ilustración de portada por tema. Todo con la paleta del sitio y sin emoji.

| Tema | Imagen | Tipo | Dónde va |
|---|---|---|---|
| 1 | Pirámide dato → información → conocimiento (4 niveles con el ejemplo de la cafetería) | Diagrama SVG | Después de "De dato a conocimiento" |
| 1 | Los 5 pasos como línea de montaje (recolección → decisión) | Diagrama SVG | Sustituye la lista numerada en escritorio; en celular se queda como pasos |
| 1 | Las 5 V con un ícono cada una | Íconos SVG | En la tabla de Big Data |
| 1 | Portada: lupa sobre una hoja de datos | Ilustración | Encabezado del tema |
| 2 | Ruta de Netflix en 5 pasos (usuario → datos → patrones → probabilidad → recomendación) | Diagrama SVG | En "Cómo decide Netflix" |
| 2 | Filtro burbuja: una persona dentro de una burbuja con un solo tipo de contenido y afuera todo lo demás | Diagrama SVG | En "El filtro burbuja" |
| 2 | Receta = algoritmo (ingredientes → pasos → plato / datos → pasos → decisión) | Diagrama SVG | En "¿Qué es un algoritmo?" |
| 2 | Portada: engranes y burbujas de recomendación | Ilustración | Encabezado del tema |
| 3 | Guía "qué gráfica uso" (barras, circular, líneas, mapa de calor con una frase cada una) | Diagrama SVG | En "¿Qué tipo de gráfica uso?" |
| 3 | Mala vs. buena visualización lado a lado (misma información) | Ilustración comparativa | En "Mala vs. buena" |
| 3 | Gráfica engañosa: eje desde 90 vs. desde 0 | Diagrama SVG | En "Gráficas que engañan" |
| 3 | Anatomía de una infografía (título, mensaje, datos destacados, fuente) | Diagrama SVG | En "Infografía" |
| 3 | Portada: gráficas y un lápiz | Ilustración | Encabezado del tema |

**Cantidad:** 10 diagramas SVG + 3 portadas. Los diagramas los puedo dibujar yo (los pruebo en los temas claro y oscuro antes de pasarlos a Claude Code). Las 3 portadas se pueden hacer con IA o en Canva con tu estilo; si prefieres, las dibujo también como SVG simples.
