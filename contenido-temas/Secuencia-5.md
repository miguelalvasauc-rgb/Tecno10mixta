# 🧮 Secuencia 5 · Hojas de Cálculo — Temas escritos

**Estado:** borrador 1 para revisión de Hiram (13-dic-2026). Nada de esto está en el sitio todavía.
**Fuente:** los 6 guiones Gamma de `presentaciones-por-tema/Secuencia-5/` + temario del sitio (`tm2-4`, `tm2-5`, `tm2-6`) + glosario (`gl-b2-12` a `gl-b2-22` y `gl-b2-36` a `gl-b2-41`). Aquí el tema escrito es el **repaso para estudiar en casa**: lo mismo que se ve en el taller, pero con cada paso explicado y con figuras de la pantalla de Excel.
**Enfoque visual (tu pedido):** cada procedimiento lleva una **figura numerada** que muestra la pantalla de Excel con flechas y números en cada botón, y debajo los pasos con el mismo número. Así el alumno ve **dónde** hacer clic, no solo lee "ve a Inicio".
**Presentaciones (Gamma):** por tema, 6 en total (S5-1 a S5-6). Links pendientes de ti.

> ⚠️ **Para decidir (🔶):**
> 1) **3 páginas o 6.** El sitio tiene 3 temas en S5 (`tm2-4`, `tm2-5`, `tm2-6`), pero tus Gamma son 6. Propongo **mantener 3 páginas** (no cambiar el temario ni los ids) y que cada una tenga **"Partes" con su índice** (ver abajo). Si prefieres 6 páginas, cambian los ids de S6 en adelante.
> 2) **Figuras:** ¿dibujo yo la pantalla de Excel (recomendado) o prefieres tus capturas reales? (detalle al final).
> 3) **Dato de JPMorgan:** lo dejé como "se informó que" y sin cifras. Si no quieres citar un caso real, lo quito.
> 4) **Tarea 5.3 "Mi tienda imaginaria"** no tiene `temaId` hoy; propongo colgarla de Tema 3 (gráficas) o de Tema 2 (SI y total). Ver mapa.

---

## 🗺️ Mapa: 6 presentaciones → 3 páginas

| Página (id) | Partes | Presentaciones | Trabajos relacionados (por temaId) |
|---|---|---|---|
| **Tema 1 · Primeros pasos en Excel** (`tm2-4`) | 1. Qué es y para qué sirve · 2. La cuadrícula · 3. La pantalla · 4. Escribir y dar formato | S5-1 + S5-2 | Tarea 5.2 "Mi horario" (t-s5-2), Actividad 5.1 (a-s5-1) |
| **Tema 2 · Fórmulas y funciones** (`tm2-5`) | 1. Fórmulas con = · 2. Funciones (SUMA…CONTAR.SI) · 3. La función SI · 4. Referencias con $ y porcentajes · 5. Errores | S5-3 + S5-5 (parte $ y errores) | Tarea 5.1 "Presupuesto mensual" (t-s5-1), Tarea 5.3 (t-s5-3), Actividad 5.2 (a-s5-2) |
| **Tema 3 · Gráficos e infografías** (`tm2-6`) | 1. Ordenar y formato condicional · 2. Gráficas · 3. Infografía · 4. Decidir con criterios y pesos | S5-4 + S5-5 (infografía) + S5-6 | Actividad 5.3 (a-s5-3), Proyecto "Mi hoja para decidir" (p-s5) |

> Nota: los `temaId` que ya existen en el código son: t-s5-1→tm2-5, t-s5-2→tm2-4, t-s5-3→tm2-5, a-s5-1→tm2-4, a-s5-2→tm2-5, a-s5-3→tm2-6, p-s5→tm2-6. Los nombres de las tareas los puse según tus guiones; confirma en la vista previa.

---

