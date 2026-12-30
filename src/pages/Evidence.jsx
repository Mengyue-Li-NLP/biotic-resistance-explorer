import { useSearchParams } from 'react-router-dom';
import { publications, dimensions, allEvidence, directions, label, hypothesisTitle, testTitle, sourceDisplay, evidenceTypes, evidenceTypeLabel } from '../utils/data';
import { EvidenceCard, EvidenceCounts } from '../components/ResearchUI';
const pageSize=6;
export default function Evidence() {
 const [params,setParams]=useSearchParams();
 const q=params.get('q')||'', paper=params.get('paper')||'', dim=params.get('dimension')||'', direction=directions.includes(params.get('direction'))?params.get('direction'):'';
 const kind=evidenceTypes.some(([k])=>k===params.get('type'))?params.get('type'):'';
 const eligible=allEvidence.filter(r=>(!kind||r.evidence.evidence_type===kind)&&(!paper||r.paper.publication_code===paper)&&(!dim||r.hypothesis.hypothesis_dimension===dim)&&(!q||[r.evidence.evidence_id,r.evidence.finding_summary,evidenceTypeLabel(r.evidence.evidence_type),r.evidence.interpretation_note,r.evidence.outcome_variable,r.paper.short_citation,r.hypothesis.hypothesis_statement,hypothesisTitle(r.hypothesis),testTitle(r.test),...r.evidence.source_refs,...r.evidence.source_refs.map(id=>Object.values(sourceDisplay(id)).join(" "))].join(' ').toLowerCase().includes(q.toLowerCase())));
 const filtered=eligible.filter(r=>!direction||r.evidence.evidence_direction===direction);
 const total=Math.max(1,Math.ceil(filtered.length/pageSize)); const page=Math.min(total,Math.max(1,Number(params.get('page'))||1));
 function update(key,value){const next=new URLSearchParams(params);if(value)next.set(key,value);else next.delete(key);if(key!=='page')next.delete('page');setParams(next,{replace:key==='q'});}
 return <div className="research-page"><header className="page-heading"><h1>Evidence</h1><p>Search individual findings and trace each one to the original source.</p></header>
 <div className="filter-panel"><label>Search<input aria-label="Search" value={q} placeholder="Species, outcome, finding or source topic" onChange={e=>update('q',e.target.value)}/></label>
 <label>Publication<select aria-label="Publication" value={paper} onChange={e=>update('paper',e.target.value)}><option value="">All publications</option>{publications.map(p=><option key={p.publication_code} value={p.publication_code}>{p.short_citation}</option>)}</select></label>
 <label>Dimension<select aria-label="Dimension" value={dim} onChange={e=>update('dimension',e.target.value)}><option value="">All dimensions</option>{dimensions.map(([d,l])=><option key={d} value={d}>{l}</option>)}</select></label>
 <label>Direction<select aria-label="Direction" value={direction} onChange={e=>update('direction',e.target.value)}><option value="">All directions</option>{directions.map(d=><option value={d} key={d}>{label(d)}</option>)}</select></label><label>Evidence type<select aria-label="Evidence type" value={kind} onChange={e=>update('type',e.target.value)}><option value="">All types</option>{evidenceTypes.map(([k,l])=><option key={k} value={k}>{l}</option>)}</select></label><button className="secondary-button" onClick={()=>setParams({})}>Reset filters</button></div>
 <div className="results-bar"><strong role="status">{filtered.length} of {allEvidence.length} evidence records</strong><EvidenceCounts records={eligible} selected={direction} onSelect={v=>update('direction',v)}/></div><p className="muted compact">Neutral includes non-significant and inconclusive findings; it is not evidence that an effect is absent. Direct outcomes, conditional comparisons and indirect mechanisms are counted as records, not independent votes or a meta-analysis.</p>
 <div className="evidence-list">{filtered.slice((page-1)*pageSize,page*pageSize).map(r=><EvidenceCard key={r.evidence.evidence_id} record={r}/>)}</div>
 {!filtered.length&&<div className="research-panel">No evidence matches these filters.</div>}
 <div className="pagination"><button className="secondary-button" disabled={page<=1} onClick={()=>update('page',String(page-1))}>Previous</button><span>Page {page} of {total}</span><button className="secondary-button" disabled={page>=total} onClick={()=>update('page',String(page+1))}>Next</button></div></div>;
}
