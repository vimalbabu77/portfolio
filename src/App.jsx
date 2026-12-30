import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import Home from './pages/Home';
import About from './pages/About';
import Education from './pages/Education';
import Skills from './pages/Skills';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import WebAiEngineering from './pages/WebAiEngineering';
import ItOperationsSupport from './pages/ItOperationsSupport';
import ProjectOneCom from './pages/portfolio/ProjectOneCom';
import ProjectIpseos from './pages/portfolio/ProjectIpseos';
import ProjectSoftSat from './pages/portfolio/ProjectSoftSat';
import ProjectNadia from './pages/portfolio/ProjectNadia';
import ProjectSikologia from './pages/portfolio/ProjectSikologia';
import ProjectFlabba from './pages/portfolio/ProjectFlabba';
import ProjectHighEx from './pages/portfolio/ProjectHighEx';
import ProjectGlobalTT from './pages/portfolio/ProjectGlobalTT';
import ProjectShuttleIQ from './pages/portfolio/ProjectShuttleIQ';
import ProjectPerridon from './pages/portfolio/ProjectPerridon';
import ProjectCreativeProf from './pages/portfolio/ProjectCreativeProf';
import ProjectMusician from './pages/portfolio/ProjectMusician';
import ProjectItOps from './pages/portfolio/ProjectItOps';

const App = () => {
    return (
        <Router basename="/portfolio/">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/education" element={<Education />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/portfolio/onecom" element={<ProjectOneCom />} />
                <Route path="/portfolio/ipseos" element={<ProjectIpseos />} />
                <Route path="/portfolio/softsat" element={<ProjectSoftSat />} />
                <Route path="/portfolio/nadia" element={<ProjectNadia />} />
                <Route path="/portfolio/sikologia" element={<ProjectSikologia />} />
                <Route path="/portfolio/flabba" element={<ProjectFlabba />} />
                <Route path="/portfolio/highex" element={<ProjectHighEx />} />
                <Route path="/portfolio/globaltt" element={<ProjectGlobalTT />} />
                <Route path="/portfolio/shuttleiq" element={<ProjectShuttleIQ />} />
                <Route path="/portfolio/perridon" element={<ProjectPerridon />} />
                <Route path="/portfolio/creativeprof" element={<ProjectCreativeProf />} />
                <Route path="/portfolio/musician" element={<ProjectMusician />} />
                <Route path="/portfolio/it-operations/one-com" element={<ProjectItOps companyKey="one-com" />} />
                <Route path="/portfolio/it-operations/globaltt" element={<ProjectItOps companyKey="globaltt" />} />
                <Route path="/portfolio/it-operations/awawdeh" element={<ProjectItOps companyKey="awawdeh" />} />
                <Route path="/portfolio/it-operations/pkdas" element={<ProjectItOps companyKey="pkdas" />} />
                <Route path="/it-operations/one-com" element={<ProjectItOps companyKey="one-com" />} />
                <Route path="/it-operations/globaltt" element={<ProjectItOps companyKey="globaltt" />} />
                <Route path="/it-operations/awawdeh" element={<ProjectItOps companyKey="awawdeh" />} />
                <Route path="/it-operations/pkdas" element={<ProjectItOps companyKey="pkdas" />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/web-ai-engineering" element={<WebAiEngineering />} />
                <Route path="/it-operations-support" element={<ItOperationsSupport />} />
                {/* Add other routes here */}
            </Routes>
        </Router>
    );
};

export default App;