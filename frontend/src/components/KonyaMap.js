import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  X,
  MapPin,
  Building2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ArrowRight,
} from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { projectsData } from "../data/projects";

const KONYA_CENTER = [37.8667, 32.4833];
const INITIAL_MAP_ZOOM = 11.7;
const KONYA_URBAN_BOUNDS = [
  [37.68, 32.22],
  [38.03, 32.78],
];

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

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
        onClick={() => map.setView(KONYA_CENTER, INITIAL_MAP_ZOOM)}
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

  const konyaCenter = KONYA_CENTER;
  const completedProjectsCount = projectsData.filter(
    (project) => project.status === "completed",
  ).length;
  const ongoingProjectsCount = projectsData.filter(
    (project) => project.status === "ongoing",
  ).length;
  const planningProjectsCount = projectsData.filter(
    (project) => project.status === "planning",
  ).length;

  const createCustomIcon = (project, isSelected, isHovered) => {
    const isCompleted = project.status === "completed";
    const isDimmed = selectedProject && selectedProject.id !== project.id;
    const color = isCompleted ? "#C5A059" : "#F5F5F7";
    const size = isSelected ? 36 : isHovered ? 32 : 28;
    const opacity = isDimmed ? 0.3 : 1;
    const glowIntensity = isSelected
      ? "0 0 25px rgba(197,160,89,0.6), 0 0 40px rgba(197,160,89,0.3)"
      : isHovered
        ? "0 0 15px rgba(197,160,89,0.4)"
        : "0 4px 12px rgba(0,0,0,0.6)";

    return L.divIcon({
      className: "custom-marker",
      html: `
        <div style="
          width: ${size}px;
          height: ${size}px;
          background: ${color};
          border: 3px solid ${isCompleted ? "#D4AF37" : "#86868B"};
          border-radius: 50%;
          box-shadow: ${glowIntensity};
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          opacity: ${opacity};
          transform: ${isSelected ? "scale(1.1)" : "scale(1)"} translateZ(0);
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
            background: ${isCompleted ? "#00FF00" : "#FFA500"};
            border-radius: 50%;
            border: 2px solid #000000;
            box-shadow: 0 0 8px ${isCompleted ? "rgba(0,255,0,0.6)" : "rgba(255,165,0,0.6)"};
            ${!isCompleted ? "animation: blink 2s infinite;" : ""}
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
      iconAnchor: [size / 2, size / 2],
    });
  };

  const handleMarkerClick = (project) => {
    setSelectedProject(project);
  };

  const handleProjectNavigate = (projectId) => {
    navigate(`/projeler/${projectId}`);
  };

  return (
    <section
      className="py-32 bg-[#000000] relative overflow-hidden"
      data-testid="konya-map-section"
    >
      {/* Rich layered background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1410] to-[#000000]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent opacity-60" />

      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C5A059' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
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
            <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4 font-light">
              İNTERAKTIF HARITA
            </p>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Konya Proje Lokasyonları
            </h2>
            <p className="text-[#6B6B6B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-light">
              Gerçek harita üzerinde projelerimizi keşfedin. Zoom yapın, hareket
              ettirin ve projeleri inceleyin.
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

            {["Meram", "Selçuklu", "Karatay"].map((district, index) => {
              const districtProjects = projectsData.filter(
                (p) => p.location === district,
              );
              const completedCount = districtProjects.filter(
                (p) => p.status === "completed",
              ).length;
              const ongoingCount = districtProjects.filter(
                (p) => p.status === "ongoing",
              ).length;
              const planningCount = districtProjects.filter(
                (p) => p.status === "planning",
              ).length;
              const totalCount = districtProjects.length;

              return (
                <motion.div
                  key={district}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  onClick={() => navigate("/projeler")}
                  className="bg-black/50 backdrop-blur-xl border border-[#C5A059]/15 p-5 hover:border-[#C5A059]/40 hover:bg-black/60 transition-all duration-300 shadow-xl hover:shadow-[0_8px_30px_rgba(197,160,89,0.15)] cursor-pointer"
                  data-testid={`district-stat-${district.toLowerCase()}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[#F5F5F7] font-light text-lg">
                      {district}
                    </span>
                    <span className="text-[#C5A059] text-sm font-light">
                      {totalCount} Proje
                    </span>
                  </div>
                  <div className="text-xs text-[#B0B0B0] mb-3 font-light">
                    <span className="text-[#C5A059]">
                      {completedCount} Tamamlandı
                    </span>
                    {" • "}
                    <span className="text-[#F5F5F7]/70">
                      {ongoingCount} Devam Ediyor
                    </span>
                    {planningCount > 0 && (
                      <>
                        {" • "}
                        <span className="text-[#D9A441]">
                          {planningCount} Planlama
                        </span>
                      </>
                    )}
                  </div>
                  <div className="w-full bg-[#0F0F0F] h-1 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${(completedCount / totalCount) * 100}%`,
                      }}
                      transition={{ duration: 1, delay: 0.3 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-r from-[#C5A059] to-[#D4AF37] h-full shadow-[0_0_10px_rgba(197,160,89,0.5)]"
                    />
                  </div>
                </motion.div>
              );
            })}

            <div className="bg-black/50 backdrop-blur-xl border border-[#C5A059]/15 p-5 shadow-xl hover:border-[#C5A059]/30 transition-all duration-300">
              <h4 className="text-[#F5F5F7] text-sm font-light mb-4">
                Göstergeler
              </h4>
              <div className="space-y-3">
                <button
                  onClick={() => navigate("/projeler")}
                  className="flex items-center gap-3 w-full text-left hover:opacity-80 transition-opacity"
                >
                  <div className="w-5 h-5 rounded-full bg-[#C5A059] border-2 border-[#D4AF37] relative shadow-[0_0_10px_rgba(197,160,89,0.4)] flex-shrink-0">
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#00FF00] border border-[#000000]" />
                  </div>
                  <span className="text-[#C5A059] text-xs font-light">
                    Tamamlanan ({completedProjectsCount})
                  </span>
                </button>
                <button
                  onClick={() => navigate("/projeler")}
                  className="flex items-center gap-3 w-full text-left hover:opacity-80 transition-opacity"
                >
                  <div className="w-5 h-5 rounded-full bg-[#F5F5F7] border-2 border-[#86868B] relative flex-shrink-0">
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#FFA500] border border-[#000000]" />
                  </div>
                  <span className="text-[#F5F5F7]/80 text-xs font-light">
                    Devam Eden ({ongoingProjectsCount})
                  </span>
                </button>
                <button
                  onClick={() => navigate("/projeler")}
                  className="flex items-center gap-3 w-full text-left hover:opacity-80 transition-opacity"
                >
                  <div className="w-5 h-5 rounded-full bg-[#D9A441] border-2 border-[#F0C35A] relative flex-shrink-0">
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#FFD166] border border-[#000000]" />
                  </div>
                  <span className="text-[#D9A441] text-xs font-light">
                    Planlama ({planningProjectsCount})
                  </span>
                </button>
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
            <div
              className="bg-black/50 backdrop-blur-xl border border-[#C5A059]/15 p-3 shadow-2xl relative overflow-hidden"
              style={{ height: "600px" }}
            >
              {/* Map container glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#C5A059]/5 via-transparent to-[#D4AF37]/5 opacity-50 pointer-events-none" />
              <MapContainer
                center={konyaCenter}
                zoom={INITIAL_MAP_ZOOM}
                scrollWheelZoom={true}
                minZoom={INITIAL_MAP_ZOOM}
                maxZoom={17}
                maxBounds={KONYA_URBAN_BOUNDS}
                maxBoundsViscosity={1}
                zoomControl={false}
                updateWhenIdle={true}
                zoomSnap={0.1}
                zoomDelta={0.3}
                style={{
                  height: "100%",
                  width: "100%",
                  background: "#000000",
                  borderRadius: "2px",
                }}
                data-testid="leaflet-map-container"
                preferCanvas={true}
                zoomAnimation={false}
                fadeAnimation={false}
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
                      hoveredMarker === project.id,
                    )}
                    eventHandlers={{
                      click: () => handleMarkerClick(project),
                      mouseover: () => setHoveredMarker(project.id),
                      mouseout: () => setHoveredMarker(null),
                    }}
                    data-testid={`map-marker-${project.id}`}
                  >
                    <Popup>
                      <div className="text-sm font-light">
                        <strong className="text-[#C5A059]">
                          {project.title}
                        </strong>
                        <br />
                        <span className="text-[#6B6B6B]">
                          {project.address}
                        </span>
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
                  className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-[#0d0d0d] border border-[#C5A059]/20 shadow-[0_20px_60px_rgba(0,0,0,0.8)] z-[1000] overflow-hidden flex flex-col md:flex-row"
                  data-testid="project-detail-card"
                >
                  {/* Resim — mobilde üstte tam genişlik 16:9, masaüstünde sol %38 */}
                  <div className="w-full md:w-[38%] md:flex-shrink-0 bg-black">
                    <img
                      src={selectedProject.coverImage}
                      alt={selectedProject.title}
                      className="w-full aspect-video object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Sağ/alt içerik */}
                  <div className="flex-1 min-w-0 p-3 md:p-5 flex flex-col justify-between relative">
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="absolute top-2 right-2 text-[#6B6B6B] hover:text-[#C5A059] transition-colors z-10 bg-black/70 rounded-full p-1"
                      data-testid="close-project-card"
                    >
                      <X size={14} />
                    </button>

                    {/* Üst bilgiler */}
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2 pr-6">
                        <h3 className="text-[#F5F5F7] text-base font-light tracking-tight leading-snug">
                          {selectedProject.title}
                        </h3>
                        <span
                          className={`flex-shrink-0 px-2.5 py-1 text-xs font-light tracking-wide ${
                            selectedProject.status === "completed"
                              ? "bg-[#C5A059]/15 text-[#C5A059] border border-[#C5A059]/30"
                              : "bg-[#F5F5F7]/10 text-[#F5F5F7] border border-[#F5F5F7]/20"
                          }`}
                        >
                          {selectedProject.statusLabel}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[#C5A059] text-xs tracking-wider uppercase mb-2.5 font-light">
                        <MapPin size={11} />
                        <span className="truncate">
                          {selectedProject.location}
                        </span>
                      </div>

                      {selectedProject.shortDescription && (
                        <p className="text-[#6B6B6B] text-xs leading-relaxed mb-2.5 font-light line-clamp-2">
                          {selectedProject.shortDescription}
                        </p>
                      )}

                      <div className="flex items-center gap-2 text-xs font-light text-[#555]">
                        <span>{selectedProject.units}</span>
                        <span>•</span>
                        <span>{selectedProject.year}</span>
                      </div>
                    </div>

                    {/* Buton */}
                    <button
                      onClick={() => handleProjectNavigate(selectedProject.id)}
                      className="w-full mt-4 bg-[#C5A059] hover:bg-[#D4AF37] text-black px-4 py-2.5 text-xs font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2"
                      data-testid="project-detail-button"
                    >
                      Proje Detaylarını Gör
                      <ArrowRight size={14} />
                    </button>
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
            Haritayı zoom ve pan yaparak keşfedin • Proje marker'larına
            tıklayarak detayları görüntüleyin
          </p>
        </motion.div>
      </div>

      {/* Premium Map Styles */}
      <style jsx global>{`
        .leaflet-container {
          font-family: "Inter", sans-serif;
          transform: translateZ(0);
        }
        .leaflet-popup-content-wrapper {
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(20px);
          color: #f5f5f7;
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
          color: #6b6b6b !important;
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
