import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Footer from '@/components/Footer';

const ProjectsPage = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('Tümü');

  const filters = ['Tümü', 'Tamamlandı', 'Devam Ediyor', 'Planlama'];

  const projects = [
    {
      title: 'Meram Vadi Konakları',
      location: 'Meram',
      status: 'Tamamlandı',
      year: '2023',
      units: '48 Konut',
      area: '12.500 m²',
      image: 'https://images.unsplash.com/photo-1774685110718-c5b4fe026144?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Modern mimari ve yeşil alanlarla tasarlanmış, doğayla iç içe lüks villa kompleksi. Geniş bahçeler, özel yüzme havuzları ve premium peyzaj tasarımıyla ailelere huzurlu bir yaşam sunuyor.',
      featured: true,
      testId: 'project-1'
    },
    {
      title: 'Selçuklu Kule',
      location: 'Selçuklu',
      status: 'Devam Ediyor',
      year: '2025',
      units: '120 Konut',
      area: '28.000 m²',
      image: 'https://images.unsplash.com/photo-1758448511648-d7d8e1993c3f?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Şehir merkezinde yüksek standartlı rezidans projesi. Panoramik manzara, modern sosyal tesisler ve akıllı ev sistemleriyle donatılmış.',
      featured: false,
      testId: 'project-2'
    },
    {
      title: 'Karatay Modern',
      location: 'Karatay',
      status: 'Tamamlandı',
      year: '2024',
      units: '72 Konut',
      area: '18.000 m²',
      image: 'https://images.unsplash.com/photo-1758448501014-3a6068fb9d51?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Çağdaş yaşam konseptiyle kurgulanmış, modern mimari detaylar ve geniş sosyal alanlara sahip toplu konut projesi.',
      featured: false,
      testId: 'project-3'
    },
    {
      title: 'Meram Park Evleri',
      location: 'Meram',
      status: 'Tamamlandı',
      year: '2022',
      units: '36 Konut',
      area: '9.200 m²',
      image: 'https://images.unsplash.com/photo-1758448756880-01dbaf85597d?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Park manzaralı, geniş balkonlu ve açık mutfak konseptli modern aile konutları.',
      featured: false,
      testId: 'project-4'
    },
    {
      title: 'Selçuklu Residence',
      location: 'Selçuklu',
      status: 'Tamamlandı',
      year: '2023',
      units: '90 Konut',
      area: '22.000 m²',
      image: 'https://images.unsplash.com/photo-1760246964044-1384f71665b9?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Premium sosyal tesisler, fitness merkezi, yüzme havuzu ve çocuk oyun alanlarıyla donatılmış prestijli rezidans.',
      featured: false,
      testId: 'project-5'
    },
    {
      title: 'Karatay Plaza',
      location: 'Karatay',
      status: 'Planlama',
      year: '2026',
      units: 'Ticari',
      area: '15.000 m²',
      image: 'https://images.unsplash.com/photo-1758750436715-7019ef060f8b?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'A sınıfı ofisler, perakende alanları ve yeraltı otoparkıyla modern iş merkezi projesi.',
      featured: false,
      testId: 'project-6'
    }
  ];

  const filteredProjects = activeFilter === 'Tümü' 
    ? projects 
    : projects.filter(p => p.status === activeFilter);

  const featuredProject = projects[0];
  const gridProjects = filteredProjects.filter(p => !p.featured || activeFilter !== 'Tümü');

  return (
    <div data-testid="projects-page">
      {/* Hero - Featured Project */}
      <section className="relative h-[85vh] flex items-end overflow-hidden" data-testid="projects-hero">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${featuredProject.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/50 to-black/20" />
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 pb-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-light">ÖNE ÇIKAN PROJE</p>
            <h1 className="font-light text-5xl md:text-6xl lg:text-7xl tracking-tighter text-[#F5F5F7] mb-4 leading-tight">
              {featuredProject.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-[#86868B] text-sm font-light mb-6">
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-[#C5A059]" />
                {featuredProject.location}
              </span>
              <span>{featuredProject.year}</span>
              <span>{featuredProject.units}</span>
              <span>{featuredProject.area}</span>
              <span className="bg-[#C5A059]/90 text-black px-3 py-1 text-xs font-medium">
                {featuredProject.status}
              </span>
            </div>
            <p className="text-[#86868B] text-base md:text-lg font-light leading-relaxed max-w-3xl">
              {featuredProject.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-20 bg-[#050505]" data-testid="projects-grid-section">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-light">PORTFÖY</p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7]">
                Tüm Projeler
              </h2>
              
              {/* Filter Tabs */}
              <div className="flex gap-1 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide" data-testid="project-filters">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    data-testid={`filter-${filter.toLowerCase().replace(' ', '-')}`}
                    className={`px-4 md:px-5 py-2 text-sm font-light transition-all duration-300 whitespace-nowrap ${
                      activeFilter === filter
                        ? 'bg-[#C5A059] text-black'
                        : 'bg-transparent text-[#86868B] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Projects Grid - Staggered */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {gridProjects.map((project, index) => (
                <motion.div
                  key={project.testId}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`group cursor-pointer ${index === 0 && activeFilter === 'Tümü' ? 'md:col-span-2' : ''}`}
                  data-testid={project.testId}
                >
                  <div className={`relative overflow-hidden mb-6 ${
                    index === 0 && activeFilter === 'Tümü' ? 'h-[500px]' : 'h-[400px]'
                  }`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover image-hover-zoom"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    
                    {/* Status Badge */}
                    <div className="absolute top-6 right-6">
                      <span className={`px-4 py-1.5 text-xs font-medium tracking-wide ${
                        project.status === 'Tamamlandı' ? 'bg-[#C5A059]/90 text-black' :
                        project.status === 'Devam Ediyor' ? 'bg-[#F5F5F7]/90 text-black' :
                        'bg-[#333]/90 text-[#F5F5F7]'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    
                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <div className="flex items-center gap-2 text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-3">
                        <MapPin size={14} />
                        <span>{project.location}</span>
                      </div>
                      <h3 className="text-[#F5F5F7] text-3xl md:text-4xl font-light tracking-tight mb-3">{project.title}</h3>
                      <div className="flex flex-wrap gap-4 text-[#86868B] text-xs font-light mb-4">
                        <span>{project.year}</span>
                        <span className="text-[#C5A059]/50">|</span>
                        <span>{project.units}</span>
                        <span className="text-[#C5A059]/50">|</span>
                        <span>{project.area}</span>
                      </div>
                      <p className="text-[#86868B] text-sm leading-relaxed font-light max-w-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12"
          >
            {[
              { number: '300+', label: 'Teslim Edilen Konut' },
              { number: '40+', label: 'Tamamlanan Proje' },
              { number: '95.000 m²', label: 'Toplam İnşaat Alanı' },
              { number: '3', label: 'İlçede Aktif Proje' }
            ].map((stat, index) => (
              <div key={index} className="text-center" data-testid={`project-stat-${index}`}>
                <div className="text-gradient-gold text-3xl md:text-4xl font-light mb-2">{stat.number}</div>
                <div className="text-[#86868B] text-xs tracking-[0.15em] uppercase font-light">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-[#000000] relative overflow-hidden" data-testid="projects-cta">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1410] to-[#000000]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Yeni Projemiz Hakkında<br/>Bilgi Almak İster misiniz?
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-light">
              Satışa açık projelerimiz ve ödeme planları hakkında detaylı bilgi için bizimle iletişime geçin.
            </p>
            <button
              onClick={() => navigate('/iletisim')}
              className="group inline-flex items-center gap-3 bg-[#C5A059] hover:bg-[#D4AF37] text-black px-10 py-4 text-sm font-medium transition-all duration-200 hover:scale-105"
              data-testid="projects-cta-button"
            >
              İletişime Geçin
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
