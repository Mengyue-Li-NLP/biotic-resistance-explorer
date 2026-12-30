import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Network, Table2, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { publications, dimensions, dimensionLabel, dimensionEvidence, label, allEvidence, hypothesisTitle, testTitle } from '../utils/data';
import { EvidenceCounts, SourceRefs, Assessment } from '../components/ResearchUI';

const analysis = {
 native_species_richness: {
  meaning: 'All three ask whether richer resident communities resist invasion. The two experiments define success as establishment and growth of one introduced species; Capers examines richness of invaders already present, which is not the same endpoint.',
  measurement: 'Capers counts native and invasive taxa in field plots. Petruzzella manipulates initial native richness and measures invader growth; the 2020 analysis also separates planted communities from the bare-sediment control.',
  context: 'Natural temperate lakes versus small-scale temperate and tropical mesocosms.',
  inference: '2018 reports reduced growth as richness rises; 2020 finds this pattern only when bare sediment is included and explicitly rejects its richness hypothesis. The field study reports mixed within-lake correlations. Results do not establish a universal richness effect.',
 },
 native_community_presence: {
  meaning: 'Does having resident plants reduce invasion? Observed co-occurrence and experimentally measured colonization are different manifestations of invasion success.',
  measurement: 'Capers models species occurrence against native presence (0/1). The experiments compare planted and bare sediment treatments, measuring rooting and growth.',
  context: 'Established lake communities versus introduced fragments in controlled mesocosms; single invaders differ between experiments.',
  inference: 'Capers records positive co-occurrence in five of six invaders. Colonization falls in the 2018 experiment, but not significantly in 2020; growth measures in 2020 nevertheless decline.',
 },
 native_density_biomass: {
  meaning: 'Resident abundance or biomass may constrain invader performance; these are related concepts but not identical measurements.',
  measurement: 'Capers uses an ordinal abundance score of the dominant native taxon. 2020 relates final native community biomass to final invader biomass.',
  context: 'Observational field plots versus final biomass measured in tropical mesocosms; neither abundance relationship independently manipulates the predictor.',
  inference: 'Resistance varies by invader in the field; 2020 finds a negative biomass association. Neither association alone identifies a causal mechanism.',
 },
 ecological_similarity: {
  meaning: 'Both experimental papers test limiting similarity, but 2018 treats similarity as functional-group identity; 2020 uses phylogenetic proximity as a proxy.',
  measurement: '2018 compares rooted and non-rooted communities. 2020 contrasts presence of Egeria densa and monocultures with alternative species or controls.',
  context: 'Different model invaders (Lagarosiphon major and Hydrilla verticillata) and different species pools and climates.',
  inference: 'Some growth outcomes favor the predicted groups, but the 2020 closest-relative monoculture does not significantly outperform other native monocultures; the authors reject their third hypothesis. Functional and phylogenetic proxies cannot be treated as interchangeable.',
 },
 spatial_scale: {
  meaning: 'Capers explicitly asks whether the richness relationship changes with spatial scale; the experiments do not directly test this prediction.',
  measurement: 'Comparisons move from sampling plots to lakes and counties.',
  context: 'A multi-lake observational study versus experiments at one small mesocosm scale.',
  inference: 'No significant richness correlation at lake or county scales. Absence of a cross-scale test in other papers is not evidence against the prediction.',
 },
 environmental_heterogeneity: {
  meaning: 'Capers asks whether environmental heterogeneity explains variation in richness patterns across scale.',
  measurement: 'Relates environmental variability to native and invasive beta diversity; experimental studies do not directly test this explanation.',
  context: 'Natural environmental variation is observed in the lakes, whereas the mesocosms control or standardize many conditions.',
  inference: 'The proposed explanation is not supported by the reported correlations; no comparable test is present in the two experiments.',
 }
};
function Graph({ dimension, focus, onDimension, onFocus }) {
 const [zoom,setZoom]=useState(1);const viewport=useRef(null);const drag=useRef(null);
 const cx=560,cy=255;
 const hs=publications.flatMap(p=>p.hypotheses.filter(h=>h.hypothesis_dimension===dimension).map(h=>({p,h})));
 const nodes=[];const edges=[];
 if(!dimension){
  nodes.push({id:'root',x:cx,y:cy,type:'root',text:'Biotic resistance'});
  dimensions.forEach(([id,l],i)=>{
   const a=-Math.PI/2+i*Math.PI/3;
   const papers=publications.filter(p=>p.hypotheses.some(h=>h.hypothesis_dimension===id)).length;
   nodes.push({id,x:cx+Math.cos(a)*345,y:cy+Math.sin(a)*172,type:'dimension',text:l,sub:papers+' '+(papers===1?'study':'studies')});
   edges.push(['root',id]);
  });
 } else {
  nodes.push({id:'root',x:105,y:cy,type:'root',text:'Biotic resistance',sub:'All dimensions'});
  nodes.push({id:dimension,x:340,y:cy,type:'dimension',text:dimensionLabel(dimension),sub:'Selected dimension'});
  edges.push(['root',dimension]);
  hs.forEach(({p,h},i)=>{
   const y=hs.length===1?cy:hs.length===2?145+i*220:90+i*165;
   nodes.push({id:h.hypothesis_id,x:650,y,type:'hypothesis',text:hypothesisTitle(h),sub:label(h.formulation_type),hypothesis:h.hypothesis_id});
   nodes.push({id:p.publication_code,x:990,y,type:'paper',text:p.short_citation,hypothesis:h.hypothesis_id});
   edges.push([dimension,h.hypothesis_id],[h.hypothesis_id,p.publication_code]);
  });
 }
 const map=new Map(nodes.map(n=>[n.id,n]));
 const related=new Set(!focus?nodes.map(n=>n.id):nodes.filter(n=>!n.hypothesis||n.hypothesis===focus).map(n=>n.id));
 function start(e){if(e.target.closest('button'))return;drag.current={x:e.clientX,y:e.clientY,left:viewport.current.scrollLeft,top:viewport.current.scrollTop};e.currentTarget.setPointerCapture(e.pointerId);}
 function move(e){if(!drag.current)return;viewport.current.scrollLeft=drag.current.left-(e.clientX-drag.current.x);viewport.current.scrollTop=drag.current.top-(e.clientY-drag.current.y);}
 function reset(){setZoom(1);onDimension(null);viewport.current.scrollTo(0,0);}
 function activate(n){if(n.type==='root'){reset();return;} if(n.type==='dimension'){onDimension(n.id);setZoom(1);viewport.current.scrollTo(0,0);return;}onFocus(focus===n.hypothesis?null:n.hypothesis);}
 return <div className="network-wrap">
 <div className="network-tools"><div className="graph-legend"><span><i className="legend-root"/> Target</span><span><i className="legend-dimension"/> Dimension</span>{dimension&&<><span><i className="legend-hypothesis"/> Research hypothesis / question</span><span><i className="legend-paper"/> Publication</span></>}</div><div className="zoom-tools"><button className="icon-button" aria-label="Zoom out" onClick={()=>setZoom(z=>Math.max(.7,z-.15))}><ZoomOut size={18}/></button><span>{Math.round(zoom*100)}%</span><button className="icon-button" aria-label="Zoom in" onClick={()=>setZoom(z=>Math.min(1.9,z+.15))}><ZoomIn size={18}/></button><button className="icon-button" aria-label="Reset graph" onClick={reset}><RotateCcw size={17}/></button></div></div>
 <div className="graph-breadcrumb"><button onClick={reset}>Biotic resistance</button>{dimension&&<><span aria-hidden="true">/</span><button onClick={()=>onFocus(null)}>{dimensionLabel(dimension)}</button>{focus&&<><span aria-hidden="true">/</span><strong>{hypothesisTitle(hs.find(({h})=>h.hypothesis_id===focus).h)}</strong></>}</>}</div>
 <div className="network-scroll" ref={viewport} onPointerDown={start} onPointerMove={move} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
 <div className={'graph-size '+(dimension?'branch-size':'overview-size')} style={{width:zoom*100+'%',minWidth:(dimension?900:660)*zoom,height:510*zoom}}><div className="graph-canvas layered-canvas">
 <svg className="graph-edges" viewBox="0 0 1120 510" preserveAspectRatio="none" aria-hidden="true">{edges.map(([a,b])=><line key={a+b} x1={map.get(a).x} y1={map.get(a).y} x2={map.get(b).x} y2={map.get(b).y} stroke={related.has(a)&&related.has(b)?'#7c8790':'#dedfdc'} strokeWidth={related.has(a)&&related.has(b)?2:1} strokeDasharray={map.get(b).type==='paper'?'5 5':undefined}/>)}</svg>
 {nodes.map(n=><button type="button" className={'graph-node '+n.type+(!related.has(n.id)?' faded':'')+((focus&&n.hypothesis===focus)||(n.type==='dimension'&&n.id===dimension)?' active':'')} style={{left:n.x/1120*100+'%',top:n.y/510*100+'%'}} key={n.id} aria-pressed={Boolean((focus&&n.hypothesis===focus)||(n.type==='dimension'&&n.id===dimension))} onClick={()=>activate(n)}><span>{n.text}</span>{n.sub&&<small>{n.sub}</small>}</button>)}
 </div></div></div>
 <p className="muted compact">{dimension?'Select a hypothesis or publication to focus its linked findings; select Biotic resistance to return to all dimensions.':'Select a research dimension to reveal the linked hypotheses and publications.'} Drag empty space to pan at higher zoom.</p></div>;
}
function NetworkDetails({dimension,focus}){
 if(!dimension)return <section className="research-panel"><h2>Explore by research dimension</h2><p className="muted">Choose a dimension in the graph to compare how the studies define it, measure it and interpret the evidence.</p></section>;
 const matching=publications.flatMap(p=>p.hypotheses.filter(h=>h.hypothesis_dimension===dimension&&(!focus||h.hypothesis_id===focus)).map(h=>({p,h})));
 const info=analysis[dimension];
 return <section className="research-panel"><div className="results-bar"><h2>{dimensionLabel(dimension)}</h2><span>{matching.length} linked {matching.length===1?'hypothesis / question':'hypotheses / questions'}</span></div>
 <div className="network-interpretation">{['meaning','measurement','context'].map(k=><div className="analysis-item" key={k}><span className={'analysis-tag '+k}>{label(k)}</span><p>{info[k]}</p></div>)}<div className="analysis-conclusion"><strong>Cross-study interpretation</strong><p>{info.inference}</p></div></div>
 <div className="network-detail-grid">{matching.map(({p,h})=><article className={'network-detail paper-'+p.publication_code} key={h.hypothesis_id}><small>{p.short_citation} · {label(h.formulation_type)}</small><h3>{hypothesisTitle(h)}</h3><p>{h.hypothesis_statement}</p><Assessment assessment={h.assessment} compact/><ul className="network-test-list">{h.tests.map(t=><li key={t.test_id}>{testTitle(t)}</li>)}</ul><EvidenceCounts records={allEvidence.filter(r=>r.hypothesis===h)}/><div className="network-detail-actions"><Link className="inline-link" to={'/studies/'+p.publication_code+'?h='+h.hypothesis_id}>Explore HOCE →</Link><Link className="inline-link" to={'/evidence?paper='+p.publication_code+'&dimension='+dimension}>View evidence →</Link></div></article>)}</div></section>;
}
function MetricExamples(){
 const charts=[{title:'Within-lake native–invasive richness correlations (2007)',note:'60 lakes with invasive species in sampled plots. Categories reflect statistical significance.',items:[['Negative',16,60,'supporting'],['Positive',7,60,'contradicting'],['Not significant',37,60,'neutral']],refs:['P1-S13','P1-S25']},
 {title:'Colonization with and without native plants',note:'Percent of mesocosms with at least one invader fragment rooted in sediment. 2018: 4/6 bare, 5/66 planted; 2020: 5/6 bare, 38/42 planted. Separate experiments, not pooled.',items:[['2018 bare sediment',66.7,100,'neutral'],['2018 planted',7.6,100,'supporting'],['2020 bare sediment',83.3,100,'neutral'],['2020 planted',90.5,100,'neutral']],refs:allEvidence.filter(r=>['P2-T01','P3-T01'].includes(r.test.test_id)).flatMap(r=>r.evidence.source_refs)}];
 return <div className="metric-grid">{charts.map(c=><article className="research-panel" key={c.title}><h3>{c.title}</h3><p className="muted">{c.note}</p>{c.items.map(([n,v,max,d])=><div className="bar-row" key={n}><span>{n}</span><div className="bar-track"><div className={'bar-fill '+d} style={{width:v/max*100+'%'}}/></div><strong>{v}{max===100?'%':''}</strong></div>)}<SourceRefs refs={[...new Set(c.refs)]}/></article>)}</div>;
}
export default function Compare(){
 const [view,setView]=useState('table');const [filter,setFilter]=useState('all');const [dimension,setDimension]=useState(null);const [focus,setFocus]=useState(null);
 const rows=dimensions.filter(([d])=>filter==='all'||filter===d);
 return <div className="research-page"><header className="page-heading"><h1>Compare studies</h1><p>Compare the meaning, measurement and context of biotic resistance across the three freshwater publications.</p></header>
 <div className="insight-strip"><strong>Why do the studies differ?</strong><p>Richness, abundance, community presence and similarity are distinct hypotheses or predictors. A field correlation, experimental colonization and invader growth are not equivalent outcomes. The comparison separates these differences instead of pooling the results.</p></div>
 <div className="compare-controls"><div className="segmented"><button className={view==='table'?'active':''} onClick={()=>setView('table')}><Table2 size={17}/> Comparison table</button><button className={view==='network'?'active':''} onClick={()=>setView('network')}><Network size={17}/> Network view</button></div>{view==='table'&&<label>Research dimension <select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All dimensions</option>{dimensions.map(([d,l])=><option key={d} value={d}>{l}</option>)}</select></label>}</div>
 {view==='table'?<><div className="table-scroll"><table className="comparison-table"><thead><tr><th>Research dimension</th>{publications.map(p=><th className={'paper-column paper-'+p.publication_code} key={p.publication_code}><Link to={'/studies/'+p.publication_code}>{p.short_citation}</Link><small>{label(p.context.study_environment)}</small></th>)}</tr></thead><tbody>{rows.map(([d,l])=><tr key={d}><th scope="row">{l}</th>{publications.map(p=>{const hypotheses=p.hypotheses.filter(h=>h.hypothesis_dimension===d);return <td key={p.publication_code}>{hypotheses.length?hypotheses.map(h=><div key={h.hypothesis_id}><Link className="inline-link" to={'/studies/'+p.publication_code+'?h='+h.hypothesis_id}>{hypothesisTitle(h)}</Link><p>{h.hypothesis_statement}</p><small>Outcome: {h.response_concept}</small><Assessment assessment={h.assessment} compact/><EvidenceCounts records={dimensionEvidence(p,d)}/><Link className="inline-link small" to={'/evidence?paper='+p.publication_code+'&dimension='+d}>View evidence →</Link></div>):<span className="not-tested">Not directly tested</span>}</td>})}</tr>)}</tbody></table></div>
 <section><h2>Interpretive comparison</h2><p className="muted">Analyst synthesis from the linked HOCE records, not additional paper quotations.</p><div className="analysis-grid">{rows.map(([d,l])=><article className="research-panel" key={d}><h3>{l}</h3>{['meaning','measurement','context'].map(k=><div className="analysis-item" key={k}><span className={'analysis-tag '+k}>{label(k)}</span><p>{analysis[d][k]}</p></div>)}<div className="analysis-conclusion"><strong>Interpretation</strong><p>{analysis[d].inference}</p><Link className="inline-link" to={'/evidence?dimension='+d}>Inspect underlying evidence →</Link></div></article>)}</div></section></>:<><Graph dimension={dimension} focus={focus} onDimension={d=>{setDimension(d);setFocus(null);}} onFocus={setFocus}/><NetworkDetails dimension={dimension} focus={focus}/></>}
 <section><h2>Illustrative quantitative results</h2><MetricExamples/></section><p className="muted compact">Evidence records may include multiple outcomes from the same tests. Counts do not measure study quality, effect size or independent replication.</p></div>;
}