## 🧩 Tema 1 · Primeros pasos en Excel
- **id:** `tm2-4` · **Secuencia 5 · Tema 1 de 3** · **Lectura:** ~10 min · 4 partes

### 💡 Idea clave
Una hoja de cálculo es una libreta gigante con cuadritos donde cada cuadrito puede tener un número, un texto o una fórmula. Si aprendes a moverte por ella y a escribir bien tus datos, todo lo demás (fórmulas, gráficas, decisiones) se vuelve fácil.

### Parte 1 · ¿Qué es y para qué sirve?
Una **hoja de cálculo** organiza datos en filas y columnas y hace los cálculos por ti. Tres programas que la tienen: **Excel** (el del taller), **Google Sheets** (en línea) y **LibreOffice Calc** (gratis).

| Área | Uso | Ejemplo |
|---|---|---|
| Escuela | Calificaciones | Promedio por alumno |
| Negocios | Presupuestos | Ingresos contra gastos |
| Deportes | Estadísticas | Goles por jugador |
| Salud | Registros | Citas y signos vitales |
| Ciencia | Experimentos | Resultados y gráficas |
| Gobierno | Censos | Población por municipio |

**¿Papel o Excel?** En papel tachas y usas calculadora para cada cuenta; si cambia un dato, rehaces todo. En Excel cambias el dato y **todo se actualiza solo**. Ventaja del papel: entiendes mejor la cuenta. Por eso **primero piensa la cuenta; después deja que Excel la haga**.

**Ejemplo de tu vida:** ¿cuánto gastas al mes en antojos? Sin datos tienes una *opinión* ("creo que poco"). Con una hoja tienes *evidencia*.

**Historia breve:** 1979 VisiCalc (primera hoja para computadoras personales) → 1983 Lotus 1-2-3 → 1985 Excel. Una hoja de Excel tiene 1,048,576 filas y 16,384 columnas (más de 17 mil millones de celdas).

### Parte 2 · La cuadrícula mágica
Piensa en **Battleship**: B5 es una coordenada. Aquí también.
- **Columnas:** letras (A, B, C…). **Filas:** números (1, 2, 3…). **Celda:** el cruce; **B5** = columna B, fila 5.
- **Rango:** grupo de celdas juntas. **A1:C3** = de A1 a C3 (9 celdas).
- **Hoja:** cada pestaña de abajo. **Libro:** el archivo completo (.xlsx) con varias hojas.

📸 **Figura 1 · La cuadrícula con coordenadas** (celda B5 resaltada, rango A1:C3 sombreado, columnas con letras y filas con números).

### Parte 3 · La pantalla de Excel (¿dónde está cada cosa?)
📸 **Figura 2 · Pantalla de Excel numerada** (la misma de tu *Guía de bolsillo*, hoja 1):
1. **Cuadro de nombres:** dice en qué celda estás.
2. **Barra de fórmulas:** muestra lo que contiene la celda elegida.
3. **Cinta de opciones:** botones por pestañas (Inicio, Insertar, Datos…).
4. **Pestañas de hojas:** abajo; cada una es una hoja.
5. **Controlador de relleno:** el cuadrito en la esquina inferior derecha de la celda; sirve para copiar.

**Cómo moverte rápido**

| Tecla | Qué hace |
|---|---|
| Flechas | Una celda |
| **Enter** | Confirma y baja |
| **Tab** | Confirma y va a la derecha |
| **Ctrl + Inicio** | Regresa a A1 |
| **Ctrl + Z** | Deshace lo último |
| **Ctrl + G** | Guarda (Excel en español) |

Si te pierdes, mira el Cuadro de nombres.

**Cómo seleccionar** (casi todo empieza por seleccionar: primero eliges, luego aplicas):

| Quieres | Haz |
|---|---|
| Una celda | Clic |
| Un rango | Clic en la primera y arrastra a la última |
| Toda una columna o fila | Clic en la letra o el número |
| Zonas separadas | Selecciona la primera, mantén **Ctrl** y elige las demás |

