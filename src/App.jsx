import { useEffect } from 'react';
import './App.css';
import NavBar from './components/NavBar/NavBar.jsx';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import SectionPage from './pages/SectionPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import Education from './sections/Education/Education.jsx';
import Publications from './sections/Publications/Publications.jsx';
import Awards from './sections/Awards/Awards.jsx';
import Work from './sections/Work-Experience/work.jsx';
import Projects from './sections/Projects/Projects.jsx';
import Skills from './sections/Skills/Skills.jsx';
import Extra from './sections/Extra/Extra.jsx';
import Contact from './sections/Contact/Contact.jsx';

function App() {
  const { pathname } = useLocation();

  // The router keeps the old scroll position, so start each page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<SectionPage component={Education} />} />
        <Route path="/publications" element={<SectionPage component={Publications} />} />
        <Route path="/awards" element={<SectionPage component={Awards} />} />
        <Route path="/experience" element={<SectionPage component={Work} />} />
        <Route path="/projects" element={<SectionPage component={Projects} />} />
        <Route path="/skills" element={<SectionPage component={Skills} />} />
        <Route path="/extra" element={<SectionPage component={Extra} />} />
        <Route path="/contact" element={<SectionPage component={Contact} />} />
        <Route path="/academic-record" element={<CoursesPage />} />
        <Route path="/courses" element={<CoursesPage />} />
      </Routes>
    </>
  );
}

export default App;
