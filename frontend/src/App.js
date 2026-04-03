import '@/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from '@/components/Header';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ServicesPage from '@/pages/ServicesPage';
import ProjectsPage from '@/pages/ProjectsPage';
import ContactPage from '@/pages/ContactPage';
import DreamsPage from '@/pages/DreamsPage';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hakkimizda" element={<AboutPage />} />
          <Route path="/hizmetler" element={<ServicesPage />} />
          <Route path="/projeler" element={<ProjectsPage />} />
          <Route path="/iletisim" element={<ContactPage />} />
          <Route path="/dreams" element={<DreamsPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
