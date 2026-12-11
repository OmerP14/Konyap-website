import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  ArrowRight,
  Navigation,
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
  Play,
  Star,
  Trees,
  X,
  Maximize2,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Footer from "@/components/Footer";
import { useProjects } from "@/hooks/useProjects";
import SeoMeta from "@/components/SeoMeta";
import {
  isYouTubeUrl,
  normalizeYouTubeUrl,
  buildYouTubeHeroUrl,
  buildYouTubeGalleryUrl,
  extractYouTubeId,
} from "@/lib/youtube";

const KONYA_BOUNDS = [
  [37.2, 31.6],
  [38.45, 33.6],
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
const normalizeText = (value = "") =>
  value
    .toLowerCase()
    .replaceAll("ç", "c")
    .replaceAll("ğ", "g")
    .replaceAll("ı", "i")
    .replaceAll("i̇", "i")
    .replaceAll("ö", "o")
    .replaceAll("ş", "s")
    .replaceAll("ü", "u");

const FEATURE_MAP = [
  { keywords: ["fitness", "spor", "gym"], Icon: Dumbbell, label: "Fitness" },
  { keywords: ["havuz", "yuzme", "aqua"], Icon: Waves, label: "Havuz" },
  { keywords: ["otopark", "garaj", "arac park"], Icon: Car, label: "Otopark" },
  {
    keywords: ["guvenlik", "7/24", "security"],
    Icon: ShieldCheck,
    label: "Güvenlik",
  },
  { keywords: ["yangin", "fire"], Icon: ShieldCheck, label: "Yangın" },
  { keywords: ["kamera", "cctv", "kapali devre"], Icon: Eye, label: "Kamera" },
  { keywords: ["akilli", "smart", "otomasyon"], Icon: Zap, label: "Akıllı Ev" },
  { keywords: ["sauna", "spa", "hamam"], Icon: Sparkles, label: "SPA & Sauna" },
  { keywords: ["cocuk", "oyun"], Icon: Baby, label: "Oyun Alanı" },
  {
    keywords: [
      "isitma",
      "merkezi isi",
      "bireysel isitma",
      "yerden isitma",
      "heating",
    ],
    Icon: Thermometer,
    label: "Isıtma",
  },
  { keywords: ["yuruyus", "parkur"], Icon: Activity, label: "Yürüyüş" },
  { keywords: ["manzara", "panoramik"], Icon: Eye, label: "Manzara" },
  { keywords: ["teras"], Icon: Building2, label: "Teras" },
  { keywords: ["balkon"], Icon: Building2, label: "Balkon" },
  { keywords: ["panjur", "alt yapi"], Icon: Building2, label: "Panjur" },
  {
    keywords: ["barbeku", "barbeku imkani", "mangal", "bbq"],
    Icon: Utensils,
    label: "Barbekü",
  },
  { keywords: ["mutfak"], Icon: Utensils, label: "Mutfak" },
  { keywords: ["yesil", "bahce", "peyzaj"], Icon: Leaf, label: "Yeşil Alan" },
  { keywords: ["agac", "orman"], Icon: Trees, label: "Doğa" },
];

const getFeatureIcon = (text) => {
  const lower = normalizeText(text);
  for (const entry of FEATURE_MAP) {
    if (entry.keywords.some((k) => lower.includes(k))) {
      return { Icon: entry.Icon, label: entry.label };
    }
  }
  return { Icon: Star, label: "Özellik" };
};

const isVideoFile = (src = "") => /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i.test(src);

const toMediaItem = (item) => {
  if (typeof item === "string") {
    if (isYouTubeUrl(item)) {
      const id  = extractYouTubeId(item);
      const src = id ? buildYouTubeGalleryUrl(item) : item;
      return { type: "youtube", src, poster: "", thumb: "" };
    }
    return {
      type: isVideoFile(item) ? "video" : "image",
      src: item,
      poster: "",
      thumb: item,
    };
  }

  if (item && typeof item === "object") {
    const rawSrc = item.src || item.image || item.video || "";
    const explicitType =
      item.type === "video" || item.type === "image" || item.type === "youtube";
    const detectedType = isYouTubeUrl(rawSrc)
      ? "youtube"
      : isVideoFile(rawSrc)
      ? "video"
      : "image";
    const type = explicitType ? item.type : detectedType;
    // For youtube type: always build a proper gallery embed URL regardless of
    // what format the stored src uses (watch, shorts, embed, youtu.be).
    const src =
      type === "youtube"
        ? (extractYouTubeId(rawSrc)
            ? buildYouTubeGalleryUrl(rawSrc)
            : rawSrc)
        : rawSrc;
    return {
      type,
      src,
      poster: item.poster || "",
      thumb:  item.thumb || item.thumbnail || item.poster || rawSrc,
    };
  }

  return null;
};

const TECHNICAL_LABELS = {
  constructionArea: "İnşaat Alanı",
  greenArea: "Yeşil Alan",
  blocks: "Blok Sayısı",
  shopCount: "Ticari Alan / Dükkan",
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

// ── Lightbox ─────────────────────────────────────────────────────────────────
const LightboxModal = ({ item, onClose }) => {
  const items = item?.items || (item ? [item] : []);
  const [currentIndex, setCurrentIndex] = useState(item?.index || 0);
  const currentItem = items[currentIndex] || null;
  const canNavigate = items.length > 1;

  useEffect(() => {
    setCurrentIndex(item?.index || 0);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (!canNavigate) return;
      if (e.key === "ArrowRight") {
        setCurrentIndex((i) => (i + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        setCurrentIndex((i) => (i - 1 + items.length) % items.length);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [item, onClose, canNavigate, items.length]);

  useEffect(() => {
    if (item) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-md"
          onClick={onClose}
        >
          {/* Kapat butonu */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-white/70 hover:text-white border border-white/20 hover:border-[#C5A059] hover:text-[#C5A059] transition-colors z-10"
            aria-label="Kapat"
          >
            <X size={18} />
          </button>

          {/* İçerik — tıklama sayfaya geçmesin */}
          <motion.div
            initial={{ scale: 0.93, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-screen h-screen flex items-center justify-center"
          >
            {canNavigate && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex(
                      (i) => (i - 1 + items.length) % items.length,
                    );
                  }}
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-black/55 hover:bg-[#C5A059] text-white hover:text-black transition-colors z-10"
                  aria-label="Önceki görsel"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex((i) => (i + 1) % items.length);
                  }}
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-black/55 hover:bg-[#C5A059] text-white hover:text-black transition-colors z-10"
                  aria-label="Sonraki görsel"
                >
                  <ArrowRight size={18} />
                </button>
              </>
            )}

            {currentItem?.type === "youtube" ? (
              <div
                className="w-[98vw] h-[55vw] max-h-[90vh] md:w-[90vw] md:h-[50vw]"
                onClick={(e) => e.stopPropagation()}
              >
                <iframe
                  src={currentItem.src}
                  title="YouTube video"
                  className="w-full h-full"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : currentItem?.type === "video" ? (
              <video
                src={currentItem.src}
                poster={currentItem.poster || ""}
                controls
                autoPlay
                playsInline
                onClick={(e) => e.stopPropagation()}
                className="w-[98vw] h-[95vh] md:w-[96vw] md:h-[94vh] object-contain"
              />
            ) : (
              <img
                src={currentItem?.src}
                alt="Tam ekran görüntü"
                onClick={(e) => e.stopPropagation()}
                className="w-[98vw] h-[95vh] md:w-[96vw] md:h-[94vh] object-contain"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            )}

            {canNavigate && (
              <div className="absolute bottom-3 right-3 text-[10px] text-white/70 tracking-widest bg-black/45 px-2 py-1">
                {currentIndex + 1} / {items.length}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ── Floor Plans ──────────────────────────────────────────────────────────────
const PlanCard = ({ plan, number, total, compact = false, onImageClick }) => {
  const lines = plan.label ? plan.label.split("\n") : [];
  const heading = lines[0] || "";
  const bullets = lines.slice(1);
  return (
    <div className="flex flex-col sm:flex-row items-stretch border border-white/[0.08] bg-[#111111] overflow-hidden">
      {/* Sol: resim */}
      <div
        className={`relative shrink-0 w-full bg-[#0a0a0a] flex items-center justify-center group ${onImageClick ? "cursor-zoom-in" : ""} ${compact ? "sm:w-[240px] md:w-[280px] h-[220px] sm:h-[280px] md:h-[320px]" : "sm:w-[360px] md:w-[420px] h-[280px] sm:h-[360px] md:h-[420px]"}`}
        onClick={() =>
          onImageClick && onImageClick({ type: "image", src: plan.image })
        }
      >
        <img
          src={plan.image}
          alt={`Kat planı ${number}`}
          className="w-full h-full object-contain p-4"
          loading="lazy"
          decoding="async"
        />
        {onImageClick && (
          <span className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 p-1.5">
            <Maximize2 size={14} className="text-[#C5A059]" />
          </span>
        )}
      </div>
      {/* Sağ: açıklama */}
      <div className="flex-1 px-6 py-6 md:px-8 md:py-8 flex flex-col justify-center">
        <span className="text-[#C5A059] text-[10px] tracking-[0.26em] uppercase mb-4">
          Kat Planı {number} / {total}
        </span>
        {plan.label ? (
          <>
            {heading && (
              <p className="text-[#F5F5F7] text-base font-medium mb-4">
                {heading}
              </p>
            )}
            <ul className="space-y-2.5">
              {bullets.map((line, i) => (
                <li
                  key={i}
                  className="text-[#D9D9D9] text-sm font-light leading-relaxed"
                >
                  {line}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-[#555] text-xs italic">Açıklama eklenmedi</p>
        )}
      </div>
    </div>
  );
};

const FloorPlansCarousel = ({ floorPlans = [], onImageClick }) => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  // Hem string hem obje formatını destekle
  const normalizePlan = (item) =>
    typeof item === "string"
      ? { image: item, label: "" }
      : { image: item.image || item, label: item.label || "" };

  // Çok tipli format: her eleman { typeTitle, plans[] } içeriyorsa
  const isMultiType =
    floorPlans.length > 0 && Array.isArray(floorPlans[0].plans);

  const types = isMultiType
    ? floorPlans.map((t) => ({
        title: t.typeTitle || "",
        plans: (t.plans || []).map(normalizePlan),
      }))
    : [{ title: null, plans: floorPlans.map(normalizePlan) }];

  const total = Math.max(...types.map((t) => t.plans.length), 0);

  const resetTimer = useCallback(() => {
    clearInterval(timerRef.current);
    if (total <= 1) return;
    timerRef.current = setInterval(
      () => setCurrent((i) => (i + 1) % total),
      10000,
    );
  }, [total]);

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, [resetTimer]);

  if (total === 0) return null;

  const prev = () => {
    setCurrent((i) => (i - 1 + total) % total);
    resetTimer();
  };
  const next = () => {
    setCurrent((i) => (i + 1) % total);
    resetTimer();
  };

  return (
    <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-3">
            KAT PLANLARI
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-[#F5F5F7]">
            Kat Planları
          </h2>
        </div>
        {total > 1 && (
          <div className="flex items-center gap-3">
            <span className="text-[#86868B] text-xs tabular-nums">
              {current + 1} / {total}
            </span>
            <button
              onClick={prev}
              className="w-9 h-9 border border-white/20 text-[#F5F5F7] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors flex items-center justify-center"
              aria-label="Önceki kat planı"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              onClick={next}
              className="w-9 h-9 border border-white/20 text-[#F5F5F7] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors flex items-center justify-center"
              aria-label="Sonraki kat planı"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {isMultiType ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {types.map((type, ti) => (
                <div key={ti}>
                  <p className="text-[#C5A059] text-[10px] tracking-[0.26em] uppercase mb-3">
                    {type.title}
                  </p>
                  {type.plans[current] ? (
                    <PlanCard
                      plan={type.plans[current]}
                      number={current + 1}
                      total={type.plans.length}
                      compact
                      onImageClick={onImageClick}
                    />
                  ) : (
                    <div className="flex items-center justify-center border border-white/[0.08] bg-[#111111] h-[200px] text-[#555] text-xs italic">
                      Plan eklenmedi
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <PlanCard
              plan={types[0].plans[current]}
              number={current + 1}
              total={total}
              onImageClick={onImageClick}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Gösterge çizgileri */}
      {total > 1 && (
        <div className="flex items-center justify-center gap-2 mt-5">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrent(i);
                resetTimer();
              }}
              className={`transition-all duration-300 h-px ${
                i === current
                  ? "w-10 bg-[#C5A059]"
                  : "w-4 bg-white/25 hover:bg-white/40"
              }`}
              aria-label={`Kat planı ${i + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

// ── Features strip carousel ──────────────────────────────────────────────────
const FeaturesCarousel = ({ features = [] }) => {
  const [page, setPage] = useState(0);
  const timerRef = useRef(null);
  const items = features.slice(0, 12);
  const pages = Math.ceil(items.length / 6) || 1;
  const visible = items.slice(page * 6, page * 6 + 6);

  const resetTimer = useCallback(() => {
    clearInterval(timerRef.current);
    if (pages <= 1) return;
    timerRef.current = setInterval(
      () => setPage((p) => (p + 1) % pages),
      10000,
    );
  }, [pages]);

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, [resetTimer]);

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
                onClick={() => {
                  setPage(i);
                  resetTimer();
                }}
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
  const { projects } = useProjects();
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [materialIndex, setMaterialIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [isPhoneLandscape, setIsPhoneLandscape] = useState(false);
  const [hasUserScrolled, setHasUserScrolled] = useState(false);
  const [hideHeroText, setHideHeroText] = useState(false);
  const [showBackButton, setShowBackButton] = useState(true);
  const galleryTimerRef = useRef(null);
  const materialTimerRef = useRef(null);
  const backButtonTimerRef = useRef(null);
  const heroYtRef = useRef(null);

  const project = useMemo(
    () =>
      projects.find((item) => item.slug === projectId) ||
      projects.find((item) => String(item.id) === String(projectId)),
    [projectId, projects],
  );

  const galleryMedia = useMemo(() => {
    if (!project) return [];

    const baseMedia = [
      ...(project.gallery || []),
      ...(project.galleryVideos || []).map((video) => ({
        type: "video",
        src: video,
      })),
    ]
      .map(toMediaItem)
      .filter((item) => item && item.src);

    if (baseMedia.length === 0 && project.coverImage) {
      return [
        {
          type: "image",
          src: project.coverImage,
          poster: "",
          thumb: project.coverImage,
        },
      ];
    }

    // Video varsa galeride ilk sırada göster.
    return [...baseMedia].sort((a, b) => {
      if (a.type === b.type) return 0;
      return a.type === "video" ? -1 : 1;
    });
  }, [project]);

  const selectedMedia = galleryMedia[selectedImageIndex];
  const galleryImageItems = useMemo(
    () => galleryMedia.filter((item) => item.type === "image"),
    [galleryMedia],
  );
  const isSelectedMediaVideo =
    selectedMedia?.type === "video" || selectedMedia?.type === "youtube";
  const heroMedia = project?.coverVideo
    ? {
        type:   isYouTubeUrl(project.coverVideo) ? "youtube" : "video",
        src:    isYouTubeUrl(project.coverVideo)
                  ? buildYouTubeHeroUrl(project.coverVideo)
                  : project.coverVideo,
        poster: project.coverVideoPoster || project.coverImage,
      }
    : { type: "image", src: project?.coverImage };

  // Programmatic loop for YouTube hero: listens for video-ended event and
  // replays from the start via postMessage IFrame API. This avoids the
  // playlist=ID trick which forces YouTube into playlist mode and renders
  // the ◄ ‖ ► navigation buttons even when controls=0.
  useEffect(() => {
    if (heroMedia.type !== "youtube") return;
    const onMsg = (e) => {
      // Yalnızca YouTube iframe'inden gelen mesajları işle.
      if (!/^https:\/\/(www\.)?youtube(-nocookie)?\.com$/.test(e.origin)) return;
      if (e.source !== heroYtRef.current?.contentWindow) return;
      try {
        const d = JSON.parse(e.data);
        if (d.event === "onStateChange" && d.info === 0) {
          const win = heroYtRef.current?.contentWindow;
          if (!win) return;
          win.postMessage(JSON.stringify({ event: "command", func: "seekTo",   args: [0, true] }), e.origin);
          win.postMessage(JSON.stringify({ event: "command", func: "playVideo", args: []        }), e.origin);
        }
      } catch {}
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [heroMedia.type]);

  const seoTitle = project
    ? (project.seoTitle || `${project.title} Konya | Konyap Mühendislik`)
    : "Proje Bulunamadı | Konyap Mühendislik";
  const seoDescription = project
    ? (project.seoDescription || project.description)
    : "Aradığınız proje bulunamadı. Tüm projeleri incelemek için projeler sayfasına dönün.";
  const seoImage = project?.coverImage || "/images/2-anasayfa/anasayfa.jpg";
  const seoPath = project
    ? `/projeler/${project.slug || project.id}`
    : `/projeler/${projectId}`;

  const technicalDetailsEntries = useMemo(() => {
    return Object.entries(project?.technicalDetails || {}).filter(
      ([, value]) => String(value || "").trim() !== "",
    );
  }, [project]);

  useEffect(() => {
    setSelectedImageIndex(0);
    setMaterialIndex(0);
    setHasUserScrolled(false);
    setHideHeroText(false);
    setShowBackButton(true);
  }, [projectId]);

  const resetBackButtonTimer = useCallback(() => {
    setShowBackButton(true);
    clearTimeout(backButtonTimerRef.current);
    backButtonTimerRef.current = window.setTimeout(() => {
      setShowBackButton(false);
    }, 2300);
  }, []);

  useEffect(() => {
    const onResize = () => {
      setIsMobileViewport(window.matchMedia("(max-width: 767px)").matches);
      setIsPhoneLandscape(
        window.matchMedia("(orientation: landscape) and (max-height: 560px)")
          .matches,
      );
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    let rafId = null;

    const onUserMove = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        if (window.scrollY > 20) {
          setHasUserScrolled((prev) => (prev ? prev : true));
        }
        resetBackButtonTimer();
        rafId = null;
      });
    };

    resetBackButtonTimer();
    window.addEventListener("scroll", onUserMove, { passive: true });
    window.addEventListener("wheel", onUserMove, { passive: true });
    window.addEventListener("touchmove", onUserMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onUserMove);
      window.removeEventListener("wheel", onUserMove);
      window.removeEventListener("touchmove", onUserMove);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      clearTimeout(backButtonTimerRef.current);
    };
  }, [resetBackButtonTimer]);

  useEffect(() => {
    const shouldAutoHide =
      (isMobileViewport || isPhoneLandscape) &&
      (heroMedia.type === "video" || heroMedia.type === "youtube") &&
      !hasUserScrolled;

    if (!shouldAutoHide) {
      setHideHeroText(false);
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setHideHeroText(true);
    }, 2500);

    return () => window.clearTimeout(timeoutId);
  }, [isMobileViewport, isPhoneLandscape, heroMedia.type, hasUserScrolled]);

  const resetGalleryTimer = useCallback(() => {
    clearInterval(galleryTimerRef.current);
    if (!project || galleryMedia.length <= 1 || isSelectedMediaVideo) return;
    galleryTimerRef.current = setInterval(
      () => setSelectedImageIndex((i) => (i + 1) % galleryMedia.length),
      15000,
    );
  }, [project, galleryMedia.length, isSelectedMediaVideo]);

  useEffect(() => {
    resetGalleryTimer();
    return () => clearInterval(galleryTimerRef.current);
  }, [resetGalleryTimer]);

  const materialHighlights = useMemo(
    () =>
      project?.materialHighlights?.length > 0
        ? project.materialHighlights.map((item) =>
            typeof item === "string"
              ? { title: item, description: "" }
              : {
                  title: item.title || "Malzeme Özelliği",
                  description: item.description || "",
                },
          )
        : [],
    [project?.materialHighlights],
  );

  const resetMaterialTimer = useCallback(() => {
    clearInterval(materialTimerRef.current);
    if (materialHighlights.length <= 1) return;
    materialTimerRef.current = setInterval(
      () => setMaterialIndex((i) => (i + 1) % materialHighlights.length),
      10000,
    );
  }, [materialHighlights]);

  useEffect(() => {
    resetMaterialTimer();
    return () => clearInterval(materialTimerRef.current);
  }, [resetMaterialTimer]);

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

  const openProjectLocation = () => {
    const [lat, lng] = Array.isArray(project.coordinates)
      ? project.coordinates
      : [];
    const query = encodeURIComponent(
      project.address || project.location || project.title,
    );
    const label = encodeURIComponent(project.title || "Proje Konumu");

    const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
    const isAppleDevice = /iPhone|iPad|iPod|Macintosh/i.test(ua);

    let url;
    if (isAppleDevice) {
      url =
        lat && lng
          ? `https://maps.apple.com/?ll=${lat},${lng}&q=${label}`
          : `https://maps.apple.com/?q=${query}`;
    } else {
      url =
        lat && lng
          ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
          : `https://www.google.com/maps/search/?api=1&query=${query}`;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#050505] text-[#F5F5F7]">
      <SeoMeta
        title={seoTitle}
        description={seoDescription}
        path={seoPath}
        image={seoImage}
        type="article"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstateListing",
          "name": project.title,
          "description": project.seoDescription || project.description,
          "url": `https://konyapmuhendislik.com/projeler/${project.slug || project.id}`,
          "image": project.coverImage
            ? `https://konyapmuhendislik.com${project.coverImage}`
            : "https://konyapmuhendislik.com/images/2-anasayfa/anasayfa.jpg",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": project.address || "",
            "addressLocality": "Konya",
            "addressRegion": project.location || "Konya",
            "addressCountry": "TR"
          },
          "geo": project.coordinates ? {
            "@type": "GeoCoordinates",
            "latitude": project.coordinates[0],
            "longitude": project.coordinates[1]
          } : undefined,
          "floorSize": {
            "@type": "QuantitativeValue",
            "value": project.area ? project.area.replace(/[^0-9]/g, "") : "",
            "unitText": "m²"
          },
          "offers": {
            "@type": "Offer",
            "priceCurrency": "TRY",
            "availability": project.status === "completed"
              ? "https://schema.org/Discontinued"
              : "https://schema.org/InStock"
          },
          "provider": {
            "@type": "Organization",
            "name": "Konyap Mühendislik",
            "url": "https://konyapmuhendislik.com/",
            "telephone": "+905320658519"
          }
        })}</script>
      </Helmet>
      <section className="relative h-[56vw] min-h-[260px] md:h-screen overflow-hidden">
        {heroMedia.type === "youtube" ? (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <iframe
              ref={heroYtRef}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{ width: "max(100%, 177.78vh)", height: "max(100%, 56.25vw)" }}
              src={heroMedia.src}
              title={`${project.title} kapak video`}
              allow="autoplay; mute; encrypted-media"
              allowFullScreen={false}
            />
            {/* Poster renders ON TOP of iframe — covers YouTube's loading state and
                play button. Fades out once autoplay has had time to start. */}
            {heroMedia.poster && (
              <motion.img
                src={heroMedia.poster}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ delay: 1.8, duration: 1.2 }}
              />
            )}
          </div>
        ) : heroMedia.type === "video" ? (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={heroMedia.src}
            poster={heroMedia.poster || project.coverImage}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <div
            className="absolute inset-0 bg-cover bg-[center_20%]"
            style={{ backgroundImage: `url(${project.coverImage})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/30 md:via-black/80 to-transparent" />
        <div
          className={`fixed left-4 md:left-8 z-[2100] ${
            isPhoneLandscape ? "top-[46px]" : "top-[62px] md:top-[96px]"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{
              opacity: showBackButton ? 1 : 0,
              y: showBackButton ? 0 : -8,
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={showBackButton ? "" : "pointer-events-none"}
          >
            <Link
              to="/projeler"
              className="inline-flex items-center gap-1 text-[#C5A059] hover:text-[#D4AF37] transition-colors text-[9px] md:text-[10px] font-medium uppercase tracking-[0.2em] bg-black/45 backdrop-blur-[2px] px-2 py-0.5 rounded-sm"
            >
              <ArrowLeft size={10} className="md:hidden" />
              <ArrowLeft size={12} className="hidden md:block" />
              <span className="hidden md:inline">Projeler</span>
              <span className="md:hidden">Projeler</span>
            </Link>
          </motion.div>
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-12 pt-8 md:pt-12 pb-3 md:pb-24 w-full h-full flex items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: hideHeroText ? 0 : 1,
              y: hideHeroText ? 12 : 0,
            }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={hideHeroText ? "pointer-events-none" : ""}
          >
            <div className="max-w-3xl">
              <span className="hidden md:inline-block text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-4">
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
                {project.type && (
                  <span className="hidden sm:inline">{project.type}</span>
                )}
                <span className="hidden sm:inline">{project.units}</span>
                <span className="hidden sm:inline">{project.area}</span>
                {project.technicalDetails?.shopCount && (
                  <span className="hidden sm:inline">
                    Ticari: {project.technicalDetails.shopCount}
                  </span>
                )}
                <span className={`px-2 py-0.5 md:px-3 md:py-1 text-[10px] md:text-xs font-medium ${
                  project.status === "completed"
                    ? "bg-[#C5A059]/90 text-black"
                    : project.status === "ongoing"
                      ? "bg-[#555555]/90 text-[#F5F5F7]"
                      : "bg-[#1E3250]/90 text-[#8BB8D4]"
                }`}>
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

      {/* ── Mobil açıklama — sadece md altında görünür ──────── */}
      {project.description && (
        <section className="md:hidden px-5 pt-8 pb-2 bg-[#050505]">
          <div className="border-l-2 border-[#C5A059]/50 pl-4">
            <p className="text-[#C5A059] text-[10px] tracking-[0.25em] uppercase mb-2 font-light">
              Proje Hakkında
            </p>
            <p className="text-[#B0B0B0] text-sm leading-relaxed font-light">
              {project.description}
            </p>
          </div>
        </section>
      )}

      {/* ── Features strip ─────────────────────────────────── */}
      <FeaturesCarousel features={project.features} />

      {/* ── 3. Gallery ───────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="mb-8">
          <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase mb-3">
            GALERİ
          </p>
          <h2 className="text-4xl font-light text-[#F5F5F7]">
            Proje Medya Galerisi
          </h2>
        </div>

        {/* Ana görsel */}
        <div className="group relative w-full aspect-video overflow-hidden mb-4 bg-[#0a0a0a]">
          {/* Bulanık arka plan — img tag GPU compositing için backgroundImage'dan çok daha hızlı */}
          {selectedMedia?.type !== "youtube" && (
            <img
              src={
                selectedMedia?.type === "video"
                  ? selectedMedia.poster || project.coverImage
                  : selectedMedia?.src || project.coverImage
              }
              aria-hidden="true"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
              loading="lazy"
              decoding="async"
              style={{
                filter: "blur(12px)",
                transform: "scale(1.08) translateZ(0)",
                willChange: "transform",
              }}
            />
          )}
          <AnimatePresence mode="wait">
            {selectedMedia?.type === "youtube" ? (
              <motion.iframe
                key={`youtube-${selectedImageIndex}`}
                src={selectedMedia.src}
                title={`${project.title} YouTube video ${selectedImageIndex + 1}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="relative w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : selectedMedia?.type === "video" ? (
              <motion.video
                key={`video-${selectedImageIndex}`}
                src={selectedMedia.src}
                poster={selectedMedia.poster || project.coverImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="relative w-full h-full object-contain"
                controls
                autoPlay
                playsInline
                onEnded={() => {
                  if (galleryMedia.length <= 1) return;
                  setSelectedImageIndex((i) => (i + 1) % galleryMedia.length);
                }}
              />
            ) : (
              <>
                <motion.img
                  key={`image-${selectedImageIndex}`}
                  src={selectedMedia?.src || project.coverImage}
                  alt={`Konyap ${project.title} Konya ${selectedImageIndex + 1}. görsel`}
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="relative w-full h-full object-contain cursor-zoom-in"
                  onClick={() => {
                    const src = selectedMedia?.src || project.coverImage;
                    const index = Math.max(
                      0,
                      galleryImageItems.findIndex((img) => img.src === src),
                    );
                    setLightbox({ items: galleryImageItems, index });
                  }}
                />
                <button
                  onClick={() => {
                    const src = selectedMedia?.src || project.coverImage;
                    const index = Math.max(
                      0,
                      galleryImageItems.findIndex((img) => img.src === src),
                    );
                    setLightbox({ items: galleryImageItems, index });
                  }}
                  className="absolute top-3 left-3 opacity-0 hover:opacity-100 group-hover:opacity-100 bg-black/60 p-2 transition-opacity pointer-events-auto"
                  aria-label="Tam ekran görüntüle"
                >
                  <Maximize2 size={16} className="text-[#C5A059]" />
                </button>
              </>
            )}
          </AnimatePresence>
          {galleryMedia.length > 1 && (
            <>
              <button
                onClick={() => {
                  setSelectedImageIndex(
                    (i) => (i - 1 + galleryMedia.length) % galleryMedia.length,
                  );
                  resetGalleryTimer();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-[#C5A059] text-white hover:text-black transition-colors duration-200"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={() => {
                  setSelectedImageIndex((i) => (i + 1) % galleryMedia.length);
                  resetGalleryTimer();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-[#C5A059] text-white hover:text-black transition-colors duration-200"
              >
                <ArrowRight size={18} />
              </button>
            </>
          )}
          <div className="absolute bottom-4 right-4 text-[10px] text-white/50 tracking-widest">
            {selectedImageIndex + 1} / {galleryMedia.length}
          </div>
        </div>

        {/* Thumbnaillar */}
        <div className="gallery-media-strip flex gap-3 overflow-x-auto pb-3">
          {galleryMedia.map((media, index) => (
            <button
              key={`${media.type}-${media.src}-${index}`}
              onClick={() => {
                setSelectedImageIndex(index);
                resetGalleryTimer();
              }}
              className={`relative shrink-0 overflow-hidden transition-all duration-200 ${
                index === selectedImageIndex
                  ? "ring-2 ring-[#C5A059] opacity-100"
                  : "opacity-50 hover:opacity-80"
              }`}
            >
              {media.type === "youtube" ? (
                <div className="relative h-[72px] w-[128px] md:h-[84px] md:w-[150px] bg-[#1a0000] flex items-center justify-center border border-white/10">
                  <Play size={20} className="text-red-500" />
                  <span className="absolute bottom-1 right-1 text-[9px] text-white/80 tracking-wider">
                    YOUTUBE
                  </span>
                </div>
              ) : media.type === "video" ? (
                <div className="relative h-[72px] w-[128px] md:h-[84px] md:w-[150px] bg-black flex items-center justify-center border border-white/10">
                  <Play size={20} className="text-white/90" />
                  <span className="absolute bottom-1 right-1 text-[9px] text-white/80 tracking-wider">
                    VIDEO
                  </span>
                </div>
              ) : (
                <img
                  src={media.thumb}
                  alt={`Konyap ${project.title} Konya ${index + 1}. görsel`}
                  className="h-[72px] w-[128px] md:h-[84px] md:w-[150px] object-contain bg-black"
                  loading="lazy"
                  decoding="async"
                />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* ── 4. Floor Plans ────────────────────────────────── */}
      {project.floorPlans && project.floorPlans.length > 0 && (
        <div className="border-t border-white/[0.06]">
          <FloorPlansCarousel
            floorPlans={project.floorPlans}
            onImageClick={(item) => setLightbox(item)}
          />
        </div>
      )}

      {/* ── 5. Details + Location ────────────────────────── */}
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
              <button
                type="button"
                onClick={openProjectLocation}
                className="inline-flex items-center gap-2 mb-8 bg-[#C5A059] hover:bg-[#D4AF37] text-black px-4 py-2 text-[11px] md:text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                <Navigation size={14} />
                Konuma Git
              </button>
              <div className="overflow-hidden border border-white/10">
                <MapContainer
                  center={center}
                  zoom={15}
                  scrollWheelZoom={false}
                  minZoom={11}
                  maxZoom={18}
                  maxBounds={KONYA_BOUNDS}
                  maxBoundsViscosity={1}
                  zoomControl={false}
                  updateWhenIdle={true}
                  preferCanvas={true}
                  zoomAnimation={false}
                  fadeAnimation={false}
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
                    {technicalDetailsEntries.map(([key, value], idx, arr) => (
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
                            key === "delivery" && project.status !== "completed"
                              ? "text-[#C5A059]"
                              : "text-[#F5F5F7]"
                          }`}
                        >
                          {value}
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>

                {materialHighlights.length > 0 && (
                <div className="bg-[#111111] border border-white/[0.08] p-6 md:p-7">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <p className="text-[#F5F5F7] text-sm tracking-[0.2em] uppercase">
                      Marka & Malzeme Özellikleri
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setMaterialIndex(
                            (i) =>
                              (i - 1 + materialHighlights.length) %
                              materialHighlights.length,
                          );
                          resetMaterialTimer();
                        }}
                        className="w-8 h-8 border border-white/20 text-[#F5F5F7] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
                        aria-label="Önceki özellik"
                      >
                        <ArrowLeft size={14} className="mx-auto" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMaterialIndex(
                            (i) => (i + 1) % materialHighlights.length,
                          );
                          resetMaterialTimer();
                        }}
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
                        onClick={() => {
                          setMaterialIndex(idx);
                          resetMaterialTimer();
                        }}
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
                )}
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

      {/* Lightbox */}
      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
};
export default ProjectDetailPage;
