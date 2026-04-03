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

      {/* Material Quality & Construction Standards Section - Enhanced */}
      <section className="py-32 bg-[#000000] relative overflow-hidden" data-testid="material-standards-section">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1410] to-[#000000]" />
        
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-6 font-light">MALZEME KALİTESİ</p>
            <h2 className="font-light text-4xl md:text-5xl lg:text-6xl tracking-tighter text-[#F5F5F7] mb-8 leading-tight">
              Yapının Gücü,<br/>Yaşamın Kalitesi
            </h2>
            <p className="text-[#86868B] text-base md:text-lg font-light leading-relaxed max-w-3xl mx-auto mb-8">
              Güçlü yapı sistemlerinden zarif iç mekan detaylarına kadar her malzemeyi özenle seçiyoruz.
            </p>
            {/* Signature Statement */}
            <div className="inline-block bg-gradient-to-r from-[#C5A059]/10 via-[#C5A059]/5 to-transparent backdrop-blur-sm border-l-2 border-[#C5A059] px-4 md:px-8 py-4 max-w-full">
              <p className="text-[#F5F5F7] text-lg md:text-2xl font-light italic">
                "Yapının gücü temelden, yaşam kalitesi detaylardan gelir."
              </p>
            </div>
          </motion.div>

          {/* Part 1: Structural Quality */}
          <div className="mb-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h3 className="text-[#F5F5F7] text-3xl font-light tracking-tight mb-4 text-center">
                Yapısal Güç ve Dayanıklılık
              </h3>
              <p className="text-[#86868B] text-base font-light text-center max-w-2xl mx-auto">
                Her yapımızın temeli, onlarca yıl boyunca güvenle ayakta kalacak malzemelerle inşa edilir.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Concrete */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative h-80 overflow-hidden mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=800"
                    alt="Premium Concrete"
                    className="w-full h-full object-cover image-hover-zoom"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-[#F5F5F7] text-2xl font-light tracking-tight mb-2">Beton & Temel</h4>
                    <p className="text-[#86868B] text-sm font-light">Yapının omurgası</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                    C35 - C40 yüksek dayanım beton
                  </li>
                  <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                    Depreme dayanıklı formül
                  </li>
                  <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                    TSE sertifikalı üretim
                  </li>
                </ul>
              </motion.div>

              {/* Steel */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative h-80 overflow-hidden mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1565008576549-57569a49371d?q=85&w=800"
                    alt="Premium Steel"
                    className="w-full h-full object-cover image-hover-zoom"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-[#F5F5F7] text-2xl font-light tracking-tight mb-2">Çelik Taşıyıcı</h4>
                    <p className="text-[#86868B] text-sm font-light">Güvenli yapı sistemleri</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                    S420 kalite nervürlü inşaat demiri
                  </li>
                  <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                    Korozyona dayanıklı çelik
                  </li>
                  <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                    Uluslararası standartlar
                  </li>
                </ul>
              </motion.div>

              {/* Insulation */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative h-80 overflow-hidden mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=85&w=800"
                    alt="Insulation Systems"
                    className="w-full h-full object-cover image-hover-zoom"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-[#F5F5F7] text-2xl font-light tracking-tight mb-2">Yalıtım & Pencere</h4>
                    <p className="text-[#86868B] text-sm font-light">Enerji verimliliği</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                    Yüksek ısı yalıtım performansı
                  </li>
                  <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                    Premium PVC pencere sistemleri
                  </li>
                  <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                    Su yalıtımı garantisi
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#C5A059]/30 to-transparent mb-32" />

          {/* Part 2: Interior Quality */}
          <div className="mb-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h3 className="text-[#F5F5F7] text-3xl font-light tracking-tight mb-4 text-center">
                İç Mekan Kalitesi ve Yaşam Konforu
              </h3>
              <p className="text-[#86868B] text-base font-light text-center max-w-2xl mx-auto">
                Günlük yaşamınızda dokunduğunuz her yüzey, kullandığınız her detay kaliteyi yansıtır.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Marble & Stone */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative h-72 overflow-hidden mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1615971677499-5467cbab01c0?q=85&w=800"
                    alt="Marble and Natural Stone"
                    className="w-full h-full object-cover image-hover-zoom"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h4 className="text-[#F5F5F7] text-lg font-light tracking-tight">Mermer & Doğal Taş</h4>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  <li className="text-[#86868B] text-xs font-light flex items-center gap-2">
                    <div className="w-0.5 h-0.5 rounded-full bg-[#C5A059]" />
                    Birinci sınıf mermer seçimi
                  </li>
                  <li className="text-[#86868B] text-xs font-light flex items-center gap-2">
                    <div className="w-0.5 h-0.5 rounded-full bg-[#C5A059]" />
                    Doğal taş yüzeyler
                  </li>
                </ul>
              </motion.div>

              {/* Flooring */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative h-72 overflow-hidden mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=800"
                    alt="Premium Flooring"
                    className="w-full h-full object-cover image-hover-zoom"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h4 className="text-[#F5F5F7] text-lg font-light tracking-tight">Zemin Kaplamaları</h4>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  <li className="text-[#86868B] text-xs font-light flex items-center gap-2">
                    <div className="w-0.5 h-0.5 rounded-full bg-[#C5A059]" />
                    Premium laminat parke
                  </li>
                  <li className="text-[#86868B] text-xs font-light flex items-center gap-2">
                    <div className="w-0.5 h-0.5 rounded-full bg-[#C5A059]" />
                    Yüksek kalite seramik
                  </li>
                </ul>
              </motion.div>

              {/* Kitchen & Bath */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative h-72 overflow-hidden mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1556911220-bff31c812dba?q=85&w=800"
                    alt="Kitchen and Bathroom"
                    className="w-full h-full object-cover image-hover-zoom"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h4 className="text-[#F5F5F7] text-lg font-light tracking-tight">Mutfak & Banyo</h4>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  <li className="text-[#86868B] text-xs font-light flex items-center gap-2">
                    <div className="w-0.5 h-0.5 rounded-full bg-[#C5A059]" />
                    Modern mutfak tezgahları
                  </li>
                  <li className="text-[#86868B] text-xs font-light flex items-center gap-2">
                    <div className="w-0.5 h-0.5 rounded-full bg-[#C5A059]" />
                    Premium banyo seramikleri
                  </li>
                </ul>
              </motion.div>

              {/* Interior Details */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative h-72 overflow-hidden mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?q=85&w=800"
                    alt="Interior Details"
                    className="w-full h-full object-cover image-hover-zoom"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h4 className="text-[#F5F5F7] text-lg font-light tracking-tight">İç Detaylar</h4>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  <li className="text-[#86868B] text-xs font-light flex items-center gap-2">
                    <div className="w-0.5 h-0.5 rounded-full bg-[#C5A059]" />
                    Kaliteli kapı ve kasalar
                  </li>
                  <li className="text-[#86868B] text-xs font-light flex items-center gap-2">
                    <div className="w-0.5 h-0.5 rounded-full bg-[#C5A059]" />
                    Zarif aydınlatma sistemleri
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Quality Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-[#C5A059]/5 to-transparent backdrop-blur-xl border border-[#C5A059]/20 p-6 md:p-12">
              <p className="text-[#F5F5F7] text-base md:text-2xl font-light leading-relaxed mb-8 text-center">
                Yapılarımızda kullandığımız her malzeme, hem yapısal güvenlik hem de günlük yaşam konforu için özenle seçilir. 
                Sağlam temelden zarif iç mekanlara kadar her detay, uzun vadeli değer ve kaliteli yaşam için tasarlanır.
              </p>
              <p className="text-[#C5A059] text-sm tracking-wider uppercase font-light text-center">
                — Konyap Mühendislik Malzeme Kalite Standardı
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#050505]" data-testid="cta-section">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glassmorphic p-8 md:p-16 text-center"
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
