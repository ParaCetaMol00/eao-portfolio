import { Navigate, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import PortfolioProject from './pages/PortfolioProject.jsx';
import LandingClone from './pages/LandingClone.jsx';
import JsMini from './pages/JsMini.jsx';
import Calculator from './pages/Calculator.jsx';
import StudentRegistry from './pages/StudentRegistry.jsx';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/portfolio" element={<PortfolioProject />} />
        <Route path="/projects/landing-clone" element={<LandingClone />} />
        <Route path="/projects/js-mini" element={<JsMini />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/student-registry" element={<StudentRegistry />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
