# 🔒 Secuencia 6 · Seguridad Digital y Ciudadanía — Temas escritos

**Estado:** borrador 1 para revisión de Hiram (13-dic-2026). Nada de esto está en el sitio todavía.
**Fuente:** los 6 guiones Gamma de `presentaciones-por-tema/Secuencia-6/` (S6-1 a S6-6) + temario del sitio (`tm2-7`, `tm2-8`, `tm2-9`) + glosario (`gl-b2-23` a `gl-b2-35`). Es el **repaso para estudiar en casa**: lo mismo que se ve en el taller, con cada idea explicada y figuras.
**Tono:** esta secuencia toca temas delicados (extorsión, acoso, robo de cuentas). Lo escribí **sin detalles gráficos**, siempre con "qué hago" y "a quién le aviso", y repitiendo que **equivocarse le pasa a cualquiera; lo peligroso es quedarse callado**.
**Presentaciones (Gamma):** por tema, 6 (S6-1 a S6-6). Links pendientes de ti.

> ⚠️ **Para decidir (🔶):**
> 1) **3 páginas** (`tm2-7`, `tm2-8`, `tm2-9`, sin tocar el temario), igual que S5. Reparto en el mapa de abajo; la *huella digital* va en el Tema 1 porque así lo dice la descripción del temario ("Phishing, robo de identidad y huella digital").
> 2) **Trabajos sin tema hoy:** la Actividad 6.3 "Tribunal del Ciberespacio" (a-s6-3) y el Proyecto "Mi Manual de Supervivencia Digital" (p-s6). Propongo ligarlos al **Tema 3** (`tm2-9`).
> 3) **Teléfonos de ayuda:** copié los de tu guion (911, 088, 089, Línea de la Vida 800 911 2000 y Fiscalía de Jalisco 33 3837 6000). Confírmalos antes de publicar; los números cambian.
> 4) **Cifras de los casos reales** (WannaCry, Equifax, Colonial Pipeline, Twitter): son las de tu guion. Las dejé así y con "alrededor de" donde conviene; revisa que coincidan con tu Hoja de casos.
> 5) **Dato de "se pagó rescate de 4.4 millones":** lo dejé porque ya está en tu guion, pero añadí la razón de por qué no se paga.

---

## 🗺️ Mapa: 6 presentaciones → 3 páginas

| Página (id) | Partes | Presentaciones | Trabajos relacionados (por temaId) |
|---|---|---|---|
| **Tema 1 · Identidad digital y ciberataques** (`tm2-7`) | 1. Qué es la ciberseguridad · 2. Amenazas y malware · 3. Phishing y estafas · 4. Si ya caíste · 5. Tu huella digital | **S6-1 + S6-2 + inicio de S6-3 (huella digital)** | Tarea 6.1 "Mi huella digital" (t-s6-1), Actividad 6.1 "Detective de phishing" (a-s6-1) |
| **Tema 2 · Contraseñas y cifrado** (`tm2-8`) | 1. Contraseñas fuertes · 2. Verificación en dos pasos · 3. Protege tu equipo · 4. Cifrado | **S6-3 (contraseñas) + S6-4** | Tarea 6.2 "La contraseña invencible" (t-s6-2), Actividad 6.2 "Laboratorio de contraseñas" (a-s6-2) |
| **Tema 3 · Casos históricos de ciberataques** (`tm2-9`) | 1. Ciudadanía digital · 2. Cinco casos reales · 3. Ransomware y copias · 4. Pedir ayuda · 5. Tu manual | **S6-5 + S6-6** | Tarea 6.3 "Reportero de ciberseguridad" (t-s6-3), 🔶 Actividad 6.3 Tribunal (a-s6-3), 🔶 Proyecto Manual (p-s6) |

---

## 🧩 Tema 1 · Identidad digital y ciberataques
- **id:** `tm2-7` · **Secuencia 6 · Tema 1 de 3** · **Lectura:** ~12 min · 5 partes

### 💡 Idea clave
Casi todos los ataques buscan a **la persona**, no a la computadora: te apuran, te asustan o te ilusionan para que entregues algo. Reconocer las señales y saber qué hacer te protege más que cualquier programa.

### Parte 1 · ¿Qué es la ciberseguridad?
Tu celular sabe dónde estás, a quién escribes, qué buscas y a qué hora duermes; eso vale mucho para quien quiera usarlo. **No hace falta ser famoso ni tener dinero para que quieran tu cuenta: basta con descuidarte.**
- **Ciberespacio:** el "lugar" donde ocurre lo que haces con aparatos conectados (redes, juegos, correo, mensajes, apps).
- **Ciberseguridad:** los hábitos y herramientas que protegen a las personas, sus cuentas y sus datos ahí.

