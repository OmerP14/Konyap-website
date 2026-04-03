import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, CheckCircle, Clock, Building2, TrendingUp } from 'lucide-react';

// Project data structure - production-ready for CMS/API integration
const projectsData = [
  {
    id: 1,
    title: 'Meram Vadi Konakları',
    district: 'Meram',
    status: 'completed',
    description: 'Modern mimari ve yeşil alanlarla tasarlanmış lüks villa kompleksi',
    units: 48,
    year: '2023',
    completionRate: 100,
    coordinates: { x: 22, y: 48 } // More accurate positioning
  },
  {
    id: 2,
    title: 'Meram Park Evleri',
    district: 'Meram',
    status: 'completed',
    description: 'Park manzaralı aile konutları',
    units: 36,
    year: '2022',
    completionRate: 100,
    coordinates: { x: 28, y: 52 }
  },
  {
    id: 3,
    title: 'Selçuklu Kule',
    district: 'Selçuklu',
    status: 'ongoing',
    description: 'Şehir merkezinde yüksek standartlı rezidans projesi',
    units: 120,
    year: '2025',
    completionRate: 65,
    coordinates: { x: 52, y: 35 }
  },
  {
    id: 4,
    title: 'Selçuklu Residence',
    district: 'Selçuklu',
    status: 'completed',
    description: 'Premium sosyal tesisli rezidans',
    units: 90,
    year: '2023',
    completionRate: 100,
    coordinates: { x: 58, y: 40 }
  },
  {
    id: 5,
    title: 'Selçuklu Premium',
    district: 'Selçuklu',
    status: 'ongoing',
    description: 'Akıllı ev sistemleri ile donatılmış modern konutlar',
    units: 80,
    year: '2025',
    completionRate: 45,
    coordinates: { x: 48, y: 38 }
  },
  {
    id: 6,
    title: 'Karatay Modern',
    district: 'Karatay',
    status: 'completed',
    description: 'Çağdaş tasarım ve üstün kalite',
    units: 72,
    year: '2024',
    completionRate: 100,
    coordinates: { x: 45, y: 62 }
  },
  {
    id: 7,
    title: 'Karatay Plaza',
    district: 'Karatay',
    status: 'ongoing',
    description: 'Modern ofis ve ticaret merkezi',
    units: 'Ticari',
    year: '2026',
    completionRate: 30,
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
    completionRate: 100,
    coordinates: { x: 38, y: 66 }
  }
];

// District information
const districtsInfo = [
  {
    name: 'Meram',
    projects: projectsData.filter(p => p.district === 'Meram').length,
    completed: projectsData.filter(p => p.district === 'Meram' && p.status === 'completed').length,
    color: '#C5A059'
  },
  {
    name: 'Selçuklu',
    projects: projectsData.filter(p => p.district === 'Selçuklu').length,
    completed: projectsData.filter(p => p.district === 'Selçuklu' && p.status === 'completed').length,
    color: '#C5A059'
  },
  {
    name: 'Karatay',
    projects: projectsData.filter(p => p.district === 'Karatay').length,
    completed: projectsData.filter(p => p.district === 'Karatay' && p.status === 'completed').length,
    color: '#C5A059'
  }
];

