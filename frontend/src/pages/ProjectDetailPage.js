import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  ArrowRight,
  Dumbbell,
  Waves,
  Car,
  ShieldCheck,
  Zap,
  Sparkles,
  Baby,
  Leaf,
  Building2,
  Thermometer,
  Activity,
  Eye,
  Utensils,
  Star,
  Trees,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Footer from "@/components/Footer";
import { projectsData } from "@/data/projects";
import SeoMeta from "@/components/SeoMeta";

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

const MapControls = ({ center }) => {
  const map = useMap();

  return (
    <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
      <button
        onClick={() => map.zoomIn()}
        className="w-11 h-11 rounded-full bg-black/70 border border-[#C5A059]/20 flex items-center justify-center text-[#C5A059] transition hover:bg-black/90"
      >
        +
      </button>
      <button
        onClick={() => map.zoomOut()}
        className="w-11 h-11 rounded-full bg-black/70 border border-[#C5A059]/20 flex items-center justify-center text-[#C5A059] transition hover:bg-black/90"
      >
        −
      </button>
      <button
        onClick={() => map.setView(center, 15)}
        className="w-11 h-11 rounded-full bg-black/70 border border-[#C5A059]/20 flex items-center justify-center text-[#C5A059] transition hover:bg-black/90"
      >
        ⟳
      </button>
    </div>
  );
};

// ── Feature icon lookup ──────────────────────────────────────────────────────
const FEATURE_MAP = [
  { keywords: ["fitness", "spor", "gym"], Icon: Dumbbell, label: "Fitness" },
  { keywords: ["havuz", "yüzme", "aqua"], Icon: Waves, label: "Havuz" },
  { keywords: ["otopark", "garaj", "araç park"], Icon: Car, label: "Otopark" },
  {
    keywords: ["güvenlik", "7/24", "security"],
    Icon: ShieldCheck,
    label: "Güvenlik",
  },
  { keywords: ["akıllı", "smart", "otomasyon"], Icon: Zap, label: "Akıllı Ev" },
  { keywords: ["sauna", "spa", "hamam"], Icon: Sparkles, label: "SPA & Sauna" },
  { keywords: ["çocuk", "oyun"], Icon: Baby, label: "Oyun Alanı" },
  {
    keywords: ["ısıtma", "merkezi ısı", "heating"],
    Icon: Thermometer,
    label: "Isıtma",
  },
  { keywords: ["yürüyüş", "parkur"], Icon: Activity, label: "Yürüyüş" },
  { keywords: ["manzara", "panoramik"], Icon: Eye, label: "Manzara" },
  { keywords: ["teras"], Icon: Building2, label: "Teras" },
  { keywords: ["balkon"], Icon: Building2, label: "Balkon" },
  { keywords: ["mutfak"], Icon: Utensils, label: "Mutfak" },
  { keywords: ["yeşil", "bahçe", "peyzaj"], Icon: Leaf, label: "Yeşil Alan" },
  { keywords: ["ağaç", "orman"], Icon: Trees, label: "Doğa" },
];

const getFeatureIcon = (text) => {
  const lower = text.toLowerCase();
  for (const entry of FEATURE_MAP) {
    if (entry.keywords.some((k) => lower.includes(k))) {
      return { Icon: entry.Icon, label: entry.label };
    }
  }
  return { Icon: Star, label: "Özellik" };
};

const TECHNICAL_LABELS = {
  totalArea: "Toplam Alan",
  constructionArea: "İnşaat Alanı",
  greenArea: "Yeşil Alan",
  blocks: "Blok Sayısı",
  floors: "Kat Sayısı",
  delivery: "Teslim Tarihi",
};

const DEFAULT_MATERIAL_HIGHLIGHTS = [
  {
    title: "Bosch Ev Aletleri",
    description: "Mutfaklarda uzun ömürlü ve enerji verimli ankastre çözümler.",
  },
  {
    title: "Vitra",
    description: "Banyo ve ıslak hacimlerde premium seramik ve armatür seçimi.",
  },
  {
    title: "Doğal Mermer",
    description:
      "Ortak alan ve iç mekanda estetik, dayanıklı doğal taş detayları.",
  },
];

