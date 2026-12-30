import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { publications, doi, hypothesisTitle, testTitle, label, allEvidence, directions } from '../utils/data';
import { Fields, SourceRefs, EvidenceCard, EvidenceCounts, Operationalization, Assessment } from '../components/ResearchUI';
export default function StudyDetail() {
 const {publicationCode}=useParams(); const [params,setParams]=useSearchParams();
 const p=publications.find(p=>p.publication_code===publicationCode);
 if(!p) return <div className="research-page"><h1>Study not found</h1><Link to="/studies">Back to studies</Link></div>;
 const h=p.hypotheses.find(h=>h.hypothesis_id===params.get('h')) || p.hypotheses[0];
 const records=allEvidence.filter(r=>r.hypothesis===h);
 const direction=directions.includes(params.get('direction'))?params.get('direction'):'';
 const visibleRecords=records.filter(r=>!direction||r.evidence.evidence_direction===direction);
 function selectDirection(value){const next=new URLSearchParams(params);if(value)next.set('direction',value);else next.delete('direction');setParams(next);}
 return <div className="research-page">
 <Link className="inline-link" to="/studies"><ArrowLeft size={17}/> All studies</Link>
 <header className="detail-header"><div className="meta-line"><span>{p.short_citation}</span><span>{p.journal}</span></div><h1>{p.title}</h1><a href={doi(p)} className="inline-link" target="_blank" rel="noreferrer">Original publication <ExternalLink size={15}/></a></header>
 <div className="hypothesis-select"><label htmlFor="hypothesis-select">Research hypothesis / question</label><select id="hypothesis-select" value={h.hypothesis_id} onChange={e=>setParams({h:e.target.value})}>{p.hypotheses.map(h=><option key={h.hypothesis_id} value={h.hypothesis_id}>{hypothesisTitle(h)}</option>)}</select><p className="muted">Selecting a hypothesis updates its tests and evidence. Context is shared across the publication.</p></div>
 <div className="hoce-stack">
 <section className="research-panel hoce-panel hoce-h"><div className="hoce-heading"><span>H</span><h2>Hypothesis</h2></div><div className="meta-line"><span>{hypothesisTitle(h)}</span><span>{label(h.formulation_type)}</span></div><h3 className="hypothesis-statement">{h.hypothesis_statement}</h3><Fields data={h} omit={['hypothesis_id','hypothesis_statement','hypothesis_dimension','formulation_type','tests','assessment']}/><SourceRefs refs={h.source_refs}/><Assessment assessment={h.assessment}/></section>
 <section className="research-panel hoce-panel hoce-o"><div className="hoce-heading"><span>O</span><h2>Operationalization</h2></div><p className="muted">How the selected hypothesis was tested ({h.tests.length} {h.tests.length===1?"test":"tests"}).</p>{h.tests.map(t=><details className="test-block" key={t.test_id} open={h.tests.length===1?true:undefined}><summary><strong>{testTitle(t)}</strong></summary><Operationalization data={t.operationalization}/><SourceRefs refs={t.operationalization.source_refs}/></details>)}</section>
 <section className="research-panel hoce-panel hoce-c"><div className="hoce-heading"><span>C</span><h2>Context</h2></div><Fields data={p.context}/><SourceRefs refs={p.context.source_refs}/></section>
 <section className="research-panel hoce-panel hoce-e"><div className="hoce-heading"><span>E</span><h2>Evidence</h2></div><EvidenceCounts records={records} selected={direction} onSelect={selectDirection}/><p className="filter-results" role="status">{direction?`Showing ${visibleRecords.length} of ${records.length} findings · ${label(direction)}`:`Showing all ${records.length} findings`}</p><p className="muted">Directions describe individual findings, not the overall assessment above. Conditional and mechanism findings are included; records are not independent studies.</p><div className="evidence-list">{visibleRecords.map(r=><EvidenceCard key={r.evidence.evidence_id} record={r} showPath={false}/>)}</div>{!visibleRecords.length&&<div className="empty-evidence">No {direction} evidence for this hypothesis. <button className="secondary-button" onClick={()=>selectDirection('')}>Clear direction filter</button></div>}</section>
 </div></div>;
}
