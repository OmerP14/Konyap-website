import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, CheckCircle, Clock } from 'lucide-react';

// Project data structure - ready for CMS/admin panel integration
const projectsData = [
  {
    id: 1,
    title: 'Meram Vadi Konakları',
    district: 'Meram',
    status: 'completed',
    description: 'Modern mimari ve yeşil alanlarla tasarlanmış lüks villa kompleksi',
    units: 48,
    year: '2023',
    coordinates: { x: 28, y: 52 } // percentage position
  },
  {
    id: 2,
    title: 'Meram Park Evleri',
    district: 'Meram',
    status: 'completed',
    description: 'Park manzaralı aile konutları',
    units: 36,
    year: '2022',
    coordinates: { x: 32, y: 48 }
  },
  {
    id: 3,
    title: 'Selçuklu Kule',
    district: 'Selçuklu',
    status: 'ongoing',
    description: 'Şehir merkezinde yüksek standartlı rezidans projesi',
    units: 120,
    year: '2025',
    coordinates: { x: 58, y: 38 }
  },
  {
    id: 4,
    title: 'Selçuklu Residence',
    district: 'Selçuklu',
    status: 'completed',
    description: 'Premium sosyal tesisli rezidans',
    units: 90,
    year: '2023',
    coordinates: { x: 62, y: 42 }
  },
  {
    id: 5,
    title: 'Selçuklu Premium',
    district: 'Selçuklu',
    status: 'ongoing',
    description: 'Akıllı ev sistemleri ile donatılmış modern konutlar',
    units: 80,
    year: '2025',
    coordinates: { x: 55, y: 45 }
  },
  {
    id: 6,
    title: 'Karatay Modern',
    district: 'Karatay',
    status: 'completed',
    description: 'Çağdaş tasarım ve üstün kalite',
    units: 72,
    year: '2024',
    coordinates: { x: 48, y: 62 }
  },
  {
    id: 7,
    title: 'Karatay Plaza',
    district: 'Karatay',
    status: 'ongoing',
    description: 'Modern ofis ve ticaret merkezi',
    units: 'Ticari',
    year: '2026',
    coordinates: { x: 52, y: 58 }
  },
  {
    id: 8,
    title: 'Karatay Konakları',
    district: 'Karatay',
    status: 'completed',
    description: 'Lüks villa kompleksi',
    units: 24,
    year: '2023',
    coordinates: { x: 45, y: 65 }
  }
];

