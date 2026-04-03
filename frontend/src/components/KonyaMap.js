import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, MapPin, Clock, Building2, ZoomIn, ZoomOut, Maximize2, ArrowRight } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Real Konya project data with cover images
const projectsData = [
  {
    id: 1,
    title: 'Meram Vadi Konakları',
    district: 'Meram',
    neighborhood: 'Yenişehir Mahallesi',
    status: 'completed',
    description: 'Modern mimari ve yeşil alanlarla tasarlanmış lüks villa kompleksi',
    units: 48,
    year: '2023',
    completionRate: 100,
    coordinates: [37.8452, 32.4623],
    coverImage: 'https://images.unsplash.com/photo-1768223933860-6d62bc5b2ff3?crop=entropy&cs=srgb&fm=jpg&q=85&w=600'
  },
  {
    id: 2,
    title: 'Meram Park Evleri',
    district: 'Meram',
    neighborhood: 'Durunday Mahallesi',
    status: 'completed',
    description: 'Park manzaralı aile konutları',
    units: 36,
    year: '2022',
    completionRate: 100,
    coordinates: [37.8523, 32.4712],
    coverImage: 'https://images.unsplash.com/photo-1737033764140-fcd66828325e?crop=entropy&cs=srgb&fm=jpg&q=85&w=600'
  },
  {
    id: 3,
    title: 'Selçuklu Kule',
    district: 'Selçuklu',
    neighborhood: 'Bosna Hersek Mahallesi',
    status: 'ongoing',
    description: 'Şehir merkezinde yüksek standartlı rezidans projesi',
    units: 120,
    year: '2025',
    completionRate: 65,
    coordinates: [37.8756, 32.5123],
    coverImage: 'https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=srgb&fm=jpg&q=85&w=600'
  },
  {
    id: 4,
    title: 'Selçuklu Residence',
    district: 'Selçuklu',
    neighborhood: 'Sille Ak Mahallesi',
    status: 'completed',
    description: 'Premium sosyal tesisli rezidans',
    units: 90,
    year: '2023',
    completionRate: 100,
    coordinates: [37.8823, 32.5234],
    coverImage: 'https://images.unsplash.com/photo-1768223933860-6d62bc5b2ff3?crop=entropy&cs=srgb&fm=jpg&q=85&w=600'
  },
  {
    id: 5,
    title: 'Selçuklu Premium',
    district: 'Selçuklu',
    neighborhood: 'Fetih Mahallesi',
    status: 'ongoing',
    description: 'Akıllı ev sistemleri ile donatılmış modern konutlar',
    units: 80,
    year: '2025',
    completionRate: 45,
    coordinates: [37.8689, 32.5045],
    coverImage: 'https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=srgb&fm=jpg&q=85&w=600'
  },
  {
    id: 6,
    title: 'Karatay Modern',
    district: 'Karatay',
    neighborhood: 'Alaaddin Mahallesi',
    status: 'completed',
    description: 'Çağdaş tasarım ve üstün kalite',
    units: 72,
    year: '2024',
    completionRate: 100,
    coordinates: [37.8712, 32.4856],
    coverImage: 'https://images.unsplash.com/photo-1766603636700-e9d80473f40f?crop=entropy&cs=srgb&fm=jpg&q=85&w=600'
  },
  {
    id: 7,
    title: 'Karatay Plaza',
    district: 'Karatay',
    neighborhood: 'Karatay Ovası',
    status: 'ongoing',
    description: 'Modern ofis ve ticaret merkezi',
    units: 'Ticari',
    year: '2026',
    completionRate: 30,
    coordinates: [37.8634, 32.4923],
    coverImage: 'https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=srgb&fm=jpg&q=85&w=600'
  },
  {
    id: 8,
    title: 'Karatay Konakları',
    district: 'Karatay',
    neighborhood: 'Çele Mahallesi',
    status: 'completed',
    description: 'Lüks villa kompleksi',
    units: 24,
    year: '2023',
    completionRate: 100,
    coordinates: [37.8578, 32.4789],
    coverImage: 'https://images.unsplash.com/photo-1766603636700-e9d80473f40f?crop=entropy&cs=srgb&fm=jpg&q=85&w=600'
  }
];

