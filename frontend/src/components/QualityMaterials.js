import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const QualityMaterials = () => {
  const features = [
    "İthal mermer ve doğal taş kaplamalar",
    "Özel tasarım mutfak ve ankastre sistemler",
    "Premium parke ve zemin kaplamaları",
    "Yüksek kalite iç mimari işçilik",
    "Akıllı ev sistemleri ile modern yaşam",
    "Dünya standartlarında banyo ve armatürler",
  ];

  return (
    <section
      className="py-32 bg-[#111111]"
      data-testid="quality-materials-section"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[600px] overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1556761175-129418cb2dfe?auto=format&fit=crop&w=1200&q=80"
              alt="Premium Materials"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-transparent to-transparent" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">
              KALİTE & MALZEME
            </p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Üstün Mühendislik,
              <br />
              Dayanıklı Yapılar
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed mb-8">
              Her projemizde yalnızca yapı değil, yaşam kalitesi inşa ediyoruz.
              Kullandığımız her malzeme; estetik, dayanıklılık ve prestij
              açısından en üst seviyede seçilir. İç mekanlarda hissedilen
              kalite, bizim imzamızdır.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                  data-testid={`quality-feature-${index}`}
                >
                  <CheckCircle
                    size={20}
                    className="text-[#C5A059] mt-1 flex-shrink-0"
                  />
                  <span className="text-[#F5F5F7] text-base">{feature}</span>
                </motion.div>
              ))}
            </div>

            <button
              className="bg-transparent border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-black px-8 py-3 text-sm font-medium transition-all duration-200"
              data-testid="quality-cta-button"
            >
              Detaylı Bilgi
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default QualityMaterials;