**Los tres pilares** — todo ataque rompe al menos uno:

| Pilar | Qué significa | Ejemplo |
|---|---|---|
| Confidencialidad 🤫 | Solo ve tu información quien tiene permiso | Nadie más lee tus mensajes |
| Integridad ✅ | Nadie la cambia sin permiso | Nadie publica en tu nombre |
| Disponibilidad 🔓 | Puedes usarla cuando la necesitas | Tus archivos no están bloqueados |

📸 **Figura 1 · Los tres pilares** (un triángulo con un ejemplo en cada vértice).

### Parte 2 · Quién ataca y con qué
**Hackers** (la palabra no siempre es mala):

| Tipo | Qué hace | Ejemplo |
|---|---|---|
| Sombrero blanco | Busca fallas **con permiso** para corregirlas | Especialista contratado por una empresa |
| Sombrero gris | Entra sin permiso pero sin querer dañar | Avisa de una falla después de entrar |
| Sombrero negro | Entra para robar, dañar o extorsionar | Quien roba cuentas o secuestra archivos |

*Entrar sin permiso a un sistema ajeno es una falta, aunque la intención parezca buena.*

**Malware = software malicioso** (hecho para dañar, espiar o robar):

| Tipo | Qué hace |
|---|---|
| Virus | Se pega a un archivo y se activa cuando lo abres |
| Gusano | Se copia solo de un equipo a otro por red o correo |
| Troyano | Parece útil (un juego, un "hack") pero esconde algo dañino |
| Spyware | Espía lo que escribes, tus fotos o tu ubicación |
| Ransomware | Bloquea tus archivos y pide dinero para devolverlos |

**Riesgos más cercanos a ti:** engaños por mensaje · robo de cuentas (juegos, redes, correo) · personas que presionan o acosan en línea · archivos secuestrados. Para cada uno hay algo que sí puedes hacer.

### Parte 3 · Phishing y estafas
**Ingeniería social:** engañar a una persona para que entregue información o acceso, aprovechando **miedo, prisa, curiosidad y confianza**. Ejemplo: "soporte técnico" te pide tu contraseña para "arreglar un problema". **Regla:** si te presionan para actuar ya, detente y verifica por otro medio.

**Phishing:** mensaje falso que quiere que **entregues datos** o **abras algo peligroso**. Llega por correo, SMS, WhatsApp, redes, llamadas y códigos QR, disfrazado de tienda, banco, juego, escuela o familiar. *Un buen detective no busca el error del mensaje: busca qué quiere que hagas.*

**Las 6 señales de alerta (A–F)**

| Letra | Señal | Cómo notarla |
|---|---|---|
| A | Remitente o dirección rara | Compara letra por letra; lo que va **después de la @** es el dueño real: `banco-segura.net` ≠ `bancosegura.com` |
| B | Urgencia o amenaza | "Tienes 1 hora…": la prisa busca que no pienses |
| C | Premio inesperado | Si no participaste, no ganaste |
| D | Pide datos, tarjeta o contraseña | Una empresa seria no pide contraseña ni NIP por mensaje |
| E | Enlace o archivo sospechoso | `tarea.docx.exe` es un **programa**: revisa la extensión completa |
| F | Saludo genérico o faltas | "Estimado cliente"; pero un mensaje bien escrito también puede ser falso |

Un solo detalle raro basta para dudar. Un correo real normalmente no tiene ninguna.

📸 **Figura 2 · Mensaje falso anotado** (mensaje "Banco Luna Azul" con las señales A, B, D, E y F marcadas con letras).

**Mira a dónde lleva antes del clic:** en computadora, pasa el cursor **sin dar clic** y lee la barra de estado; en celular, mantén presionado el enlace. Los enlaces acortados (tipo `bit.ly/xyz`) esconden su destino. Un **QR** es un enlace disfrazado: a veces pegan uno falso sobre el verdadero; antes de abrir, mira la dirección que muestra tu celular y no escanees QR que llegan de desconocidos.

📸 **Figura 3 · Pasa el cursor sobre el enlace** (texto "Ver mi cuenta" con la dirección real abajo, distinta).

**El mismo engaño por distintos caminos** — cambia el camino, las señales son las mismas:

