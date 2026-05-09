import { motion } from "framer-motion";
import { CheckCircle, Ruler, Shield, Award } from "lucide-react";
import Footer from "@/components/Footer";
import SeoMeta from "@/components/SeoMeta";
import HeroBackground from "@/components/HeroBackground";
import OptimizedImage from "@/components/OptimizedImage";

const AboutPage = () => {
  const principles = [
    {
      icon: Ruler,
      title: "Mimari Mükemmellik",
      description:
        "Her projemizde estetik ve işlevselliği birleştiren mimari çözümler üretiriz.",
      testId: "principle-architecture",
    },
    {
      icon: Shield,
      title: "Üstün Malzeme Kalitesi",
      description:
        "Yalnızca test edilmiş, onaylanmış ve uzun ömürlü inşaat malzemeleri kullanırız.",
      testId: "principle-materials",
    },
    {
      icon: Award,
      title: "Mühendislik Hassasiyeti",
      description:
        "Statik hesaplamalardan zemin etüdüne, her adımı titizlikle planlıyoruz.",
      testId: "principle-engineering",
    },
    {
      icon: CheckCircle,
      title: "Uzun Vadeli Değer",
      description:
        "Bugün inşa ettiğimiz yapılar, yarının güvenli ve değerli mirası olacak.",
      testId: "principle-value",
    },
  ];

  const qualityStandards = [
    "Sınıf A malzeme seçimiyle uzun ömürlü yapı kalitesi",
    "Yüksek mukavemetli beton ve çelik taşıyıcı sistemler",
    "Deprem yönetmeliğine tam uygunluk, güçlendirilmiş altyapı",
    "İtalyan mermer ve doğal taş kaplama seçenekleri",
    "Isı, ses ve su yalıtımında sınıfın en iyi çözümleri",
    "TSE ve uluslararası sertifikalı ürün ve sistemler",
    "Enerji verimli ve çevreci inşaat teknolojileri",
    "Premium ahşap ve doğal doku detaylarıyla estetik tasarım",
  ];

  return (
    <div data-testid="about-page">
      <SeoMeta
        title="Hakkımızda | Konyap Mühendislik Konya"
        description="5 yılı aşkın deneyimiyle Konyap Mühendislik; Konya'da kalite, güvenlik ve mimari mükemmellik odaklı villa ve konut projeleri geliştiren güvenilir inşaat firmasıdır."
        path="/hakkimizda"
        image="/images/3-hakkimizda/hakkimizda.jpg"
        schema={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "Hakkımızda | Konyap Mühendislik Konya",
          "description": "Konyap Mühendislik'in kalite, güvenlik ve mimari mükemmellik odaklı çalışma prensipleri.",
          "url": "https://konyapmuhendislik.com/hakkimizda",
          "inLanguage": "tr-TR",
          "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://konyapmuhendislik.com/" },
              { "@type": "ListItem", "position": 2, "name": "Hakkımızda", "item": "https://konyapmuhendislik.com/hakkimizda" }
            ]
          }
        }}
      />
      {/* Hero */}
      <section
        className="relative h-[70vh] flex items-center justify-center overflow-hidden"
        data-testid="about-hero"
      >
        <HeroBackground src="/images/3-hakkimizda/hakkimizda_opt.webp" position="center 35%" />
        <div className="absolute inset-0 hero-overlay" />

        <div className="relative z-10 max-w-[1000px] mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-6 font-light">
              HAKKIMIZDA
            </p>
            <h1 className="font-light text-5xl md:text-6xl lg:text-7xl tracking-tighter text-[#F5F5F7] mb-8 leading-tight">
              Estetik Mimari,
              <br />
              Kaliteli Mühendislik,
              <br />
              Mutlu Yaşamlar
            </h1>
            
          </motion.div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section
        className="py-32 bg-[#000000] relative overflow-hidden"
        data-testid="brand-philosophy-section"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1410] to-[#000000]" />

        <div className="max-w-[900px] mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="font-light text-3xl md:text-4xl tracking-tight text-[#F5F5F7] mb-8 leading-relaxed">
              İnşaat, bize göre  sanat ve bilim dalıdır.
            </h2>
            <div className="space-y-6 text-[#86868B] text-base md:text-lg leading-relaxed font-light">
              <p>
                Her projemizde mimari estetik, malzeme kalitesi ve mühendislik
                hassasiyeti bir arada bulunur. Bu üç unsur bizim için pazarlık
                konusu değildir; yapılarımızın temel yapı taşlarıdır.
              </p>
              <p>
                Konya'da inşa ettiğimiz her yapı, yalnızca bugünün değil,
                gelecek nesillerin de güvenle yaşayacağı dayanıklı ve estetik
                mekanlar olarak tasarlanır.Mühendislik detaylarına gösterdiğimiz özen, yapının tüm ömrü boyunca güvenlik ve konfor sunmasını sağlar. Statik hesaplamalardan zemin etüdüne kadar her adımda titizlikle çalışırız, çünkü biliyoruz ki sağlam bir temel, uzun ömürlü bir yapının anahtarıdır.
              </p>
              
            </div>
          </motion.div>

          {/* Signature Statement */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="border-l-2 border-[#C5A059] pl-6 md:pl-8 py-4"
          >
            <p className="text-[#F5F5F7] text-lg md:text-2xl font-light italic leading-relaxed">
              "Kalite, sadece bir hedef değil, her projemizin DNA'sında var olan bir değerdir. Bizim için kalite; estetik ve dayanıklılığın mükemmel birleşimidir."
            </p>
            <p className="text-[#C5A059] text-sm tracking-wider uppercase mt-6 font-light">
              — Konyap Mühendislik
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Principles */}
      <section
        className="py-32 bg-[#050505]"
        data-testid="core-principles-section"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-light">
              TEMEL İLKELER
            </p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Kalite Standartlarımız
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-black/40 backdrop-blur-xl border border-[#C5A059]/10 p-8 hover:border-[#C5A059]/30 transition-all duration-300"
                  data-testid={principle.testId}
                >
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#C5A059]/10 flex items-center justify-center">
                      <Icon size={28} className="text-[#C5A059]" />
                    </div>
                    <div>
                      <h3 className="text-[#F5F5F7] text-xl font-light mb-3 tracking-tight">
                        {principle.title}
                      </h3>
                      <p className="text-[#86868B] text-sm leading-relaxed font-light">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality & Materials Focus */}
      <section
        className="py-32 bg-[#000000]"
        data-testid="quality-materials-section"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="about-material-visual relative h-[600px] overflow-hidden"
            >
              <OptimizedImage
                src="/images/3-hakkimizda/malzeme.jpg"
                alt="Premium Materials"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-light">
                MALZEME SEÇİMİ
              </p>
              <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-8 leading-tight">
                Yalnızca En İyi
                <br />
                Malzemeleri Kullanırız
              </h2>
              <p className="text-[#86868B] text-base md:text-lg leading-relaxed mb-8 font-light">
                Bir yapının ömrü, kullanılan malzemelerin kalitesiyle doğru
                orantılıdır. Bu nedenle, her projemizde yalnızca test edilmiş,
                sertifikalı ve güvenilir tedarikçilerden temin edilen malzemeler
                tercih ederiz.
              </p>

              <div className="space-y-3 mb-10">
                {qualityStandards.map((standard, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                    <span className="text-[#F5F5F7] text-sm font-light">
                      {standard}
                    </span>
                  </motion.div>
                ))}
              </div>

              <p className="text-[#6B6B6B] text-sm leading-relaxed font-light italic border-l-2 border-[#C5A059]/30 pl-6 py-2">
                Malzeme kalitesinde ödün vermek, yapının tüm ömrüne mal olur. Bu
                yüzden biz baştan doğru tercih yaparız.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Stats */}
      <section
        className="py-24 bg-[#050505]"
        data-testid="experience-stats-section"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "5+", label: "YILLIK DENEYIM" },
              { number: "5+", label: "TAMAMLANAN PROJE" },
              { number: "3", label: "ANA İLÇE" },
              { number: "50+", label: "MUTLU AİLE" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-gradient-gold font-light text-5xl md:text-6xl mb-3">
                  {stat.number}
                </div>
                <div className="text-[#86868B] text-xs tracking-[0.2em] uppercase font-light">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
