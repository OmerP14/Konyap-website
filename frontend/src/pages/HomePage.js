import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import TrustIndicators from '@/components/TrustIndicators';
import KonyaMap from '@/components/KonyaMap';
import FeaturedProjects from '@/components/FeaturedProjects';
import QualityMaterials from '@/components/QualityMaterials';
import Footer from '@/components/Footer';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div data-testid="home-page">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://static.prod-images.emergentagent.com/jobs/1b327e7c-19cf-4c85-bed7-e7541620f8e8/images/337002ad1bbfa3da65d4a836bd68083817a5d8d79666e2c3d8889879f640a6ee.png)'
          }}
        />
        <div className="absolute inset-0 hero-overlay" />
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ willChange: 'transform, opacity' }}
          >
            <h1 className="font-light text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-none text-[#F5F5F7] mb-6">
              Geleceği İnşa Ediyoruz
            </h1>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              Konya'nın en prestijli lokasyonlarında, mimari mükemmellik ve mühendislik hassasiyetiyle yaşam alanları yaratıyoruz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/projeler')}
                className="bg-[#C5A059] hover:bg-[#D4AF37] text-black px-8 py-4 text-sm font-medium transition-all duration-200 hover:scale-105"
                data-testid="hero-cta-button"
              >
                Projelerimizi Keşfedin
              </button>
              <button
                onClick={() => navigate('/iletisim')}
                className="bg-transparent border border-white/30 hover:border-white text-[#F5F5F7] px-8 py-4 text-sm font-medium transition-all duration-200"
                data-testid="hero-secondary-button"
              >
                İletişime Geçin
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Positioning */}
      <section className="py-32 bg-[#050505]" data-testid="brand-positioning-section">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-6">KİMLİK</p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-8">
              Güçlü Temeller,
              <br />
              Güçlü Yaşamlar
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed">
              15 yılı aşkın sektör deneyimimizle, Konya'nın en saygın inşaat firmalarından biri olarak konumlandık. Her projede kalite, güvenilirlik ve mimari estetik anlayışını bir araya getiriyoruz. Müşterilerimize sadece ev değil, güvenli ve konforlu yaşam alanları sunuyoruz.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <TrustIndicators />

      {/* Konya Map */}
      <KonyaMap />

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Quality Materials */}
      <QualityMaterials />

      {/* CTA Section */}
      <section className="py-32 bg-[#050505]" data-testid="cta-section">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glassmorphic p-12 md:p-16 text-center"
          >
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Hayalinizdeki Evi
              <br />
              Birlikte İnşa Edelim
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              Uzman ekibimiz sizinle iletişime geçmek için hazır. Projelerimiz hakkında detaylı bilgi alın.
            </p>
            <button
              onClick={() => navigate('/iletisim')}
              className="bg-[#C5A059] hover:bg-[#D4AF37] text-black px-10 py-4 text-sm font-medium transition-all duration-200 hover:scale-105"
              data-testid="final-cta-button"
            >
              Hemen İletişime Geçin
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
