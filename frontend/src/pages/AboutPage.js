import { motion } from 'framer-motion';
import { Target, Award, Users, TrendingUp } from 'lucide-react';
import Footer from '@/components/Footer';

const AboutPage = () => {
  const values = [
    {
      icon: Target,
      title: 'Vizyon',
      description: 'Türkiye\'nin önde gelen inşaat firmalarından biri olmak ve yaşam kalitesini yükseltmek.',
      testId: 'value-vision'
    },
    {
      icon: Award,
      title: 'Kalite',
      description: 'Her projede en yüksek kalite standartlarını koruyarak mükemmellik sağlamak.',
      testId: 'value-quality'
    },
    {
      icon: Users,
      title: 'Müşteri Odaklı',
      description: 'Müşteri memnuniyetini her zaman ön planda tutarak güven inşa etmek.',
      testId: 'value-customer'
    },
    {
      icon: TrendingUp,
      title: 'İnovasyon',
      description: 'Modern teknolojileri ve yenilikçi çözümleri projelerimize entegre etmek.',
      testId: 'value-innovation'
    }
  ];

  return (
    <div data-testid="about-page">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden" data-testid="about-hero">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=srgb&fm=jpg&q=85)'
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
              Hakkımızda
            </h1>
            <p className="text-[#86868B] text-base md:text-lg">
              Konya'nın güvenilir inşaat ortağı
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-32 bg-[#050505]" data-testid="about-story-section">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">HİKAYEMİZ</p>
              <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
                15 Yıllık
                <br />
                Güven ve Deneyim
              </h2>
              <div className="space-y-4 text-[#86868B] text-base leading-relaxed">
                <p>
                  Konya İnşaat Mühendislik, 2010 yılında kuruluşundan bu yana Konya'nın en prestijli lokasyonlarında kaliteli ve güvenilir yapılar inşa etmektedir.
                </p>
                <p>
                  Sektördeki deneyimimiz ve uzman kadromuzla, her projede müşteri memnuniyetini en üst seviyede tutmayı hedefliyoruz. Mimari estetik, mühendislik hassasiyeti ve kaliteli malzeme kullanımı ilkelerimizin temelini oluşturur.
                </p>
                <p>
                  Bugüne kadar 40'tan fazla projeyi başarıyla tamamladık ve 100'den fazla aileye güvenli, konforlu yaşam alanları sunduk.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px]"
            >
              <img
                src="https://images.unsplash.com/photo-1768223933860-6d62bc5b2ff3?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="About Us"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-[#111111]" data-testid="about-values-section">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">DEĞERLERİMİZ</p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7]">
              Neye İnanıyoruz
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                  data-testid={value.testId}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#C5A059]/10 mb-6">
                    <Icon size={28} className="text-[#C5A059]" />
                  </div>
                  <h3 className="text-[#F5F5F7] text-xl font-light mb-3">{value.title}</h3>
                  <p className="text-[#86868B] text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
