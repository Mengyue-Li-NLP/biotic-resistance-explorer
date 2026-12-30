# Biotic Resistance Explorer

An interactive research prototype for the **TIB EcoAIRE Candidate Screening Task (Ref. 44/2026)**.

**Live application (GitHub Pages):** [Open Biotic Resistance Explorer](https://mengyue-li-nlp.github.io/biotic-resistance-explorer/)

Biotic resistance is the idea that resident biological communities can limit the establishment, growth or spread of non-native species. This application explores how three freshwater aquatic plant studies formulate and investigate this hypothesis, and why different ecological settings and operational definitions can lead to different conclusions.

The aim is not to calculate a single verdict across studies, but to make their scientific claims, methods and evidence comparable and traceable to the original publications.

## Key features

| View | What you can explore |
| --- | --- |
| **Overview** | The central hypothesis, selected publications, key findings and the Hi Knowledge expert-coding summary. |
| **Studies** | Each study's H–O–C–E records, hypothesis-specific tests, ecological context, author conclusions or curated interpretations, and linked sources. |
| **Compare** | A comparison matrix and an interactive network organized by research dimension. The comparison distinguishes differences in meaning, measurement, context and interpretation. |
| **Evidence** | Individual findings, with filters for publication, research dimension, evidence direction, evidence type and text. Source controls reveal the relevant passage or table/figure extract, its location and the publication link. |

Click a research dimension in the network to reveal related hypotheses and publications. In the evidence view, click a direction count to filter the results; click it again or select **Show all** to clear that filter.

## Interface preview

The screenshots below were captured from the final running application.

### Overview

The homepage introduces the hypothesis and the three selected studies.

![Homepage overview](docs/screenshots/01-overview.webp)

| Publication catalogue | Hypothesis selection and HOCE representation |
| --- | --- |
| [![Publication catalogue](docs/screenshots/02-studies.webp)](docs/screenshots/02-studies.webp) | [![Hypothesis selection and HOCE representation](docs/screenshots/03-study-detail.webp)](docs/screenshots/03-study-detail.webp) |

| Cross-study comparison | Research dimension network |
| --- | --- |
| [![Cross-study comparison](docs/screenshots/04-comparison.webp)](docs/screenshots/04-comparison.webp) | [![Research dimension network](docs/screenshots/05-network.webp)](docs/screenshots/05-network.webp) |

| Expanded network | Evidence search and filtering |
| --- | --- |
| [![Expanded network linking hypotheses and publications](docs/screenshots/06-network-expanded.webp)](docs/screenshots/06-network-expanded.webp) | [![Evidence search and filtering](docs/screenshots/07-evidence.webp)](docs/screenshots/07-evidence.webp) |

### Evidence traceability

Expanding a source reveals the recorded excerpt, printed page number, section, precise locator and original publication link. The example below shows how different findings from the same analysis can be linked to the same source passage.

![Evidence records with expanded source references](docs/screenshots/08-source-traceability.webp)

## Selected publications

| Publication | Research design | Focus |
| --- | --- | --- |
| Capers et al. (2007) | Observational field survey; 103 temperate freshwater lakes in Connecticut, USA | Native and invasive richness, plant abundance, and spatial scale. |
| Petruzzella et al. (2018) | Controlled temperate freshwater mesocosm experiment | Native richness, community presence, functional composition and invasion-resistance mechanisms. |
| Petruzzella et al. (2020) | Controlled tropical freshwater mesocosm experiment | Native richness, biomass, community presence and phylogenetic similarity. |

## Methodology

1. **Study selection.** I selected the Biotic Resistance Hypothesis from the [Hi Knowledge Invasion Biology Hypothesis Network](https://v2020.hi-knowledge.org/invasion-biology/) and examined its freshwater-filtered expert export (December 2026). It contains 20 coded records and 19 distinct DOIs: 8 supported, 8 questioned and 4 undecided. Capers (2007) is coded Questioned; the two later studies are not present in the supplied export. I selected these three studies because they investigate related claims in different settings using observational and experimental designs.

2. **HOCE extraction.** I organized information from the introductions, methods, results, discussion, figures and tables into four linked dimensions: **H** (hypothesis or research question), **O** (operationalization, variables and tests), **C** (ecological and experimental context), and **E** (reported evidence). Structured JSON records retain printed page numbers, source locators, reported statistics and stable identifiers. Explicit hypotheses are distinguished from reconstructed research questions.

3. **Comparative representation.** Six research dimensions align related claims across studies. For example, observed invasive species richness is not the same outcome as the establishment or growth of an introduced species; functional similarity and phylogenetic proximity are also distinct proxies. The interface preserves these distinctions and the conditions of each analysis, including whether bare-sediment controls were included in the 2020 richness comparison.

4. **Evidence interpretation and validation.** Individual findings are classified as supporting, contradicting or neutral relative to their associated hypothesis, and as direct, conditional or mechanistic evidence. Author-level conclusions are kept separate from curated assessments and individual result directions. Non-significant results are not treated as proof of no effect. JSON Schema, identifier and reference validation, supplemented by PDF text diagnostics, help detect extraction and linkage errors. The evidence records are not independent studies or pooled effect estimates; the application is a comparative research prototype, not a systematic review or meta-analysis.

## Data and reproducibility

The curated dataset uses HOCE schema v1.1.

| Publications | Hypotheses / questions | Tests | Evidence records | Source records | Source references |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 3 | 12 | 25 | 75 | 139 | 515 |

| File | Purpose |
| --- | --- |
| `src/data/schema.json` | JSON Schema defining the HOCE data model. |
| `src/data/publications.json` | Structured publications, hypotheses, operationalizations, contexts, evidence and assessments. |
| `src/data/sources.json` | Source IDs, printed pages, locators, and recorded excerpts or transcriptions. |
| `src/data/expert-summary.json` | Processed summary and DOI matches from the supplied Hi Knowledge export. |
| `src/utils/data.js` | Shared data loading and indexing. |
| `src/pages/Compare.jsx` | Cross-study interpretation and interactive network. |
| `scripts/validate_data.py` | Schema, uniqueness and cross-reference validation; optional PDF text diagnostic. |
| `scripts/summarize_expert.py` | Regenerates the expert-coding summary from the original CSV. |
| `scripts/render_test.mjs` | Browser-independent page rendering and filter-query checks. |
| `scripts/smoke_test.py` | Browser interaction checks and optional PNG screenshot capture (separate from the provided WebP screenshots). |
| `docs/data-checksums.txt` | SHA-256 checksums of the three HOCE JSON files. |

Full article PDFs and the original expert export are not included. The processed JSON files are sufficient to run the application. The original export can be supplied separately to regenerate the summary.

### Run locally

The application is a client-side React and JavaScript prototype using Vite, React Router (hash routing) and Lucide icons. No backend, database server or API credentials are required.

Prerequisite: Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

To check the code and build the production bundle:

```bash
npm run lint
npm run build
npm run preview
```

### Data validation and tests

```bash
python -m pip install -r scripts/requirements.txt
python scripts/validate_data.py
node scripts/render_test.mjs
```

Optional source-data checks (using locally available files):

```bash
python scripts/validate_data.py --pdf-dir /path/to/annotated-pdfs
python scripts/summarize_expert.py /path/to/export.csv
```

Schema, unique-identifier and source-reference validation, the production build, ESLint, and browser-independent render checks have passed for the final dataset and application code. The PDF diagnostic matched 104 of 109 text-source records on their recorded pages after normalization. Five text sources require manual review (P1-S17, P1-S18, P2-S21, P2-S41, P3-S52); the remaining 30 figure/table source records are outside the automated text-matching check. A text match does not establish scientific correctness.

The full browser regression test for the final version is provided but was not rerun in the development environment because Chromium was unavailable. To run it locally, install the browser and start the development server before executing the script:

```bash
python -m pip install playwright
python -m playwright install chromium
python scripts/smoke_test.py
```

### Deployment

The repository includes a GitHub Actions workflow for GitHub Pages (`.github/workflows/deploy.yml`). With Pages configured to use GitHub Actions, a push to `main` builds and deploys the static `dist` directory. Relative asset paths and hash routing support deployment under a repository subpath.

## Publication references

- Capers, R. S., Selsky, R., Bugbee, G. J., & White, J. C. (2007). Aquatic plant community invasibility and scale-dependent patterns in native and invasive species richness. *Ecology, 88*, 3135–3143. [https://doi.org/10.1890/06-1911.1](https://doi.org/10.1890/06-1911.1)
- Petruzzella, A., Manschot, J., van Leeuwen, C. H. A., Grutters, B. M. C., & Bakker, E. S. (2018). Mechanisms of invasion resistance of aquatic plant communities. *Frontiers in Plant Science, 9*, 134. [https://doi.org/10.3389/fpls.2018.00134](https://doi.org/10.3389/fpls.2018.00134)
- Petruzzella, A., Rodrigues, T. A. da S. S. R., van Leeuwen, C. H. A., Esteves, F. de A., Figueiredo-Barros, M. P., & Bakker, E. S. (2020). Species identity and diversity effects on invasion resistance of tropical freshwater plant communities. *Scientific Reports, 10*, 5626. [https://doi.org/10.1038/s41598-020-62660-1](https://doi.org/10.1038/s41598-020-62660-1)
- [Hi Knowledge Invasion Biology Hypothesis Network](https://v2020.hi-knowledge.org/invasion-biology/) and the supplied freshwater-filtered Biotic Resistance expert export.

## AI-assisted development and acknowledgements

ChatGPT assisted with literature explanation, extraction drafts, data/schema organization, interface design, code generation, debugging and validation support, and README preparation. I selected the hypothesis and studies, reviewed the extracted content and source references, directed the interface and research design, and tested the application locally. AI-generated suggestions were treated as drafts rather than authoritative scientific conclusions; the final interpretation and submission remain my responsibility.

I consulted [ERH Lens](https://github.com/hossambd/erh-lens) as a reference for research-oriented interface and evidence-exploration ideas.

### Image credits

The study-card images are illustrative, not original study photographs, and are cropped for display.

- `paper1.jpg`: [Bantam Lake, Morris CT](https://commons.wikimedia.org/wiki/File:Bantam_Lake,_Morris_CT.jpg), John Phelan, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- `paper2.jpg`: [Lagarosiphon major Detail](https://commons.wikimedia.org/wiki/File:Lagarosiphon_major_Detail.jpg), Lorenz Seebauer, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- `paper3.jpg`: [Egeria densa flowers, Downfall Creek at Newman Rd 05.jpg](https://commons.wikimedia.org/wiki/File:Egeria_densa_flowers,_Downfall_Creek_at_Newman_Rd_05.jpg), John Robert McPherson, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Resized for web display; photograph from Australia, not the study site.

Publication excerpts and extracted material remain attributed to the respective sources. Their reuse permissions should be checked before public redistribution; no full-text articles are included in this repository.
