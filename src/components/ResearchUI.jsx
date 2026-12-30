import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ChevronDown, ChevronUp, CheckCircle2, XCircle, MinusCircle, BookOpen, FlaskConical, ChartNoAxesCombined } from 'lucide-react';
import { sourceIndex, publications, doi, label, directions, counts, hypothesisTitle, testTitle, sourceDisplay, evidenceTypeLabel } from '../utils/data';

const friendly = value => typeof value === 'string' && /^[a-z][a-z0-9]*(?:_[a-z0-9]+)+$/.test(value) ? label(value) : String(value);
const fieldLabel = k => ({p_value:'p-value',p_value_operator:'p-value operator',scientific_name:'Scientific name'}[k] || label(k));
export function Value({ value }) {
  if (value === undefined || value === null || value === '') return <span className="muted">Not reported</span>;
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) {
    if (!value.length) return <span className="muted">Not reported</span>;
    const structured=value.some(v=>v!==null&&typeof v==='object');
    if(structured)return <div className="structured-list">{value.map((v,i)=><div className="structured-item" key={i}><Value value={v}/></div>)}</div>;
    return <ul className="value-list">{value.map((v,i) => <li key={i}><Value value={v}/></li>)}</ul>;
  }
  if (typeof value === 'object') return <dl className="nested-data">{Object.entries(value).filter(([k]) => k !== 'source_refs').map(([k,v]) => <div key={k}><dt>{fieldLabel(k)}</dt><dd><Value value={v}/></dd></div>)}</dl>;
  return friendly(value);
}
const wideFields = new Set(['native_species','invasive_species','limitations','environmental_conditions','conditions','authors_interpretation','statistical_results','treatments','controlled_variables','analysis_subset']);
export function Fields({ data, omit = [] }) {
  return <dl className="data-fields field-cards">{Object.entries(data).filter(([k]) => !['source_refs', ...omit].includes(k)).map(([k,v]) => <div key={k} className={wideFields.has(k)?'field-wide':''}><dt>{fieldLabel(k)}</dt><dd><Value value={v}/></dd></div>)}</dl>;
}
export function Operationalization({ data }) {
  const variableGroups=[['Independent variables','Predictor','predictor',data.independent_variables],['Dependent variables','Outcome','outcome',data.dependent_variables]];
  return <div className="operationalization-content">
    <dl className="method-overview">
      <div><dt>Study design</dt><dd><Value value={data.study_design}/></dd></div>
      <div><dt>Sampling unit</dt><dd><Value value={data.sampling_unit}/></dd></div>
      <div><dt>Statistical methods</dt><dd>{data.statistical_methods.map((v,i)=><span className="method-pill" key={i}>{v}</span>)}</dd></div>
    </dl>
    <div className="variable-pair">
    {variableGroups.map(([heading,role,cls,variables])=><section className={'variable-group '+cls} key={cls}><h3>{heading}<span>{role}</span></h3><div className="variable-list">{variables.map((v,i)=><article className="variable-card" key={i}><h4>{v.name}</h4><p>{v.definition}</p><div className="variable-meta"><span><strong>Unit</strong> <Value value={v.unit}/></span><span><strong>Scale</strong> <Value value={v.measurement_scale}/></span></div>{v.concept&&<div className="variable-concept">Concept: {label(v.concept)}</div>}</article>)}</div></section>)}
    </div>
    <section className="method-section"><h3><FlaskConical size={18}/> Measurement methods</h3><div className="measurement-grid">{data.measurement_methods.map((m,i)=><article className="measurement-card" key={i}><h4>{m.variable}</h4><p>{m.method}</p><small>Unit: <Value value={m.unit}/></small></article>)}</div></section>
    {data.treatments&&<section className="method-section"><h3>Treatments</h3><Value value={data.treatments}/></section>}
    {data.controlled_variables&&<section className="method-section"><h3>Controlled variables</h3><Value value={data.controlled_variables}/></section>}
    <section className="analysis-subset"><h3>Analysis subset</h3><Value value={data.analysis_subset}/></section>
  </div>;
}
const directionIcons={supporting:CheckCircle2,contradicting:XCircle,neutral:MinusCircle};
export function Direction({ value }) {
  const Icon=directionIcons[value];
  return <span className={'direction '+value}>{Icon&&<Icon size={14} aria-hidden="true"/>}{label(value)}</span>;
}
export function EvidenceCounts({ records, selected = '', onSelect }) {
  const c = counts(records);
  if (!onSelect) return <div className="count-chips">{directions.map(d => <span key={d} className={'direction '+d}>{c[d]} {d}</span>)}</div>;
  return <div className="count-chips count-filters" role="group" aria-label="Filter evidence by direction">
    {directions.map(d => <button key={d} type="button" className={'direction direction-filter '+d+(selected===d?' active':'')} aria-pressed={selected===d} onClick={()=>onSelect(selected===d?'':d)}>{c[d]} {d}{selected===d&&<CheckCircle2 size={14} aria-hidden="true"/>}</button>)}
    {selected&&<button type="button" className="clear-direction" onClick={()=>onSelect('')}>Show all</button>}
  </div>;
}
export function SourceRefs({ refs = [] }) {
  const [open,setOpen] = useState(null);
  const mixedPublications=new Set(refs.map(id=>sourceIndex.get(id)?.publication_id)).size>1;
  return <div className="source-area">
    <div className="source-heading"><BookOpen size={15} aria-hidden="true"/><strong>Sources</strong><span>{refs.length}</span></div>
    <div className="source-links">{refs.map(id => {const display=sourceDisplay(id); return <button key={id} type="button" className={'source-chip '+(open===id?'selected':'')} aria-expanded={open===id} onClick={() => setOpen(open===id?null:id)} title={sourceIndex.get(id)?.locator}><span className="source-chip-text"><strong>{mixedPublications&&publications.find(p=>p.publication_id===sourceIndex.get(id)?.publication_id)?.short_citation+" · "}{display.heading} · p. {display.page}</strong><small>{display.topic}</small></span>{open===id?<ChevronUp size={14}/>:<ChevronDown size={14}/>}</button>})}</div>
    {open && refs.includes(open) && (() => {
      const s=sourceIndex.get(open); const p=publications.find(p=>p.publication_id===s?.publication_id);
      if(!s) return <p>Source unavailable.</p>;
      return <div className="source-panel"><div className="source-head"><strong>{sourceDisplay(open).topic} — {label(s.source_type)}</strong><span>{p?.short_citation} · p. {String(s.page)} · {s.section}</span></div>
        <p className="muted">{s.locator}</p>
        <div className="source-quote">{s.original_text}</div>
        <small>{["P1-S17","P1-S18","P2-S21","P2-S41","P3-S52"].includes(s.source_id) ? "PDF text diagnostic: manual verification required. " : ""}{s.source_type==='text'?'Recorded source excerpt; consult the original for full context.':'Recorded table / figure extract or transcription; consult the original for full context.'}</small>
        {p && <a className="inline-link" href={doi(p)} target="_blank" rel="noreferrer">Open original publication <ExternalLink size={14}/></a>}
      </div>;
    })()}
  </div>;
}
export function Assessment({ assessment, compact = false }) {
  if (!assessment) return null;
  const {verdict,origin,summary,source_refs}=assessment;
  return <div className={'assessment-box assessment-'+verdict+(compact?' assessment-compact':'')}>
    <div className="assessment-heading"><span>{origin==='authors_conclusion'?"Authors’ conclusion":"Curated interpretation"}</span><strong>{label(verdict)}</strong></div>
    <p>{summary}</p>
    {!compact&&<SourceRefs refs={source_refs}/>}
  </div>;
}
export function EvidenceCard({ record, showPath = true }) {
  const {paper,hypothesis,test,evidence:e}=record;
  return <article className={'evidence-card evidence-'+e.evidence_direction} id={e.evidence_id}>
    <header className="evidence-top"><span className="evidence-outcome">{e.outcome_variable}</span><Direction value={e.evidence_direction}/></header>
    <div className="evidence-body">
      {showPath && <div className="evidence-publication"><Link to={'/studies/'+paper.publication_code+'?h='+hypothesis.hypothesis_id}>{paper.short_citation}</Link><span>{hypothesisTitle(hypothesis)}</span></div>}
      <div className="evidence-path"><span>Test</span> {testTitle(test)}</div><span className={"evidence-kind kind-"+e.evidence_type}>{evidenceTypeLabel(e.evidence_type)}</span>
      <h3>{e.finding_summary}</h3>{e.interpretation_note&&<aside className="evidence-note"><strong>Interpretation / caveat</strong><p>{e.interpretation_note}</p></aside>}
      <dl className="evidence-facts"><div><dt>Relationship</dt><dd>{label(e.observed_relationship)}</dd></div><div><dt>Significant</dt><dd><Value value={e.significance}/></dd></div></dl>
      <details className="record-details"><summary><ChartNoAxesCombined size={16}/> <span>Statistics and conditions</span></summary><Fields data={e} omit={['evidence_id','finding_summary','outcome_variable','observed_relationship','significance','evidence_direction','evidence_type','interpretation_note']}/></details>
    </div>
    <div className="evidence-source-footer"><SourceRefs refs={e.source_refs}/></div>
  </article>;
}