| Nombre | Por dónde llega | Ejemplo |
|---|---|---|
| Phishing | Correo | "Tu cuenta será suspendida" |
| Smishing | SMS | "Tu paquete no se pudo entregar" |
| Vishing | Llamada | "Confirme su NIP" |
| Redes o chats | Mensaje directo | "Mira esta foto tuya" + enlace |
| QR falso | Cartel o menú | QR pegado sobre el original |

📸 **Figura 4 · Cuatro caminos, un mismo engaño.**

**Cómo se ve un mensaje de confianza:** *"Biblioteca escolar: el libro que pediste vence mañana. Puedes renovarlo en el mostrador."* Sin prisa, sin premio, sin pedir contraseña; tú entras por tu cuenta al sitio oficial. Si dudas, **escribe tú mismo la dirección oficial**; nunca entres desde el enlace del mensaje. (Desconfiar de todo también cansa: aprende a reconocer lo normal para notar lo raro.)

**Cómo te quitan una cuenta de videojuegos** (una cuenta de juego vale dinero):

| El truco | Qué haces |
|---|---|
| "Te subo de nivel": te piden usuario y contraseña | No la des a nadie, ni a un amigo |
| "Entra y recibe 1000 monedas gratis" | Nadie regala eso; cierra |
| "Tu cuenta fue baneada, apela aquí" | Entra al juego por tu cuenta |
| Programa de "hacks" | Casi siempre es un virus |

**Estafas por mensaje:** "mamá/papá, cambié de número, necesito dinero" (llama al número de siempre) · "te mandé un código por error, ¿me lo pasas?" (con ese código entran a tu cuenta: **un código de verificación es como la llave de tu casa, no se presta**) · "ganaste un premio / préstamo sin trámite" (ignora y bloquea) · "tu paquete o multa está pendiente" (verifica en el sitio oficial).

**Llamadas de extorsión y "secuestro virtual":** te dicen que tienen a un familiar o que alguien está en problemas y exigen dinero ya; a veces usan una **voz hecha con inteligencia artificial**. Qué hacer: **cuelga**, no pagues ni des datos, **comunícate por otro medio** con la persona que dicen tener, guarda número, hora y capturas, y avisa a un adulto. **089** (denuncia anónima) y **911** si hay peligro inmediato. Nadie debe resolverlo solo.

### Parte 4 · Si ya diste clic o diste tus datos
1. **No te escondas:** avisa a un adulto de confianza; entre más pronto, mejor.
2. **Cambia la contraseña** de esa cuenta entrando tú a la app o sitio oficial.
3. **Activa la verificación en dos pasos** y cierra las sesiones abiertas en otros aparatos.
4. Si diste datos de tarjeta, el adulto **llama al banco** al número de la tarjeta.
5. **Guarda pruebas:** captura del mensaje, número o dirección.

*Equivocarse le pasa a cualquiera. Lo peligroso es quedarse callado.*

📸 **Figura 5 · Si ya caíste: 5 pasos** (lista con íconos).

### Parte 5 · Tu huella digital
Es todo lo que dejas al usar internet: fotos, comentarios, búsquedas, ubicaciones, apps. **Se queda**: aunque borres una foto, alguien pudo guardarla o compartirla. Pregunta: *¿qué encontraría alguien si buscara tu nombre hoy?*

| Dato | Ejemplos | ¿Se comparte? |
|---|---|---|
| Básicos | nombre, edad, escuela, teléfono, correo | con cuidado |
| Ubicación | domicilio, colonia, ruta a la escuela | casi nunca |
| Visuales | fotos, videos, selfies (muestran dónde estás y con quién) | pregunta antes |
| Sensibles | contraseñas, datos bancarios o de salud | **nunca** |

*Si no se lo dirías a un desconocido en la calle, no lo publiques.*

**Perfil público o privado:** público lo ve cualquiera (mayor riesgo de engaños y acoso); privado, solo quien aceptas. Un perfil privado ayuda pero no basta: cuida lo que etiquetas y desde dónde publicas.

**Revisa tu privacidad en una app (en casa, no en la escuela):** Configuración → Privacidad o Seguridad → quién ve tus publicaciones e historias → cambia a *solo amigos* o *privado* → revisa permisos (cámara, micrófono, ubicación) y quita los que no necesites.

**Cinco preguntas antes de subir algo:** ¿muestra dónde vivo, estudio o estoy? · ¿sale otra persona y le pedí permiso? · ¿me molestaría que lo vea mi familia, un maestro o una escuela dentro de 5 años? · ¿lo publico por enojo o para burlarme? · ¿lo vería cualquiera o solo quien elijo? **Si dudas en una sola, no lo publiques todavía.**