// ── Features strip carousel ──────────────────────────────────────────────────
const FeaturesCarousel = ({ features = [] }) => {
  const [page, setPage] = useState(0);
  const items = features.slice(0, 12);
  const pages = Math.ceil(items.length / 6) || 1;
  const visible = items.slice(page * 6, page * 6 + 6);

  useEffect(() => {
    if (pages <= 1) return;
    const id = setInterval(() => setPage((p) => (p + 1) % pages), 10000);
    return () => clearInterval(id);
  }, [pages]);

  return (
    <div className="bg-[#111111] border-y border-white/[0.06] overflow-hidden">
      <div className="max-w-[1200px] mx-auto py-5 md:py-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="grid grid-cols-3 md:grid-cols-6 gap-px"
          >
            {visible.map((feature, i) => {
              const { Icon, label } = getFeatureIcon(feature);
              return (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center gap-1 bg-[#111111] border border-white/[0.07] px-2 py-5 md:py-6"
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    className="text-[#C5A059] mb-1"
                  />
                  <span className="text-[#86868B] text-[8px] md:text-[9px] uppercase tracking-[0.18em] text-center leading-none">
                    {label}
                  </span>
                  <span className="text-[#F0F0F0] text-[10px] md:text-xs font-light text-center leading-tight mt-0.5">
                    {feature}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
        {pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-4 pb-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`h-px w-14 transition-all duration-300 ${
                  i === page ? "bg-[#C5A059]" : "bg-white/20"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ── Page component ───────────────────────────────────────────────────────────
const ProjectDetailPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [materialIndex, setMaterialIndex] = useState(0);

  const project = useMemo(
    () => projectsData.find((item) => String(item.id) === String(projectId)),
    [projectId],
  );

  const seoTitle = project
    ? `${project.title} | Konyap Muhendislik Proje Detayi`
    : "Proje Bulunamadi | Konyap Muhendislik";
  const seoDescription = project
    ? project.description
    : "Aradiginiz proje bulunamadi. Tum projeleri incelemek icin projeler sayfasina donun.";
  const seoImage = project?.coverImage || "/images/2-anasayfa/anasayfa.jpg";
  const seoPath = project
    ? `/projeler/${project.id}`
    : `/projeler/${projectId}`;

  useEffect(() => {
    setSelectedImageIndex(0);
    setMaterialIndex(0);
  }, [projectId]);

  useEffect(() => {
    if (!project || project.gallery.length <= 1) return;
    const id = setInterval(
      () => setSelectedImageIndex((i) => (i + 1) % project.gallery.length),
      15000,
    );
    return () => clearInterval(id);
  }, [project]);

  const materialHighlights =
    project?.materialHighlights?.length > 0
      ? project.materialHighlights.map((item) =>
          typeof item === "string"
            ? { title: item, description: "" }
            : {
                title: item.title || "Malzeme Özelliği",
                description: item.description || "",
              },
        )
      : DEFAULT_MATERIAL_HIGHLIGHTS;

  useEffect(() => {
    if (materialHighlights.length <= 1) return;
    const id = setInterval(
      () => setMaterialIndex((i) => (i + 1) % materialHighlights.length),
      10000,
    );
    return () => clearInterval(id);
  }, [materialHighlights]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#050505] text-[#F5F5F7] flex items-center justify-center px-6">
        <SeoMeta
          title={seoTitle}
          description={seoDescription}
          path={seoPath}
          image={seoImage}
          noindex
        />
        <div className="max-w-xl text-center">
          <p className="text-xl font-light mb-6">Bu proje bulunamadı.</p>
          <button
            onClick={() => navigate("/projeler")}
            className="inline-flex items-center gap-2 bg-[#C5A059] text-black px-5 py-3 rounded-full"
          >
            Geri Dön
          </button>
        </div>
      </div>
    );
  }

  const center = project.coordinates || [37.8667, 32.4833];

  return (
    <div className="bg-[#050505] text-[#F5F5F7]">
      <SeoMeta
        title={seoTitle}
        description={seoDescription}
        path={seoPath}
        image={seoImage}
        type="article"
      />
      <section className="relative h-[56vw] min-h-[260px] md:h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-[center_20%]"
          style={{ backgroundImage: `url(${project.coverImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/80 to-transparent" />
        <div className="fixed top-[92px] md:top-[108px] left-4 md:left-8 z-50">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <Link
              to="/projeler"
              className="inline-flex items-center gap-1.5 text-[#C5A059] hover:text-[#D4AF37] transition-colors text-[10px] md:text-xs font-medium uppercase tracking-[0.22em]"
            >
              <ArrowLeft size={11} className="md:hidden" />
              <ArrowLeft size={13} className="hidden md:block" />
              <span className="hidden md:inline">Projeler</span>
              <span className="md:hidden">Projeler</span>
            </Link>
          </motion.div>
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-12 pt-8 md:pt-12 pb-8 md:pb-24 w-full h-full flex items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-3xl">
              <span className="text-[#C5A059] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-2 md:mb-4 inline-block">
                Proje Detayı
              </span>
              <h1 className="text-2xl md:text-5xl lg:text-6xl font-light tracking-tight mt-2 md:mt-4 mb-2 md:mb-4">
                {project.title}
              </h1>
              <div className="flex flex-wrap gap-2 md:gap-4 text-xs md:text-sm text-[#86868B] font-light mb-3 md:mb-8">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#C5A059]" />
                  {project.address || project.location}
                </span>
                <span>{project.year}</span>
                <span className="hidden sm:inline">{project.units}</span>
                <span className="hidden sm:inline">{project.area}</span>
                <span className="bg-[#C5A059]/90 text-black px-2 py-0.5 md:px-3 md:py-1 text-[10px] md:text-xs font-medium">
                  {project.statusLabel}
                </span>
              </div>
              <p className="hidden md:block text-base md:text-lg leading-relaxed text-[#D9D9D9] max-w-3xl font-light">
                {project.description}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Features strip ─────────────────────────────────── */}
      <FeaturesCarousel features={project.features} />

      {/* ── 3. Gallery ───────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="mb-8">
          <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-3">
            GALERİ
          </p>
          <h2 className="text-4xl font-light text-[#F5F5F7]">
            Proje Görselleri
          </h2>
        </div>

        {/* Ana görsel */}
        <div className="relative w-full aspect-video overflow-hidden mb-4 bg-[#0a0a0a]">
          <AnimatePresence mode="wait">
            <motion.img
              key={selectedImageIndex}
              src={project.gallery[selectedImageIndex] || project.coverImage}
              alt={`${project.title} görsel ${selectedImageIndex + 1}`}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
          {project.gallery.length > 1 && (
            <>
              <button
                onClick={() =>
                  setSelectedImageIndex(
                    (i) =>
                      (i - 1 + project.gallery.length) % project.gallery.length,
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-[#C5A059] text-white hover:text-black transition-colors duration-200"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={() =>
                  setSelectedImageIndex((i) => (i + 1) % project.gallery.length)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-[#C5A059] text-white hover:text-black transition-colors duration-200"
              >
                <ArrowRight size={18} />
              </button>
            </>
          )}
          <div className="absolute bottom-4 right-4 text-[10px] text-white/50 tracking-widest">
            {selectedImageIndex + 1} / {project.gallery.length}
          </div>
        </div>

        {/* Thumbnaillar */}
        <div className="flex gap-3 overflow-x-auto pb-1">
          {project.gallery.map((image, index) => (
            <button
              key={image}
              onClick={() => setSelectedImageIndex(index)}
              className={`relative shrink-0 overflow-hidden transition-all duration-200 ${
                index === selectedImageIndex
                  ? "ring-2 ring-[#C5A059] opacity-100"
                  : "opacity-50 hover:opacity-80"
              }`}
            >
              <img
                src={image}
                alt={`${project.title} küçük görsel ${index + 1}`}
                className="h-[72px] w-[128px] md:h-[84px] md:w-[150px] object-cover"
              />
            </button>
          ))}
        </div>
      </section>

      {/* ── 4. Details + Location ────────────────────────── */}
      <section className="bg-[#0a0a0a] border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid gap-16 lg:grid-cols-2">
            {/* Sol: Harita */}
            <div>
              <p className="text-[#C5A059] text-[10px] tracking-[0.28em] uppercase mb-4">
                KONUM
              </p>
              <h2 className="text-3xl md:text-4xl font-light text-[#F5F5F7] mb-2">
                Proje Konumu
              </h2>
              <p className="text-sm text-[#86868B] mb-8">
                {project.address || project.location}
              </p>
              <div className="overflow-hidden border border-white/10">
                <MapContainer
                  center={center}
                  zoom={15}
                  scrollWheelZoom={false}
                  className="h-[320px] md:h-[420px] w-full relative"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={center}>
                    <Popup>
                      {project.title}
                      <br />
                      {project.address || project.location}
                    </Popup>
                  </Marker>
                  <MapControls center={center} />
                </MapContainer>
              </div>
              {/* Yakın çevre */}
              <div className="mt-8 space-y-3">
                {project.nearby.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 border-b border-white/[0.06] pb-3 text-sm text-[#86868B]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059] shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Sağ: Teknik detaylar */}
            <div>
              <p className="text-[#C5A059] text-[10px] tracking-[0.28em] uppercase mb-4">
                TEKNİK BİLGİLER
              </p>
              <h2 className="text-3xl md:text-4xl font-light text-[#F5F5F7] mb-8">
                Proje Detayları
              </h2>
              <div className="space-y-6">
                <div className="bg-[#111111] border border-white/[0.08] p-6 md:p-7">
                  <p className="text-[#F5F5F7] text-sm tracking-[0.2em] uppercase mb-4">
                    Teknik Bilgiler
                  </p>
                  <div className="space-y-0">
                    {Object.entries(project.technicalDetails).map(
                      ([key, value], idx, arr) => (
                        <div
                          key={key}
                          className={`flex items-center justify-between py-4 ${
                            idx < arr.length - 1
                              ? "border-b border-white/[0.08]"
                              : ""
                          }`}
                        >
                          <span className="text-[#86868B] text-sm font-light">
                            {TECHNICAL_LABELS[key] ||
                              key.replace(/([A-Z])/g, " $1").trim()}
                          </span>
                          <strong
                            className={`text-sm font-medium ${
                              key === "delivery" &&
                              project.status !== "completed"
                                ? "text-[#C5A059]"
                                : "text-[#F5F5F7]"
                            }`}
                          >
                            {value}
                          </strong>
                        </div>
                      ),
                    )}
                  </div>
                </div>

                <div className="bg-[#111111] border border-white/[0.08] p-6 md:p-7">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <p className="text-[#F5F5F7] text-sm tracking-[0.2em] uppercase">
                      Marka & Malzeme Özellikleri
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setMaterialIndex(
                            (i) =>
                              (i - 1 + materialHighlights.length) %
                              materialHighlights.length,
                          )
                        }
                        className="w-8 h-8 border border-white/20 text-[#F5F5F7] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
                        aria-label="Önceki özellik"
                      >
                        <ArrowLeft size={14} className="mx-auto" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setMaterialIndex(
                            (i) => (i + 1) % materialHighlights.length,
                          )
                        }
                        className="w-8 h-8 border border-white/20 text-[#F5F5F7] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
                        aria-label="Sonraki özellik"
                      >
                        <ArrowRight size={14} className="mx-auto" />
                      </button>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={materialIndex}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25 }}
                      className="min-h-[110px]"
                    >
                      <p className="text-[#C5A059] text-xl md:text-2xl font-light mb-2">
                        {materialHighlights[materialIndex].title}
                      </p>
                      <p className="text-[#B5B5B5] text-sm leading-relaxed">
                        {materialHighlights[materialIndex].description ||
                          "Bu başlık için detay açıklamayı proje verisine ekleyebilirsiniz."}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center gap-2 mt-5">
                    {materialHighlights.map((item, idx) => (
                      <button
                        key={`${item.title}-${idx}`}
                        type="button"
                        onClick={() => setMaterialIndex(idx)}
                        className={`h-1.5 transition-all duration-300 ${
                          idx === materialIndex
                            ? "w-8 bg-[#C5A059]"
                            : "w-3 bg-white/25 hover:bg-white/40"
                        }`}
                        aria-label={`${idx + 1}. malzeme özelliği`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate("/iletisim")}
                className="mt-12 w-full bg-[#C5A059] hover:bg-[#D4AF37] text-black px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] transition-colors duration-200"
              >
                Detaylı Bilgi Al
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectDetailPage;
