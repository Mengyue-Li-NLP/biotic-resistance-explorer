import publicationData from '../data/publications.json';
import sourceData from '../data/sources.json';

export const publications = publicationData.publications;
export const sources = sourceData.sources;
export const sourceIndex = new Map(sources.map(s => [s.source_id, s]));
export const dimensions = [
  ['native_species_richness', 'Native species richness'],
  ['native_community_presence', 'Native community presence'],
  ['native_density_biomass', 'Native density / biomass'],
  ['ecological_similarity', 'Ecological similarity'],
  ['spatial_scale', 'Spatial scale'],
  ['environmental_heterogeneity', 'Environmental heterogeneity'],
];
export const dimensionLabel = id => dimensions.find(d => d[0] === id)?.[1] || label(id);
export const label = value => String(value ?? 'Not reported').replaceAll('_', ' ').replace(/^./, c => c.toUpperCase());
export const evidenceTypes = [['direct','Direct outcome'],['conditional','Conditional comparison'],['mechanistic','Indirect / mechanism']];
export const evidenceTypeLabel = value => evidenceTypes.find(([key])=>key===value)?.[1] || label(value);
export const directions = ['supporting', 'contradicting', 'neutral'];
export const allEvidence = publications.flatMap(paper => paper.hypotheses.flatMap(hypothesis =>
  hypothesis.tests.flatMap(test => test.evidence.map(evidence => ({ paper, hypothesis, test, evidence })))));
export const counts = records => Object.fromEntries(directions.map(d => [d, records.filter(r => (r.evidence || r).evidence_direction === d).length]));
export const stats = paper => ({
  hypotheses: paper.hypotheses.length,
  tests: paper.hypotheses.reduce((n,h) => n+h.tests.length,0),
  evidence: allEvidence.filter(r => r.paper === paper).length,
});
export const doi = paper => 'https://doi.org/' + paper.doi;
export const dimensionEvidence = (paper, dimension) => allEvidence.filter(r => r.paper === paper && r.hypothesis.hypothesis_dimension === dimension);
export const design = paper => paper.context.study_environment === 'natural_field' ? 'Observational field study' : 'Controlled mesocosm experiment';

