import Footer from "@/components/Footer";
import SeoMeta from "@/components/SeoMeta";

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-[#C5A059] text-base font-medium tracking-wide mb-3">{title}</h2>
    <div className="text-[#86868B] text-sm leading-relaxed space-y-2">{children}</div>
  </div>
);

const TermsPage = () => {
  return (
    <>
      <SeoMeta
        title="Kullanım Şartları — Konyap Mühendislik"
        description="Konyap Mühendislik web sitesi kullanım şartları ve koşulları."
      />

      {/* Hero */}
      <div className="bg-[#050505] pt-36 pb-16 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#C5A059] text-[11px] tracking-[0.25em] uppercase mb-3 font-medium">
            Yasal Bilgilendirme
          </p>
          <h1 className="text-[#F5F5F7] text-3xl md:text-4xl font-light mb-4">
            Kullanım Şartları
          </h1>
          <p className="text-[#555] text-sm">Son güncelleme: Haziran 2025</p>
        </div>
      </div>

      {/* Content */}
      <div className="bg-[#080808] px-6 md:px-12 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="bg-[#0d0d0d] border border-white/5 p-6 md:p-10 mb-8">
            <p className="text-[#86868B] text-sm leading-relaxed mb-6">
              Bu web sitesini ziyaret ederek aşağıdaki kullanım şartlarını kabul etmiş sayılırsınız.
              Lütfen bu şartları dikkatli bir şekilde okuyunuz. Şartları kabul etmiyorsanız siteyi
              kullanmayı bırakmanızı tavsiye ederiz.
            </p>

            <Section title="1. Hizmetin Kapsamı">
              <p>
                konyapmuhendislik.com adresi, Konyap Mühendislik İnşaat ve Proje Yönetim Hizmetleri
                tarafından işletilen bir tanıtım ve bilgilendirme sitesidir. Site; tamamlanan ve devam
                eden projeler, sunulan hizmetler ve iletişim bilgileri hakkında içerik sunmaktadır.
              </p>
            </Section>

            <Section title="2. Fikri Mülkiyet Hakları">
              <p>
                Bu web sitesinde yer alan tüm içerikler (metinler, fotoğraflar, videolar, logolar,
                grafikler ve tasarım unsurları dahil) Konyap Mühendislik'e aittir ve Türk Fikir ve
                Sanat Eserleri Kanunu ile uluslararası telif hakkı yasaları kapsamında korunmaktadır.
              </p>
              <p>
                İçeriklerin tamamı veya bir kısmı, yazılı izin alınmadan kopyalanamaz, dağıtılamaz,
                değiştirilemez veya ticari amaçla kullanılamaz.
              </p>
            </Section>

            <Section title="3. Kullanım Kısıtlamaları">
              <p>Bu siteyi kullanırken aşağıdaki eylemlerden kaçınmanız gerekmektedir:</p>
              <ul className="list-disc list-inside space-y-1 mt-2 ml-2">
                <li>Yanıltıcı, yasa dışı veya zararlı içerik paylaşmak</li>
                <li>Sitenin altyapısına zarar verecek girişimlerde bulunmak</li>
                <li>Otomatik araçlarla içerik toplamak (scraping)</li>
                <li>Başkalarının kişisel verilerini izinsiz kullanmak</li>
                <li>Telif hakkı veya ticari marka ihlallerinde bulunmak</li>
              </ul>
            </Section>

            <Section title="4. İletişim Formları">
              <p>
                Sitemizdeki iletişim ve talep formları aracılığıyla iletilen bilgiler, yalnızca
                müşteri hizmetleri ve proje değerlendirme amacıyla kullanılır. Bu veriler üçüncü
                taraflarla pazarlama amacıyla paylaşılmaz. Detaylı bilgi için{" "}
                <a href="/gizlilik-politikasi" className="text-[#C5A059] hover:underline">
                  Gizlilik Politikamızı
                </a>{" "}
                inceleyebilirsiniz.
              </p>
            </Section>

            <Section title="5. Sorumluluk Reddi">
              <p>
                Web sitemizdeki bilgiler genel bilgilendirme amacıyla sunulmaktadır. Fiyat, süre ve
                teknik spesifikasyonlar projeye özel değişkenlik gösterebilir; sitedeki içerikler
                resmi teklif niteliği taşımaz.
              </p>
              <p>
                Konyap Mühendislik; siteye erişimdeki kesintilerden, içerikteki hatalardan veya
                üçüncü taraf bağlantılarından kaynaklanabilecek doğrudan ya da dolaylı zararlardan
                sorumlu tutulamaz.
              </p>
            </Section>

            <Section title="6. Üçüncü Taraf Bağlantılar">
              <p>
                Sitede yer alan sosyal medya ve harici bağlantılar, yalnızca kolaylık sağlamak
                amacıyla sunulmaktadır. Bu sitelerin içerik veya gizlilik uygulamalarından
                sorumluluğumuz bulunmamaktadır.
              </p>
            </Section>

            <Section title="7. Değişiklik Hakkı">
              <p>
                Konyap Mühendislik, bu kullanım şartlarını önceden haber vermeksizin değiştirme
                hakkını saklı tutar. Güncel şartlara her zaman bu sayfadan ulaşabilirsiniz.
                Siteyi kullanmaya devam etmeniz, güncel şartları kabul ettiğiniz anlamına gelir.
              </p>
            </Section>

            <Section title="8. Uygulanacak Hukuk ve Yetki">
              <p>
                Bu şartlar Türkiye Cumhuriyeti hukukuna tabidir. Bu şartlardan doğabilecek
                uyuşmazlıklarda Konya Mahkemeleri ve İcra Müdürlükleri yetkilidir.
              </p>
            </Section>

            <Section title="9. İletişim">
              <p>
                Kullanım şartlarına ilişkin sorularınız için:
              </p>
              <ul className="list-none space-y-1 mt-2">
                <li><span className="text-[#C5A059]/70">E-posta:</span>{" "}
                  <a href="mailto:konyapmuhendislik@gmail.com" className="text-[#C5A059] hover:underline">
                    konyapmuhendislik@gmail.com
                  </a>
                </li>
                <li><span className="text-[#C5A059]/70">Telefon:</span> +90 532 065 8519</li>
                <li><span className="text-[#C5A059]/70">Adres:</span> Uluırmak Mah. Dr. Ahmet Özcan Cad. 179A, Meram / KONYA</li>
              </ul>
            </Section>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default TermsPage;
