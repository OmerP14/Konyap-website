import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";
import SeoMeta from "@/components/SeoMeta";
import HeroBackground from "@/components/HeroBackground";

const ServicesPage = () => {
  const navigate = useNavigate();

  const services = [
    {
      tag: "KONUT PROJELERİ",
      title: "Yaşam Alanları\nTasarlıyoruz",
      description:
        "Modern mimari anlayışımız ve mühendislik hassasiyetimizle, Konya’nın en prestijli lokasyonlarında villa, rezidans ve site projeleri hayata geçiriyoruz. Her konutu; ailenizin huzur, güvenlik ve konfor içinde yaşayabileceği, aynı zamanda uzun vadede değer kazandıran bir yatırım olarak tasarlıyoruz.",
      features: [
        "Lüks villa projeleri",
        "Yüksek standartlı rezidanslar",
        "Geniş kapsamlı site projeleri",
        "Yeşil alan ve peyzaj entegrasyonu",
      ],
      image: "/images/4-hizmetler/konut_projeleri.jpg",
      reverse: false,
      testId: "service-residential",
    },
    {
      tag: "TİCARİ YAPILAR",
      title: "İş Dünyasına\nGüçlü Yapılar",
      description:
        "İş merkezleri, ofis binaları ve alışveriş kompleksleri gibi büyük ölçekli ticari projelerde, işlevsellik ve estetik dengesini mükemmel şekilde kuruyoruz. Modern iş dünyasının ihtiyaçlarına uygun, enerji verimli ve sürdürülebilir yapılar inşa ediyoruz.",
      features: [
        "A sınıfı ofis binaları",
        "Çok katlı plaza projeleri",
        "Alışveriş ve ticaret merkezleri",
        "Akıllı bina sistemleri",
      ],
      image: "/images/4-hizmetler/ticarim.jpg",
      reverse: true,
      testId: "service-commercial",
    },
    {
      tag: "MÜHENDİSLİK",
      title: "Mühendislikte Yapısal\nGüvence",
      description:
        "Statik hesaplama, zemin etüdü ve yapısal analiz hizmetleriyle her projenin güvenliğini baştan sona garanti altına alıyoruz. Depreme dayanıklı yapı tasarımı bizim için temel zorunluluktur.",
      features: [
        "Kapsamlı statik hesaplama",
        "Profesyonel zemin analizi",
        "Deprem güvenlik denetimi",
        "Yapısal performans simülasyonu",
      ],
      image: "/images/4-hizmetler/mühendislik.jpg",
      reverse: false,
      testId: "service-engineering",
    },
    {
      tag: "DANIŞMANLIK & YÖNETİM",
      title: "Baştan Sona\nProfesyonel Süreç",
      description:
        "Projelerinizi fikir aşamasından anahtar teslimine kadar profesyonelce yönetiyoruz. Teknik danışmanlık, hukuki destek ve yatırım analizi ile her adımda yanınızdayız.",
      features: [
        "Anahtar teslim proje yönetimi",
        "Teknik ve hukuki danışmanlık",
        "Yatırım fizibilite analizi",
        "TSE & ISO kalite denetimi",
      ],
      image: "/images/4-hizmetler/profosyonel-L.jpg",
      reverse: true,
      testId: "service-consulting",
    },
  ];

  const processSteps = [
    {
      num: "01",
      title: "Keşif & Analiz",
      desc: "İhtiyaçlarınızı dinler, arazi analizi yapar ve projenizin temellerini belirleriz.",
    },
    {
      num: "02",
      title: "Tasarım & Planlama",
      desc: "Mimarlar ve mühendislerle birlikte projenizi detaylı şekilde tasarlarız.",
    },
    {
      num: "03",
      title: "İnşaat & Uygulama",
      desc: "En yüksek kalite standartlarıyla inşaat sürecini titizlikle yönetiriz.",
    },
    {
      num: "04",
      title: "Teslim & Destek",
      desc: "Projenizi teslim eder, sonrasında da teknik destek sağlamaya devam ederiz.",
    },
  ];

  return (
    <div data-testid="services-page">
      <SeoMeta
        title="İnşaat Hizmetleri Konya | Konyap Mühendislik"
        description="Konut projeleri, villa, ticari yapılar ve mühendislik danışmanlığı dahil Konyap Mühendislik hizmetlerini inceleyin. Konya'nın güvenilir inşaat firması."
        path="/hizmetler"
        image="/images/4-hizmetler/hizmetler.jpg"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Konya İnşaat ve Mühendislik Hizmetleri",
          "description": "Konut projeleri, villa, ticari yapılar ve mühendislik danışmanlığı.",
          "url": "https://konyapmuhendislik.com/hizmetler",
          "provider": {
            "@type": "Organization",
            "name": "Konyap Mühendislik",
            "url": "https://konyapmuhendislik.com/"
          },
          "areaServed": { "@type": "City", "name": "Konya" },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "İnşaat Hizmetleri",
            "itemListElement": [
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Konut Projeleri", "description": "Villa, rezidans ve site projeleri" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Ticari Yapılar", "description": "Ofis binaları, plazalar ve alışveriş merkezleri" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mühendislik Hizmetleri", "description": "Statik hesaplama, zemin etüdü, deprem güvenliği" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Proje Danışmanlığı", "description": "Anahtar teslim proje yönetimi ve teknik danışmanlık" } }
            ]
          },
          "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://konyapmuhendislik.com/" },
              { "@type": "ListItem", "position": 2, "name": "Hizmetler", "item": "https://konyapmuhendislik.com/hizmetler" }
            ]
          }
        }}
      />
      {/* Hero */}
      <section
        className="relative h-[70vh] flex items-center justify-center overflow-hidden"
        data-testid="services-hero"
      >
        <HeroBackground src="/images/4-hizmetler/hizmetler_opt.webp" position="center 20%" />
        <div className="absolute inset-0 hero-overlay" />

        <div className="relative z-10 max-w-[1000px] mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-6 font-light">
              HİZMETLERİMİZ
            </p>
            <h1 className="font-light text-5xl md:text-6xl lg:text-7xl tracking-tighter text-[#F5F5F7] mb-8 leading-tight">
              Kapsamlı İnşaat
              <br />
              Çözümleri
            </h1>
            <p className="text-[#86868B] text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              Konut projelerinden ticari yapılara, mühendislik hizmetlerinden
              danışmanlığa kadar geniş bir yelpazede profesyonel çözümler
              sunuyoruz.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services - Alternating Full-Width Sections */}
      {services.map((service, index) => (
        <section
          key={index}
          className={`py-0 ${index % 2 === 0 ? "bg-[#050505]" : "bg-[#000000]"}`}
          data-testid={service.testId}
        >
          <div
            className={`max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 ${service.reverse ? "lg:direction-rtl" : ""}`}
          >
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: service.reverse ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`service-visual relative aspect-video lg:h-[700px] lg:aspect-auto overflow-hidden ${service.reverse ? "lg:order-2" : "lg:order-1"}`}
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover object-center image-hover-zoom"
                loading="lazy"
                decoding="async"
              />
              <div
                className={`absolute inset-0 ${service.reverse ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-transparent via-transparent to-black/30`}
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: service.reverse ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className={`service-content flex flex-col justify-center px-6 md:px-16 lg:px-20 py-16 lg:py-0 ${service.reverse ? "lg:order-1" : "lg:order-2"}`}
            >
              <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-6 font-light">
                {service.tag}
              </p>
              <h2 className="font-light text-3xl md:text-4xl lg:text-5xl tracking-tight text-[#F5F5F7] mb-6 md:mb-8 leading-tight whitespace-pre-line">
                {service.title}
              </h2>
              <p className="text-[#86868B] text-sm md:text-lg leading-relaxed mb-8 md:mb-10 font-light">
                {service.description}
              </p>
              <div className="space-y-3 mb-8 md:mb-10">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                    <span className="text-[#F5F5F7] text-sm font-light">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
              <div>
                <button
                  onClick={() => navigate("/iletisim")}
                  className="group inline-flex items-center gap-3 text-[#C5A059] text-sm font-light tracking-wide hover:gap-4 transition-all duration-300"
                  data-testid={`${service.testId}-cta`}
                >
                  Bilgi Alın
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Process Timeline */}
      <section
        className="py-32 bg-[#000000] relative overflow-hidden"
        data-testid="services-process-section"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1410] to-[#000000]" />

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-6 font-light">
              SÜREÇ
            </p>
            <h2 className="font-light text-4xl md:text-5xl lg:text-6xl tracking-tighter text-[#F5F5F7] mb-6">
              Nasıl Çalışıyoruz
            </h2>
            <p className="text-[#86868B] text-base md:text-lg font-light max-w-2xl mx-auto">
              Her projemiz, titiz bir planlama ve uygulama sürecinden geçer.
            </p>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C5A059]/30 to-transparent" />

            <div className="space-y-16 lg:space-y-24">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${index % 2 === 0 ? "" : "lg:flex-row-reverse"}`}
                  data-testid={`process-step-${index + 1}`}
                >
                  <div
                    className={`flex-1 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"} text-center lg:text-inherit`}
                  >
                    <div className="text-gradient-gold text-6xl md:text-7xl font-light mb-4">
                      {step.num}
                    </div>
                    <h3 className="text-[#F5F5F7] text-2xl md:text-3xl font-light tracking-tight mb-4">
                      {step.title}
                    </h3>
                    <p className="text-[#86868B] text-base font-light leading-relaxed max-w-md mx-auto lg:mx-0 lg:ml-auto">
                      {step.desc}
                    </p>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex flex-shrink-0 w-4 h-4 rounded-full bg-[#C5A059] border-4 border-[#000000] relative z-10" />

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-32 bg-[#050505]"
        data-testid="services-cta-section"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Projenizi Birlikte
              <br />
              Hayata Geçirelim
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-light">
              İhtiyaçlarınıza özel çözümler üretmek için bizimle iletişime
              geçin.
            </p>
            <button
              onClick={() => navigate("/iletisim")}
              className="bg-[#C5A059] hover:bg-[#D4AF37] text-black px-10 py-4 text-sm font-medium transition-all duration-200 hover:scale-105"
              data-testid="services-final-cta"
            >
              Hemen İletişime Geçin
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