// Presentation aliases only. Stable identifiers remain unchanged in the data and routes.
const hypothesisTitles = {
 'P1-H01':'Plot-level species richness','P1-H02':'Native plant abundance','P1-H03':'Spatial scale of richness patterns','P1-H04':'Environmental heterogeneity','P1-H05':'Native plant presence',
 'P2-H01':'Native community presence','P2-H02':'Species richness and diversity mechanisms','P2-H03':'Functional similarity (rooted plants)',
 'P3-H01':'Native community presence','P3-H02':'Native species richness','P3-H03':'Phylogenetic similarity (Egeria densa)','P3-H04':'Native community biomass',
};
const testTitles = {
 'P1-T01':'Plot-level native–invasive richness correlation','P1-T02':'Native abundance and invader occurrence','P1-T03':'Lake-level richness correlation','P1-T04':'County-level richness correlation','P1-T05':'Environmental variability and beta diversity','P1-T06':'Native presence and invader occurrence','P1-T07':'Pooled plot richness and sensitivity analysis','P1-T08':'Mean plot richness across lakes',
 'P2-T01':'Colonization: planted vs bare sediment','P2-T02':'Invader growth: native monocultures vs bare sediment','P2-T03':'Richness and root formation','P2-T04':'Richness and root biomass / allocation','P2-T05':'Richness and shoot biomass / growth rate','P2-T06':'Richness and native biomass','P2-T07':'Selection and complementarity effects','P2-T08':'Functional groups: root biomass / allocation','P2-T09':'Functional groups: shoot biomass / growth rate',
 'P3-T01':'Colonization: planted vs bare sediment','P3-T02':'Invader growth: planted vs bare sediment','P3-T03':'Richness and invader growth (including bare sediment)','P3-T04':'Richness and invader growth (planted only)','P3-T05':'Richness and native biomass','P3-T06':'Invader growth with vs without Egeria densa','P3-T07':'Growth across native monocultures','P3-T08':'Native biomass and invader biomass',
};
export const hypothesisTitle = h => hypothesisTitles[h.hypothesis_id] || dimensionLabel(h.hypothesis_dimension);
export const testTitle = t => testTitles[t.test_id] || t.operationalization.dependent_variables.map(v=>v.name).join(', ');
const sourceTopics = [
 ['Theory background','Richness and abundance questions','Study questions','Study setting','Survey dates and organisms','Lake selection bias','Boat surveys','Transect locations','Plot size and abundance score','Correlation across scales','Exclusion of empty plots','Abundance regression','Within-lake correlations','Whole-lake correlations','County correlations','Beta diversity','Native presence','Native abundance','Summary and interpretation','Concluding interpretation','Surveyed taxa and invaded lakes','Beta diversity calculation','Native presence estimates','Native abundance estimates','Within-lake correlation summary','Environmental heterogeneity prediction','Presence / absence coding','Pooled plot richness','Invader-only sensitivity analysis','Mean plot richness'],
 ['Native community presence','Richness and diversity mechanisms','Functional similarity','Experimental aims','Model invader','Native species and groups','Site, dates and setting','Initial plant density','Mesocosm and substrate','Richness levels','Treatment design','Groups and replication','Invader introduction','Propagule placement','Colonization definition','Colonization and growth measures','Colonization test and models','Native presence contrasts','Richness models','Functional group models','Diversity partitioning','Diversity effect definitions','Selection effect definition','Fixed and random effects','Colonization contrast','Monoculture contrasts','Root dry weight','Shoot dry weight','Root:shoot ratio','Relative growth rate','Richness and invader growth','Native biomass and diversity effects','Richness regression','Richness regression','Richness regression','Richness regression','Richness regression','Native biomass regression','Diversity effect partition','Functional group growth effects','Root:shoot result','Functional group comparison','Functional group comparison','Functional group comparison','Functional group comparison','Utricularia mortality caveat','Diversity effect interpretation','Limiting similarity interpretation','Nutrient conditions','Nutrient sensitivity','Comparison with Capers (2007)','Native biomass harvest','Author affiliation','Invader origin and growth form','Physical barrier mechanism','Richness hypothesis conclusion','Native presence conclusion'],
 ['Native community presence','Species richness','Phylogenetic similarity','Relatedness as a proxy','Scope and boundary conditions','Location, dates and duration','Model invader and native range','Native macrophytes','Mesocosm and substrate','Water conditions','Richness and block design','Initial native density','Propagule size and establishment','Invader introduction','Colonization definition','Harvest and growth measures','Native biomass harvest','Phylogenetic method','Phylogenetic software','Phylogenetic tree','Colonization test and models','Richness and biomass models','Treatment biomass','Native community presence','Richness including bare sediment','Richness excluding bare sediment','Presence of Egeria densa','Colonization comparison','Growth reductions','Richness with and without controls','Native biomass and richness','Richness regressions','Biomass regression','Egeria presence and monocultures','Individual monocultures','Monoculture results continued','Monoculture comparison','Monoculture comparison','Monoculture comparison','Monoculture comparison','Adventitious roots','Native presence interpretation','Richness interpretation','Productivity and mechanism','Limiting similarity interpretation','Utricularia canopy mechanism','Biomass and aquatic context','Comparison with temperate study','Petruzzella (2018) reference','Density / biomass literature','Capers (2007) reference','Growth rate equation'],
];
export function sourceDisplay(id) {
 const s=sourceIndex.get(id);
 if(!s) return {heading:'Source unavailable',topic:'',page:''};
 const match=id.match(/^P(\d+)-S(\d+)$/);
 const topic=match?sourceTopics[Number(match[1])-1]?.[Number(match[2])-1]:null;
 const figure=s.locator.match(/^(?:Figure|Table)\s+\d+[A-Za-z]?/i)?.[0];
 const section=s.section.split(' — ')[0].replace('Materials and Methods','Methods');
 return {heading:figure||section,topic:topic||s.locator,page:String(s.page)};
}
