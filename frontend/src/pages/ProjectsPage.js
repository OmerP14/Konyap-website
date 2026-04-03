import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import Footer from '@/components/Footer';

const ProjectsPage = () => {
  const projects = [
    {
      title: 'Meram Vadi Konakları',
      location: 'Meram',
      status: 'Tamamlandı',
      year: '2023',
      units: '48 Konut',
      image: 'https://images.unsplash.com/photo-1768223933860-6d62bc5b2ff3?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Modern mimari ve yeşil alanlarla tasarlanmış lüks villa kompleksi.',
      testId: 'project-1'
    },
    {
      title: 'Selçuklu Kule',
      location: 'Selçuklu',
      status: 'Devam Ediyor',
      year: '2025',
      units: '120 Konut',
      image: 'https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Şehir merkezinde yüksek standartlı rezidans projesi.',
      testId: 'project-2'
    },
    {
      title: 'Karatay Modern',
      location: 'Karatay',
      status: 'Tamamlandı',
      year: '2024',
      units: '72 Konut',
      image: 'https://images.unsplash.com/photo-1766603636700-e9d80473f40f?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Çağdaş yaşam konseptiyle kurgulanmış toplu konut projesi.',
      testId: 'project-3'
    },
    {
      title: 'Meram Park Evleri',
      location: 'Meram',
      status: 'Tamamlandı',
      year: '2022',
      units: '36 Konut',
      image: 'https://images.unsplash.com/photo-1737033764140-fcd66828325e?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Park manzaralı aile konutları.',
      testId: 'project-4'
    },
    {
      title: 'Selçuklu Residence',
      location: 'Selçuklu',
      status: 'Tamamlandı',
      year: '2023',
      units: '90 Konut',
      image: 'https://images.unsplash.com/photo-1768223933860-6d62bc5b2ff3?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Premium sosyal tesisli rezidans.',
      testId: 'project-5'
    },
    {
      title: 'Karatay Plaza',
      location: 'Karatay',
      status: 'Planlama',
      year: '2026',
      units: 'Ticari',
      image: 'https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=srgb&fm=jpg&q=85',
      description: 'Modern ofis ve ticaret merkezi.',
      testId: 'project-6'
    }
  ];

  return (
    <div data-testid="projects-page">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden" data-testid="projects-hero">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1768223933860-6d62bc5b2ff3?crop=entropy&cs=srgb&fm=jpg&q=85)'
          }}
        />
        <div className="absolute inset-0 hero-overlay" />
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-light text-5xl md:text-6xl tracking-tighter text-[#F5F5F7] mb-4">
              Projelerimiz
            </h1>
            <p className="text-[#86868B] text-base md:text-lg">
              Konya'nın prestij adresleri
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-32 bg-[#050505]" data-testid="projects-grid-section">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">PORTFÖY</p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Tamamlanan ve Devam Eden Projeler
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Her biri özenle tasarlanmış ve titizlikle inşa edilmiş projelerimizi keşfedin.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                data-testid={project.testId}
              >
                <div className="relative overflow-hidden h-80 mb-6">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover image-hover-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 text-xs font-medium ${
                      project.status === 'Tamamlandı' ? 'bg-[#C5A059]/90 text-black' :
                      project.status === 'Devam Ediyor' ? 'bg-[#F5F5F7]/90 text-black' :
                      'bg-[#86868B]/90 text-white'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-2">
                      <MapPin size={14} />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="text-[#F5F5F7] text-2xl font-light tracking-tight mb-2">{project.title}</h3>
                    <div className="flex gap-4 text-[#86868B] text-xs">
                      <span>{project.year}</span>
                      <span>•</span>
                      <span>{project.units}</span>
                    </div>
                  </div>
                </div>
                <p className="text-[#86868B] text-sm leading-relaxed">{project.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
