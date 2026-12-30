
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import publicationsData from "../data/publications.json";
import expert from "../data/expert-summary.json";
import "../styles/overview.css";

const publications = Array.isArray(publicationsData)
  ? publicationsData
  : publicationsData.publications ?? [];

const studyMetadata = {
  2007: {
    habitat: "Temperate freshwater",
    design: "Observational study",
    status: "Mixed evidence",
    tone: "mixed",
  },
  2018: {
    habitat: "Temperate freshwater",
    design: "Controlled experiment",
    status: "Overall support",
    tone: "supported",
  },
  2020: {
    habitat: "Tropical freshwater",
    design: "Controlled experiment",
    status: "Mixed evidence",
    tone: "mixed",
  },
};

export default function Overview() {
  return (
    <div className="overview-page">

      {/* Hypothesis overview */}
      <section className="hypothesis-hero">

        <div className="hero-content">
          <span className="section-eyebrow">
            Invasion Biology · Freshwater Ecosystems
          </span>

          <h1>Biotic Resistance Hypothesis</h1>

          <p>
            Native biological communities may resist the establishment
            and spread of non-native species through competition,
            resource use and other biotic interactions.
          </p>

          <p className="hero-description">
            Explore how this hypothesis is investigated across
            three freshwater aquatic plant studies.
          </p>
        </div>

        <div className="hero-statistics">
          <div className="hero-stat">
            <strong>{publications.length}</strong>
            <span>Publications</span>
          </div>

          <div className="hero-stat">
            <strong>2</strong>
            <span>Study designs</span>
          </div>

          <div className="hero-stat">
            <strong>4</strong>
            <span>HOCE dimensions</span>
          </div>
        </div>

      </section>

      {/* Study cards */}
      <section className="studies-section">

        <div className="section-heading">
          <h2>Explore the studies</h2>

          <Link to="/studies" className="text-link">
            All studies <ArrowRight size={16} />
          </Link>
        </div>

        <div className="study-grid">
          {publications.map((paper) => {
            const meta = studyMetadata[paper.year] ?? {};
            const code = paper.publication_code;

            return (
              <Link
                to={`/studies/${code}`}
                className="study-card"
                key={code}
              >
                <div className="study-image">
                <img
                    src={`${import.meta.env.BASE_URL}images/paper${
                    { 2007: 1, 2018: 2, 2020: 3 }[paper.year]
                    }.jpg`}
                    alt={paper.year===2020?"Brazilian waterweed (Egeria densa) with white flowers at the water surface":`Illustrative image for ${paper.short_citation}`}
                    loading="lazy"
                />
                </div>

                <div className="study-card-content">

                  <h3>{paper.short_citation}</h3>

                  <p className="publication-title">
                    {paper.title}
                  </p>

                  <div className="study-tags">
                    <span>{meta.habitat}</span>
                    <span>{meta.design}</span>
                  </div>

                  <div className="study-card-footer">
                    <span
                      className={`evidence-badge ${meta.tone}`}
                    >
                      {meta.status}
                    </span>

                    <ArrowRight size={19} />
                  </div>

                </div>
              </Link>
            );
          })}
        </div>

        <p className="muted compact" style={{marginTop: 10}}>Images are illustrative, not photographs of the original experiments. Photo credits are in the README.</p>
      </section>

      {/* Cross-study findings */}
      <section className="findings-section">

        <div className="section-heading">
          <h2>Key findings across studies</h2>

          <Link to="/compare" className="text-link">
            Compare studies <ArrowRight size={16} />
          </Link>
        </div>

        <div className="findings-grid">

          <article className="finding-card">
            <h3>Native species richness</h3>
            <p>
              Higher native species richness can reduce invasion
              success, but the relationship is not consistent
              across all studies.
            </p>
            <Link className="inline-link small" to="/evidence?dimension=native_species_richness">Explore evidence →</Link>
          </article>

          <article className="finding-card">
            <h3>Community characteristics</h3>
            <p>
              Native plant abundance, species identity and
              functional composition may influence the strength
              of invasion resistance.
            </p>
          </article>

          <article className="finding-card">
            <h3>Context dependency</h3>
            <p>
              The observed resistance depends on ecological
              conditions, spatial scale and experimental design.
            </p>
          </article>

        </div>

      </section>

      <section className="research-panel"><div className="section-heading"><h2>Hi Knowledge expert coding</h2><a className="text-link" href="https://hi-knowledge.org/" target="_blank" rel="noreferrer">Hypothesis network ↗</a></div><p className="muted">The supplied freshwater-filtered Biotic Resistance export contains {expert.rows} rows ({expert.distinct_dois} distinct DOIs). The repeated DOI is retained as a separate expert-coded record; these are not 20 unique publications.</p><div className="count-chips"><span className="direction supporting">{expert.verdict_counts.Supported} Supported</span><span className="direction contradicting">{expert.verdict_counts.Questioned} Questioned</span><span className="direction neutral">{expert.verdict_counts.Undecided} Undecided</span></div><p>Capers et al. (2007) appears in this export as <strong>Questioned</strong>. The 2018 and 2020 Petruzzella papers do not appear in the supplied export; their evidence directions here are our own extraction-level coding, not expert verdicts.</p><p className="muted compact">This is a summary of the supplied export, not the complete Hi Knowledge database. The selected studies focus on freshwater aquatic plants rather than pooling unrelated taxa.</p></section>
      <section className="research-panel"><h2>The HOCE framework</h2><div className="hoce-overview">{[["H","Hypothesis","What does the study claim?"],["O","Operationalization","How is the claim tested?"],["C","Context","Which ecological conditions matter?"],["E","Evidence","What findings support, contradict or remain neutral?"]].map(([letter,name,desc])=><div key={letter}><strong>{letter} — {name}</strong><p>{desc}</p></div>)}</div></section>
    </div>
  );
}