📸 **Figura 3 · Cuatro formas de seleccionar** (cuatro mini-hojas, una por forma).

### Parte 4 · Escribir y dar formato
**Qué puedes escribir en una celda**

| Tipo | Ejemplo | Se acomoda |
|---|---|---|
| Texto | Pizza, Aprobado | Izquierda |
| Número | 85, 3.5, 10 | Derecha |
| Fecha | 15/03/2011 | Derecha |

La fecha va **día/mes/año**. Si queda a la izquierda, Excel la tomó como texto. "doce" es texto; **12** es número.

**Escribir, corregir y borrar:** escribe y pulsa **Enter** · corrige con **doble clic o F2** (cambias solo una parte) · **Supr** borra el contenido pero deja el formato · **Esc** cancela si te equivocaste antes de Enter.

**Formato (pestaña Inicio)** — 📸 **Figura 4 · Cinta Inicio con los botones numerados:**
1. **Negrita (N)** y **tamaño de letra** → grupo Fuente.
2. **Color de relleno** (cubo de pintura) → pinta el fondo.
3. **Bordes** → líneas alrededor de la celda o rango.
4. **Combinar y centrar** → para títulos (A1:E1). Combina solo títulos, **no** los datos de una tabla.
5. **Ancho de columna:** doble clic en la línea entre dos letras. Si ves `#####`, está muy angosta.
6. **Número:** Moneda ($), Porcentaje (%), Aumentar decimales.

| Antes | Botón | Después |
|---|---|---|
| 150.5 | Moneda | $150.50 |
| 0.15 | Porcentaje | 15% |
| 8.5 | Aumentar decimales | 8.50 |

*El formato cambia cómo se ve el número, no el número.*

**Buena práctica: un dato por celda.** ❌ "Ana 14 años" en una celda. ✅ **Ana** | **14** | **Matemáticas** en tres. Así Excel puede ordenar, sumar y graficar.

**Guardar y crear hojas:** Archivo → Guardar como → nombre `5.1_Grupo_Lista_Apellido` (ej. `5.1_3C_12_Lopez`). Hoja nueva: botón **+** junto a las pestañas (no borra la anterior). Cambiar nombre: clic derecho en la pestaña → Cambiar nombre.

📸 **Figura 5 · Guardar con nombre y hoja nueva** (diálogo simplificado + pestañas con el +).

**Tu archivo de trabajo (cómo se organiza):** un .xlsx por trabajo · hoja **Identidad** con nombre, grupo y número de lista · columnas de **Control automático** (✔ o "Revisa") · puntos de control con código del día · mini reto sin la guía · **Guía de bolsillo** (descárgala del sitio).
**Cómo se califica:** Actividades 7 pts archivo + 1 pts de control + 2 pts mini reto = 10; Tareas 10 pts con control automático; Proyecto rúbrica de 10 pts.

### ⚠️ Errores comunes
- Escribir "12 años" en la celda: Excel lo toma como texto y no suma.
- Combinar celdas de una tabla de datos: después no se puede ordenar.
- Ordenar solo una columna (se desacomodan los nombres): ver Tema 3.

### 📝 Para recordar
- Celda = columna + fila (B5). Rango = A1:C3.
- Primero selecciona, después aplica.
- Un dato por celda. El formato no cambia el valor.

### 🤔 Piensa
¿Qué tres cosas de tu vida llevarías en una hoja para decidir mejor (gastos, calificaciones, horas de juego)?

- **Palabras clave (glosario):** gl-b2-12 Hoja de cálculo, gl-b2-13 Celda, gl-b2-14 Fila, gl-b2-15 Columna, gl-b2-16 Rango.
- **Navegación:** Anterior: Tema 3 de S4 (`tm2-3`) · Siguiente: `tm2-5`.

---