const KonyaMap = () => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const navigate = useNavigate();

  const handleProjectClick = (project) => {
    navigate('/projeler');
  };

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden" data-testid="konya-map-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">PROJELER HARITASI</p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Konya'nın Prestij Noktalarında
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Meram, Selçuklu ve Karatay'ın en değerli lokasyonlarında kaliteli yaşam alanları inşa ediyoruz.
            </p>
          </motion.div>
        </div>

        {/* Map Container */}
        <div className="relative w-full max-w-5xl mx-auto">
          {/* Map SVG */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glassmorphic p-8 rounded-sm"
          >
            <svg viewBox="0 0 800 600" className="w-full h-auto" data-testid="konya-map-svg">
              {/* Background gradient */}
              <defs>
                <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1A1A1A" />
                  <stop offset="100%" stopColor="#0A0A0A" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Base Map */}
              <rect width="800" height="600" fill="url(#mapGradient)" opacity="0.3" />

              {/* District boundaries - Meram (left) */}
              <path
                d="M 50,150 L 280,120 L 320,250 L 300,400 L 200,450 L 100,420 L 50,300 Z"
                fill="rgba(197, 160, 89, 0.02)"
                stroke="rgba(197, 160, 89, 0.2)"
                strokeWidth="1.5"
                strokeDasharray="5,5"
                className="district-meram"
              />
              <text x="180" y="300" fill="rgba(197, 160, 89, 0.3)" fontSize="32" fontWeight="300" textAnchor="middle">
                MERAM
              </text>

              {/* District boundaries - Selçuklu (top-right) */}
              <path
                d="M 280,120 L 650,100 L 700,200 L 680,350 L 550,380 L 400,360 L 320,250 Z"
                fill="rgba(197, 160, 89, 0.02)"
                stroke="rgba(197, 160, 89, 0.2)"
                strokeWidth="1.5"
                strokeDasharray="5,5"
                className="district-selcuklu"
              />
              <text x="500" y="250" fill="rgba(197, 160, 89, 0.3)" fontSize="32" fontWeight="300" textAnchor="middle">
                SELÇUKLU
              </text>

              {/* District boundaries - Karatay (bottom) */}
              <path
                d="M 300,400 L 400,360 L 550,380 L 600,480 L 550,550 L 350,550 L 200,450 Z"
                fill="rgba(197, 160, 89, 0.02)"
                stroke="rgba(197, 160, 89, 0.2)"
                strokeWidth="1.5"
                strokeDasharray="5,5"
                className="district-karatay"
              />
              <text x="400" y="480" fill="rgba(197, 160, 89, 0.3)" fontSize="32" fontWeight="300" textAnchor="middle">
                KARATAY
              </text>

              {/* Main roads */}
              <line x1="100" y1="300" x2="700" y2="300" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
              <line x1="400" y1="100" x2="400" y2="550" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />

              {/* Project markers */}
              {projectsData.map((project) => {
                const x = (project.coordinates.x / 100) * 800;
                const y = (project.coordinates.y / 100) * 600;
                const isCompleted = project.status === 'completed';
                const isHovered = hoveredProject === project.id;

                return (
                  <g
                    key={project.id}
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                    onClick={() => handleProjectClick(project)}
                    className="cursor-pointer"
                    data-testid={`map-marker-${project.id}`}
                  >
                    {/* Pulse effect on hover */}
                    {isHovered && (
                      <circle
                        cx={x}
                        cy={y}
                        r="20"
                        fill={isCompleted ? 'rgba(197, 160, 89, 0.2)' : 'rgba(245, 245, 247, 0.2)'}
                        className="animate-ping"
                      />
                    )}

                    {/* Marker circle */}
                    <circle
                      cx={x}
                      cy={y}
                      r="8"
                      fill={isCompleted ? '#C5A059' : '#F5F5F7'}
                      stroke={isCompleted ? '#D4AF37' : '#86868B'}
                      strokeWidth="2"
                      filter={isHovered ? 'url(#glow)' : ''}
                      className="transition-all duration-300"
                    />

                    {/* Inner dot */}
                    <circle
                      cx={x}
                      cy={y}
                      r="3"
                      fill="#050505"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Hoverd Project Card */}
            {hoveredProject && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute top-4 left-1/2 transform -translate-x-1/2 glassmorphic px-6 py-4 min-w-[300px] z-50"
                data-testid={`project-card-${hoveredProject}`}
              >
                {(() => {
                  const project = projectsData.find(p => p.id === hoveredProject);
                  if (!project) return null;

                  return (
                    <>
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-[#F5F5F7] font-medium text-lg">{project.title}</h3>
                        {project.status === 'completed' ? (
                          <CheckCircle size={18} className="text-[#C5A059] flex-shrink-0 ml-2" />
                        ) : (
                          <Clock size={18} className="text-[#F5F5F7] flex-shrink-0 ml-2" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[#C5A059] text-xs tracking-wider uppercase mb-2">
                        <MapPin size={12} />
                        <span>{project.district}</span>
                      </div>
                      <p className="text-[#86868B] text-sm mb-3">{project.description}</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#86868B]">{project.units} Konut • {project.year}</span>
                        <span className={`px-2 py-1 text-xs ${
                          project.status === 'completed' 
                            ? 'bg-[#C5A059]/20 text-[#C5A059]' 
                            : 'bg-[#F5F5F7]/20 text-[#F5F5F7]'
                        }`}>
                          {project.status === 'completed' ? 'Tamamlandı' : 'Devam Ediyor'}
                        </span>
                      </div>
                      <button className="w-full mt-4 text-[#C5A059] hover:text-[#D4AF37] text-sm font-medium transition-colors">
                        Detayları Gör →
                      </button>
                    </>
                  );
                })()}
              </motion.div>
            )}
          </motion.div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-8 mt-8"
            data-testid="map-legend"
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#C5A059] border-2 border-[#D4AF37]" />
              <span className="text-[#86868B] text-sm">Tamamlanan Projeler</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F5F5F7] border-2 border-[#86868B]" />
              <span className="text-[#86868B] text-sm">Devam Eden Projeler</span>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-3 gap-6 mt-12 max-w-2xl mx-auto"
          >
            <div className="text-center">
              <div className="text-gradient-gold text-3xl font-light mb-1">
                {projectsData.filter(p => p.status === 'completed').length}
              </div>
              <div className="text-[#86868B] text-xs tracking-wider uppercase">Tamamlanan</div>
            </div>
            <div className="text-center">
              <div className="text-gradient-gold text-3xl font-light mb-1">
                {projectsData.filter(p => p.status === 'ongoing').length}
              </div>
              <div className="text-[#86868B] text-xs tracking-wider uppercase">Devam Eden</div>
            </div>
            <div className="text-center">
              <div className="text-gradient-gold text-3xl font-light mb-1">3</div>
              <div className="text-[#86868B] text-xs tracking-wider uppercase">Bölge</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default KonyaMap;