📸 **Figura 6 · Cinco preguntas antes de publicar** (semáforo de verificación).

### ⚠️ Errores comunes
- Pensar "a mí no me va a pasar" o "no tengo nada importante".
- Fijarse solo en la ortografía (un mensaje bien escrito también puede ser falso).
- Dar clic "para ver qué es" o compartir un código de verificación "para ayudar".

### 📝 Para recordar
- Los ataques buscan a la persona: **miedo, prisa, premio, confianza**.
- Señales A–F; pasa el cursor antes de dar clic; verifica por otro medio.
- Si algo sale mal: avisa, cambia contraseña, activa 2 pasos, guarda pruebas.

### 🤔 Piensa
¿Qué es lo primero que perderías si alguien entrara a tu cuenta más importante?

- **Palabras clave (glosario):** gl-b2-23 Ciberseguridad, gl-b2-24 Hacker, gl-b2-25 Phishing, gl-b2-26 Ransomware, gl-b2-27 Malware, gl-b2-28 Spyware, gl-b2-32 Huella digital.
- **Navegación:** Anterior: `tm2-6` · Siguiente: `tm2-8`.

---

## 🧩 Tema 2 · Contraseñas y cifrado
- **id:** `tm2-8` · **Secuencia 6 · Tema 2 de 3** · **Lectura:** ~13 min · 4 partes

### 💡 Idea clave
Una contraseña es la llave de tu identidad digital. Una buena es **larga** y **tuya**; una mejor tiene un **segundo paso**. Y cuando algo importante viaja o se guarda, se **cifra**.

### Parte 1 · Contraseñas fuertes
**Errores que abren la puerta**

| Error | Por qué es peligroso |
|---|---|
| `123456` o `contraseña` | Están en las primeras listas que prueban los atacantes |
| Tu nombre o fecha de nacimiento | Es fácil de averiguar |
| La misma en todo | Si roban una cuenta, caen todas |
| Dejarla en una nota a la vista | Cualquiera la lee |
| Compartirla con amigos o pareja | Pierdes el control de tu cuenta |

**¿Cómo la adivinan?** Un programa **prueba combinaciones** una tras otra: primero las más comunes y las del diccionario, luego todas. Puede probar miles de millones por segundo; por eso importa el **número de combinaciones**.

**Combinaciones = alfabeto ^ largo.** El *alfabeto* es cuántos símbolos distintos puedes usar; el *largo*, cuántos caracteres. Ejemplo: PIN de 4 dígitos → 10⁴ = **10,000**. En Excel: `=10^4`.

| Tipo | Ejemplo | Cuántos hay |
|---|---|---|
| Minúsculas | a, b, c… | 26 |
| Mayúsculas | A, B, C… | 26 |
| Números | 0 a 9 | 10 |
| Símbolos (con el espacio) | ! @ # $ % | 33 |

Si mezclas tipos, sumas alfabetos (minúsculas + números = 36).

**Cuánto cuesta cada dígito más** (supuesto: 10 mil millones de intentos por segundo, solo números):

| Dígitos | Combinaciones | Tiempo aproximado |
|---|---|---|
| 4 | 10 mil | menos de un instante |
| 8 | 100 millones | una centésima de segundo |
| 12 | 1 billón | unos 100 segundos |
| 16 | 10 mil billones | unos 12 días |

*Cada dígito que añades multiplica por 10 el trabajo del atacante.*

📸 **Figura 7 · Cada dígito más multiplica por 10** (barras de tiempo, escala simple).

**El largo gana a los trucos.** `P@ssw0rd` ya está en las listas. Una **frase larga de varias palabras** es más difícil de adivinar y más fácil de recordar; debe ser **tuya** (no una canción ni un refrán).

**Receta:** 1) una **frase** que solo tú recuerdes · 2) **números** que no sean tu fecha de nacimiento · 3) **símbolos** · 4) mínimo **12 caracteres** · 5) **una distinta para cada cuenta**.

📸 **Figura 8 · Frase + números + símbolos** (cómo se construye una contraseña de ejemplo, en bloques).

**¿Se la doy a mi amigo o a mi pareja?** Compartirla es entregar tu identidad: pueden leer tus mensajes, usar tus fotos o publicar por ti; y si la relación termina, la contraseña sigue en su cabeza. Comparte el archivo o la cuenta de familia, no la contraseña. Si ya la compartiste: **cámbiala hoy**.

