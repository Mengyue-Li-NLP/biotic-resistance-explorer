import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Overview from './pages/Overview';
import Studies from './pages/Studies';
import StudyDetail from './pages/StudyDetail';
import Compare from './pages/Compare';
import Evidence from './pages/Evidence';
import './styles/research.css';
import './styles/clarity.css';
import './styles/palette.css';
import './styles/assessment.css';

function ScrollReset(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return null;}
export default function App(){
 return <HashRouter><ScrollReset/><Navbar/><main className="main-container"><Routes>
 <Route path="/" element={<Overview/>}/><Route path="/studies" element={<Studies/>}/><Route path="/studies/:publicationCode" element={<StudyDetail/>}/><Route path="/compare" element={<Compare/>}/><Route path="/evidence" element={<Evidence/>}/><Route path="*" element={<Overview/>}/>
 </Routes></main><footer className="app-footer">Biotic Resistance Explorer · Three freshwater studies · HOCE research prototype</footer></HashRouter>;
}
