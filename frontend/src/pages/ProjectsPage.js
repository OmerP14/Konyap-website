import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";
import { useProjects } from "@/hooks/useProjects";
import SeoMeta from "@/components/SeoMeta";
import HeroBackground from "@/components/HeroBackground";
import OptimizedImage from "@/components/OptimizedImage";

const STATUS_LABELS = {
  completed: "Tamamlandı",
  ongoing: "Devam Ediyor",
  planning: "Planlama",
};

const STATUS_ORDER = ["completed", "ongoing", "planning"];

const normalizeStatus = (value) =>
  String(value || "")
    .trim()
    .toLowerCase();

const ProjectsPage = () => {
  const { projects } = useProjects();
  const navigate = useNavigate();
  const [activeFilterValue, setActiveFilterValue] = useState(null);

  const filters = useMemo(() => {
    const statuses = Array.from(
      new Set(projects.map((project) => normalizeStatus(project.status))),
    ).filter(Boolean);

    const orderedStatuses = statuses.sort((a, b) => {
      const ai = STATUS_ORDER.indexOf(a);
      const bi = STATUS_ORDER.indexOf(b);
      if (ai === -1 && bi === -1) return a.localeCompare(b, "tr");
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    });

    return [
      { label: "Tümü", value: null, count: projects.length },
      ...orderedStatuses.map((status) => ({
        value: status,
        label:
          STATUS_LABELS[status] ||
          status.charAt(0).toUpperCase() + status.slice(1),
        count: projects.filter(
          (project) => normalizeStatus(project.status) === status,
        ).length,
      })),
    ];
  }, [projects]);

  const activeFilter =
    filters.find((filter) => filter.value === activeFilterValue) || filters[0];

  const featuredProject = projects[0];

  // Vitrin her zaman görünür. Grid: "Tümü"da vitrin hariç tümü;
  // filtre aktifse eşleşen tüm projeler (vitrin de dahil eğer eşleşiyorsa).
  const gridProjects = activeFilterValue
    ? projects.filter(
        (p) => normalizeStatus(p.status) === normalizeStatus(activeFilterValue),
      )
    : projects.filter((p) => p.id !== featuredProject?.id);

  const filteredProjects = activeFilterValue
    ? projects.filter(
        (project) =>
          normalizeStatus(project.status) === normalizeStatus(activeFilterValue),
      )
    : projects;

  const hasFilteredResults = gridProjects.length > 0;

  const handleFilterChange = (value) => {
    const currentScrollY = window.scrollY;
    setActiveFilterValue(value);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.scrollTo({ top: currentScrollY, left: 0, behavior: "auto" });
      });
    });
  };

  return (
    <div data-testid="projects-page">
      <SeoMeta
        title="Konya Villa ve Konut Projeleri | Konyap Mühendislik"
        description="Konyap Mühendislik'in geliştirdiği Saklı Bahçe, Villa Selver, Konyap Apartmanı ve tüm Konya inşaat projelerini inceleyin. Meram, Selçuklu ve Karatay'da prestijli projeler."
        path="/projeler"
        image={
          featuredProject?.coverImage ||
          projects[0]?.coverImage ||
          "/images/2-anasayfa/anasayfa.jpg"
        }
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Konya Villa ve Konut Projeleri | Konyap Mühendislik",
          "description": "Konyap Mühendislik tarafından geliştirilen Konya villa ve konut projeleri portföyü.",
          "url": "https://konyapmuhendislik.com/projeler",
          "inLanguage": "tr-TR",
          "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://konyapmuhendislik.com/" },
              { "@type": "ListItem", "position": 2, "name": "Projeler", "item": "https://konyapmuhendislik.com/projeler" }
            ]
          }
        }}
      />
      {/* Hero - Featured Project */}
      {featuredProject && (
        <section
          className="projects-hero-shell relative h-[56vw] min-h-[340px] md:h-[85vh] flex items-end overflow-hidden cursor-pointer"
          data-testid="projects-hero"
          onClick={() => navigate(`/projeler/${featuredProject.slug || featuredProject.id}`)}
        >
          <HeroBackground src={featuredProject.coverImage} position="center center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/60 to-black/10" />

          <div className="projects-hero-content-wrap relative z-10 max-w-[1400px] mx-auto px-5 md:px-12 pb-3 md:pb-20 w-full">
            <motion.div
              className="projects-hero-copy"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p
                className="text-[#C5A059] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-2 md:mb-4 font-light"
                style={{ textShadow: "0 1px 6px rgba(0,0,0,0.8)" }}
              >
                ÖNE ÇIKAN PROJE
              </p>
              <h2 className="projects-hero-title font-light text-2xl md:text-6xl lg:text-7xl tracking-tighter text-[#F5F5F7] mb-2 md:mb-4 leading-tight">
                {featuredProject.title}
              </h2>
              <div className="projects-hero-meta flex flex-wrap items-center gap-2 md:gap-6 text-[#86868B] text-xs md:text-sm font-light mb-2 md:mb-6">
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#C5A059]" />
                  {featuredProject.location}
                </span>
                <span>{featuredProject.year}</span>
                {featuredProject.type && (
                  <span className="hidden sm:inline">
                    {featuredProject.type}
                  </span>
                )}
                <span className="hidden sm:inline">
                  {featuredProject.units}
                </span>
                <span className="hidden sm:inline">{featuredProject.area}</span>
                {String(featuredProject.shopCount || "").trim() !== "" && (
                  <span className="hidden sm:inline">
                    Mağaza / Dükkan: {featuredProject.shopCount}
                  </span>
                )}
                <span className={`px-2 py-0.5 md:px-3 md:py-1 text-[10px] md:text-xs font-medium ${
                  featuredProject.status === "completed"
                    ? "bg-[#C5A059]/90 text-black"
                    : featuredProject.status === "ongoing"
                      ? "bg-[#555555]/90 text-[#F5F5F7]"
                      : "bg-[#1E3250]/90 text-[#8BB8D4]"
                }`}>
                  {featuredProject.statusLabel}
                </span>
              </div>
              {featuredProject.shortDescription && (
                <p className="hidden md:block text-[#86868B] text-sm md:text-lg font-light leading-relaxed max-w-3xl">
                  {featuredProject.shortDescription}
                </p>
              )}
              <button
                className="hidden md:inline-flex projects-hero-cta mt-6 items-center gap-1.5 bg-[#C5A059] hover:bg-[#D4AF37] text-black px-6 py-3 text-xs font-semibold tracking-widest uppercase transition-colors duration-200"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/projeler/${featuredProject.slug || featuredProject.id}`);
                }}
              >
                Projeyi İncele <ArrowRight size={14} />
              </button>
            </motion.div>
          </div>

          {/* Mobil — sağ alt köşe butonu */}
          <button
            className="md:hidden absolute bottom-3 right-4 z-20 inline-flex items-center gap-1 bg-[#C5A059]/90 hover:bg-[#C5A059] text-black px-3 py-1.5 text-[9px] font-semibold tracking-widest uppercase transition-colors duration-200"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/projeler/${featuredProject.slug || featuredProject.id}`);
            }}
          >
            İncele <ArrowRight size={10} />
          </button>
        </section>
      )}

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
                <h1 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7]">
                  Tüm Projeler
                </h1>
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
                    key={String(filter.value ?? "all")}
                    type="button"
                    onClick={() => handleFilterChange(filter.value)}
                    data-testid={`filter-${filter.label.toLowerCase().replace(" ", "-")}`}
                    className={`px-3 py-1.5 text-xs md:text-sm font-light transition-all duration-300 whitespace-nowrap ${
                      activeFilter.label === filter.label
                        ? "bg-[#C5A059] text-black"
                        : "bg-white/5 text-[#86868B] hover:text-[#F5F5F7] border border-white/10"
                    }`}
                  >
                    {filter.label} ({filter.count})
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Projects Grid - Staggered */}
          <AnimatePresence mode="wait">
            <motion.div
              key={String(activeFilterValue ?? "all")}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {!hasFilteredResults ? (
                <div className="col-span-1 md:col-span-2 p-20 text-center text-[#F5F5F7] bg-[#0C0C0C] rounded-3xl">
                  Bu filtreye ait proje bulunamadı.
                </div>
              ) : gridProjects.length === 0 ? null : (
                gridProjects.map((project, index) => {
                  const status = normalizeStatus(project.status);
                  const badgeClass =
                    status === "completed"
                      ? "bg-[#C5A059]/90 text-black"
                      : status === "ongoing"
                        ? "bg-[#555555]/90 text-[#F5F5F7]"
                        : "bg-[#1E3250]/90 text-[#8BB8D4]";

                  return (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className={`group cursor-pointer ${index === 0 && activeFilter.label === "Tümü" ? "md:col-span-2" : ""}`}
                      data-testid={`project-card-${project.id}`}
                      onClick={() => navigate(`/projeler/${project.slug || project.id}`)}
                    >
                      <div className="relative aspect-video overflow-hidden mb-6">
                        <OptimizedImage
                          src={project.coverImage}
                          alt={`Konyap ${project.title} Konya ${project.type || ""} Projesi`}
                          className="w-full h-full object-cover object-center image-hover-zoom"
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
                          <div className="flex items-center gap-2 text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-2 md:mb-3">
                            <MapPin size={14} />
                            <span>{project.location}</span>
                          </div>
                          <h3 className="text-[#F5F5F7] text-xl sm:text-2xl md:text-4xl font-light tracking-tight mb-2 md:mb-3 line-clamp-2 md:line-clamp-none">
                            {project.title}
                          </h3>
                          <div className="hidden sm:flex flex-wrap gap-4 text-[#86868B] text-xs font-light mb-4">
                            <span>{project.year}</span>
                            {project.type && (
                              <>
                                <span className="text-[#C5A059]/50">|</span>
                                <span>{project.type}</span>
                              </>
                            )}
                            <span className="text-[#C5A059]/50">|</span>
                            <span>{project.units}</span>
                            <span className="text-[#C5A059]/50">|</span>
                            <span>{project.area}</span>
                            {String(project.shopCount || "").trim() !== "" && (
                              <>
                                <span className="text-[#C5A059]/50">|</span>
                                <span>
                                  Mağaza / Dükkan: {project.shopCount}
                                </span>
                              </>
                            )}
                          </div>
                          {project.shortDescription && (
                            <p className="text-[#86868B] text-sm leading-relaxed font-light max-w-2xl">
                              {project.shortDescription}
                            </p>
                          )}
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
              { number: "5+", label: "Tamamlanan Proje" },
              { number: "35.000 m²", label: "Toplam İnşaat Alanı" },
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
