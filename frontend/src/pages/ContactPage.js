import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Footer from "@/components/Footer";
import SeoMeta from "@/components/SeoMeta";
import { supabase } from "@/lib/supabaseClient";
import { escapeHtml } from "@/lib/security";
import HeroBackground from "@/components/HeroBackground";
import { useCompanySettings } from "@/hooks/useCompanySettings";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const COMPANY_COORDS = [37.84894054448803, 32.500957375798485];
const KONYA_BOUNDS = [
  [37.2, 31.6],
  [38.45, 33.6],
];
const MAPS_URL = `https://www.google.com/maps?q=Ulu%C4%B1rmak+Mah.+Dr.+Ahmet+%C3%96zcan+Cad.+179A+Meram+Konya`;


const ContactPage = () => {
  const company = useCompanySettings();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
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
        const { error: sbError } = await supabase
          .from("contact_messages")
          .insert([
            {
              name: formData.name,
              email: formData.email,
              phone: formData.phone || null,
              message: formData.message,
            },
          ]);
        if (sbError) throw sbError;
      } else {
        console.warn(
          "Supabase is not configured. Skipping contact_messages insert."
        );
      }

      // Kullanıcı girdisi HTML e-postaya kaçışlanarak yazılır (HTML injection önlemi).
      const safe = Object.fromEntries(
        Object.entries(formData).map(([k, v]) => [k, escapeHtml(v)])
      );

      const emailHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;background:#f4f4f4;padding:24px;">

  <!-- Üst başlık bandı -->
  <div style="background:#1a1a1a;border-radius:8px 8px 0 0;padding:28px 32px;text-align:center;">
    <p style="margin:0 0 4px;font-size:11px;letter-spacing:3px;color:#C5A059;text-transform:uppercase;">Konyap Mühendislik</p>
    <h1 style="margin:0;font-size:22px;font-weight:600;color:#ffffff;line-height:1.3;">Web Sitenizden Yeni Bir Mesaj Var</h1>
    <p style="margin:8px 0 0;font-size:13px;color:#888888;">konyapmuhendislik.com üzerinden gönderildi</p>
  </div>

  <!-- Ana kart -->
  <div style="background:#ffffff;border-radius:0 0 8px 8px;padding:32px;">

    <!-- Açıklama -->
    <p style="margin:0 0 24px;font-size:14px;color:#555;line-height:1.6;">
      Merhaba,<br>
      Aşağıda web sitenizdeki iletişim formunu dolduran kişinin bilgileri ve mesajı yer almaktadır.
      Bu kişiye geri dönüş yapmayı unutmayın.
    </p>

    <!-- İletişim bilgileri -->
    <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:24px;">
      <tr>
        <td style="padding:12px 16px;background:#fafafa;border:1px solid #ebebeb;color:#888;font-weight:bold;width:130px;vertical-align:top;">👤 Ad Soyad</td>
        <td style="padding:12px 16px;background:#fafafa;border:1px solid #ebebeb;color:#1a1a1a;font-weight:600;">${safe.name}</td>
      </tr>
      <tr>
        <td style="padding:12px 16px;border:1px solid #ebebeb;color:#888;font-weight:bold;vertical-align:top;">✉️ E-posta</td>
        <td style="padding:12px 16px;border:1px solid #ebebeb;color:#1a1a1a;">
          <a href="mailto:${safe.email}" style="color:#C5A059;text-decoration:none;">${safe.email}</a>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 16px;background:#fafafa;border:1px solid #ebebeb;color:#888;font-weight:bold;vertical-align:top;">📞 Telefon</td>
        <td style="padding:12px 16px;background:#fafafa;border:1px solid #ebebeb;color:#1a1a1a;">
          ${safe.phone
            ? `<a href="tel:${safe.phone}" style="color:#C5A059;text-decoration:none;">${safe.phone}</a>`
            : '<span style="color:#aaa;">Belirtilmedi</span>'}
        </td>
      </tr>
    </table>

    <!-- Mesaj kutusu -->
    <div style="margin-bottom:8px;">
      <p style="margin:0 0 8px;font-size:13px;font-weight:bold;color:#888;text-transform:uppercase;letter-spacing:1px;">💬 Mesaj</p>
      <div style="background:#f9f7f3;border-left:4px solid #C5A059;border-radius:4px;padding:16px 20px;font-size:15px;color:#1a1a1a;line-height:1.7;white-space:pre-wrap;">${safe.message}</div>
    </div>

  </div>

  <!-- Alt bilgi -->
  <div style="text-align:center;padding:20px 0 4px;">
    <p style="margin:0;font-size:12px;color:#aaaaaa;">
      Bu e-posta <strong>konyapmuhendislik.com</strong> web sitesindeki iletişim formu aracılığıyla otomatik olarak oluşturulmuştur.
    </p>
  </div>

