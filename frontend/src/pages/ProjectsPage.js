import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";
import { projectsData } from "@/data/projects";
import SeoMeta from "@/components/SeoMeta";

const filters = [
  { label: "Tümü", value: null },
  { label: "Tamamlandı", value: "completed" },
  { label: "Devam Ediyor", value: "ongoing" },
  { label: "Planlama", value: "planning" },
];

const ProjectsPage = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState(filters[0]);

  const filteredProjects = activeFilter.value
    ? projectsData.filter((project) => project.status === activeFilter.value)
    : projectsData;

  const featuredProject = filteredProjects[0] || projectsData[0];
  const gridProjects = filteredProjects.filter(
    (project) => project.id !== featuredProject.id,
  );

  return (
    <div data-testid="projects-page">
      <SeoMeta
        title="Projeler | Konyap Muhendislik"
        description="Konyap Muhendislik tarafindan gelistirilen konut ve ticari projeleri, durumlari ve detaylariyla inceleyin."
        path="/projeler"
        image={featuredProject?.coverImage || "/images/2-anasayfa/anasayfa.jpg"}
      />
      {/* Hero - Featured Project */}
      <section
        className="relative h-[56vw] min-h-[340px] md:h-[85vh] flex items-end overflow-hidden cursor-pointer"
        data-testid="projects-hero"
        onClick={() => navigate(`/projeler/${featuredProject.id}`)}
      >
        <div
          className="absolute inset-0 bg-cover bg-[center_20%]"
          style={{ backgroundImage: `url(${featuredProject.coverImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/60 to-black/10" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-12 pb-8 md:pb-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#C5A059] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-2 md:mb-4 font-light">
              ÖNE ÇIKAN PROJE
            </p>
            <h1 className="font-light text-2xl md:text-6xl lg:text-7xl tracking-tighter text-[#F5F5F7] mb-2 md:mb-4 leading-tight">
              {featuredProject.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 md:gap-6 text-[#86868B] text-xs md:text-sm font-light mb-2 md:mb-6">
              <span className="flex items-center gap-1.5">
                <MapPin size={12} className="text-[#C5A059]" />
                {featuredProject.location}
              </span>
              <span>{featuredProject.year}</span>
              <span className="hidden sm:inline">{featuredProject.units}</span>
              <span className="hidden sm:inline">{featuredProject.area}</span>
              <span className="bg-[#C5A059]/90 text-black px-2 py-0.5 md:px-3 md:py-1 text-[10px] md:text-xs font-medium">
                {featuredProject.statusLabel}
              </span>
            </div>
            <p className="hidden md:block text-[#86868B] text-base md:text-lg font-light leading-relaxed max-w-3xl">
              {featuredProject.description}
            </p>
            <button
              className="mt-6 inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#D4AF37] text-black px-6 py-3 text-xs font-semibold tracking-widest uppercase transition-colors duration-200"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/projeler/${featuredProject.id}`);
              }}
            >
              Projeyi İncele <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section
        className="py-20 bg-[#050505]"
        data-testid="projects-grid-section"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4 font-light">
              PORTFÖY
            </p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7]">
                  Tüm Projeler
                </h2>
                <p className="text-[#86868B] text-sm mt-2">
                  {filteredProjects.length} proje görüntüleniyor • Filtre:{" "}
                  <span className="text-[#F5F5F7]">{activeFilter.label}</span>
                </p>
              </div>

              {/* Filter Tabs */}
              <div
                className="flex flex-wrap gap-1.5"
                data-testid="project-filters"
              >
                {filters.map((filter) => (
                  <button
                    key={filter.label}
                    onClick={() => setActiveFilter(filter)}
                    data-testid={`filter-${filter.label.toLowerCase().replace(" ", "-")}`}
                    className={`px-3 py-1.5 text-xs md:text-sm font-light transition-all duration-300 whitespace-nowrap ${
                      activeFilter.label === filter.label
                        ? "bg-[#C5A059] text-black"
                        : "bg-white/5 text-[#86868B] hover:text-[#F5F5F7] border border-white/10"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Projects Grid - Staggered */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {gridProjects.length === 0 ? (
                <div className="col-span-1 md:col-span-2 p-20 text-center text-[#F5F5F7] bg-[#0C0C0C] rounded-3xl">
                  Bu filtreye ait proje bulunamadı.
                </div>
              ) : (
                gridProjects.map((project, index) => {
                  const badgeClass =
                    project.status === "completed"
                      ? "bg-[#C5A059]/90 text-black"
                      : project.status === "ongoing"
                        ? "bg-[#F5F5F7]/90 text-black"
                        : "bg-[#333]/90 text-[#F5F5F7]";

                  return (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className={`group cursor-pointer ${index === 0 && activeFilter.label === "Tümü" ? "md:col-span-2" : ""}`}
                      data-testid={`project-card-${project.id}`}
                      onClick={() => navigate(`/projeler/${project.id}`)}
                    >
                      <div className="relative aspect-video overflow-hidden mb-6">
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className="w-full h-full object-cover object-center image-hover-zoom"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                        <div className="absolute top-6 right-6">
                          <span
                            className={`px-4 py-1.5 text-xs font-medium tracking-wide ${badgeClass}`}
                          >
                            {project.statusLabel}
                          </span>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8">
                          <div className="flex items-center gap-2 text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-3">
                            <MapPin size={14} />
                            <span>{project.location}</span>
                          </div>
                          <h3 className="text-[#F5F5F7] text-3xl md:text-4xl font-light tracking-tight mb-3">
                            {project.title}
                          </h3>
                          <div className="flex flex-wrap gap-4 text-[#86868B] text-xs font-light mb-4">
                            <span>{project.year}</span>
                            <span className="text-[#C5A059]/50">|</span>
                            <span>{project.units}</span>
                            <span className="text-[#C5A059]/50">|</span>
                            <span>{project.area}</span>
                          </div>
                          <p className="text-[#86868B] text-sm leading-relaxed font-light max-w-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </motion.div>
          </AnimatePresence>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12"
          >
            {[
              { number: "50+", label: "Teslim Edilen Konut" },
              { number: "10+", label: "Tamamlanan Proje" },
              { number: "95.000 m²", label: "Toplam İnşaat Alanı" },
              { number: "3", label: "İlçede Aktif Proje" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center"
                data-testid={`project-stat-${index}`}
              >
                <div className="text-gradient-gold text-3xl md:text-4xl font-light mb-2">
                  {stat.number}
                </div>
                <div className="text-[#86868B] text-xs tracking-[0.15em] uppercase font-light">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-32 bg-[#000000] relative overflow-hidden"
        data-testid="projects-cta"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1410] to-[#000000]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Yeni Projemiz Hakkında
              <br />
              Bilgi Almak İster misiniz?
            </h2>
            <p className="text-[#86868B] text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-light">
              Satışa açık projelerimiz ve ödeme planları hakkında detaylı bilgi
              için bizimle iletişime geçin.
            </p>
            <button
              onClick={() => navigate("/iletisim")}
              className="group inline-flex items-center gap-3 bg-[#C5A059] hover:bg-[#D4AF37] text-black px-10 py-4 text-sm font-medium transition-all duration-200 hover:scale-105"
              data-testid="projects-cta-button"
            >
              İletişime Geçin
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
