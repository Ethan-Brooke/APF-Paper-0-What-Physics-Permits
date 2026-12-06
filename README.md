# What Physics Permits: A Constraint-First Framework for Physics

> **Published editions and repository scope — reviewed 2026-12-06.** This repository contains companion materials for APF Paper 0. For the published text, exact-edition citations, and links to its supplements, start with [the Reading Room entry](https://admissibilityphysics.com/papers/paper-0/). The catalog currently lists main-paper version **6.3.2**, [DOI 10.5281/zenodo.24151240](https://doi.org/10.5281/zenodo.24151240).
>
> For the wider corpus, use the [reading guide](https://admissibilityphysics.com/start-here.html), [topic routes](https://admissibilityphysics.com/topics.html), and [complete Reading Room](https://admissibilityphysics.com/reading-room.html). Repository contents and bundled AI context may describe an earlier snapshot; do not infer their currency from the paper DOI. Executable checks report computations, and their results must be interpreted at their stated scope.


[AI reading entry point](START_HERE.md) · [Preserved previous README](history/github-refresh-2026-12-06/README.md)

## Companion snapshot notes

The following notes describe the checked-in companion edition. Use the published-edition links above for current claims and the complete corpus.

### Interactive Mathematical Appendix to Paper 0 of the Admissibility Physics Framework

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.18439523.svg)](https://doi.org/10.5281/zenodo.18439523) [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Ethan-Brooke/APF-Paper-0-What-Physics-Permits/blob/main/APF_Reviewer_Walkthrough.ipynb)

[Interactive Derivation DAG](https://ethan-brooke.github.io/APF-Paper-0-What-Physics-Permits/) · [Theorem Map](#theorem-mapping-table) · [Reviewers' Guide](REVIEWERS_GUIDE.md) · [The full APF corpus](#the-full-apf-corpus) · [Citation](#citation)

> **AI agents:** start with [`START_HERE.md`](START_HERE.md) — operational checklist that loads the framework context in 5–10 minutes. The corpus inventory and full file map are in [`ai_context/repo_map.json`](ai_context/repo_map.json).

---

## Why this codebase exists

The ontology paper of the APF series. Three-book structure: Book I (the keystone, A1, admissibility structure, PLEC, descriptive reading); Book II (one chapter per technical paper, fixed six-section template); Book III (regime scoping, status, reading guide). Canonical sentence at three load-bearing placements.

This repository provides executable companion checks. Their scope depends on the implemented tests and the source paper’s hypotheses.

The codebase is a faithful subset of the canonical APF codebase v24.3.249 (3,745 bank-registered theorems across 422 modules). Each theorem in the manuscript traces to a named `check_*` function in `apf/core.py`, which can be called independently and returns a structured result.

The codebase requires Python 3.8+ and NumPy / SciPy (some numerical lemmas use them; see `pyproject.toml`).

## How to verify

Three paths, in order of increasing friction:

**1. Colab notebook — zero install.** [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Ethan-Brooke/APF-Paper-0-What-Physics-Permits/blob/main/APF_Reviewer_Walkthrough.ipynb) Every key theorem is derived inline, with annotated cells you can inspect and modify. Run all cells — the full verification takes under a minute.

**2. Browser — zero install.** Open the [Interactive Derivation DAG](https://ethan-brooke.github.io/APF-Paper-0-What-Physics-Permits/). Explore the dependency graph. Hover any node for its mathematical statement, key result, and shortest derivation chain to A1. Use **Animate dependency order** to explore the graph. The animation does not execute scientific checks.

**3. Local execution.**

```bash
git clone https://github.com/Ethan-Brooke/APF-Paper-0-What-Physics-Permits.git
cd APF-Paper-0-What-Physics-Permits
pip install -e .
python run_checks.py
```

Expected output:

```
      Paper 0 (What Physics Permits): 20 passed, 0 failed, 20 total — verified in <minutes>
```

**4. Individual inspection.**

```python
from apf.bank import get_check
r = get_check('check_L_epsilon_star')()
print(r['key_result'])
```

For reviewers, a [dedicated guide](REVIEWERS_GUIDE.md) walks through the logical architecture, the structural assumptions, and the anticipated objections.

---

## Theorem mapping table

This table maps every result in the manuscript to its executable verification.

| Check | Type | Summary |
|-------|------|---------|
| `check_L_epsilon_star` | Lemma | L_epsilon*: Minimum Enforceable Distinction. |
| `check_L_loc` | Lemma | L_loc: Locality from Admissibility Physics. |
| `check_L_nc` | Lemma | L_nc: Non-Closure from Admissibility Physics + Locality. |
| `check_T_canonical` | Theorem | T_canonical: The Canonical Object (Theorem 9.16, Paper 13 Section 9). |
| `check_T_alg` | Theorem | T_alg: Enforcement algebra A = Alg{E_d} cannot be faithfully represented |
| `check_T_Born` | Theorem | T_Born: Born Rule from Admissibility Invariance. |
| `check_T_Tsirelson` | Theorem | T_Tsirelson: CHSH bound <= 2*sqrt(2) from enforcement noncommutativity. |
| `check_L_gauge_template_uniqueness` | Lemma | L_gauge_template_uniqueness: SU(N_c)×SU(2)×U(1) is the Unique Gauge Template. |
| `check_T_gauge` | Theorem | T_gauge: SU(3)*SU(2)*U(1) from Capacity Budget. |
| `check_T_field` | Theorem | T_field: SM Fermion Content -- Exhaustive Derivation. |
| `check_L_Gram_generation` | Lemma | L_Gram_generation: Gram Bilinear for Generation Routing [P]. |
| `check_T_second_law` | Theorem | T_second_law: Second Law of Thermodynamics [P]. |
| `check_T_horizon_reciprocity` | Theorem | T_horizon_reciprocity: Bulk vs Horizon Entropy from Second-Epsilon Structure [P]. |
| `check_T7` | Theorem | T7: Generation Bound N_gen = 3 [P]. |
| `check_T_CKM` | Theorem | T_CKM: Zero-Parameter CKM Matrix Prediction [P]. |
| `check_T_CPTP` | Theorem | T_CPTP: CPTP Maps from Admissibility-Preserving Evolution. |
| `check_A9_closure` | Other | A9_closure: Unified Lovelock-Prerequisite Closure (A9.1..A9.5) [P]. |
| `check_L_spectral_action_internal` | Lemma | L_spectral_action_internal: Spectral Action = APF Partition Function [P]. |
| `check_T6B_beta_one_loop` | Theorem | T6B_beta_one_loop: 1-Loop SM Beta Functions from APF Content [P]. |
| `check_L_seesaw_type_I` | Lemma | L_seesaw_type_I: Type-I Seesaw from APF Dirac Operator [P]. |

All check functions reside in `apf/core.py`. Every function listed above can be called independently and returns a structured result including its logical dependencies and the mathematical content it verifies.

---

## The derivation chain

```
  Level 0: L_epsilon_star · L_loc · L_nc · T_canonical · T_alg · T_Born · T_Tsirelson · L_gauge_template_uniqueness · T_gauge · T_field · L_Gram_generation · T_second_law · T_horizon_reciprocity · T7 · T_CKM · T_CPTP · A9_closure · L_spectral_action_internal · T6B_beta_one_loop · L_seesaw_type_I
```

The [interactive DAG](https://ethan-brooke.github.io/APF-Paper-0-What-Physics-Permits/) shows the full graph with hover details and animated verification.

---

## Repository structure

```
├── README.md                              ← you are here
├── START_HERE.md                          ← AI operational checklist; read-first for AI agents
├── REVIEWERS_GUIDE.md                     ← physics-first walkthrough for peer reviewers
├── interactive_dag.html                   ← interactive D3.js derivation DAG (also served at docs/ via GitHub Pages)
├── repo_map.json                          ← machine-readable map of this repo (root copy of ai_context/repo_map.json)
├── theorems.json                          ← theorem catalog (root copy of ai_context/theorems.json)
├── derivation_graph.json                  ← theorem DAG as JSON (root copy of ai_context/derivation_graph.json)
├── ai_context/                            ← AI onboarding pack (corpus map, theorems, glossary, etc.)
│   ├── AGENTS.md                          ← authoritative entry point for AI agents
│   ├── FRAMEWORK_OVERVIEW.md              ← APF in 5 minutes
│   ├── GLOSSARY.md                        ← axioms, PLEC primitives, epistemic tags
│   ├── AUDIT_DISCIPLINE.md                ← engagement posture for critique/proposal
│   ├── OPEN_PROBLEMS.md                   ← catalog of open problems + verdicts
│   ├── repo_map.json                      ← machine-readable map of this repo
│   ├── theorems.json                      ← machine-readable theorem catalog
│   ├── derivation_graph.json              ← theorem DAG as JSON
│   └── wiki/                              ← bundled APF wiki (concepts, papers, codebase)
├── apf/
│   ├── core.py                            ← 20 theorem check functions
│   ├── apf_utils.py                       ← exact arithmetic + helpers
│   └── bank.py                            ← registry and runner
├── docs/
│   └── index.html                         ← interactive derivation DAG (GitHub Pages)
├── APF_Reviewer_Walkthrough.ipynb         ← Colab notebook
├── run_checks.py                          ← convenience entry point
├── pyproject.toml                         ← package metadata
├── zenodo.json                            ← archival metadata
├── Paper_0_What_Physics_Permits_v3.0.tex                ← the paper

└── LICENSE                                ← MIT
```

---

## What this paper derives and what it does not

**Derived:** (see Theorem mapping table above)

**Not derived here:** Specific results outside this paper's scope live in companion papers — see the corpus table below for the full corpus (Papers 0-42).

---

## Citation

```bibtex
@software{apf-paper0,
  title   = {What Physics Permits: An Ontology for Admissibility Physics},
  author  = {Brooke, Ethan},
  year    = {2026},
  doi     = {10.5281/zenodo.18439523},
  url     = {https://github.com/Ethan-Brooke/APF-Paper-0-What-Physics-Permits}
}
```

For the full citation lineage (concept-DOI vs version-DOI, related identifiers, bibtex for all corpus papers), see [`ai_context/CITING.md`](ai_context/CITING.md).

---

<!-- FOOTER:start -->
---

## Published corpus

Use the [complete Reading Room](https://admissibilityphysics.com/reading-room.html) for the current public catalog and exact-edition citations.

## Author

Ethan Brooke — Independent Researcher, San Anselmo, California, USA.

- ORCID: [0009-0001-2261-4682](https://orcid.org/0009-0001-2261-4682)
- LinkedIn: [linkedin.com/in/ethanbrooke](https://www.linkedin.com/in/ethanbrooke/)
- GitHub: [github.com/Ethan-Brooke](https://github.com/Ethan-Brooke)
- Contact: brooke.ethan@gmail.com

MIT — see [LICENSE](LICENSE).
<!-- FOOTER:end -->
