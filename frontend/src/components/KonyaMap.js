import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const KonyaMap = () => {
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  const navigate = useNavigate();

  const districts = [
    { id: 'meram', name: 'Meram', projects: 15, position: { top: '45%', left: '25%' } },
    { id: 'selcuklu', name: 'Selçuklu', projects: 18, position: { top: '30%', left: '55%' } },
    { id: 'karatay', name: 'Karatay', projects: 12, position: { top: '60%', left: '60%' } }
  ];

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden" data-testid="konya-map-section">
      {/* Background Map Image */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(https://static.prod-images.emergentagent.com/jobs/1b327e7c-19cf-4c85-bed7-e7541620f8e8/images/debd6f84aaaaa91cdea6c020d3f8ae2d7a091966a6026a28781ec278b4eb2966.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">BÖLGELERİMİZ</p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Konya'nın Prestij Noktalarında
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Meram, Selçuklu ve Karatay'ın en değerli lokasyonlarında kaliteli yaşam alanları inşa ediyoruz.
            </p>
          </motion.div>
        </div>

        {/* Interactive Map */}
        <div className="relative w-full max-w-4xl mx-auto" style={{ height: '500px' }}>
          {districts.map((district) => (
            <div
              key={district.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ top: district.position.top, left: district.position.left }}
            >
              <motion.div
                onHoverStart={() => setHoveredDistrict(district.id)}
                onHoverEnd={() => setHoveredDistrict(null)}
                onClick={() => navigate('/projeler')}
                className="cursor-pointer"
                data-testid={`map-district-${district.id}`}
              >
                {/* Pulsing Marker */}
                <div className="relative">
                  <motion.div
                    animate={{
                      scale: hoveredDistrict === district.id ? [1, 1.3, 1] : 1,
                      opacity: hoveredDistrict === district.id ? [0.5, 0, 0.5] : 0.3
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute w-24 h-24 rounded-full bg-[#C5A059] -top-12 -left-12"
                  />
                  <div className="relative w-4 h-4 rounded-full bg-[#C5A059] border-2 border-white shadow-lg" />
                </div>

                {/* Tooltip */}
                {hoveredDistrict === district.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glassmorphic absolute top-6 left-1/2 transform -translate-x-1/2 px-6 py-4 whitespace-nowrap"
                    data-testid={`map-tooltip-${district.id}`}
                  >
                    <p className="text-[#F5F5F7] font-medium mb-1">{district.name}</p>
                    <p className="text-[#86868B] text-sm mb-2">{district.projects} Proje</p>
                    <button className="text-[#C5A059] text-sm font-medium hover:text-[#D4AF37] transition-colors">
                      Keşfet →
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KonyaMap;