**¿Cómo recuerdo tantas?** Una frase base distinta por cuenta · un **gestor de contraseñas** (una app que las guarda; solo recuerdas una) · una libreta guardada en casa, sin cuentas completas y fuera de la vista. **No:** nota del celular sin protección ni mandarlas por mensaje.

> **Regla de la secuencia:** las contraseñas que escribas en las actividades son **de práctica**. Nunca uses una real.

### Parte 2 · Verificación en dos pasos
Además de la contraseña, la cuenta pide **algo más** (código por mensaje o app). Aunque roben tu contraseña, **no pueden entrar** sin ese segundo paso. **Nunca compartas el código.** Caso: Colonial Pipeline (2021) fue atacada con la contraseña de una cuenta **sin** verificación en dos pasos.

**Cómo activarla (en casa, con un adulto):** 1) abre la app o el sitio oficial → **Configuración** · 2) **Seguridad** o *Contraseña y seguridad* · 3) **Verificación en dos pasos** (también *autenticación de dos factores*) · 4) elige **app de autenticación** o **mensaje de texto** · 5) guarda los **códigos de respaldo** en un lugar seguro.

📸 **Figura 9 · Contraseña + código** (dos candados en fila; el atacante pasa el primero y se detiene en el segundo).

### Parte 3 · Protege tu equipo
- **Actualiza:** las actualizaciones tapan fallas conocidas (Equifax y WannaCry entraron por fallas que ya tenían solución).
- **Antivirus / Seguridad de Windows** activo y al día; **bloquea la pantalla** (PIN, patrón o huella; en la computadora **Windows + L**).
- **Lo gratis puede salir caro:** juegos o apps piratas, archivos APK de fuera de las tiendas oficiales y "hacks" casi siempre traen virus. Descarga solo de tiendas y páginas oficiales.
- **Wi-Fi público:** otros conectados pueden intentar espiar lo que no va protegido. Evita cuentas importantes, pagos y contraseñas; usa `https://` y, para lo importante, tus datos móviles.
- **El candado (HTTPS)** cifra el camino entre tu aparato y el sitio, pero **una página de phishing también puede tenerlo**. *HTTPS protege el camino; tú revisas a dónde llegaste.*

### Parte 4 · Cifrado
**Cifrar** = convertir un mensaje en un código que solo entiende quien tiene la **clave**; **descifrar** = volver al original con ella. Lo usas todos los días: mensajes, pagos y páginas con `https://`.
- **Simétrico 🔐:** una caja con candado y **una sola llave** que ambos tienen. Rápido, pero hay que pasar la llave con cuidado.
- **Asimétrico 🗝️:** repartes **candados abiertos** (clave pública); cualquiera cierra una caja para ti, pero **solo tú** tienes la llave (clave privada) que la abre. Se combinan en los mensajes cifrados y en `https`.

📸 **Figura 10 · Simétrico y asimétrico** (llave única contra candado abierto y llave privada).

**Cifrado César:** cada letra se recorre tantos lugares como diga la **clave** (alfabeto de 26 letras, sin Ñ; después de la Z vuelves a la A). **PAZ** con clave 2 → **RCB**. **LUNA** con clave 1 → **MVOB**. Para descifrar, retrocedes: **PDU** con clave 3 → **MAR**. **Solo hay 25 claves**: quien intercepte un mensaje puede probarlas todas en un instante. *Un cifrado débil protege menos de lo que parece; los modernos usan claves con un número enorme de posibilidades.*

📸 **Figura 11 · Tira del alfabeto con clave 3** (arriba el mensaje, abajo el código; ejemplo PDU → MAR).

**Cifrar un Word con contraseña:** 1) abre o crea un documento con una frase inventada · 2) **Archivo → Información → Proteger documento → Cifrar con contraseña** · 3) escribe una contraseña **de práctica** y confírmala · 4) guarda, cierra y ábrelo otra vez. *(La ruta puede cambiar según tu versión de Word.)* **Si olvidas la contraseña de un archivo cifrado, nadie puede abrirlo**: guarda la contraseña en un lugar seguro y una **copia** sin cifrar en otro lugar protegido.

📸 **Figura 12 · Cifrar un documento de Word** (ruta del menú numerada y cuadro de contraseña).

### ⚠️ Errores comunes
- Cambiar letras por números ("P4ssw0rd") creyendo que ya es fuerte.
- Reusar la misma contraseña en todas las cuentas.
- Guardar un archivo cifrado y olvidar la contraseña **sin copia**.

