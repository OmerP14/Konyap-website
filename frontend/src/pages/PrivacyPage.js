import Footer from "@/components/Footer";
import SeoMeta from "@/components/SeoMeta";

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-[#C5A059] text-base font-medium tracking-wide mb-3">{title}</h2>
    <div className="text-[#86868B] text-sm leading-relaxed space-y-2">{children}</div>
  </div>
);

const PrivacyPage = () => {
  return (
    <>
      <SeoMeta
        title="Gizlilik Politikası — Konyap Mühendislik"
        description="Konyap Mühendislik kişisel verilerin korunması ve gizlilik politikası hakkında bilgi."
      />

      {/* Hero */}
      <div className="bg-[#050505] pt-36 pb-16 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#C5A059] text-[11px] tracking-[0.25em] uppercase mb-3 font-medium">
            Yasal Bilgilendirme
          </p>
          <h1 className="text-[#F5F5F7] text-3xl md:text-4xl font-light mb-4">
            Gizlilik Politikası
          </h1>
          <p className="text-[#555] text-sm">Son güncelleme: Haziran 2025</p>
        </div>
      </div>

      {/* Content */}
      <div className="bg-[#080808] px-6 md:px-12 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="bg-[#0d0d0d] border border-white/5 p-6 md:p-10 mb-8">
            <p className="text-[#86868B] text-sm leading-relaxed mb-6">
              Konyap Mühendislik İnşaat ve Proje Yönetim Hizmetleri ("Şirket") olarak, kişisel verilerinizin güvenliği
              ve gizliliğine büyük önem veriyoruz. Bu Gizlilik Politikası, 6698 sayılı Kişisel Verilerin Korunması
              Kanunu (KVKK) çerçevesinde hazırlanmıştır.
            </p>

            <Section title="1. Veri Sorumlusu">
              <p>
                Veri sorumlusu sıfatıyla hareket eden şirketimizin iletişim bilgileri şöyledir:
              </p>
              <ul className="list-none space-y-1 mt-2">
                <li><span className="text-[#C5A059]/70">Unvan:</span> Konyap Mühendislik</li>
                <li><span className="text-[#C5A059]/70">Adres:</span> Uluırmak Mah. Dr. Ahmet Özcan Cad. 179A, Meram / KONYA</li>
                <li><span className="text-[#C5A059]/70">E-posta:</span> konyapmuhendislik@gmail.com</li>
                <li><span className="text-[#C5A059]/70">Telefon:</span> +90 532 065 8519</li>
              </ul>
            </Section>

            <Section title="2. Toplanan Kişisel Veriler">
              <p>Web sitemiz aracılığıyla aşağıdaki kişisel veriler toplanmaktadır:</p>
              <ul className="list-disc list-inside space-y-1 mt-2 ml-2">
                <li>Ad ve soyad</li>
                <li>Telefon numarası</li>
                <li>E-posta adresi</li>
                <li>İletişim formu yoluyla iletilen mesaj içeriği</li>
                <li>Proje talebi bilgileri (bütçe, konum, proje türü gibi)</li>
              </ul>
            </Section>

            <Section title="3. Kişisel Verilerin İşlenme Amacı">
              <p>Toplanan kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:</p>
              <ul className="list-disc list-inside space-y-1 mt-2 ml-2">
                <li>İletişim taleplerinizi yanıtlamak ve müşteri hizmetleri sunmak</li>
                <li>Proje teklifleri ve danışmanlık hizmetleri sağlamak</li>
                <li>Yasal yükümlülükleri yerine getirmek</li>
                <li>İş ilişkisi kapsamında gerekli iletişimi sağlamak</li>
              </ul>
            </Section>

            <Section title="4. Kişisel Verilerin Aktarılması">
              <p>
                Kişisel verileriniz, yasal zorunluluklar dışında üçüncü taraflarla paylaşılmamaktadır.
                Web sitemizde kullanılan Supabase (veritabanı) ve Netlify (barındırma) hizmet
                sağlayıcılarına, yalnızca hizmetin sunulabilmesi için gerekli ölçüde aktarım yapılabilir.
                Bu sağlayıcılar KVKK kapsamındaki veri işleme sözleşmeleri çerçevesinde hareket etmektedir.
              </p>
            </Section>

            <Section title="5. Kişisel Verilerin Saklanma Süresi">
              <p>
                Kişisel verileriniz, işlenme amacı ortadan kalktıktan sonra ilgili yasal düzenlemelerde
                öngörülen süreler esas alınarak saklanmakta; bu sürelerin dolması halinde silinmekte,
                yok edilmekte veya anonim hale getirilmektedir.
              </p>
            </Section>

            <Section title="6. KVKK Kapsamındaki Haklarınız">
              <p>KVKK'nın 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:</p>
              <ul className="list-disc list-inside space-y-1 mt-2 ml-2">
                <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
                <li>İşlenmiş ise bu konuda bilgi talep etme</li>
                <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
                <li>Yurt içinde/dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme</li>
                <li>Eksik veya yanlış işlenmiş verilerin düzeltilmesini isteme</li>
                <li>KVKK'nın 7. maddesi kapsamında kişisel verilerin silinmesini veya yok edilmesini isteme</li>
                <li>İşlenen verilerin münhasıran otomatik sistemler aracılığıyla analiz edilmesi suretiyle aleyhinize sonuç doğurmasına itiraz etme</li>
                <li>Kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
              </ul>
              <p className="mt-3">
                Bu haklarınızı kullanmak için{" "}
                <a href="mailto:konyapmuhendislik@gmail.com" className="text-[#C5A059] hover:underline">
                  konyapmuhendislik@gmail.com
                </a>{" "}
                adresine e-posta gönderebilirsiniz.
              </p>
            </Section>

            <Section title="7. Çerezler (Cookies)">
              <p>
                Web sitemiz temel işlevselliği sağlamak amacıyla yalnızca teknik çerezler kullanmaktadır.
                Bu çerezler; sayfa geçişlerini sağlamak ve oturum güvenliğini korumak gibi zorunlu
                işlevler için kullanılmakta olup kişisel veri içermez.
              </p>
            </Section>

            <Section title="8. Politika Değişiklikleri">
              <p>
                Bu politika zaman zaman güncellenebilir. Önemli değişiklikler yapılması durumunda
                web sitemizde duyuru yapılacaktır. Güncel politikaya her zaman bu sayfadan ulaşabilirsiniz.
              </p>
            </Section>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default PrivacyPage;