## 🧩 Tema 2 · Fórmulas y funciones
- **id:** `tm2-5` · **Secuencia 5 · Tema 2 de 3** · **Lectura:** ~12 min · 5 partes

### 💡 Idea clave
Una fórmula le dice a Excel qué cuenta hacer **con los datos de tus celdas**. Si cambias un dato, el resultado se actualiza solo. Las funciones son fórmulas ya hechas (SUMA, PROMEDIO, SI) para no sumar a mano.

### Parte 1 · Fórmulas: siempre empiezan con =
| Operación | Símbolo | Ejemplo | Resultado |
|---|---|---|---|
| Suma | + | `=5+3` | 8 |
| Resta | − | `=10-4` | 6 |
| Multiplicación | * | `=6*7` | 42 |
| División | / | `=20/4` | 5 |
| Potencia | ^ | `=2^3` | 8 |

Sin el **=**, Excel escribe tu cuenta como texto y no calcula.

**Cuentas de todos los días:** 3 tortas de $35 `=3*35` → 105 · te sobra de $200 si gastas $145 `=200-145` → 55 · dividir $360 entre 4 `=360/4` → 90 · propina 10% de $250 `=250*10%` → 25.

**Con celdas (lo que no hace una calculadora):** en B2 el precio ($5), en C2 la cantidad (8); en D2 escribe `=B2*C2` → **$40**. Cambia B2 o C2 y D2 se actualiza solo.

📸 **Figura 6 · Fórmula con celdas** (D2 con `=B2*C2` y flechas desde B2 y C2).

**Copiar una fórmula:** 1) escribe la fórmula en D2; 2) selecciona D2 y pon el cursor en el cuadrito de la esquina; 3) arrastra hacia abajo. Excel ajusta: D3 queda `=B3*C3`.

📸 **Figura 7 · Controlador de relleno** (cuadrito, flecha de arrastre y resultado).

**Los paréntesis mandan:** `=8+6/2` → 11 · `=(8+6)/2` → 7. Orden: paréntesis → potencias → × y ÷ → + y −. Promedio de dos calificaciones: `=(B2+C2)/2`.

### Parte 2 · Funciones esenciales
Rango **B2:B6** = de B2 a B6 (puedes seleccionarlo con el ratón al escribir). Ejemplo con calificaciones 8, 6, 10, 7, 9:

| Función | Qué hace | Ejemplo | Resultado |
|---|---|---|---|
| SUMA | Total | `=SUMA(B2:B6)` | 40 |
| PROMEDIO | Promedio real | `=PROMEDIO(B2:B6)` | 8 |
| MAX | El más alto | `=MAX(B2:B6)` | 10 |
| MIN | El más bajo | `=MIN(B2:B6)` | 6 |
| CONTAR | Celdas con **números** | `=CONTAR(B2:B10)` | 7 |
| CONTARA | Celdas con **cualquier dato** | `=CONTARA(A2:A10)` | 9 |
| CONTAR.SI | Cuántas veces aparece algo | `=CONTAR.SI(B2:B11;"F")` | las faltas |

CONTARA − CONTAR te dice **cuántos datos faltan** (9 − 7 = 2 sin entregar). En CONTAR.SI el texto va **entre comillas**: `=CONTAR.SI(B7:F13;"Inglés")` cuenta tus horas de Inglés en el horario.

📸 **Figura 8 · Insertar una función paso a paso** (pestaña Fórmulas o escribir `=SU…` y elegir; seleccionar el rango con el ratón; Enter).

**Tu Excel:** usa el nombre que muestre (en el taller, español). Entre valores va `;` o `,` según tu Excel; si una da error, prueba la otra.

| Español | Inglés |
|---|---|
| SUMA | SUM |
| PROMEDIO | AVERAGE |
| CONTAR.SI | COUNTIF |
| SI | IF |
| SUMAPRODUCTO | SUMPRODUCT |