### 📝 Para recordar
- Largo > trucos; una distinta por cuenta; frase tuya.
- Activa la verificación en dos pasos y **nunca compartas el código**.
- Descarga solo de sitios oficiales; HTTPS protege el camino, no garantiza honestidad.

### 🤔 Piensa
¿Qué pasaría si tu tarea más importante estuviera cifrada y olvidaras la clave?

- **Palabras clave:** gl-b2-29 Cifrado, gl-b2-30 Contraseña, gl-b2-31 Verificación en dos pasos (2FA), gl-b2-34 Firewall, gl-b2-35 VPN.
- **Navegación:** Anterior: `tm2-7` · Siguiente: `tm2-9`.

---

## 🧩 Tema 3 · Casos históricos de ciberataques
- **id:** `tm2-9` · **Secuencia 6 · Tema 3 de 3** · **Lectura:** ~14 min · 5 partes

### 💡 Idea clave
Los ataques más famosos casi nunca fueron magia: entraron por **una persona engañada, una actualización sin instalar o una contraseña sin segundo paso**. Aprender de ellos te enseña qué hábito habría cambiado el final.

### Parte 1 · Ciudadanía digital
Ser ciudadano digital es **usar la tecnología con respeto, responsabilidad y cuidado de los demás**. Cada publicación, mensaje o reenvío tiene consecuencias reales y deja huella en tu reputación, tus amistades y tu futuro.

**Antes de comentar o reenviar:** 1) ¿Es **verdad**? (fuente y fecha; ¿lo dicen medios serios?) · 2) ¿Es **necesario**? (reenviar un chisme, foto o meme de un compañero lo hace más grande) · 3) ¿Es **amable**? (si no lo dirías en persona, no lo escribas). La **desinformación** circula rápido porque asusta o da risa. Si algo daña a alguien: **no lo reenvíes, repórtalo y avisa a un adulto.**

**Cómo se defiende una postura:** Postura ("creo que sí/no") → Razón ("porque…") → Efecto en las personas ("esto afecta a… porque…") → Escucha la otra postura y responde con respeto. Ejemplo: *"Creo que no se debe reenviar un chisme, porque la persona no puede borrar lo que ya circuló."*

**Una regla, una razón:** "Siempre/Nunca… porque…". *"Nunca reenvío una foto de otra persona sin su permiso, porque no puedo recogerla una vez enviada."*

### Parte 2 · Cinco historias que enseñan
| Caso | Fecha | Qué pasó | Cómo entraron | Lección |
|---|---|---|---|---|
| **ILOVEYOU** | 4 may 2000 | Gusano por correo con adjunto; al abrirlo se reenviaba a los contactos (Outlook) | Engaño: abrir un adjunto inesperado | No abras adjuntos que no pediste, aunque venga de un contacto |
| **WannaCry** | 12 may 2017 | Virus que cifró archivos y pedía 300 dólares en Bitcoin; más de 200,000 víctimas en al menos 150 países; hospitales del Reino Unido cancelaron citas y cirugías | Falla de Windows (SMB) con corrección publicada el 14 mar 2017 (MS17-010) | **Actualiza**: la protección existía y no se instaló |
| **Equifax** | anunciado en sep 2017 | Brecha en una empresa de historiales de crédito; datos de unos 147 millones de personas; acuerdo de hasta 700 millones de dólares (2019) | Falla conocida (Apache Struts) sin corregir | Actualizar y vigilar importa, también a las empresas grandes |
| **Colonial Pipeline** | 7 may 2021 | Ataque con rescate a un oleoducto en EE. UU.; operación suspendida unos 6 días; rescate de 4.4 millones de dólares | Credenciales de una cuenta VPN **sin verificación en dos pasos** | Contraseñas únicas, cerrar cuentas sin uso, 2 pasos |
| **Twitter** | 15 jul 2020 | 130 cuentas comprometidas, mensajes falsos desde 45 y más de 118,000 dólares en Bitcoin por una estafa | Engañaron a **empleados** (ingeniería social) | Los empleados también son blanco; verificar antes de dar acceso |

📸 **Figura 13 · Línea de tiempo de los cinco casos** (2000–2021, con la causa de cada uno en un ícono: persona, actualización, contraseña).

**Lo que se repite:** 1) **personas engañadas** (ILOVEYOU, Twitter) · 2) **actualizaciones sin instalar** (WannaCry, Equifax) · 3) **contraseñas débiles o sin segundo paso** (Colonial Pipeline). *¿Qué hábito de los que viste habría cambiado el final de cada historia?*

