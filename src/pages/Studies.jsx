import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { publications, stats, doi, design } from '../utils/data';
export default function Studies() {
 return <div className="research-page"><header className="page-heading"><h1>Studies</h1><p>Three freshwater studies, with publication details and their extracted hypothesis, test and evidence records.</p></header>
 <div className="publication-list">{publications.map(p=>{const s=stats(p);return <article className="publication-row" key={p.publication_code}>
 <div><div className="meta-line"><span>{p.short_citation}</span><span>{design(p)}</span><span>{p.context.location.country}</span></div><h2>{p.title}</h2><p className="muted"><i>{p.journal}</i> · {p.year}</p><a className="inline-link" href={doi(p)} target="_blank" rel="noreferrer">Original publication <ExternalLink size={14}/></a></div>
 <div className="publication-right"><div className="stat-row">{Object.entries(s).map(([k,v])=><div key={k}><strong>{v}</strong><span>{k}</span></div>)}</div><Link className="primary-button" to={'/studies/'+p.publication_code}>Explore study <ArrowRight size={17}/></Link></div>
 </article>})}</div></div>;
}
