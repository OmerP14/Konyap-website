import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, CheckCircle, Clock, Building2, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default icon issue with Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Real Konya project data with actual coordinates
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
    coordinates: [37.8452, 32.4623] // Real Meram coordinates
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
    coordinates: [37.8523, 32.4712]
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
    coordinates: [37.8756, 32.5123] // Real Selçuklu coordinates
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
    coordinates: [37.8823, 32.5234]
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
    coordinates: [37.8689, 32.5045]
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
    coordinates: [37.8712, 32.4856] // Real Karatay coordinates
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
    coordinates: [37.8634, 32.4923]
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
    coordinates: [37.8578, 32.4789]
  }
];

// Custom map controls component
const MapControls = () => {
  const map = useMap();

  const handleZoomIn = () => map.zoomIn();
  const handleZoomOut = () => map.zoomOut();
  const handleReset = () => map.setView([37.8667, 32.4833], 12);

  return (
    <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
      <button
        onClick={handleZoomIn}
        className="glassmorphic w-10 h-10 flex items-center justify-center hover:bg-[#C5A059]/10 transition-all"
        data-testid="map-zoom-in"
        title="Yakınlaştır"
      >
        <ZoomIn size={18} className="text-[#C5A059]" />
      </button>
      <button
        onClick={handleZoomOut}
        className="glassmorphic w-10 h-10 flex items-center justify-center hover:bg-[#C5A059]/10 transition-all"
        data-testid="map-zoom-out"
        title="Uzaklaştır"
      >
        <ZoomOut size={18} className="text-[#C5A059]" />
      </button>
      <button
        onClick={handleReset}
        className="glassmorphic w-10 h-10 flex items-center justify-center hover:bg-[#C5A059]/10 transition-all"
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
  const [mapReady, setMapReady] = useState(false);

  // Center of Konya
  const konyaCenter = [37.8667, 32.4833];

  // Custom marker icons
  const createCustomIcon = (isCompleted, isHovered) => {
    const color = isCompleted ? '#C5A059' : '#F5F5F7';
    const size = isHovered ? 32 : 28;
    
    return L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          width: ${size}px;
          height: ${size}px;
          background: ${color};
          border: 3px solid ${isCompleted ? '#D4AF37' : '#86868B'};
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        ">
          <div style="
            width: 8px;
            height: 8px;
            background: #050505;
            border-radius: 50%;
          "></div>
          <div style="
            position: absolute;
            top: -2px;
            right: -2px;
            width: 10px;
            height: 10px;
            background: ${isCompleted ? '#00FF00' : '#FFA500'};
            border-radius: 50%;
            border: 2px solid #050505;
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

  const closeProjectCard = () => {
    setSelectedProject(null);
  };

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden" data-testid="konya-map-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">İNTERAKTIF HARITA</p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Konya Proje Lokasyonları
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Gerçek harita üzerinde projelerimizi keşfedin. Zoom yapın, hareket ettirin ve projeleri inceleyin.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* District Stats Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-[#F5F5F7] font-medium text-lg mb-6 flex items-center gap-2">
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
                  className="glassmorphic p-4"
                  data-testid={`district-stat-${district.toLowerCase()}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[#F5F5F7] font-medium">{district}</span>
                    <span className="text-[#C5A059] text-sm">{totalCount} Proje</span>
                  </div>
                  <div className="text-xs text-[#86868B] mb-2">
                    {completedCount} Tamamlandı • {totalCount - completedCount} Devam Ediyor
                  </div>
                  <div className="w-full bg-[#1A1A1A] h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-[#C5A059] h-full transition-all duration-500"
                      style={{ width: `${(completedCount / totalCount) * 100}%` }}
                    />
                  </div>
                </motion.div>
              );
            })}

            {/* Legend */}
            <div className="glassmorphic p-4 mt-6">
              <h4 className="text-[#F5F5F7] text-sm font-medium mb-3">Göstergeler</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#C5A059] border-2 border-[#D4AF37] relative">
                    <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#00FF00]" />
                  </div>
                  <span className="text-[#86868B] text-xs">Tamamlanan ({projectsData.filter(p => p.status === 'completed').length})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#F5F5F7] border-2 border-[#86868B] relative">
                    <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#FFA500]" />
                  </div>
                  <span className="text-[#86868B] text-xs">Devam Eden ({projectsData.filter(p => p.status === 'ongoing').length})</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-3 relative"
          >
            <div className="glassmorphic p-2 rounded-sm overflow-hidden" style={{ height: '600px' }}>
              <MapContainer
                center={konyaCenter}
                zoom={12}
                scrollWheelZoom={true}
                style={{ height: '100%', width: '100%', background: '#0A0A0A', borderRadius: '4px' }}
                whenReady={() => setMapReady(true)}
                data-testid="leaflet-map-container"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  className="map-tiles"
                />
                
                <MapControls />

                {/* Project Markers */}
                {projectsData.map((project) => (
                  <Marker
                    key={project.id}
                    position={project.coordinates}
                    icon={createCustomIcon(project.status === 'completed', hoveredMarker === project.id)}
                    eventHandlers={{
                      click: () => handleMarkerClick(project),
                      mouseover: () => setHoveredMarker(project.id),
                      mouseout: () => setHoveredMarker(null)
                    }}
                    data-testid={`map-marker-${project.id}`}
                  >
                    <Popup>
                      <div className="text-sm">
                        <strong>{project.title}</strong>
                        <br />
                        {project.neighborhood}, {project.district}
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            {/* Project Details Card */}
            <AnimatePresence>
              {selectedProject && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-6 left-6 right-6 glassmorphic p-6 border border-[#C5A059]/30 z-[1000]"
                  data-testid="project-detail-card"
                >
                  <button
                    onClick={closeProjectCard}
                    className="absolute top-4 right-4 text-[#86868B] hover:text-[#F5F5F7] transition-colors"
                    data-testid="close-project-card"
                  >
                    <X size={20} />
                  </button>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#C5A059]/10 flex items-center justify-center">
                      {selectedProject.status === 'completed' ? (
                        <CheckCircle size={24} className="text-[#C5A059]" />
                      ) : (
                        <Clock size={24} className="text-[#F5F5F7]" />
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-[#F5F5F7] text-xl font-medium mb-2">{selectedProject.title}</h3>
                      <div className="flex items-center gap-2 text-[#C5A059] text-xs tracking-wider uppercase mb-3">
                        <MapPin size={12} />
                        <span>{selectedProject.neighborhood}, {selectedProject.district}</span>
                      </div>
                      <p className="text-[#86868B] text-sm leading-relaxed mb-4">{selectedProject.description}</p>

                      <div className="flex items-center justify-between">
                        <div className="text-xs">
                          <span className="text-[#86868B]">{selectedProject.units} Konut</span>
                          <span className="text-[#555555] mx-2">•</span>
                          <span className="text-[#86868B]">{selectedProject.year}</span>
                        </div>
                        <span className={`px-3 py-1 text-xs font-medium rounded-sm ${
                          selectedProject.status === 'completed' 
                            ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30' 
                            : 'bg-[#F5F5F7]/10 text-[#F5F5F7] border border-[#F5F5F7]/20'
                        }`}>
                          {selectedProject.status === 'completed' ? 'Tamamlandı' : `%${selectedProject.completionRate} Tamamlandı`}
                        </span>
                      </div>

                      {selectedProject.status === 'ongoing' && (
                        <div className="w-full bg-[#1A1A1A] h-1.5 rounded-full overflow-hidden mt-3">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedProject.completionRate}%` }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="bg-[#F5F5F7] h-full"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Map Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-[#555555] text-xs">
            Haritayı zoom ve pan yaparak keşfedin. Proje marker'larına tıklayarak detayları görüntüleyin.
          </p>
        </motion.div>
      </div>

      {/* Custom Map Styles */}
      <style jsx global>{`
        .leaflet-container {
          font-family: 'Inter', sans-serif;
        }
        .leaflet-popup-content-wrapper {
          background: rgba(17, 17, 17, 0.95);
          backdrop-filter: blur(12px);
          color: #F5F5F7;
          border: 1px solid rgba(197, 160, 89, 0.2);
          border-radius: 4px;
        }
        .leaflet-popup-tip {
          background: rgba(17, 17, 17, 0.95);
        }
        .leaflet-control-zoom {
          display: none;
        }
        .leaflet-control-attribution {
          background: rgba(17, 17, 17, 0.8) !important;
          color: #86868B !important;
          font-size: 10px;
        }
        .leaflet-control-attribution a {
          color: #C5A059 !important;
        }
        .custom-marker {
          background: transparent !important;
          border: none !important;
        }
        .leaflet-tile {
          filter: grayscale(100%) brightness(0.4) contrast(1.2);
        }
      `}</style>
    </section>
  );
};

export default KonyaMap;