**Cómo contar un caso como noticia:** titular corto · fecha · qué pasó, a quién y cómo (8 a 10 líneas, con tus palabras) · qué información o servicio se afectó · cómo se pudo evitar · un cartel con 3 consejos.

### Parte 3 · Ransomware y copias de seguridad
**Cómo ocurre:** 1) **llega** (correo, adjunto, enlace o falla sin actualizar) → 2) **entra** sin que lo notes → 3) **cifra** tus archivos → 4) **pide rescate** con plazo → 5) **decides**: pagar o recuperar con una copia. *El ransomware no necesita que seas experto: necesita que no tengas copias.*

**Por qué no se paga:** pagar **no garantiza** recuperar los archivos, te marca como alguien que paga y puede volver a ser atacada, y financia más ataques. Lo que sí ayuda: **copias de seguridad** y avisar a un adulto o a la escuela.

**La regla 3-2-1:** **3** copias de lo importante (original + dos) · en **2** lugares distintos (computadora y USB) · **1** copia fuera de casa o de la escuela. Una copia sirve si está **actualizada**. *¿Cuántas copias tienes hoy de tu tarea más importante?*

📸 **Figura 14 · El secuestro de archivos en 5 pasos** y **Figura 15 · La regla 3-2-1** (tres copias, dos lugares, una fuera).

### Parte 4 · Pedir ayuda
**"Ya me pasó": 5 pasos:** 1) **Detente:** no respondas ni pagues · 2) **Protege:** cambia contraseñas y cierra sesiones · 3) **Guarda pruebas** (capturas, números, fechas, enlaces) · 4) **Reporta** a la plataforma y a las autoridades · 5) **Pide ayuda** a un adulto de confianza o a la escuela. *Entre más pronto actúes, más puedes recuperar.*

| Número | Para qué sirve |
|---|---|
| **911** | Emergencias y peligro inmediato |
| **088** (Guardia Nacional) | Orientación y canalización de reportes (no sustituye al 911) |
| **089** | Denuncia anónima de posibles delitos (por ejemplo, extorsión) |
| **800 911 2000** (Línea de la Vida) | Orientación y apoyo emocional, gratuito, 24 horas |

🔶 *En Jalisco: Fiscalía del Estado, tel. 33 3837 6000.* (Confirmar.)

**En tu escuela:** el **prefecto o prefecta** es la primera persona a la que puedes acudir; si es algo más serio lo canaliza a **Coordinación o USAER**, y si es muy delicado se atiende en **Dirección**. También puedes hablar con tu docente o un adulto de confianza. *Pedir ayuda es una decisión valiente.*

📸 **Figura 16 · ¿A quién le aviso?** (tarjetas: adulto de confianza, prefecto, 911, 088, 089, Línea de la Vida).

### Parte 5 · Tu proyecto: Mi Manual de Supervivencia Digital
Un **tríptico en Word** (una hoja carta horizontal, 6 paneles) que llenas con lo que descubriste y se imprime. Enfoques: **Manual del novato**, **del experto** o **familiar** (para enseñar a papás y hermanos pequeños).

| # | Panel | Mínimo |
|---|---|---|
| 1 | Portada | Título, tu nombre, enfoque, ilustración |
| 2 | Amenazas que debo conocer | 5 o más, con ejemplo real |
| 3 | Mis sistemas revisados | 3: vulnerabilidad, prevención e impacto |
| 4 | Contraseñas y cifrado | 3 de ejemplo, cómo cifrar un archivo y tu sistema |
| 5 | Casos que enseñan | 2: causa, consecuencia y lección |
| 6 | Reglas de ciudadanía digital | 4 o más, cada una con su argumento |

📸 **Figura 17 · Los 6 paneles del tríptico** (maqueta de una hoja con sus dos caras).

**Revisión del equipo (Sesión 1)** — busca en tu computadora: ¿Seguridad de Windows activa? (*Inicio → Configuración → Actualización y seguridad*) · ¿actualizaciones pendientes? (*Windows Update*) · ¿qué apps usan **cámara, micrófono y ubicación**? (*Configuración → Privacidad*; ¿lo necesita para funcionar? un juego de cartas no necesita tu micrófono) · **Inspeccionar documento** (*Word → Archivo → Información → Comprobar si hay problemas*): un archivo puede guardar tu nombre de autor, fechas y comentarios · una **foto** guarda fecha, hora, modelo y a veces **ubicación**, así que desactiva la ubicación de la cámara. Si no encuentras una ruta, anótalo: **también es un hallazgo**.
**Si pierdes tu celular:** avisa a un adulto · bloquea o localiza el aparato desde otro · cambia contraseñas importantes · reporta la línea para bloquear la SIM · avisa a tus contactos. *Se prepara antes: activa hoy el bloqueo y la localización.*
**Vulnerabilidad, prevención, impacto:** ¿por dónde podría fallar? ¿qué hago para evitarlo? ¿qué pierdo si falla? Ejemplo: tableta familiar sin bloqueo → cualquiera la abre → activar PIN → verían mensajes, fotos y cuentas.

