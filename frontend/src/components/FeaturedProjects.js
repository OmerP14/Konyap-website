import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const FeaturedProjects = () => {
  const navigate = useNavigate();

  const projects = [
    {
      title: 'Meram Vadi Konakları',
      location: 'Meram',
      description: 'Modern mimari ve konforlu yaşam alanları',
      image: 'https://images.unsplash.com/photo-1768223933860-6d62bc5b2ff3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBleHRlcmlvcnxlbnwwfHx8fDE3NzUyMzc2ODV8MA&ixlib=rb-4.1.0&q=85',
      testId: 'project-meram-vadi'
    },
    {
      title: 'Selçuklu Kule',
      location: 'Selçuklu',
      description: 'Şehrin kalbinde prestijli yaşam',
      image: 'https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBleHRlcmlvcnxlbnwwfHx8fDE3NzUyMzc2ODV8MA&ixlib=rb-4.1.0&q=85',
      testId: 'project-selcuklu-kule'
    },
    {
      title: 'Karatay Modern',
      location: 'Karatay',
      description: 'Çağdaş tasarım ve üstün kalite',
      image: 'https://images.unsplash.com/photo-1766603636700-e9d80473f40f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBleHRlcmlvcnxlbnwwfHx8fDE3NzUyMzc2ODV8MA&ixlib=rb-4.1.0&q=85',
      testId: 'project-karatay-modern'
    }
  ];

  return (
    <section className="py-32 bg-[#050505]" data-testid="featured-projects-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">PROJELERİMİZ</p>
          <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
            Öne Çıkan Projeler
          </h2>
          <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Konya'nın en prestijli lokasyonlarında gerçekleştirdiğimiz projelerle, yaşam kalitesini yeniden tanımlıyoruz.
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
              onClick={() => navigate('/projeler')}
              data-testid={project.testId}
            >
              <div className="relative overflow-hidden h-96 mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover image-hover-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-2">{project.location}</p>
                  <h3 className="text-[#F5F5F7] text-2xl font-light tracking-tight">{project.title}</h3>
                </div>
              </div>
              <p className="text-[#86868B] text-sm leading-relaxed">{project.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button
            onClick={() => navigate('/projeler')}
            className="bg-[#C5A059] hover:bg-[#D4AF37] text-black px-8 py-3 text-sm font-medium transition-all duration-200 hover:scale-105"
            data-testid="view-all-projects-button"
          >
            Tüm Projeleri Görüntüle
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