const MapControls = () => {
  const map = useMap();

  return (
    <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
      <button
        onClick={() => map.zoomIn()}
        className="w-11 h-11 flex items-center justify-center bg-black/60 backdrop-blur-xl border border-[#C5A059]/20 hover:border-[#C5A059]/40 hover:bg-black/80 transition-all shadow-lg hover:shadow-[0_0_20px_rgba(197,160,89,0.3)]"
        data-testid="map-zoom-in"
        title="Yakınlaştır"
      >
        <ZoomIn size={18} className="text-[#C5A059]" />
      </button>
      <button
        onClick={() => map.zoomOut()}
        className="w-11 h-11 flex items-center justify-center bg-black/60 backdrop-blur-xl border border-[#C5A059]/20 hover:border-[#C5A059]/40 hover:bg-black/80 transition-all shadow-lg hover:shadow-[0_0_20px_rgba(197,160,89,0.3)]"
        data-testid="map-zoom-out"
        title="Uzaklaştır"
      >
        <ZoomOut size={18} className="text-[#C5A059]" />
      </button>
      <button
        onClick={() => map.setView([37.8667, 32.4833], 12)}
        className="w-11 h-11 flex items-center justify-center bg-black/60 backdrop-blur-xl border border-[#C5A059]/20 hover:border-[#C5A059]/40 hover:bg-black/80 transition-all shadow-lg hover:shadow-[0_0_20px_rgba(197,160,89,0.3)]"
        data-testid="map-reset"
        title="Sıfırla"
      >
        <Maximize2 size={18} className="text-[#C5A059]" />
      </button>
    </div>
  );
};

