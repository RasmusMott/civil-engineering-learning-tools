# Civil Engineering Learning Tools

**▶ Open the lessons: [rasmusmott.github.io/civil-engineering-learning-tools/](https://rasmusmott.github.io/civil-engineering-learning-tools/)**

Interactive lessons for the core subjects of a civil and structural engineering degree, by Rasmus Mott Frandsen.
Each lesson has a live model to play with, every formula worked through with your own numbers, and exercises that check each step.
Nothing to install: the lessons run in any modern browser, on a computer or a phone.
To keep them on a phone, press **Install as an app** on the start page. The lessons then open from the home screen and work without a connection.

## Topics

**Foundation**

- 1. [Mechanics fundamentals](https://rasmusmott.github.io/civil-engineering-learning-tools/topics/mechanics-fundamentals/index.html) — Vectors, forces, Newton’s laws, energy and momentum, told through a construction site. Units and dimensions run through every lesson. *(in progress)*
- 2. [Statics](https://rasmusmott.github.io/civil-engineering-learning-tools/topics/statics/index.html) — Moments, supports, equilibrium, section forces, trusses and frames, told through a tower crane. *(in progress)*
- 3. [Strength of materials](https://rasmusmott.github.io/civil-engineering-learning-tools/topics/strength-of-materials/index.html) — Stress and strain, bending, yielding, shear, torsion and Mohr’s circle, told through a building site. *(in progress)*
- 4. Beam deflections and indeterminate structures — Superposition, force method, virtual work. *(planned)*
- 5. Stability — Euler columns, buckling lengths, imperfections. *(planned)*

**Codes and materials**

- 6. Basis of design and loads — Limit states, partial factors, load combinations, wind and snow. *(planned)*
- 7. [Reinforced concrete](https://rasmusmott.github.io/civil-engineering-learning-tools/topics/reinforced-concrete/index.html) — Bending, shear, cracking and deflection of concrete sections, designed to Eurocode 2 with the partial factors as inputs. *(in progress)*
- 8. Steel — Section classes, resistance, lateral-torsional buckling. *(planned)*
- 9. Timber — Strength classes, modification factors, members. *(planned)*
- 10. Geotechnics basics — Effective stress, bearing capacity, earth pressure. *(planned)*
- 11. Structural documentation — Design basis and how a calculation report is built up. *(planned)*

**Methods**

- 12. Numerical methods for engineers — Root finding, linear algebra, ordinary differential equations. *(planned)*
- 13. Matrix stiffness method — From truss to frame, by hand and by matrix. *(planned)*
- 14. [Finite element method](https://rasmusmott.github.io/civil-engineering-learning-tools/topics/finite-element-method/index.html) — Bar, beam and plane elements, convergence, and how to check a model before trusting it. *(in progress)*
- 15. Fluid mechanics and CFD basics — Pressure, flow, drag, and what a CFD solver does. *(planned)*
- 16. [Structural dynamics](https://rasmusmott.github.io/civil-engineering-learning-tools/topics/structural-dynamics/index.html) — Vibration, resonance, time stepping, modes, wave loads, random seas and fatigue, told through an offshore wind turbine.

**Computational design**

- 17. Parametric and computational design — Form finding and generative design. *(planned)*
- 18. Optimisation and surrogate models — Evolutionary optimisation with fast approximate models. *(planned)*

## What is in this repository

This repository holds the **published build** that GitHub Pages serves. You do not need to download anything to use the lessons; use the link above.

| Folder or file | What it is |
|---|---|
| `index.html` | The start page with all topics |
| `topics/<topic>/index.html` | One topic with its lessons |
| `topics/<topic>/core/` | The calculations (minified) |
| `topics/<topic>/app/` | The lesson pages, drawings and exercises (minified) |
| `kit/` | Shared layout and helpers (minified) |

The readable source code, the automated test suite (unit checks, benchmarks with known answers and an independent SciPy cross-check) and the design notes are kept in a private repository. They are available on request to employers and reviewers.

## How it is made

The lessons are planned, directed and reviewed by Rasmus Mott Frandsen, and built with Claude (Anthropic) as an AI assistant for the code and the text. Every calculation is checked by automated tests and by an independent cross-check with SciPy.

## Copyright

© 2026 Rasmus Mott Frandsen. All rights reserved. You are welcome to use the lessons for study and to link to them. Copying or republishing the code or content is not permitted without written permission. See [LICENSE](LICENSE).

These are learning tools. They are not verified for design and do not replace a standard, a validated code or an engineer's judgement.
