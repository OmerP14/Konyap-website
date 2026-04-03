import { motion } from 'framer-motion';
import { Building2, HardHat, Ruler, ClipboardCheck, Lightbulb, Shield } from 'lucide-react';
import Footer from '@/components/Footer';

const ServicesPage = () => {
  const services = [
    {
      icon: Building2,
      title: 'Konut Projeleri',
      description: 'Modern mimari tasarımlarla yaşam alanları inşa ediyoruz. Villa, rezidans ve site projelerinde deneyimliyiz.',
      features: ['Villa projeleri', 'Rezidans yapıları', 'Toplu konut siteleri'],
      testId: 'service-residential'
    },
    {
      icon: HardHat,
      title: 'Ticari Yapılar',
      description: 'İş merkezleri, ofis binaları ve alışveriş kompleksleri gibi ticari projeleri gerçekleştiriyoruz.',
      features: ['Ofis binaları', 'Plaza projeleri', 'Ticaret merkezleri'],
      testId: 'service-commercial'
    },
    {
      icon: Ruler,
      title: 'İnşaat Mühendisliği',
      description: 'Statik hesaplama, zemin etüdü ve yapısal analiz hizmetleriyle güvenli projeler üretiyoruz.',
      features: ['Statik hesaplama', 'Zemin analizi', 'Yapısal denetim'],
      testId: 'service-engineering'
    },
    {
      icon: ClipboardCheck,
      title: 'Proje Yönetimi',
      description: 'Başlangıçtan teslimata kadar tüm inşaat sürecini profesyonelce yönetiyoruz.',
      features: ['Planlama', 'Koordinasyon', 'Kalite kontrol'],
      testId: 'service-management'
    },
    {
      icon: Lightbulb,
      title: 'Danışmanlık',
      description: 'İnşaat süreçlerinde teknik ve hukuki danışmanlık hizmetleri sunuyoruz.',
      features: ['Teknik danışmanlık', 'Hukuki destek', 'Yatırım analizi'],
      testId: 'service-consulting'
    },
    {
      icon: Shield,
      title: 'Kalite Güvence',
      description: 'Tüm projelerimizde TSE ve uluslararası standartlara uygun kalite kontrol uyguluyoruz.',
      features: ['TSE standartları', 'ISO sertifikaları', 'Kalite denetimi'],
      testId: 'service-quality'
    }
  ];

  return (
    <div data-testid="services-page">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden" data-testid="services-hero">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1766603636700-e9d80473f40f?crop=entropy&cs=srgb&fm=jpg&q=85)'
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
              Hizmetlerimiz
            </h1>
            <p className="text-[#86868B] text-base md:text-lg">
              Kapsamlı inşaat ve mühendislik çözümleri
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-32 bg-[#050505]" data-testid="services-list-section">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">ÇÖZÜMLER</p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Sunduğumuz Hizmetler
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Kapsamlı inşaat ve mühendislik hizmetlerimizle, projelerinizi baştan sona profesyonelce yönetiyoruz.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glassmorphic p-8 hover:border-[#C5A059]/50 transition-all duration-300"
                  data-testid={service.testId}
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#C5A059]/10 mb-6">
                    <Icon size={24} className="text-[#C5A059]" />
                  </div>
                  <h3 className="text-[#F5F5F7] text-2xl font-light mb-4">{service.title}</h3>
                  <p className="text-[#86868B] text-sm leading-relaxed mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-[#86868B] text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-32 bg-[#111111]" data-testid="services-process-section">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">SÜREÇ</p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7]">
              Nasıl Çalışıyoruz
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Keşif & Analiz', desc: 'İhtiyaçlarınızı dinler ve arazi analizi yaparız' },
              { step: '02', title: 'Tasarım & Planlama', desc: 'Projelerinizi mimarlar ve mühendislerle tasarlarız' },
              { step: '03', title: 'İnşaat & Uygulama', desc: 'Kalite standartlarıyla inşaat sürecini yönetiriz' },
              { step: '04', title: 'Teslim & Destek', desc: 'Projenizi teslim eder ve sonrası destek sağlarız' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
                data-testid={`process-step-${index + 1}`}
              >
                <div className="text-gradient-gold text-5xl font-light mb-4">{item.step}</div>
                <h3 className="text-[#F5F5F7] text-xl font-light mb-3">{item.title}</h3>
                <p className="text-[#86868B] text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