### Parte 3 · La función SI: tu asistente automático
Estructura: `=SI(condición; "si es verdad"; "si es mentira")`.
- Calificaciones: `=SI(B2>=6;"Aprobado";"Extraordinario")`.
- Presupuesto: `=SI(C5>D5;"Excedido";"En presupuesto")`.

| Símbolo | Significa | Ejemplo |
|---|---|---|
| > | mayor que | `=SI(B2>8;"Alto";"Normal")` |
| < | menor que | `=SI(B2<6;"Reprueba";"Pasa")` |
| = | igual a | `=SI(B2=10;"Excelente";"Bien")` |
| >= | mayor o igual | `=SI(B2>=6;"Aprobado";"Extra")` |
| <= | menor o igual | `=SI(B2<=5;"Pocos";"Muchos")` |

El texto que Excel escribe como respuesta va **entre comillas**.

**Ejemplo: presupuesto para una kermés** (`=SUMA()` saca totales, `=SI()` el estado):

| Concepto | Presupuesto | Gasto real | Estado |
|---|---|---|---|
| Decoración | $200 | $180 | ✅ En presupuesto |
| Comida | $500 | $620 | ⚠️ Excedido |
| Música | $150 | $150 | ✅ En presupuesto |
| **TOTAL** | **$850** | **$950** | ⚠️ Excedido |

📸 **Figura 9 · La función SI como diagrama de decisión** (condición → verdadero / falso) junto a la hoja de la kermés.

**Para quien quiera más — SI con tres resultados:** `=SI(B2=10;"Excelente";SI(B2>=6;"Aprobado";"Extraordinario"))`. Cuenta los paréntesis: cada SI que abres se cierra al final.

### Parte 4 · Referencias con $ y porcentajes
- **Relativa (A1):** al copiar la fórmula, se ajusta sola. `=B2+C2` en D2 → `=B3+C3` en D3.
- **Absoluta ($A$1):** el **$** la fija. Si el IVA está en B1, `=$B$1*C2` siempre apunta a B1. Truco: **F4** cambia entre relativa y absoluta.

**Porcentaje = parte ÷ total.** Película favorita del grupo: Terror 10, Comedia 14, Acción 6; total en B5 = 30. En C2: `=B2/$B$5` y copia hacia abajo → 33%, 47%, 20%. Sin el $, al copiar buscaría un total que no existe. Dale formato **%** (Inicio → %).

📸 **Figura 10 · Relativa contra absoluta** (dos hojas lado a lado: una copia que se mueve, otra con $ que se queda fija; el error `#¡DIV/0!` en la mala).

### Parte 5 · Errores: ¿qué significa?
| Lo que ves | Qué pasó | Cómo se arregla |
|---|---|---|
| `#####` | Columna muy angosta | Doble clic al borde |
| `#¡DIV/0!` | Divides entre cero o celda vacía | Revisa el total |
| `#¿NOMBRE?` | Función mal escrita o texto sin comillas | Revisa nombre y comillas |
| `#¡VALOR!` | Hay texto en una operación | Deja solo números |
| Se ve la fórmula escrita | Falta el = | Escribe = al inicio |
| Número a la izquierda | Excel lo tomó como texto | Sin letras ni espacios |

**Revisa tu hoja en 1 minuto:** ☐ todas las fórmulas empiezan con = · ☐ los totales copiados llevan $ · ☐ no hay `#####` ni errores con # · ☐ precios en Moneda, porcentajes en % · ☐ el Control automático dice ✔ · ☐ guardaste con el nombre pedido.

### ⚠️ Errores comunes
- Olvidar las comillas en CONTAR.SI o en el texto del SI.
- Copiar una fórmula sin $ cuando el total debe quedarse fijo.
- Escribir `;` en un Excel que pide `,` (o al revés).

### 📝 Para recordar
- Toda fórmula empieza con =.
- Función = fórmula ya hecha: nombre + rango entre paréntesis.
- SI decide; $ fija; el Control automático te avisa.

