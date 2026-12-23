# Computational Civil Engineering

![Four interactive tools: a city during an earthquake, a water line in a valley, a CAD plotter and an AI hub](capturas/banner.jpg)

[![Live demo](https://img.shields.io/badge/live%20demo-GitHub%20Pages-2ea44f)](https://yeffersongarcia1805-jpg.github.io/computational-civil-engineering/)
![three.js r128](https://img.shields.io/badge/three.js-r128-049ef4)
![No frameworks](https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-no%20frameworks-f7df1e)
![Language](https://img.shields.io/badge/UI-English%20%7C%20Espa%C3%B1ol-lightgrey)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Interactive tools that show how civil engineering calculations work: bridges and structures, seismic design, hydraulics and CAD automation. It's a growing collection, with more fields on the way.

I'm a civil engineering student in Arequipa, Peru. These tools started as a way to understand my coursework better: each one takes a problem from class, solves it with an explicit method, and shows every step in a simulation you can play with.

## Table of contents

- [Projects](#projects)
- [BocatomaLab: send the flood](#bocatomalab-send-the-flood)
- [TrussLab: build a bridge and break it](#trusslab-build-a-bridge-and-break-it)
- [EspectroLab: seismic design spectrum](#espectrolab-seismic-design-spectrum)
- [HidroPerfil: gravity water line](#hidroperfil-gravity-water-line)
- [TrazaCAD: drawings from a script](#trazacad-drawings-from-a-script)
- [YeffAI: coordinating AI agents](#yeffai-coordinating-ai-agents)
- [Run it locally](#run-it-locally)
- [Project structure](#project-structure)
- [How it was built](#how-it-was-built)
- [References](#references)
- [Feedback](#feedback)
- [License](#license)

## Projects

| Tool | Field | Based on | Demo |
|---|---|---|---|
| **BocatomaLab** | Hydraulics | Weir flow, hydraulic jump (USBR EM-25), scour (IS 6966), water demand from Peru's IS.010 (2025) and RM 192-2018 | [open](https://yeffersongarcia1805-jpg.github.io/computational-civil-engineering/bocatomalab/) |
| **TrussLab** | Structures | Stiffness method, AISC 360-22 buckling, AASHTO HL-93 truck | [open](https://yeffersongarcia1805-jpg.github.io/computational-civil-engineering/trusslab/) |
| **EspectroLab** | Seismic design | Peruvian code E.030 (2018), single-degree-of-freedom dynamics | [open](https://yeffersongarcia1805-jpg.github.io/computational-civil-engineering/espectrolab/) |
| **HidroPerfil** | Hydraulics | Hazen-Williams, hydraulic grade line, rural design flow | [open](https://yeffersongarcia1805-jpg.github.io/computational-civil-engineering/hidroperfil/) |
| **TrazaCAD** | Technical drawing | Parametric drawing with AutoCAD `.scr` scripts | [open](https://yeffersongarcia1805-jpg.github.io/computational-civil-engineering/trazacad/) |
| **YeffAI** | Applied computing | Splitting work between AI agents with a central review | [open](https://yeffersongarcia1805-jpg.github.io/computational-civil-engineering/yeffai/) |


## BocatomaLab: send the flood

![A flood has broken a river intake, and the water no longer reaches the farms, the treatment plant and the city](capturas/bocatomalab-escena.jpg)

**The problem.** In hydraulics class we size a weir, a stilling basin and a cutoff wall one formula at a time. It's hard to see how they work together while the river rises, and even harder to see who is left without water downstream when one of them fails.

**What it does**
- A scroll film builds a river intake on a 40 m Andean river, then raises the river from 3 m³/s to 323 m³/s, the size of the flood that hit the Cantería intake in Puno in 2018. The hydraulic jump slides off the stilling basin, the scour hole passes the cutoff wall and the apron breaks.
- The film then follows the water from the river to the farms, the treatment plant, the city reservoir and a tap, and shows what each of them loses when the intake stops.
- An animated diagram shows how the canal's 2.5 m³/s are split and how long the city reservoir lasts.
- In the lab you pick the flood and the river bed, then the weir height, the stilling basin and the cutoff wall. You send the flood and see where the jump lands, how deep the scour goes and how much concrete you used. Medals reward surviving a bigger flood.
- Three real cases: Cantería (Puno, 2018), Arequipa (March 2024) and Lima (March 2017).

**How it works.** Weir flow Q = 2.1·L·H^1.5, the supercritical depth from the energy balance, conjugate depths and jump length from USBR EM-25, scour with Lacey's method from IS 6966 (Part 1) and with Veronese's formula for the falling jet. The number of people served is the flow divided by the water per person: 155 L a day for a temperate city (IS.010, changed in 2025) and 80 L for a rural village in the sierra (RM 192-2018). The city reservoir follows OS.030.

**Scope.** A learning model per metre of river width, with steady flow at each moment. It does not check the uplift under the floor, and scour formulas can disagree by a factor of two, so a real design checks several of them. The intake is simplified and is not a model of Cantería. [Source code](src/bocatomalab.js)

## TrussLab: build a bridge and break it

![A steel arch over a canyon collapses under an overloaded truck](capturas/trusslab-escena.jpg)

**The problem.** In class we solve a truss joint by joint for one fixed load. It's hard to picture what happens while a truck moves across, or why one bar fails before the others.

**What it does**
- A scroll film builds an 80 m steel deck arch over a canyon bar by bar, drives the HL-93 design truck across it, and then stops a truck three times heavier (99 t) on the left quarter of the span. The arch bends, an upper rib buckles and the bridge falls into the river.
- The lab has five bridges: a canyon, a wide river, Arequipa, a US Parker truss and the deck arch. You pick the tube sizes and what crosses: the HL-93 truck, Peru's 48 t truck, a car or a traffic jam.
- Every bar shows its force while the traffic moves, and the hardest-working bar is explained in plain words and then step by step.
- Medals reward carrying more trucks with less steel.

**How it works.** The whole structure is solved with the stiffness method, K·u = F, at every truck position. Pulled bars are checked for yielding (Fy·A) and pushed bars for flexural buckling with AISC 360-22, Section E3.

**Scope.** Pin joints, no self-weight of the bars, an assumed deck weight, no dynamic load allowance and no load or resistance factors. The film shows the order of events, not a real collapse simulation. [Source code](src/trusslab.js)

## EspectroLab: seismic design spectrum

![A city in 3D during an earthquake](capturas/espectrolab-escena.jpg)

**The problem.** The design spectrum in Peru's seismic code (E.030) combines several tables (Z, S, Tp, TL, U, R). It's easy to lose track of what each factor means and how it changes the force on a building.

**What it does**
- An earthquake reaches a 3D city. P and S waves travel from the epicenter, near or far, and buildings show damage that grows with the shaking.
- Pick zone, soil, use and structural system, and the spectrum is drawn with the values from the code, including the minimum C/R ≥ 0.11.
- Enter your building's floors and height to get its period, T = hn / CT, and watch it sway at that period.
- Follow the base shear step by step, V = (Z·U·C·S / R)·P, and how it is split between floors with the exponent k (k = 1 when T ≤ 0.5 s, otherwise k = 0.75 + 0.5·T ≤ 2).

![From weight to base shear](capturas/espectrolab-fuerza.jpg)

**How it works.** A synthetic ground motion (Kanai-Tajimi filter) drives 64 single-degree-of-freedom oscillators, solved with Newmark's method and 5% damping, to build the response spectrum and compare it with the design one.

**Scope.** Regular structures only (R = R0), no irregularities and no modal analysis. It's a learning tool. [Source code](src/espectrolab.js)

## HidroPerfil: gravity water line

![A valley with a spring intake, a pipeline, a reservoir and a village network](capturas/hidroperfil-escena.jpg)

**The problem.** In a gravity water line, the hydraulic grade line has to stay above the pipe along the whole route, with pressures and velocities inside the recommended ranges.

**What it does**
- Follows the water from a hillside spring intake through the pipeline to the reservoir and the village network, all in 3D.
- Computes friction losses with Hazen-Williams, hf = 10.67·L·Q^1.852 / (C^1.852·D^4.87), with C = 150 for PVC.
- Shows the pressure at each point, the hydraulic grade line and whether the water gets there.
- Lets you drag the terrain profile and compare commercial pipe sizes.
- Estimates the design flow from the population, Qmd = 1.3·Qp, using reference rural water allowances (80, 90 or 100 L per person per day).

![Profile simulator](capturas/hidroperfil-simulador.jpg)

**Scope.** Steady flow, no minor losses from fittings, sample data. [Source code](src/hidroperfil.js)

## TrazaCAD: drawings from a script

![An AI writes the script and a plotter draws the plan](capturas/trazacad-escena.jpg)

**The problem.** Drawing repetitive floor plans by hand (grid lines, columns, beams, dimensions) takes time and invites coordinate mistakes.

**What it does.** From the length, width and number of bays, TrazaCAD works out every coordinate and writes a `.scr` script. AutoCAD runs it line by line: it creates the layers, draws the grid, places the columns with `RECTANG` and `-ARRAY`, and adds the beams and the dimensions with `DIMLINEAR`.

![Drawing table](capturas/trazacad-mesa.jpg)

**Scope.** Rectangular plans with equal bays. [Source code](src/trazacad.js)

## YeffAI: coordinating AI agents

![Tasks split between agents and collected in a central workspace](capturas/yeffai-escena.jpg)

**The problem.** Using several AI assistants separately means repeating the same context and running out of quota halfway through a task.

**The idea.** A central agent splits the request into tasks and assigns each one by specialty and remaining quota. All agents share a common memory, and every result is reviewed before it's accepted.

![Task routing simulator](capturas/yeffai-simulador.jpg)

This page shows the idea and a simulator. The code of the system itself stays private until its security review is done.

## Run it locally

No installation or build step is needed.

```bash
git clone https://github.com/yeffersongarcia1805-jpg/computational-civil-engineering.git
cd computational-civil-engineering
```

Then open `docs/index.html` in your browser. You need an internet connection for three.js and the fonts.

Every page works in English and Spanish. Use the **ES / EN** button at the top to switch; the page remembers your choice while the tab is open, and `#lang=es` or `#lang=en` at the end of the address opens a language directly.

To rebuild a page after editing its source, run these from `src/`:

```bash
bash build.sh espectrolab                 # English: dist/espectrolab/index.html
(cd es && bash build.sh espectrolab)      # Spanish: es/dist/espectrolab/index.html
python3 combine.py dist/espectrolab/index.html es/dist/espectrolab/index.html ../docs/espectrolab/index.html 'href="../"'
```

`combine.py` joins the English and Spanish builds into one page with the language button.

## Project structure

```
docs/      published pages (GitHub Pages serves this folder)
src/       source for each page in English: HTML, CSS and JavaScript, plus build.sh and combine.py
src/es/    Spanish text and scripts for the same pages
capturas/  images used in this README
```

## How it was built

Plain HTML, CSS and JavaScript, with three.js r128 for the 3D scenes and SVG and Canvas 2D for the charts. No frameworks.

I built these tools with the help of AI assistants. The idea, the engineering criteria and the checking of results are mine.

## References

- Ministerio de Vivienda, Construcción y Saneamiento (2018). *Norma Técnica E.030 Diseño Sismorresistente*. Reglamento Nacional de Edificaciones, Peru.
- Ministerio de Vivienda, Construcción y Saneamiento (2018). *Norma Técnica de Diseño: Opciones Tecnológicas para Sistemas de Saneamiento en el Ámbito Rural* (R.M. 192-2018-VIVIENDA).
- Newmark, N. M. (1959). A method of computation for structural dynamics. *Journal of the Engineering Mechanics Division, ASCE*, 85(3), 67–94.
- Chopra, A. K. *Dynamics of Structures: Theory and Applications to Earthquake Engineering*. Pearson.
- Autodesk. AutoCAD documentation: script files (`.scr`).
- Ministerio de Vivienda, Construcción y Saneamiento (2025). *Norma IS.010 Instalaciones Sanitarias para Edificaciones*, as changed by R.M. N.° 0107-2025-VIVIENDA. Reglamento Nacional de Edificaciones, Peru.
- Ministerio de Vivienda, Construcción y Saneamiento. *Norma OS.030 Almacenamiento de agua para consumo humano*. Reglamento Nacional de Edificaciones, Peru.
- Peterka, A. J. (1984 printing). *Hydraulic Design of Stilling Basins and Energy Dissipators*. USBR Engineering Monograph 25.
- Bureau of Indian Standards (1989). *IS 6966 (Part 1): Hydraulic Design of Barrages and Weirs*.
- Pagliara, S. and Hager, W. H. Plunge pool scour formulae (Veronese, 1937). University of Pisa.
- Chow, V. T. *Open-Channel Hydraulics*. McGraw-Hill.
- Jimenez, Mamani and Alfaro-Alejo (2018). Evaluación de las causas del colapso de la bocatoma Cantería – Puno. IX CICES. DOI 10.5281/zenodo.2538839.
- AASHTO (2024). *LRFD Bridge Design Specifications*, 10th edition. HL-93 design live load.
- AISC (2022). *ANSI/AISC 360-22 Specification for Structural Steel Buildings*. Sections D2 and E3.
- Ministerio de Transportes y Comunicaciones (2018). *Manual de Puentes* (R.D. 19-2018-MTC/14), Peru.
- Ministerio de Transportes y Comunicaciones (2003). *Reglamento Nacional de Vehículos* (D.S. 058-2003-MTC), Art. 37.
- National Park Service. New River Gorge Bridge (West Virginia), facts about the arch.
- Hibbeler, R. C. *Structural Analysis*. Pearson.

## Feedback

Found a mistake in a formula or a result? Please [open an issue](https://github.com/yeffersongarcia1805-jpg/computational-civil-engineering/issues). Corrections are very welcome.

## License

[MIT](LICENSE) © 2026 Yefferson G. The tools are for learning: for a real design, always check the current codes.

---

*Learning material with sample data. For a real design, always check against the current code and with a licensed engineer.*
