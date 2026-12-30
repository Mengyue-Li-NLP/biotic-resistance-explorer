// Render the React pages with real data and routes without a browser.
// Does not replace the browser interaction smoke test.
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import assert from 'node:assert/strict';
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
const el = React.createElement;
try {
  const overview = (await server.ssrLoadModule('/src/pages/Overview.jsx')).default;
  const studies = (await server.ssrLoadModule('/src/pages/Studies.jsx')).default;
  const detail = (await server.ssrLoadModule('/src/pages/StudyDetail.jsx')).default;
  const compare = (await server.ssrLoadModule('/src/pages/Compare.jsx')).default;
  const evidence = (await server.ssrLoadModule('/src/pages/Evidence.jsx')).default;
  function render(url, path, Component) {
    return renderToStaticMarkup(el(MemoryRouter,{initialEntries:[url]},el(Routes,null,el(Route,{path,element:el(Component)}))));
  }
  assert.match(render('/','/',overview), /Biotic Resistance Hypothesis/);
  assert.match(render('/studies','/studies',studies), /Petruzzella/);
  const a = render('/studies/P3?h=P3-H02','/studies/:publicationCode',detail);
  assert.match(a,/Not supported/);assert.match(a,/Authors’ conclusion/);
  assert.equal((a.match(/class="evidence-kind kind-conditional"/g)||[]).length,4);
  assert.equal((a.match(/class="evidence-kind kind-mechanistic"/g)||[]).length,1);
  assert.match(render('/studies/P3?h=P3-H03','/studies/:publicationCode',detail),/Not supported/);
  assert.match(render('/studies/P1?h=P1-H01','/studies/:publicationCode',detail),/Showing all 5 findings/);
  assert.match(render('/studies/P1?h=P1-H01&direction=contradicting','/studies/:publicationCode',detail),/Showing 2 of 5 findings/);
  const c=render('/compare','/compare',compare);
  assert.equal((c.match(/assessment-box/g)||[]).length,12);
  assert.match(c,/rejects its richness hypothesis/);
  const e=render('/evidence','/evidence',evidence);
  assert.match(e,/75 of 75 evidence records/);
  assert.match(render('/evidence?type=mechanistic','/evidence',evidence),/4 of 75 evidence records/);
  assert.match(render('/evidence?type=mechanistic&direction=supporting','/evidence',evidence),/2 of 75 evidence records/);
  assert.match(render('/evidence?paper=P3&type=conditional','/evidence',evidence),/8 of 75 evidence records/);
  assert.match(render('/evidence?paper=P2&q=Unit%20caution','/evidence',evidence),/4 of 75 evidence records/);
  console.log('React render checks passed: all five pages, hypothesis assessments, source-linked data, result counts, and combined query filters.');
} finally { await server.close(); }