const KonyaMap = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredMarker, setHoveredMarker] = useState(null);
  const navigate = useNavigate();

  const konyaCenter = [37.8667, 32.4833];

  const createCustomIcon = (project, isSelected, isHovered) => {
    const isCompleted = project.status === 'completed';
    const isDimmed = selectedProject && selectedProject.id !== project.id;
    const color = isCompleted ? '#C5A059' : '#F5F5F7';
    const size = isSelected ? 36 : (isHovered ? 32 : 28);
    const opacity = isDimmed ? 0.3 : 1;
    const glowIntensity = isSelected ? '0 0 25px rgba(197,160,89,0.6), 0 0 40px rgba(197,160,89,0.3)' : 
                          isHovered ? '0 0 15px rgba(197,160,89,0.4)' : '0 4px 12px rgba(0,0,0,0.6)';
    
    return L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          width: ${size}px;
          height: ${size}px;
          background: ${color};
          border: 3px solid ${isCompleted ? '#D4AF37' : '#86868B'};
          border-radius: 50%;
          box-shadow: ${glowIntensity};
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          opacity: ${opacity};
          transform: ${isSelected ? 'scale(1.1)' : 'scale(1)'} translateZ(0);
          will-change: transform, opacity;
        ">
          <div style="
            width: 10px;
            height: 10px;
            background: #000000;
            border-radius: 50%;
          "></div>
          <div style="
            position: absolute;
            top: -3px;
            right: -3px;
            width: 12px;
            height: 12px;
            background: ${isCompleted ? '#00FF00' : '#FFA500'};
            border-radius: 50%;
            border: 2px solid #000000;
            box-shadow: 0 0 8px ${isCompleted ? 'rgba(0,255,0,0.6)' : 'rgba(255,165,0,0.6)'};
            ${!isCompleted ? 'animation: blink 2s infinite;' : ''}
          "></div>
        </div>
        <style>
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
          }
        </style>
      `,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    });
  };

  const handleMarkerClick = (project) => {
    setSelectedProject(project);
  };

  const handleProjectNavigate = (projectId) => {
    navigate(`/projeler#project-${projectId}`);
  };

  return (
    <section className="py-32 bg-[#000000] relative overflow-hidden" data-testid="konya-map-section">
      {/* Rich layered background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1410] to-[#000000]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent opacity-60" />
      
      {/* Subtle texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C5A059' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      
      {/* Ambient glow effect */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A059] opacity-[0.03] blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D4AF37] opacity-[0.03] blur-[120px] rounded-full" />
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4 font-light">İNTERAKTIF HARITA</p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Konya Proje Lokasyonları
            </h2>
            <p className="text-[#6B6B6B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-light">
              Gerçek harita üzerinde projelerimizi keşfedin. Zoom yapın, hareket ettirin ve projeleri inceleyin.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Premium Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 relative"
          >
            {/* Sidebar ambient glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-[#C5A059]/5 to-transparent blur-2xl opacity-30 -z-10" />
            <h3 className="text-[#F5F5F7] font-light text-lg mb-6 flex items-center gap-3">
              <Building2 size={20} className="text-[#C5A059]" />
              İlçe İstatistikleri
            </h3>
            
            {['Meram', 'Selçuklu', 'Karatay'].map((district, index) => {
              const districtProjects = projectsData.filter(p => p.district === district);
              const completedCount = districtProjects.filter(p => p.status === 'completed').length;
              const totalCount = districtProjects.length;
              
              return (
                <motion.div
                  key={district}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-black/50 backdrop-blur-xl border border-[#C5A059]/15 p-5 hover:border-[#C5A059]/40 hover:bg-black/60 transition-all duration-300 shadow-xl hover:shadow-[0_8px_30px_rgba(197,160,89,0.15)]"
                  data-testid={`district-stat-${district.toLowerCase()}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[#F5F5F7] font-light text-lg">{district}</span>
                    <span className="text-[#C5A059] text-sm font-light">{totalCount} Proje</span>
                  </div>
                  <div className="text-xs text-[#6B6B6B] mb-3 font-light">
                    {completedCount} Tamamlandı • {totalCount - completedCount} Devam Ediyor
                  </div>
                  <div className="w-full bg-[#0F0F0F] h-1 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(completedCount / totalCount) * 100}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-r from-[#C5A059] to-[#D4AF37] h-full shadow-[0_0_10px_rgba(197,160,89,0.5)]"
                    />
                  </div>
                </motion.div>
              );
            })}

            {/* Premium Legend */}
            <div className="bg-black/50 backdrop-blur-xl border border-[#C5A059]/15 p-5 shadow-xl hover:border-[#C5A059]/30 transition-all duration-300">
              <h4 className="text-[#F5F5F7] text-sm font-light mb-4">Göstergeler</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#C5A059] border-2 border-[#D4AF37] relative shadow-[0_0_10px_rgba(197,160,89,0.4)]">
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#00FF00] border border-[#000000]" />
                  </div>
                  <span className="text-[#6B6B6B] text-xs font-light">Tamamlanan ({projectsData.filter(p => p.status === 'completed').length})</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#F5F5F7] border-2 border-[#86868B] relative">
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#FFA500] border border-[#000000]" />
                  </div>
                  <span className="text-[#6B6B6B] text-xs font-light">Devam Eden ({projectsData.filter(p => p.status === 'ongoing').length})</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Premium Map Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-3 relative"
          >
            <div className="bg-black/50 backdrop-blur-xl border border-[#C5A059]/15 p-3 shadow-2xl relative overflow-hidden" style={{ height: '600px' }}>
              {/* Map container glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#C5A059]/5 via-transparent to-[#D4AF37]/5 opacity-50 pointer-events-none" />
              <MapContainer
                center={konyaCenter}
                zoom={12}
                scrollWheelZoom={true}
                style={{ height: '100%', width: '100%', background: '#000000', borderRadius: '2px' }}
                data-testid="leaflet-map-container"
                preferCanvas={true}
                zoomAnimation={true}
                fadeAnimation={true}
                markerZoomAnimation={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  className="map-tiles"
                />
                
                <MapControls />

                {projectsData.map((project) => (
                  <Marker
                    key={project.id}
                    position={project.coordinates}
                    icon={createCustomIcon(
                      project,
                      selectedProject?.id === project.id,
                      hoveredMarker === project.id
                    )}
                    eventHandlers={{
                      click: () => handleMarkerClick(project),
                      mouseover: () => setHoveredMarker(project.id),
                      mouseout: () => setHoveredMarker(null)
                    }}
                    data-testid={`map-marker-${project.id}`}
                  >
                    <Popup>
                      <div className="text-sm font-light">
                        <strong className="text-[#C5A059]">{project.title}</strong>
                        <br />
                        <span className="text-[#6B6B6B]">{project.neighborhood}, {project.district}</span>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            {/* Premium Project Details Card */}
            <AnimatePresence>
              {selectedProject && (
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 30, scale: 0.95 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-black/90 backdrop-blur-2xl border border-[#C5A059]/20 p-4 md:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.8)] z-[1000] max-h-[85%] overflow-y-auto"
                  data-testid="project-detail-card"
                >
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-3 right-3 md:top-4 md:right-4 text-[#6B6B6B] hover:text-[#C5A059] transition-colors z-10"
                    data-testid="close-project-card"
                  >
                    <X size={20} />
                  </button>

                  <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6">
                    {/* Project Cover Image */}
                    <div className="flex-shrink-0 w-full md:w-32 h-40 md:h-32 rounded-sm overflow-hidden border border-[#C5A059]/20 shadow-lg">
                      <img
                        src={selectedProject.coverImage}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Project Details */}
                    <div className="flex-1 w-full min-w-0">
                      <div className="flex items-start justify-between mb-2 md:mb-3 pr-6 md:pr-0">
                        <h3 className="text-[#F5F5F7] text-lg md:text-2xl font-light tracking-tight">{selectedProject.title}</h3>
                        {selectedProject.status === 'ongoing' && (
                          <Clock size={18} className="text-[#C5A059] flex-shrink-0 hidden md:block" />
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2 text-[#C5A059] text-xs tracking-wider uppercase mb-3 md:mb-4 font-light">
                        <MapPin size={12} />
                        <span>{selectedProject.neighborhood}, {selectedProject.district}</span>
                      </div>
                      
                      <p className="text-[#6B6B6B] text-xs md:text-sm leading-relaxed mb-4 md:mb-5 font-light">{selectedProject.description}</p>

                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 md:mb-4">
                        <div className="text-xs font-light">
                          <span className="text-[#6B6B6B]">{selectedProject.units} Konut</span>
                          <span className="text-[#333333] mx-2 md:mx-3">•</span>
                          <span className="text-[#6B6B6B]">{selectedProject.year}</span>
                        </div>
                        <span className={`px-3 md:px-4 py-1 md:py-1.5 text-xs font-light tracking-wide ${
                          selectedProject.status === 'completed' 
                            ? 'bg-[#C5A059]/15 text-[#C5A059] border border-[#C5A059]/30' 
                            : 'bg-[#F5F5F7]/10 text-[#F5F5F7] border border-[#F5F5F7]/20'
                        }`}>
                          {selectedProject.status === 'completed' ? 'Tamamlandı' : `%${selectedProject.completionRate} Tamamlandı`}
                        </span>
                      </div>

                      {selectedProject.status === 'ongoing' && (
                        <div className="w-full bg-[#0F0F0F] h-1.5 rounded-full overflow-hidden mb-3 md:mb-4">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedProject.completionRate}%` }}
                            transition={{ duration: 1.2, ease: 'easeOut' }}
                            className="bg-gradient-to-r from-[#F5F5F7] to-[#86868B] h-full shadow-[0_0_8px_rgba(245,245,247,0.3)]"
                          />
                        </div>
                      )}

                      <button
                        onClick={() => handleProjectNavigate(selectedProject.id)}
                        className="w-full bg-[#C5A059] hover:bg-[#D4AF37] text-black px-6 py-2.5 md:py-3 text-sm font-medium tracking-wide transition-all duration-300 hover:shadow-[0_0_25px_rgba(197,160,89,0.5)] flex items-center justify-center gap-2"
                        data-testid="project-detail-button"
                      >
                        Proje Detaylarını Gör
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Map Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-[#333333] text-xs font-light tracking-wide">
            Haritayı zoom ve pan yaparak keşfedin • Proje marker'larına tıklayarak detayları görüntüleyin
          </p>
        </motion.div>
      </div>

      {/* Premium Map Styles */}
      <style jsx global>{`
        .leaflet-container {
          font-family: 'Inter', sans-serif;
          transform: translateZ(0);
        }
        .leaflet-popup-content-wrapper {
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(20px);
          color: #F5F5F7;
          border: 1px solid rgba(197, 160, 89, 0.2);
          border-radius: 2px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.8);
        }
        .leaflet-popup-tip {
          background: rgba(0, 0, 0, 0.95);
        }
        .leaflet-control-zoom {
          display: none;
        }
        .leaflet-control-attribution {
          background: rgba(0, 0, 0, 0.6) !important;
          backdrop-filter: blur(10px);
          color: #333333 !important;
          font-size: 9px;
          border: 1px solid rgba(197, 160, 89, 0.1);
        }
        .leaflet-control-attribution a {
          color: #6B6B6B !important;
        }
        .custom-marker {
          background: transparent !important;
          border: none !important;
          transform: translateZ(0);
          will-change: transform;
        }
        .leaflet-tile {
          filter: grayscale(100%) brightness(0.28) contrast(1.5) saturate(0);
          transform: translateZ(0);
        }
        .leaflet-tile-container {
          transform: translateZ(0);
        }
      `}</style>
    </section>
  );
};

export default KonyaMap;