### 🤔 Piensa
Si Excel calcula todo, ¿por qué importa entender **cómo** lo calcula?

- **Palabras clave:** gl-b2-17 Fórmula, gl-b2-18 Función, gl-b2-19 Promedio, gl-b2-20 Porcentaje, gl-b2-36 Referencia fija ($), gl-b2-37 CONTAR.SI, gl-b2-41 Errores comunes.
- **Navegación:** Anterior: `tm2-4` · Siguiente: `tm2-6`.

---

## 🧩 Tema 3 · Gráficos e infografías
- **id:** `tm2-6` · **Secuencia 5 · Tema 3 de 3** · **Lectura:** ~12 min · 4 partes

### 💡 Idea clave
Los números solos cuestan trabajo. Ordenarlos, pintarlos con reglas, graficarlos y explicarlos en una infografía permite que cualquiera los entienda de un vistazo, y con eso puedes **tomar una decisión con tus propios datos**.

### Parte 1 · Ordenar y formato condicional
**Ordenar de mayor a menor:** 1) selecciona **toda la tabla**, con encabezados; 2) **Datos → Ordenar**; 3) elige la columna ("Puntos") y **de mayor a menor**. ❌ Si ordenas solo una columna, cada nombre pierde sus puntos. Si te equivocas, **Ctrl + Z**.

**Formato condicional (el semáforo de tus datos):** 🔴 alerta (calificación menor a 6, gasto mayor al presupuesto) · 🟡 precaución (80% del presupuesto) · 🟢 éxito (aprobado).
Paso a paso: 1) selecciona **solo** las celdas a pintar (B2:B30); 2) **Inicio → Formato condicional → Resaltar reglas de celdas**; 3) **Es menor que…** (números) o **Texto que contiene…** (palabras); 4) escribe el valor y elige el color; 5) Aceptar. Si cambias el dato, el color cambia solo.

📸 **Figura 11 · Ruta del formato condicional** (menú numerado) y **Figura 12 · Ordenar con y sin toda la tabla seleccionada** (bien/mal).

### Parte 2 · Gráficas
**¿Qué gráfica uso?** Pregúntate: ¿quiero **comparar**, ver **partes de un total**, ver un **cambio en el tiempo** o una **relación**?

| Gráfica | Para | Ejemplo |
|---|---|---|
| Barras / columnas | Comparar categorías | Gasto en transporte, comida y diversión |
| Líneas | Tendencias en el tiempo | Tu promedio mes a mes |
| Circular | Partes de un todo | % de tu dinero semanal por categoría |
| Dispersión | Relación entre dos datos | Horas de estudio contra calificación |
| Área | Lo que se acumula | Ahorro semana a semana |

📸 **Figura 13 · Guía "¿qué gráfica uso?" para Excel** (reutilizo el estilo de la figura de S4 `t3-guia-graficas`).

**Insertarla:** 1) selecciona **nombres y valores** con encabezado (si están separados: primera columna, **Ctrl** y la segunda); ❌ **no** incluyas la fila Total; 2) **Insertar → Gráfico de columnas** (o Circular); 3) clic en el título y escribe el tuyo; 4) botón **+** junto a la gráfica → **Etiquetas de datos**; 5) para moverla: clic derecho → **Mover gráfico** → elige la hoja.

📸 **Figura 14 · Insertar una gráfica en 5 pasos** (selección sin la fila Total, menú Insertar, gráfica con título y etiquetas).

**Leer una gráfica (ejemplo cafetería):** Lun $500 · Mar $900 · Mié $300 · Jue $700 · Vie $600 · Total $3,000. Día más alto: martes (30%). Más bajo: miércoles (10%). **¿Por qué?** ¿Examen o educación física? **Decisión posible:** más personal el martes. Leer una gráfica es contestar tres preguntas: ¿qué es lo más alto?, ¿qué es lo más bajo? y ¿por qué?

