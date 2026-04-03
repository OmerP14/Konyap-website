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

      {/* Material Quality & Construction Standards Section */}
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
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-6 font-light">MALZEME VE STANDARTLAR</p>
            <h2 className="font-light text-4xl md:text-5xl lg:text-6xl tracking-tighter text-[#F5F5F7] mb-8 leading-tight">
              Yapı Standartlarımız,<br/>Kalite Taahhüdümüz
            </h2>
            <p className="text-[#86868B] text-base md:text-lg font-light leading-relaxed max-w-3xl mx-auto">
              Her projemizde yalnızca test edilmiş, sertifikalı ve uzun ömürlü malzemeler kullanırız. 
              Çünkü biliyoruz ki, bugün kullandığımız malzemeler yarının güvenliğini belirler.
            </p>
          </motion.div>

          {/* Material Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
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
                  <h3 className="text-[#F5F5F7] text-2xl font-light tracking-tight mb-2">Beton Kalitesi</h3>
                  <p className="text-[#86868B] text-sm font-light">A+ kalite, yüksek dayanıklılık</p>
                </div>
              </div>
              <ul className="space-y-2">
                <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                  C35 - C40 beton sınıfı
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
                  <h3 className="text-[#F5F5F7] text-2xl font-light tracking-tight mb-2">Çelik Yapı</h3>
                  <p className="text-[#86868B] text-sm font-light">Güvenli, sağlam, uzun ömürlü</p>
                </div>
              </div>
              <ul className="space-y-2">
                <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                  S420 kalite nervürlü inşaat demiri
                </li>
                <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                  Korozyona dayanıklı
                </li>
                <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                  Uluslararası standartlara uygun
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
                  alt="Premium Materials"
                  className="w-full h-full object-cover image-hover-zoom"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-[#F5F5F7] text-2xl font-light tracking-tight mb-2">Yalıtım Sistemleri</h3>
                  <p className="text-[#86868B] text-sm font-light">Enerji verimliliği ve konfor</p>
                </div>
              </div>
              <ul className="space-y-2">
                <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                  Yüksek ısı yalıtım performansı
                </li>
                <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                  Su yalıtımı garantisi
                </li>
                <li className="text-[#F5F5F7] text-sm font-light flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                  Çevre dostu malzemeler
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Key Standards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-black/40 backdrop-blur-xl border border-[#C5A059]/10 p-10"
            >
              <h3 className="text-[#F5F5F7] text-2xl font-light tracking-tight mb-6">Yapısal Güvenlik</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#C5A059] mt-2 flex-shrink-0" />
                  <p className="text-[#86868B] text-sm font-light leading-relaxed">
                    Deprem yönetmeliğine tam uyum ve ileri düzey statik hesaplama
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#C5A059] mt-2 flex-shrink-0" />
                  <p className="text-[#86868B] text-sm font-light leading-relaxed">
                    Zemin etüdü ve jeolojik raporlara dayalı temel tasarımı
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#C5A059] mt-2 flex-shrink-0" />
                  <p className="text-[#86868B] text-sm font-light leading-relaxed">
                    Yangına ve doğal afetlere karşı koruma sistemleri
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-black/40 backdrop-blur-xl border border-[#C5A059]/10 p-10"
            >
              <h3 className="text-[#F5F5F7] text-2xl font-light tracking-tight mb-6">Uzun Ömür Garantisi</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#C5A059] mt-2 flex-shrink-0" />
                  <p className="text-[#86868B] text-sm font-light leading-relaxed">
                    Yıllar sonra bile değerini koruyan yapı kalitesi
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#C5A059] mt-2 flex-shrink-0" />
                  <p className="text-[#86868B] text-sm font-light leading-relaxed">
                    Minimum bakım gerektiren dayanıklı malzeme seçimi
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#C5A059] mt-2 flex-shrink-0" />
                  <p className="text-[#86868B] text-sm font-light leading-relaxed">
                    Sürdürülebilir ve geleceğe hazır yapı sistemleri
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Signature Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="bg-gradient-to-br from-[#C5A059]/5 to-transparent backdrop-blur-xl border border-[#C5A059]/20 p-12">
              <p className="text-[#F5F5F7] text-2xl md:text-3xl font-light italic leading-relaxed mb-6">
                "Kalite bizim için bir tercih değil, standarttır. Her yapı, uzun yıllar ayakta kalacak şekilde tasarlanır."
              </p>
              <p className="text-[#C5A059] text-sm tracking-wider uppercase font-light">
                — Konyap Mühendislik Kalite Taahhüdü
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