📸 **Figura 18 · Revisión del equipo: dónde mirar** (Configuración con las 4 rutas numeradas).

**Las 4 sesiones:** 1) revisión del equipo (código 1) · 2) secuestro simulado y copias, en parejas, con un archivo de práctica (código 2) · 3) casos y ética (código 3) · 4) armado e impresión (código 4). Entrega: manual impreso + archivo en el formulario; presentación de 1 minuto.
**Se califica con 6 criterios de 4 puntos** (sistemas, contraseñas y cifrado, amenazas, casos, ética y ciudadanía, presentación): calificación = puntos ÷ 24 × 10. *Un manual copiado no se califica; nada de contraseñas ni datos reales de nadie.*

**Las 10 medidas que sí puedes tomar:** contraseñas fuertes y únicas · verificación en dos pasos · actualizar · no abrir enlaces ni adjuntos sospechosos · copias de seguridad · antivirus al día · no usar Wi-Fi público para el banco · revisar permisos de apps · desconfiar de lo "demasiado bueno" · aprender y compartir con la familia.

**Para el futuro:** la seguridad digital es un hábito, no una tarea de un día; y saber protegerte te permite cuidar también a tu familia.

### ⚠️ Errores comunes
- Reenviar algo sin comprobarlo "por si acaso".
- Pagar un rescate creyendo que así recuperas todo.
- Copiar el manual de un compañero o escribir datos de otras personas en él.

### 📝 Para recordar
- Casos reales: persona engañada, actualización sin instalar, contraseña sin 2 pasos.
- Regla 3-2-1 y **no se paga**.
- Si te pasa algo: detente, protege, guarda pruebas, reporta y pide ayuda.

### 🤔 Piensa
¿Qué hábito tuyo cambiarías hoy después de ver los cinco casos?

- **Palabras clave:** gl-b2-26 Ransomware, gl-b2-33 Backup / Copia de seguridad, gl-b2-31 2FA, gl-b2-25 Phishing, gl-b2-27 Malware.
- **Navegación:** Anterior: `tm2-8` · Siguiente: Tema 1 de la Secuencia 7.

---

## 🖼️ Figuras propuestas (S6 · plan visual)

Mismo estilo que S4 y S5: SVG que toman la paleta del tema (claro/oscuro), texto en español, legibles en celular, con descripción para lectores de pantalla y **sin imágenes de personas reales ni mensajes reales** (todos los ejemplos son inventados).

| # | Figura | Tema |
|---|---|---|
| 1 | Los tres pilares (confidencialidad, integridad, disponibilidad) | 1 |
| 2 | Mensaje falso anotado con las señales A–F | 1 |
| 3 | Pasa el cursor: dirección visible contra dirección real | 1 |
| 4 | Cuatro caminos, un mismo engaño | 1 |
| 5 | Si ya caíste: 5 pasos | 1 |
| 6 | Cinco preguntas antes de publicar | 1 |
| 7 | Cada dígito más multiplica por 10 (tiempos) | 2 |
| 8 | Frase + números + símbolos | 2 |
| 9 | Contraseña + código (dos pasos) | 2 |
| 10 | Cifrado simétrico y asimétrico | 2 |
| 11 | Tira del alfabeto: cifrado César | 2 |
| 12 | Cifrar un Word (ruta numerada) | 2 |
| 13 | Línea de tiempo de los cinco casos | 3 |
| 14 | Secuestro de archivos en 5 pasos | 3 |
| 15 | La regla 3-2-1 | 3 |
| 16 | ¿A quién le aviso? | 3 |
| 17 | Los 6 paneles del tríptico | 3 |
| 18 | Revisión del equipo: dónde mirar (Configuración de Windows) | 3 |
| P1–P3 | Portadas de los tres temas | 1, 2, 3 |

**Total:** 18 figuras + 3 portadas = 21 SVG. Las figuras 12 y 18 muestran rutas de menús de Word y Windows: las tomé de tus guiones y **confírmalas contra tu equipo del taller** (la ruta cambia entre versiones).