### Parte 3 · De la hoja a la infografía
Con una hoja bien organizada ya tienes todo para una infografía: 1) **datos limpios** · 2) **gráfica base** adecuada · 3) **colores** con sentido · 4) **presentar** y revisar que se entienda.

**Cómo se estructura:** título llamativo · 2 o 3 datos clave (números grandes) · gráficas con título · conclusión y recomendación · tu nombre al pie. Pocas palabras, buen color, todo ordenado.

**Reglas:** define tu mensaje ("La cafetería necesita más personal los martes") · elige 3 a 5 datos clave · una gráfica por idea · colores con sentido (uno para lo positivo, otro para alertas) · cierra con contexto y recomendación.

**¿Cómo escribo la conclusión?** Dos frases: *lo que dicen los datos* ("La mayoría usa… (X%)") + *lo que recomiendo* ("Por eso conviene…"). Ejemplo: *"El 47% del grupo prefiere comedia. Conviene elegir una comedia para el cine-club."* Evita frases sueltas, copiar al compañero y no mencionar un dato.

📸 **Figura 15 · Infografía armada desde Excel** (reutilizo `t3-infografia` de S4, adaptada: hoja → gráficas → infografía).

### Parte 4 · Decidir con criterios y pesos (Proyecto "Mi hoja para decidir")
**SUMAPRODUCTO:** multiplica y suma en un paso. Tareas 8 (peso 2), Examen 6 (peso 3), Proyecto 9 (peso 1): `=SUMAPRODUCTO(B2:B4;C2:C4)` → 8×2 + 6×3 + 9×1 = **43**. Sirve para sumar cosas que no valen lo mismo.

**Marcar la mejor opción:** `=SI(B2=MAX($B$2:$B$5);"✔ Récord";"")`. El $ deja fijo el rango donde busca el máximo.

**Criterio y peso:** *criterio* = lo que te importa (precio, calidad…); *peso (1 a 3)* = qué tanto importa; *puntaje (1 a 5)* = qué tan bien cumple cada opción. Puntaje total = Σ (peso × puntaje).

**Ejemplo: ¿qué bicicleta compro?**

| Criterio | Peso | Bici A | Bici B |
|---|---|---|---|
| Precio | 3 | 4 | 2 |
| Comodidad | 2 | 3 | 5 |
| Peso ligero | 1 | 2 | 4 |
| **Total** | | **20** | **20** |

A: 3×4 + 2×3 + 1×2 = 20 · B: 3×2 + 2×5 + 1×4 = 20 → **¡empate!** Cambia un peso y verás cómo cambia el ganador.

📸 **Figura 16 · La tabla de criterios y pesos en Excel** con la fórmula `=SUMAPRODUCTO` señalada, y **Figura 17 · Gráfica del puntaje por opción**.

**Las 4 sesiones del proyecto:** 1) pregunta, 3 opciones, 5 criterios y pesos · 2) calificar de 1 a 5, precios y presupuesto · 3) SUMAPRODUCTO, SI con MAX, SI de presupuesto, formato condicional · 4) gráfica, decisión final y presentación de 1 minuto. Un buen criterio es el que **cambia de una opción a otra**.
**Fórmulas del proyecto:** puntaje total `=SUMAPRODUCTO($B$8:$B$12;C8:C12)` · mejor `=SI(C13=MAX($C$13:$E$13);"✔ Mejor";"")` · presupuesto `=SI(C16<=$B$17;"Alcanza";"No alcanza")` · verde para "✔ Mejor", rojo para "No alcanza".
**Presenta en 1 minuto:** la pregunta · las opciones y lo que más pesó · el resultado · por qué decidiste eso. Tu decisión puede ser distinta a la de más puntos si la explicas con tus datos (por ejemplo, por el presupuesto).
**Se califica sobre 10:** pregunta, opciones y criterios claros 1 · datos completos y razonables 2 · fórmulas correctas 3 · formato y gráfica legibles 2 · decisión explicada 1 · puntos de control y mini reto 1.

