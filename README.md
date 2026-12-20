# Mis apps hechas con IA

Cuatro herramientas interactivas que hice como estudiante de Ingeniería Civil en Arequipa, Perú. Dos son de ingeniería (sismo e hidráulica), una muestra cómo organizo varias IA y otra automatiza planos de AutoCAD. Cada una tiene una escena 3D, una explicación paso a paso y un laboratorio que se puede usar.

**Demo en vivo:** https://yeffersongarcia1805-jpg.github.io/mis-apps-con-ia/

Las construí con un equipo de IA que dirige Claude: yo defino la idea, los criterios de ingeniería y reviso cada resultado.

---

## 1. EspectroLab: espectro sísmico de la Norma E.030

![Ciudad en 3D durante un sismo](capturas/espectrolab-escena.jpg)

Un sismo llega a una ciudad en 3D y cada edificio responde según su periodo. Mientras tiembla, se arma el espectro de respuesta y se compara con el espectro de diseño de la Norma E.030 (2018).

- Ondas P y S que viajan desde el epicentro, cerca o lejos, y daño según la intensidad (fisuras, grietas, derrumbe de edificios débiles).
- Laboratorio: zona, suelo, uso y sistema estructural con los valores de la norma (Z, S, Tp, TL, U, R0) y el mínimo C/R ≥ 0.11.
- Tu edificio: periodo T = hn / CT, edificio que oscila con su periodo y cálculo paso a paso.
- Fuerza en la base: V = Z·U·C·S/R · P y reparto por piso con el exponente k de la norma.

![Del peso a la fuerza](capturas/espectrolab-fuerza.jpg)

**Cómo está hecho:** three.js (r128) con un shader que deforma el suelo según la distancia al epicentro; 64 osciladores de un grado de libertad (Newmark, 5 % de amortiguamiento) para el espectro de respuesta de un sismo sintético. [Demo](https://yeffersongarcia1805-jpg.github.io/mis-apps-con-ia/espectrolab/) · [Código](src/espectrolab.js)

## 2. HidroPerfil: línea de agua por gravedad

![Valle con captación, línea, reservorio y pueblo](capturas/hidroperfil-escena.jpg)

Sigue el agua desde una captación de manantial en la ladera, por la línea de conducción, hasta el reservorio y la red del pueblo.

- Pérdidas con Hazen-Williams (C = 150), línea de energía, presión y velocidad en cada punto.
- Terreno que se arrastra para probar otro perfil y comparación de diámetros.
- Caudal de diseño desde la población y la dotación rural (Qmd = 1.3 · Qp).

![Simulador](capturas/hidroperfil-simulador.jpg)

**Cómo está hecho:** terreno generado con ruido, río con un shader de agua que corre, bosque con mallas instanciadas y sombras en todo el valle. [Demo](https://yeffersongarcia1805-jpg.github.io/mis-apps-con-ia/hidroperfil/) · [Código](src/hidroperfil.js)

## 3. YeffAI: un centro que reparte trabajo entre varias IA

![Cerebro que reparte tareas y trabajo central](capturas/yeffai-escena.jpg)

Claude recibe un pedido, lo divide en tareas y elige a qué IA darle cada una (Codex, OpenCode, Antigravity u Ollama) según lo que hace mejor y la cuota que le queda. Cada resultado vuelve a Claude para revisión y llega al trabajo central.

![Simulador de reparto](capturas/yeffai-simulador.jpg)

Esta página muestra la idea y un simulador. El código de YeffAI se mantiene privado hasta cerrar su revisión de seguridad. [Demo](https://yeffersongarcia1805-jpg.github.io/mis-apps-con-ia/yeffai/)

## 4. TrazaCAD: planos de AutoCAD desde un script

![La IA escribe el script y el trazador dibuja el plano](capturas/trazacad-escena.jpg)

Con unas pocas medidas, TrazaCAD genera un script `.scr` que AutoCAD ejecuta solo: capas, ejes, columnas, vigas y cotas.

![Mesa de dibujo](capturas/trazacad-mesa.jpg)

**Cómo está hecho:** las coordenadas salen de las medidas (dibujo paramétrico); cada línea del script se dibuja en vivo mientras se lee. [Demo](https://yeffersongarcia1805-jpg.github.io/mis-apps-con-ia/trazacad/) · [Código](src/trazacad.js)

---

## Estructura

```
docs/      páginas listas para abrir (GitHub Pages publica esta carpeta)
src/       código fuente de cada página
capturas/  imágenes de este README
```

Cada página de `docs/` es un solo archivo HTML. Se arma con `src/build.sh`, que une el CSS, el HTML y el JavaScript de cada herramienta.

**Para verlas en tu computadora:** descarga el repositorio y abre `docs/index.html` en el navegador. Necesita internet para cargar three.js y las fuentes.

## Tecnologías

HTML, CSS y JavaScript sin frameworks · three.js r128 · SVG y Canvas 2D.

## Aviso

Son herramientas didácticas con datos de ejemplo. Para un diseño real, verifica siempre con la norma vigente.
