# Ingeniería Civil Computacional

Herramientas interactivas para el estudio y el cálculo en ingeniería civil. Cada una parte de un problema de la carrera, lo resuelve con un método de cálculo explícito y lo muestra en una simulación que se puede manipular.

**Sitio:** https://yeffersongarcia1805-jpg.github.io/ingenieria-civil-computacional/

| Herramienta | Área | Fundamento | Demo |
|---|---|---|---|
| EspectroLab | Ingeniería sísmica | Norma E.030 (2018), dinámica de un grado de libertad | [abrir](https://yeffersongarcia1805-jpg.github.io/ingenieria-civil-computacional/espectrolab/) |
| HidroPerfil | Hidráulica | Hazen-Williams, línea de energía, caudal de diseño rural | [abrir](https://yeffersongarcia1805-jpg.github.io/ingenieria-civil-computacional/hidroperfil/) |
| TrazaCAD | Dibujo técnico | Dibujo paramétrico con scripts `.scr` de AutoCAD | [abrir](https://yeffersongarcia1805-jpg.github.io/ingenieria-civil-computacional/trazacad/) |
| YeffAI | Computación aplicada | Reparto de tareas entre agentes de IA con revisión central | [abrir](https://yeffersongarcia1805-jpg.github.io/ingenieria-civil-computacional/yeffai/) |

## Objetivo

Convertir procedimientos que se suelen calcular a mano o en hojas de cálculo en herramientas que muestren de dónde sale cada resultado, para estudiar con más claridad y reducir errores de lectura de tablas y de cálculo.

---

## 1. EspectroLab: espectro de diseño sísmico

![Ciudad en 3D durante un sismo](capturas/espectrolab-escena.jpg)

**Problema.** El espectro de diseño de la E.030 combina varias tablas (Z, S, Tp, TL, U, R) y es fácil perder de vista qué representa cada factor y cómo cambia la fuerza sobre un edificio.

**Fundamento.**
- Aceleración espectral: Sa/g = Z·U·C·S / R, con el factor C en tres tramos según el periodo T frente a Tp y TL.
- Mínimo de la norma: C/R ≥ 0.11.
- Periodo fundamental aproximado: T = hn / CT (CT = 35, 45 o 60 según el sistema).
- Cortante en la base: V = (Z·U·C·S / R)·P, repartida en altura con el exponente k (k = 1 si T ≤ 0.5 s; k = 0.75 + 0.5·T ≤ 2 en otro caso).

**Implementación.** Un registro sintético de aceleración (filtro de Kanai-Tajimi) excita 64 osciladores de un grado de libertad, integrados con el método de Newmark y 5 % de amortiguamiento, para construir el espectro de respuesta y compararlo con el de diseño. La escena 3D desplaza el suelo según la distancia al epicentro (ondas P y S).

![Del peso a la fuerza en la base](capturas/espectrolab-fuerza.jpg)

**Alcance.** Estructura regular (R = R0), sin irregularidades ni análisis modal. Es una herramienta didáctica.

[Código](src/espectrolab.js)

## 2. HidroPerfil: línea de conducción por gravedad

![Valle con captación, línea de conducción, reservorio y red](capturas/hidroperfil-escena.jpg)

**Problema.** En una línea por gravedad hay que comprobar que la línea de energía quede sobre la tubería en todo el recorrido, con presiones y velocidades dentro de los rangos recomendados.

**Fundamento.**
- Pérdida por fricción (Hazen-Williams): hf = 10.67·L·Q^1.852 / (C^1.852·D^4.87), con C = 150 para PVC.
- Presión en cada punto: cota de la línea de energía menos cota del terreno.
- Caudal de diseño: Qmd = K1·Qp, con K1 = 1.3 y dotaciones rurales referenciales (sierra 80, costa 90, selva 100 L/hab/día).

**Implementación.** Perfil de terreno editable, cálculo de la línea de energía punto por punto, comparación de diámetros comerciales y escena 3D del sistema completo: captación de ladera, conducción, reservorio, aducción y red.

![Simulador del perfil](capturas/hidroperfil-simulador.jpg)

**Alcance.** Flujo permanente, sin pérdidas locales ni accesorios. Datos de ejemplo.

[Código](src/hidroperfil.js)

## 3. TrazaCAD: planos generados desde un script

![La IA escribe el script y el trazador dibuja el plano](capturas/trazacad-escena.jpg)

**Problema.** Dibujar a mano plantas repetitivas (ejes, columnas, vigas, cotas) consume tiempo y produce errores de coordenadas.

**Fundamento.** Un archivo `.scr` es una secuencia de comandos que AutoCAD ejecuta en orden. A partir del largo, el ancho y el número de tramos se calculan todas las coordenadas (dibujo paramétrico), y el script crea las capas, los ejes, las columnas con `RECTANG` y `-ARRAY`, las vigas y las cotas con `DIMLINEAR`.

![Mesa de dibujo](capturas/trazacad-mesa.jpg)

**Alcance.** Plantas rectangulares con tramos iguales.

[Código](src/trazacad.js)

## 4. YeffAI: coordinación de agentes de IA

![Reparto de tareas y trabajo central](capturas/yeffai-escena.jpg)

**Problema.** Usar varios asistentes de IA por separado obliga a repetir el contexto y agota las cuotas a mitad del trabajo.

**Planteamiento.** Un agente central divide el pedido en tareas, las asigna según la especialidad y la cuota de cada agente, comparte una memoria común y revisa cada resultado antes de aprobarlo.

![Simulador de reparto](capturas/yeffai-simulador.jpg)

Esta página presenta el planteamiento y un simulador. El código del sistema se mantiene privado hasta cerrar su revisión de seguridad.

---

## Desarrollo

Las herramientas se desarrollaron con asistencia de inteligencia artificial. El planteamiento, los criterios de ingeniería y la validación de los resultados son del autor.

| Carpeta | Contenido |
|---|---|
| `docs/` | Páginas publicadas en GitHub Pages |
| `src/` | Código fuente (HTML, CSS y JavaScript); `build.sh` arma cada página |
| `capturas/` | Imágenes de este documento |

Tecnologías: JavaScript, three.js r128, SVG y Canvas 2D, sin frameworks.

## Referencias

- Ministerio de Vivienda, Construcción y Saneamiento (2018). *Norma Técnica E.030 Diseño Sismorresistente*. Reglamento Nacional de Edificaciones, Perú.
- Ministerio de Vivienda, Construcción y Saneamiento (2018). *Norma Técnica de Diseño: Opciones Tecnológicas para Sistemas de Saneamiento en el Ámbito Rural* (R.M. 192-2018-VIVIENDA).
- Newmark, N. M. (1959). A method of computation for structural dynamics. *Journal of the Engineering Mechanics Division, ASCE*, 85(3), 67-94.
- Chopra, A. K. *Dynamics of Structures: Theory and Applications to Earthquake Engineering*. Pearson.
- Autodesk. Documentación de AutoCAD: archivos de script (`.scr`).

## Aviso

Material didáctico con datos de ejemplo. Para un diseño real se debe verificar con la norma vigente y el criterio de un profesional.