</div>`.trim();

      const fsRes = await fetch("https://formspree.io/f/mojygeny", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "Konyap Mühendislik - Yeni İletişim Talebi",
          _replyto: formData.email,
          _html: emailHtml,
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "Belirtilmedi",
          message: formData.message,
        }),
      });
      if (!fsRes.ok) {
        const fsData = await fsRes.json().catch(() => ({}));
        throw new Error(fsData?.error || "Mail gönderilemedi, lütfen tekrar deneyin.");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      const msg = err?.message || "";
      if (!navigator.onLine || msg.toLowerCase().includes("fetch") || msg.toLowerCase().includes("network")) {
        setError("İnternet bağlantısı sorunu yaşandı. Lütfen bağlantınızı kontrol edip tekrar deneyin.");
      } else {
        setError("Mesajınız gönderilemedi. Lütfen kısa bir süre bekleyip tekrar deneyin veya bizi telefonla arayın.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Adres",
      content: (
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#C5A059] transition-colors inline-flex items-start gap-1 group"
        >
          {company.address}
          <ExternalLink
            size={12}
            className="shrink-0 mt-0.5 opacity-0 group-hover:opacity-60 transition-opacity"
          />
        </a>
      ),
      testId: "contact-address",
    },
    {
      icon: Phone,
      title: "Telefon",
      content: (
        <a
          href={`tel:${(company.phone || "").replace(/\s/g, "")}`}
          className="hover:text-[#C5A059] transition-colors"
        >
          {company.phone}
        </a>
      ),
      testId: "contact-phone",
    },
    {
      icon: Mail,
      title: "E-posta",
      content: (
        <a
          href={`mailto:${company.email}`}
          className="hover:text-[#C5A059] transition-colors break-all"
        >
          {company.email}
        </a>
      ),
      testId: "contact-email",
    },
    {
      icon: Clock,
      title: "Çalışma Saatleri",
      content: company.working_hours,
      testId: "contact-hours",
    },
  ];

  return (
    <div data-testid="contact-page">
      <SeoMeta
        title="İletişim | Konyap Mühendislik Konya"
        description="Konyap Mühendislik ile iletişime geçin. Meram/Konya ofisimizden teklif, bilgi ve randevu talepleri için +90 532 065 8519 numaralı hattımızı arayabilir ya da form gönderebilirsiniz."
        path="/iletisim"
        image="/images/6-iletisim/iletisim.jfif"
        schema={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "İletişim | Konyap Mühendislik Konya",
          "description": "Konyap Mühendislik iletişim bilgileri ve talep formu.",
          "url": "https://konyapmuhendislik.com/iletisim",
          "inLanguage": "tr-TR",
          "mainEntity": {
            "@type": "LocalBusiness",
            "name": "Konyap Mühendislik",
            "telephone": "+905320658519",
            "email": "konyapmuhendislik@gmail.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Uluırmak Mah. Dr. Ahmet Özcan Cad. 179A",
              "addressLocality": "Meram",
              "addressRegion": "Konya",
              "postalCode": "42080",
              "addressCountry": "TR"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
                "opens": "09:00",
                "closes": "18:00"
              }
            ]
          },
          "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://konyapmuhendislik.com/" },
              { "@type": "ListItem", "position": 2, "name": "İletişim", "item": "https://konyapmuhendislik.com/iletisim" }
            ]
          }
        }}
      />
      {/* Hero */}
      <section
        className="relative h-[60vh] flex items-center justify-center overflow-hidden"
        data-testid="contact-hero"
      >
        <HeroBackground src="/images/6-iletisim/iletisim_opt.webp" position="center 20%" />
        <div className="absolute inset-0 hero-overlay" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-light text-5xl md:text-6xl tracking-tighter text-[#F5F5F7] mb-4">
              Konyap Mühendislik ile İletişime Geçin
            </h1>
            <p className="text-[#86868B] text-base md:text-lg">
              Bir telefon kadar yakın, bir tık kadar kolay. Konya villa ve konut
              projeleri hakkında sorularınız, teklif talepleriniz veya randevu
              almak için bizimle iletişime geçmekten çekinmeyin.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        className="py-32 bg-[#050505]"
        data-testid="contact-form-section"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">
                İLETİŞİM BİLGİLERİ
              </p>
              <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
                Bizimle İletişime Geçin
              </h2>
              <p className="text-[#86868B] text-base leading-relaxed mb-12">
                Projelerimiz hakkında detaylı bilgi almak, danışmanlık hizmeti
                talep etmek veya sorularınızı iletmek için bizimle iletişime
                geçebilirsiniz.
              </p>

              <div className="space-y-8">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-4"
                      data-testid={info.testId}
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#C5A059]/10 flex items-center justify-center">
                        <Icon size={20} className="text-[#C5A059]" />
                      </div>
                      <div>
                        <h3 className="text-[#F5F5F7] font-medium mb-1">
                          {info.title}
                        </h3>
                        <div className="text-[#86868B] text-sm">
                          {info.content}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <form
                onSubmit={handleSubmit}
                className="glassmorphic p-8 md:p-10"
                data-testid="contact-form"
              >
                {/* Honeypot (spam koruması) — gerçek kullanıcılar görmez */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[#F5F5F7] text-sm mb-2"
                    >
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      maxLength={100}
                      value={formData.name}
                      onChange={handleChange}
                      required
                      data-testid="contact-input-name"
                      className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[#F5F5F7] text-sm mb-2"
                    >
                      E-posta *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      maxLength={254}
                      value={formData.email}
                      onChange={handleChange}
                      required
                      data-testid="contact-input-email"
                      className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[#F5F5F7] text-sm mb-2"
                    >
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      maxLength={20}
                      value={formData.phone}
                      onChange={handleChange}
                      data-testid="contact-input-phone"
                      className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[#F5F5F7] text-sm mb-2"
                    >
                      Mesajınız *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      maxLength={2000}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      data-testid="contact-input-message"
                      className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="contact-submit-button"
                    className="w-full bg-[#C5A059] hover:bg-[#D4AF37] disabled:opacity-60 disabled:cursor-not-allowed text-black py-3 text-sm font-medium transition-all duration-200 hover:scale-105"
                  >
                    {loading ? "Gönderiliyor..." : "Mesaj Gönder"}
                  </button>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-sm text-center"
                    >
                      {error}
                    </motion.div>
                  )}

                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[#C5A059] text-sm text-center"
                      data-testid="contact-success-message"
                    >
                      Mesajınız başarıyla alındı. En kısa sürede size dönüş
                      yapacağız.
                    </motion.div>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section
        className="relative w-full bg-[#050505]"
        data-testid="contact-map"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/25 to-transparent" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-[#C5A059] uppercase tracking-[0.3em] text-xs mb-3">
                KONUM
              </p>
              <h2 className="text-4xl font-light text-[#F5F5F7] tracking-tight">
                Ofisimiz
              </h2>
              <p className="text-[#86868B] text-sm mt-2">
                Uluırmak Mah. Dr. Ahmet Özcan Cad. 179A, Meram/KONYA
              </p>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 border border-[#C5A059]/50 text-[#C5A059] px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition hover:bg-[#C5A059] hover:text-black"
            >
              <ExternalLink size={13} /> Google Maps'te Aç
            </a>
          </div>
          <div
            className="overflow-hidden border border-white/10"
            style={{ isolation: "isolate" }}
          >
            <MapContainer
              center={COMPANY_COORDS}
              zoom={16}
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
              className="h-[420px] w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={COMPANY_COORDS}>
                <Popup>
                  <strong>Konyap Mühendislik</strong>
                  <br />
                  Uluırmak Mah. Dr. Ahmet Özcan Cad. 179A
                  <br />
                  Meram/KONYA
                </Popup>
              </Marker>
            </MapContainer>
          </div>
          <div className="mt-4 sm:hidden">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#C5A059]/50 text-[#C5A059] px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition hover:bg-[#C5A059] hover:text-black"
            >
              <ExternalLink size={13} /> Google Maps'te Aç
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
