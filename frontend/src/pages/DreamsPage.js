import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Gem,
  Palette,
  Home,
  Building2,
  TreePine,
} from "lucide-react";
import Footer from "@/components/Footer";
import SeoMeta from "@/components/SeoMeta";
import { supabase } from "@/lib/supabaseClient";
import { escapeHtml } from "@/lib/security";
import HeroBackground from "@/components/HeroBackground";
import OptimizedImage from "@/components/OptimizedImage";

const DreamsPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    budget: "",
    location: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Spam botları gizli alanı doldurur: sessizce başarılı göster, hiçbir şey gönderme.
    if (e.currentTarget.elements.namedItem("_gotcha")?.value) {
      setSubmitted(true);
      return;
    }
    setLoading(true);
    setError("");

    try {
      if (supabase) {
        const { error: sbError } = await supabase.from("dream_requests").insert([
          {
            name:         formData.name,
            email:        formData.email        || null,
            phone:        formData.phone        || null,
            project_type: formData.projectType  || null,
            budget:       formData.budget       || null,
            location:     formData.location     || null,
            description:  formData.description  || null,
          },
        ]);
        if (sbError) throw sbError;
      } else {
        console.warn(
          "Supabase is not configured. Skipping dream_requests insert."
        );
      }

      // Kullanıcı girdisi HTML e-postaya kaçışlanarak yazılır (HTML injection önlemi).
      const safe = Object.fromEntries(
        Object.entries(formData).map(([k, v]) => [k, escapeHtml(v)])
      );

      const emailHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;background:#f4f4f4;padding:24px;">
  <div style="background:#1a1a1a;border-radius:8px 8px 0 0;padding:28px 32px;text-align:center;">
    <p style="margin:0 0 4px;font-size:11px;letter-spacing:3px;color:#C5A059;text-transform:uppercase;">Konyap Mühendislik</p>
    <h1 style="margin:0;font-size:22px;font-weight:600;color:#ffffff;line-height:1.3;">Web Sitenizden Yeni Dreams Talebi Var</h1>
    <p style="margin:8px 0 0;font-size:13px;color:#888888;">konyapmuhendislik.com üzerinden gönderildi</p>
  </div>
  <div style="background:#ffffff;border-radius:0 0 8px 8px;padding:32px;">
    <p style="margin:0 0 24px;font-size:14px;color:#555;line-height:1.6;">
      Merhaba,<br>
      Aşağıda Dreams sayfasındaki formu dolduran kişinin bilgileri ve proje isteği yer almaktadır.
    </p>
    <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:24px;">
      <tr>
        <td style="padding:12px 16px;background:#fafafa;border:1px solid #ebebeb;color:#888;font-weight:bold;width:130px;vertical-align:top;">👤 Ad Soyad</td>
        <td style="padding:12px 16px;background:#fafafa;border:1px solid #ebebeb;color:#1a1a1a;font-weight:600;">${safe.name}</td>
      </tr>
      <tr>
        <td style="padding:12px 16px;border:1px solid #ebebeb;color:#888;font-weight:bold;vertical-align:top;">✉️ E-posta</td>
        <td style="padding:12px 16px;border:1px solid #ebebeb;color:#1a1a1a;">
          ${safe.email ? `<a href="mailto:${safe.email}" style="color:#C5A059;text-decoration:none;">${safe.email}</a>` : '<span style="color:#aaa;">Belirtilmedi</span>'}
        </td>
      </tr>
      <tr>
        <td style="padding:12px 16px;background:#fafafa;border:1px solid #ebebeb;color:#888;font-weight:bold;vertical-align:top;">📞 Telefon</td>
        <td style="padding:12px 16px;background:#fafafa;border:1px solid #ebebeb;color:#1a1a1a;">
          ${safe.phone ? `<a href="tel:${safe.phone}" style="color:#C5A059;text-decoration:none;">${safe.phone}</a>` : '<span style="color:#aaa;">Belirtilmedi</span>'}
        </td>
      </tr>
      <tr>
        <td style="padding:12px 16px;border:1px solid #ebebeb;color:#888;font-weight:bold;vertical-align:top;">🏷️ Proje Tipi</td>
        <td style="padding:12px 16px;border:1px solid #ebebeb;color:#1a1a1a;">${safe.projectType || "Belirtilmedi"}</td>
      </tr>
      <tr>
        <td style="padding:12px 16px;background:#fafafa;border:1px solid #ebebeb;color:#888;font-weight:bold;vertical-align:top;">💰 Bütçe</td>
        <td style="padding:12px 16px;background:#fafafa;border:1px solid #ebebeb;color:#1a1a1a;">${safe.budget || "Belirtilmedi"}</td>
      </tr>
      <tr>
        <td style="padding:12px 16px;border:1px solid #ebebeb;color:#888;font-weight:bold;vertical-align:top;">📍 Konum</td>
        <td style="padding:12px 16px;border:1px solid #ebebeb;color:#1a1a1a;">${safe.location || "Belirtilmedi"}</td>
      </tr>
    </table>
    <div style="margin-bottom:8px;">
      <p style="margin:0 0 8px;font-size:13px;font-weight:bold;color:#888;text-transform:uppercase;letter-spacing:1px;">💬 Proje Açıklaması</p>
      <div style="background:#f9f7f3;border-left:4px solid #C5A059;border-radius:4px;padding:16px 20px;font-size:15px;color:#1a1a1a;line-height:1.7;white-space:pre-wrap;">${safe.description}</div>
    </div>
  </div>
  <div style="text-align:center;padding:20px 0 4px;">
    <p style="margin:0;font-size:12px;color:#aaaaaa;">
      Bu e-posta <strong>konyapmuhendislik.com</strong> web sitesindeki Dreams formu aracılığıyla otomatik olarak oluşturulmuştur.
    </p>
  </div>
</div>`.trim();

      const fsBody = new URLSearchParams();
      fsBody.append("_subject", "Konyap Mühendislik - Yeni Dreams Talebi");
      if (formData.email) {
        fsBody.append("_replyto", formData.email);
      }
      fsBody.append("_html", emailHtml);
      fsBody.append("name", formData.name);
      fsBody.append("email", formData.email || "Belirtilmedi");
      fsBody.append("phone", formData.phone || "Belirtilmedi");
      fsBody.append("projectType", formData.projectType || "Belirtilmedi");
      fsBody.append("budget", formData.budget || "Belirtilmedi");
      fsBody.append("location", formData.location || "Belirtilmedi");
      fsBody.append("message", formData.description || "Belirtilmedi");

      const fsRes = await fetch("https://formspree.io/f/mojygeny", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: fsBody.toString(),
      });
      if (!fsRes.ok) {
        const fsData = await fsRes.json().catch(() => ({}));
        throw new Error(fsData?.error || fsData?.message || "Mail gönderilemedi, lütfen tekrar deneyin.");
      }

      setSubmitted(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        projectType: "",
        budget: "",
        location: "",
        description: "",
      });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      const msg = err?.message || "";
      if (!navigator.onLine || msg.toLowerCase().includes("fetch") || msg.toLowerCase().includes("network")) {
        setError("İnternet bağlantısı sorunu yaşandı. Lütfen bağlantınızı kontrol edip tekrar deneyin.");
      } else {
        setError("Talebiniz gönderilemedi. Lütfen kısa bir süre bekleyip tekrar deneyin veya bizi telefonla arayın.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const dreamCategories = [
    {
      icon: Home,
      title: "Hayalinizdeki Ev",
      description:
        "Modern villa, bahçeli konut veya şehir rezidansı — hayalinizi bize anlatın, biz tasarlayalım.",
      features: [
        "Kişiye özel mimari tasarım",
        "Arazi analizi ve konum değerlendirmesi",
        "Malzeme ve iç mekan seçimi",
      ],
      testId: "dream-home",
    },
    {
      icon: Building2,
      title: "Ticari Mekan",
      description:
        "Ofisiniz, mağazanız veya iş merkeziniz için özel proje çözümleri sunuyoruz.",
      features: [
        "Fonksiyonel alan planlaması",
        "Marka kimliğine uygun tasarım",
        "Akıllı bina sistemleri",
      ],
      testId: "dream-commercial",
    },
    {
      icon: TreePine,
      title: "Yaşam Alanı",
      description:
        "Bahçe düzenlemesinden sosyal alanlara, yaşam kalitesini artıran mekanlar tasarlıyoruz.",
      features: [
        "Peyzaj ve çevre tasarımı",
        "Sosyal alan planlaması",
        "Sürdürülebilir çözümler",
      ],
      testId: "dream-living",
    },
  ];

  const qualityShowcase = [
    {
      title: "Mermer & Doğal Taş",
      desc: "Birinci sınıf İtalyan ve yerli mermer",
      image: "/images/7-dreams/mermer.jpg",
    },
    {
      title: "Premium Dekorasyon",
      desc: "Özel tasarım mobilya ve lüks iç mekan detayları",
      image: "/images/7-dreams/dekorasyon.jpg",
    },
    {
      title: "Zemin Sistemleri",
      desc: "Laminat parke, seramik ve doğal ahşap seçenekleri",
      image: "/images/7-dreams/zemin.jpg",
    },
    {
      title: "Aydınlatma & Peyzaj",
      desc: "Zarif aydınlatma sistemleri ve peyzaj detayları",
      image: "/images/7-dreams/peyzaj.jpg",
    },
  ];

  return (
    <div data-testid="dreams-page">
      <SeoMeta
        title="Hayalimdeki Proje | Konyap Mühendislik Konya"
        description="Hayalinizdeki özel villa veya konut projesini Konyap Mühendislik uzmanlığıyla planlayın. Kişiye özel mimari tasarım ve malzeme seçimiyle Konya'da hayata geçirelim."
        path="/dreams"
        image="/images/7-dreams/dreams.jfif"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Hayalimdeki Proje | Konyap Mühendislik Konya",
          "description": "Hayalinizdeki özel villa veya konut projesini Konyap Mühendislik uzmanlığıyla planlayın.",
          "url": "https://konyapmuhendislik.com/dreams",
          "inLanguage": "tr-TR",
          "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://konyapmuhendislik.com/" },
              { "@type": "ListItem", "position": 2, "name": "Hayalimdeki Proje", "item": "https://konyapmuhendislik.com/dreams" }
            ]
          }
        }}
      />
      {/* Hero */}
      <section
        className="relative h-screen flex items-center justify-center overflow-hidden"
        data-testid="dreams-hero"
      >
        <HeroBackground src="/images/7-dreams/dreams_opt.webp" position="center 20%" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/70 to-black/40" />

        <div className="relative z-10 max-w-[1000px] mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              initial={{ clipPath: "inset(-15% 100% -15% 0)" }}
              animate={{ clipPath: "inset(-15% 0% -15% 0)" }}
              transition={{
                duration: 1.5,
                delay: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="mb-8 overflow-visible"
            >
              <h1
                className="font-signature text-7xl md:text-8xl lg:text-9xl signature-gold signature-glow inline-block"
                data-testid="dreams-title"
              >
                Konyap Dreams
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="text-[#86868B] text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-4"
            >
              Hayalinizdeki mekanı birlikte tasarlayalım.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="text-[#86868B]/60 text-base font-light max-w-xl mx-auto"
            >
              Size özel projeler, kişiye özel malzeme seçimi ve hayallerinize
              uygun mimari çözümler.
            </motion.p>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-12 bg-gradient-to-b from-[#C5A059] to-transparent"
          />
        </motion.div>
      </section>

      {/* Dream Categories */}
      <section className="py-32 bg-[#050505]" data-testid="dream-categories">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles size={16} className="text-[#C5A059]" />
              <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase font-light">
                HAYALLERİNİZ
              </p>
            </div>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Ne Hayal Ediyorsunuz?
            </h2>
            <p className="text-[#86868B] text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
              Her hayal farklıdır. Sizin hayalinize özel, size ait bir proje
              tasarlıyoruz.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dreamCategories.map((cat, index) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="bg-black/40 backdrop-blur-xl border border-[#C5A059]/10 p-10 hover:border-[#C5A059]/30 transition-all duration-500 group"
                  data-testid={cat.testId}
                >
                  <div className="w-14 h-14 rounded-full bg-[#C5A059]/10 flex items-center justify-center mb-8 group-hover:bg-[#C5A059]/20 transition-colors duration-500">
                    <Icon size={24} className="text-[#C5A059]" />
                  </div>
                  <h3 className="text-[#F5F5F7] text-2xl font-light tracking-tight mb-4">
                    {cat.title}
                  </h3>
                  <p className="text-[#86868B] text-sm font-light leading-relaxed mb-8">
                    {cat.description}
                  </p>
                  <div className="space-y-3">
                    {cat.features.map((f, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
                        <span className="text-[#F5F5F7]/80 text-sm font-light">
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Showcase */}
      <section
        className="py-32 bg-[#000000] relative overflow-hidden"
        data-testid="dreams-quality"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1410] to-[#000000]" />

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Gem size={16} className="text-[#C5A059]" />
              <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase font-light">
                MALZEME KALİTESİ
              </p>
            </div>
            <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
              Seçim Sizin, Kalite Bizim İmzamız
            </h2>
            <p className="text-[#86868B] text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
              Hayalinizdeki mekanda kullanılacak her malzemeyi birlikte
              seçiyoruz. İşte size sunduğumuz kalite dünyası.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualityShowcase.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
                data-testid={`quality-item-${index}`}
              >
                <div className="relative h-80 overflow-hidden mb-4">
                  <OptimizedImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover image-hover-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h4 className="text-[#F5F5F7] text-lg font-light tracking-tight mb-1">
                      {item.title}
                    </h4>
                    <p className="text-[#86868B] text-xs font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dream Form */}
      <section
        className="py-20 md:py-32 bg-[#050505]"
        data-testid="dreams-form-section"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left - Intro */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center"
            >
              <div className="flex items-center gap-3 mb-6">
                <Palette size={16} className="text-[#C5A059]" />
                <p className="text-[#C5A059] text-xs tracking-[0.3em] uppercase font-light">
                  HAYALİNİZİ ANLATIN
                </p>
              </div>

              <motion.div
                initial={{ clipPath: "inset(-15% 100% -15% 0)" }}
                whileInView={{ clipPath: "inset(-15% 0% -15% 0)" }}
                transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                viewport={{ once: true }}
                className="mb-8 overflow-visible"
              >
                <span className="font-signature text-5xl md:text-6xl signature-gold signature-glow inline-block">
                  Konyap Dreams
                </span>
              </motion.div>

              <h2 className="font-light text-2xl md:text-4xl tracking-tight text-[#F5F5F7] mb-6 leading-tight">
                Hayalinizi Bize Anlatın,
                <br />
                Biz Gerçeğe Dönüştürelim
              </h2>
              <p className="text-[#86868B] text-base md:text-lg font-light leading-relaxed mb-8">
                Nasıl bir mekanda yaşamak istediğinizi, hangi detayların sizin
                için önemli olduğunu ve bütçenizi bizimle paylaşın. Uzman
                ekibimiz hayalinizdeki projeyi tasarlamak için sizinle iletişime
                geçecek.
              </p>

              <div className="space-y-4">
                {[
                  "Ücretsiz ön görüşme ve danışmanlık",
                  "Kişiye özel mimari tasarım önerileri",
                  "Malzeme ve bütçe optimizasyonu",
                  "48 saat içinde geri dönüş",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                    <span className="text-[#F5F5F7] text-sm font-light">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <form
                onSubmit={handleSubmit}
                className="bg-black/40 backdrop-blur-xl border border-[#C5A059]/10 p-8 md:p-10"
                data-testid="dreams-form"
              >
                {/* Honeypot (spam koruması) — gerçek kullanıcılar görmez */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="dream-name"
                        className="block text-[#F5F5F7] text-sm mb-2 font-light"
                      >
                        Ad Soyad *
                      </label>
                      <input
                        type="text"
                        id="dream-name"
                        name="name"
                        maxLength={100}
                        value={formData.name}
                        onChange={handleChange}
                        required
                        data-testid="dreams-input-name"
                        className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors font-light"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="dream-phone"
                        className="block text-[#F5F5F7] text-sm mb-2 font-light"
                      >
                        Telefon *
                      </label>
                      <input
                        type="tel"
                        id="dream-phone"
                        name="phone"
                        maxLength={20}
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        data-testid="dreams-input-phone"
                        className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors font-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="dream-email"
                      className="block text-[#F5F5F7] text-sm mb-2 font-light"
                    >
                      E-posta
                    </label>
                    <input
                      type="email"
                      id="dream-email"
                      name="email"
                      maxLength={254}
                      value={formData.email}
                      onChange={handleChange}
                      data-testid="dreams-input-email"
                      className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors font-light"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="dream-type"
                        className="block text-[#F5F5F7] text-sm mb-2 font-light"
                      >
                        Proje Tipi
                      </label>
                      <select
                        id="dream-type"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        data-testid="dreams-input-type"
                        className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors font-light appearance-none"
                      >
                        <option value="">Seçiniz</option>
                        <option value="villa">Villa / Müstakil Ev</option>
                        <option value="apartment">Daire / Rezidans</option>
                        <option value="commercial">Ticari Mekan</option>
                        <option value="site">Site</option>
                        <option value="renovation">Renovasyon / Tadilat</option>
                        <option value="other">Diğer</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="dream-budget"
                        className="block text-[#F5F5F7] text-sm mb-2 font-light"
                      >
                        Bütçe Aralığı
                      </label>
                      <select
                        id="dream-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        data-testid="dreams-input-budget"
                        className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors font-light appearance-none"
                      >
                        <option value="">Seçiniz</option>
                        <option value="1-3m">1 - 3 Milyon TL</option>
                        <option value="3-5m">3 - 5 Milyon TL</option>
                        <option value="5-10m">5 - 10 Milyon TL</option>
                        <option value="10m+">10 Milyon TL ve üzeri</option>
                        <option value="undecided">Henüz belirlemedim</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="dream-location"
                      className="block text-[#F5F5F7] text-sm mb-2 font-light"
                    >
                      Tercih Edilen Konum
                    </label>
                    <input
                      type="text"
                      id="dream-location"
                      name="location"
                      maxLength={150}
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Örn: Meram, Selçuklu..."
                      data-testid="dreams-input-location"
                      className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors font-light placeholder:text-[#555]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dream-desc"
                      className="block text-[#F5F5F7] text-sm mb-2 font-light"
                    >
                      Hayalinizi Anlatın *
                    </label>
                    <textarea
                      id="dream-desc"
                      name="description"
                      maxLength={2000}
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows="5"
                      placeholder="Nasıl bir mekanda yaşamak istiyorsunuz? Hangi detaylar sizin için önemli?"
                      data-testid="dreams-input-description"
                      className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors resize-none font-light placeholder:text-[#555]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="dreams-submit-button"
                    className={`w-full group flex items-center justify-center gap-3 ${loading ? "bg-[#8f7a4f] cursor-not-allowed" : "bg-[#C5A059] hover:bg-[#D4AF37]"} text-black py-4 text-sm font-medium transition-all duration-200 ${loading ? "" : "hover:scale-[1.02]"}`}
                  >
                    {loading ? "Gönderiliyor..." : "Hayalimi Paylaş"}
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform duration-300"
                    />
                  </button>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-4"
                      data-testid="dreams-error-message"
                    >
                      <p className="text-[#ff6b6b] text-sm font-light">
                        {error}
                      </p>
                    </motion.div>
                  )}

                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-4"
                      data-testid="dreams-success-message"
                    >
                      <p className="text-[#C5A059] text-sm font-light">
                        Hayaliniz bize ulaştı! En kısa sürede sizinle iletişime
                        geçeceğiz.
                      </p>
                    </motion.div>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DreamsPage;