**Para el futuro:** muchos trabajos en finanzas, salud, educación, ingeniería y tecnología piden leer datos y usar hojas de cálculo. 🔶 *Un error de hoja de cálculo puede salir caro: en el informe interno de JPMorgan sobre la pérdida de 2012 se señaló que una hoja calculaba mal un promedio.* (Revisa tus fórmulas: para eso están el control automático y los puntos de control.)

### ⚠️ Errores comunes
- Incluir la fila **Total** en la gráfica (barra gigante).
- Una gráfica del tipo incorrecto (circular con 12 partes) que confunde.
- Usar solo la opción con más puntos sin mirar el presupuesto.

### 📝 Para recordar
- Ordena **toda la tabla**, nunca una sola columna.
- Elige la gráfica según la pregunta: comparar, partes, tiempo o relación.
- Una infografía: mensaje claro, 3 a 5 datos y una recomendación.

### 🤔 Piensa
¿Por qué una gráfica convence más que una tabla con los mismos números? ¿Y cuándo una gráfica puede engañar?

- **Palabras clave:** gl-b2-21 Gráfica, gl-b2-22 Infografía, gl-b2-38 SUMAPRODUCTO, gl-b2-39 Formato condicional, gl-b2-40 Criterio y peso.
- **Navegación:** Anterior: `tm2-5` · Siguiente: Tema 1 de S6 (`tm2-7`).

---

## 🖼️ Figuras propuestas (S5 · plan visual)

**Idea:** en lugar de capturas reales de Excel (que cambian por versión, idioma y tamaño, y no se adaptan a tema claro/oscuro), dibujo **pantallas de Excel simplificadas en SVG**: cuadrícula, cinta con solo los botones que se usan, números rojos/amarillos sobre cada botón y flechas. Texto en español, legible en celular, con descripción para lector de pantalla, igual que las de S4. Se ven más claras que una captura porque solo muestran lo que importa.

| # | Figura | Tema |
|---|---|---|
| 1 | La cuadrícula con coordenadas (B5, rango A1:C3) | 1 |
| 2 | Pantalla de Excel numerada (5 partes) | 1 |
| 3 | Cuatro formas de seleccionar | 1 |
| 4 | Cinta Inicio con botones numerados | 1 |
| 5 | Guardar con nombre y hoja nueva | 1 |
| 6 | Fórmula con celdas (`=B2*C2`) | 2 |
| 7 | Controlador de relleno | 2 |
| 8 | Insertar una función paso a paso | 2 |
| 9 | La función SI (diagrama + kermés) | 2 |
| 10 | Referencia relativa contra absoluta ($) | 2 |
| 11 | Ruta del formato condicional | 3 |
| 12 | Ordenar bien y mal | 3 |
| 13 | Guía "¿qué gráfica uso?" | 3 |
| 14 | Insertar una gráfica en 5 pasos | 3 |
| 15 | De la hoja a la infografía | 3 |
| 16 | Tabla de criterios y pesos con SUMAPRODUCTO | 3 |
| 17 | Gráfica del puntaje por opción | 3 |
| P1–P3 | Portadas de cada tema | 1, 2, 3 |

**Total:** 17 figuras + 3 portadas = 20 SVG. Las figuras con menús (4, 8, 11, 14) son las más delicadas: **los nombres de botones y menús los tomo de tus guiones**, y tú las confirmas contra tu Excel del taller antes de usarlas, porque la cinta cambia un poco entre versiones.

> 🔶 **Decisión:** ¿dibujo las 20 como mock-ups (recomendado) o prefieres que algunas (4, 8, 11, 14) sean **capturas reales tuyas** y yo dibujo el resto? Si son capturas, recortarlas a ancho ~800 px y sin datos de alumnos.
