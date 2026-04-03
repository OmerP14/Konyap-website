import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#111111] py-32" data-testid="footer">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <img 
              src="https://static.prod-images.emergentagent.com/jobs/1b327e7c-19cf-4c85-bed7-e7541620f8e8/images/95ed89af96ff4e556a5584d3fed021db5a25475d824bbd378808602693202d37.png" 
              alt="Konya İnşaat Mühendislik" 
              className="h-12 mb-6"
            />
            <p className="text-[#86868B] text-sm leading-relaxed">
              Güçlü temeller, güçlü yaşamlar. Konya'nın prestij adresi.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#F5F5F7] font-medium text-lg mb-6">Hızlı Bağlantılar</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-[#86868B] hover:text-[#C5A059] text-sm transition-colors" data-testid="footer-link-ana-sayfa">Ana Sayfa</Link></li>
              <li><Link to="/hakkimizda" className="text-[#86868B] hover:text-[#C5A059] text-sm transition-colors" data-testid="footer-link-hakkimizda">Hakkımızda</Link></li>
              <li><Link to="/hizmetler" className="text-[#86868B] hover:text-[#C5A059] text-sm transition-colors" data-testid="footer-link-hizmetler">Hizmetler</Link></li>
              <li><Link to="/projeler" className="text-[#86868B] hover:text-[#C5A059] text-sm transition-colors" data-testid="footer-link-projeler">Projeler</Link></li>
              <li><Link to="/iletisim" className="text-[#86868B] hover:text-[#C5A059] text-sm transition-colors" data-testid="footer-link-iletisim">İletişim</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#F5F5F7] font-medium text-lg mb-6">Hizmetlerimiz</h3>
            <ul className="space-y-3">
              <li className="text-[#86868B] text-sm">Konut Projeleri</li>
              <li className="text-[#86868B] text-sm">Ticari Yapılar</li>
              <li className="text-[#86868B] text-sm">İnşaat Mühendisliği</li>
              <li className="text-[#86868B] text-sm">Proje Yönetimi</li>
              <li className="text-[#86868B] text-sm">Danışmanlık</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#F5F5F7] font-medium text-lg mb-6">İletişim</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-[#86868B] text-sm">
                <MapPin size={18} className="text-[#C5A059] mt-1 flex-shrink-0" />
                <span>Uluırmak Mah. Dr. Ahmet Özcan Cad. 179A Meram/KONYA</span>
              </li>
              <li className="flex items-center gap-3 text-[#86868B] text-sm">
                <Phone size={18} className="text-[#C5A059] flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+905320658519" className="hover:text-[#C5A059] transition-colors">0 532 065 8519</a>
                  <a href="tel:+905308900502" className="hover:text-[#C5A059] transition-colors">+90 530 890 0502</a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-[#86868B] text-sm">
                <Mail size={18} className="text-[#C5A059] flex-shrink-0" />
                <a href="mailto:konyapmuhendislik@gmail.com" className="hover:text-[#C5A059] transition-colors break-all">
                  konyapmuhendislik@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#555555] text-sm">
              © {new Date().getFullYear()} Konya İnşaat Mühendislik. Tüm hakları saklıdır.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-[#86868B] hover:text-[#C5A059] text-sm transition-colors">Gizlilik Politikası</a>
              <a href="#" className="text-[#86868B] hover:text-[#C5A059] text-sm transition-colors">Kullanım Şartları</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