const KonyaMap = () => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const navigate = useNavigate();

  const handleProjectClick = (project) => {
    navigate('/projeler');
  };

  const handleDistrictClick = (districtName) => {
    setSelectedDistrict(districtName === selectedDistrict ? null : districtName);
  };

  const filteredProjects = selectedDistrict 
    ? projectsData.filter(p => p.district === selectedDistrict)
    : projectsData;

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden" data-testid="konya-map-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">PROJE LOKASYONLARı</p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Konya Proje Haritası
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Gerçek zamanlı proje durumları ve lokasyonlar. Her marker aktif bir projeyi temsil eder.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* District Filters */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-[#F5F5F7] font-medium text-lg mb-6">İlçeler</h3>
            {districtsInfo.map((district, index) => (
              <motion.button
                key={district.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onClick={() => handleDistrictClick(district.name)}
                className={`w-full text-left glassmorphic p-4 transition-all duration-300 hover:border-[#C5A059]/50 ${
                  selectedDistrict === district.name ? 'border-[#C5A059]' : ''
                }`}
                data-testid={`district-filter-${district.name.toLowerCase()}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[#F5F5F7] font-medium">{district.name}</span>
                  <Building2 size={18} className="text-[#C5A059]" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#86868B]">{district.projects} Proje</span>
                  <span className="text-[#C5A059]">{district.completed} Tamamlandı</span>
                </div>
                <div className="mt-3 w-full bg-[#1A1A1A] h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-[#C5A059] h-full transition-all duration-500"
                    style={{ width: `${(district.completed / district.projects) * 100}%` }}
                  />
                </div>
              </motion.button>
            ))}

            {/* Reset Filter */}
            {selectedDistrict && (
              <button
                onClick={() => setSelectedDistrict(null)}
                className="w-full text-[#86868B] hover:text-[#C5A059] text-sm py-2 transition-colors"
                data-testid="reset-district-filter"
              >
                Tüm İlçeler →
              </button>
            )}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="glassmorphic p-6 rounded-sm relative">
              {/* Map Title */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <MapPin size={20} className="text-[#C5A059]" />
                  <span className="text-[#F5F5F7] text-sm font-medium">
                    {selectedDistrict || 'Tüm Bölgeler'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#86868B]">
                  <div className="w-2 h-2 rounded-full bg-[#C5A059]" />
                  <span>Canlı Veri</span>
                </div>
              </div>

              {/* SVG Map */}
              <svg viewBox="0 0 800 600" className="w-full h-auto" data-testid="konya-map-svg">
                <defs>
                  <linearGradient id="districtGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1A1A1A" />
                    <stop offset="100%" stopColor="#0F0F0F" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(197, 160, 89, 0.03)" strokeWidth="0.5"/>
                  </pattern>
                </defs>

                {/* Background */}
                <rect width="800" height="600" fill="url(#districtGradient)" />
                <rect width="800" height="600" fill="url(#grid)" />

                {/* Meram District - West/Southwest */}
                <g 
                  onClick={() => handleDistrictClick('Meram')}
                  className="cursor-pointer transition-all duration-300"
                  data-testid="district-meram"
                >
                  <path
                    d="M 40,200 L 160,160 L 240,180 L 280,220 L 300,300 L 280,400 L 240,460 L 180,480 L 120,460 L 60,400 L 40,300 Z"
                    fill={selectedDistrict === 'Meram' || !selectedDistrict ? 'rgba(197, 160, 89, 0.05)' : 'rgba(197, 160, 89, 0.02)'}
                    stroke="rgba(197, 160, 89, 0.25)"
                    strokeWidth="2"
                    className="transition-all duration-300 hover:fill-[rgba(197,160,89,0.08)]"
                  />
                  <text 
                    x="170" 
                    y="320" 
                    fill="rgba(197, 160, 89, 0.4)" 
                    fontSize="28" 
                    fontWeight="300" 
                    textAnchor="middle"
                    className="pointer-events-none"
                  >
                    MERAM
                  </text>
                </g>

                {/* Selçuklu District - North/Central */}
                <g 
                  onClick={() => handleDistrictClick('Selçuklu')}
                  className="cursor-pointer transition-all duration-300"
                  data-testid="district-selcuklu"
                >
                  <path
                    d="M 240,180 L 500,140 L 640,160 L 720,240 L 720,340 L 660,400 L 560,420 L 460,400 L 380,360 L 300,300 L 280,220 Z"
                    fill={selectedDistrict === 'Selçuklu' || !selectedDistrict ? 'rgba(197, 160, 89, 0.05)' : 'rgba(197, 160, 89, 0.02)'}
                    stroke="rgba(197, 160, 89, 0.25)"
                    strokeWidth="2"
                    className="transition-all duration-300 hover:fill-[rgba(197,160,89,0.08)]"
                  />
                  <text 
                    x="480" 
                    y="280" 
                    fill="rgba(197, 160, 89, 0.4)" 
                    fontSize="28" 
                    fontWeight="300" 
                    textAnchor="middle"
                    className="pointer-events-none"
                  >
                    SELÇUKLU
                  </text>
                </g>

                {/* Karatay District - South/Southeast */}
                <g 
                  onClick={() => handleDistrictClick('Karatay')}
                  className="cursor-pointer transition-all duration-300"
                  data-testid="district-karatay"
                >
                  <path
                    d="M 280,400 L 380,360 L 460,400 L 560,420 L 620,480 L 600,540 L 500,560 L 360,560 L 240,520 L 180,480 L 240,460 Z"
                    fill={selectedDistrict === 'Karatay' || !selectedDistrict ? 'rgba(197, 160, 89, 0.05)' : 'rgba(197, 160, 89, 0.02)'}
                    stroke="rgba(197, 160, 89, 0.25)"
                    strokeWidth="2"
                    className="transition-all duration-300 hover:fill-[rgba(197,160,89,0.08)]"
                  />
                  <text 
                    x="400" 
                    y="490" 
                    fill="rgba(197, 160, 89, 0.4)" 
                    fontSize="28" 
                    fontWeight="300" 
                    textAnchor="middle"
                    className="pointer-events-none"
                  >
                    KARATAY
                  </text>
                </g>

                {/* Main roads/arteries */}
                <line x1="100" y1="320" x2="700" y2="320" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />
                <line x1="400" y1="140" x2="400" y2="560" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />

                {/* Project Markers */}
                {filteredProjects.map((project) => {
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
                      {/* Glow effect on hover */}
                      {isHovered && (
                        <circle
                          cx={x}
                          cy={y}
                          r="25"
                          fill={isCompleted ? 'rgba(197, 160, 89, 0.15)' : 'rgba(245, 245, 247, 0.15)'}
                          filter="url(#glow)"
                          className="animate-pulse"
                        />
                      )}

                      {/* Outer ring */}
                      <circle
                        cx={x}
                        cy={y}
                        r="10"
                        fill="none"
                        stroke={isCompleted ? '#C5A059' : '#F5F5F7'}
                        strokeWidth="2.5"
                        opacity={isHovered ? 1 : 0.8}
                        className="transition-all duration-300"
                      />

                      {/* Inner dot */}
                      <circle
                        cx={x}
                        cy={y}
                        r="5"
                        fill={isCompleted ? '#C5A059' : '#F5F5F7'}
                        className="transition-all duration-300"
                      />

                      {/* Status indicator */}
                      {isCompleted ? (
                        <circle cx={x + 8} cy={y - 8} r="4" fill="#00FF00" opacity="0.8" />
                      ) : (
                        <circle cx={x + 8} cy={y - 8} r="4" fill="#FFA500" opacity="0.8">
                          <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite" />
                        </circle>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Hovered Project Details */}
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-20 left-1/2 transform -translate-x-1/2 glassmorphic px-6 py-5 min-w-[340px] z-50 border border-[#C5A059]/30"
                    data-testid={`project-details-${hoveredProject}`}
                  >
                    {(() => {
                      const project = projectsData.find(p => p.id === hoveredProject);
                      if (!project) return null;

                      return (
                        <>
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="text-[#F5F5F7] font-medium text-lg mb-1">{project.title}</h3>
                              <div className="flex items-center gap-2 text-[#C5A059] text-xs tracking-wider uppercase">
                                <MapPin size={12} />
                                <span>{project.district}</span>
                              </div>
                            </div>
                            {project.status === 'completed' ? (
                              <CheckCircle size={22} className="text-[#C5A059] flex-shrink-0" />
                            ) : (
                              <Clock size={22} className="text-[#F5F5F7] flex-shrink-0" />
                            )}
                          </div>

                          <p className="text-[#86868B] text-sm leading-relaxed mb-4">{project.description}</p>

                          <div className="flex items-center justify-between mb-3">
                            <div className="text-xs">
                              <span className="text-[#86868B]">{project.units} Konut</span>
                              <span className="text-[#555555] mx-2">•</span>
                              <span className="text-[#86868B]">{project.year}</span>
                            </div>
                            <span className={`px-3 py-1 text-xs font-medium rounded-sm ${
                              project.status === 'completed' 
                                ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30' 
                                : 'bg-[#F5F5F7]/10 text-[#F5F5F7] border border-[#F5F5F7]/20'
                            }`}>
                              {project.status === 'completed' ? 'Tamamlandı' : `%${project.completionRate} Tamamlandı`}
                            </span>
                          </div>

                          {/* Progress bar for ongoing projects */}
                          {project.status === 'ongoing' && (
                            <div className="w-full bg-[#1A1A1A] h-1.5 rounded-full overflow-hidden mb-3">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${project.completionRate}%` }}
                                transition={{ duration: 1, ease: 'easeOut' }}
                                className="bg-[#F5F5F7] h-full"
                              />
                            </div>
                          )}

                          <button className="w-full mt-2 text-[#C5A059] hover:text-[#D4AF37] text-sm font-medium transition-colors flex items-center justify-center gap-2">
                            Proje Detayları
                            <TrendingUp size={14} />
                          </button>
                        </>
                      );
                    })()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Legend & Stats */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {/* Legend */}
              <div className="glassmorphic p-4">
                <h4 className="text-[#F5F5F7] text-sm font-medium mb-3">Durum Göstergeleri</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-4 h-4 rounded-full border-2 border-[#C5A059]" />
                      <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-[#00FF00]" />
                    </div>
                    <span className="text-[#86868B] text-xs">Tamamlanan Projeler ({projectsData.filter(p => p.status === 'completed').length})</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-4 h-4 rounded-full border-2 border-[#F5F5F7]" />
                      <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-[#FFA500]" />
                    </div>
                    <span className="text-[#86868B] text-xs">Devam Eden Projeler ({projectsData.filter(p => p.status === 'ongoing').length})</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="glassmorphic p-4">
                <h4 className="text-[#F5F5F7] text-sm font-medium mb-3">Özet İstatistikler</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-gradient-gold text-2xl font-light">{projectsData.length}</div>
                    <div className="text-[#86868B] text-xs">Toplam Proje</div>
                  </div>
                  <div>
                    <div className="text-gradient-gold text-2xl font-light">
                      {projectsData.reduce((sum, p) => sum + (typeof p.units === 'number' ? p.units : 0), 0)}
                    </div>
                    <div className="text-[#86868B] text-xs">Toplam Konut</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default KonyaMap;
