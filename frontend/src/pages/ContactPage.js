import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Footer from '@/components/Footer';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Adres',
      content: 'Uluırmak Mah. Dr. Ahmet Özcan Cad. 179A Meram/KONYA',
      testId: 'contact-address'
    },
    {
      icon: Phone,
      title: 'Telefon',
      content: (
        <div className="flex flex-col gap-1">
          <a href="tel:+905320658519" className="hover:text-[#C5A059] transition-colors">0 532 065 8519</a>
          <a href="tel:+905308900502" className="hover:text-[#C5A059] transition-colors">+90 530 890 0502</a>
        </div>
      ),
      testId: 'contact-phone'
    },
    {
      icon: Mail,
      title: 'E-posta',
      content: (
        <a href="mailto:konyapmuhendislik@gmail.com" className="hover:text-[#C5A059] transition-colors break-all">
          konyapmuhendislik@gmail.com
        </a>
      ),
      testId: 'contact-email'
    },
    {
      icon: Clock,
      title: 'Çalışma Saatleri',
      content: 'Pzt - Cmt: 09:00 - 18:00',
      testId: 'contact-hours'
    }
  ];

  return (
    <div data-testid="contact-page">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden" data-testid="contact-hero">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1766603636700-e9d80473f40f?crop=entropy&cs=srgb&fm=jpg&q=85)'
          }}
        />
        <div className="absolute inset-0 hero-overlay" />
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-light text-5xl md:text-6xl tracking-tighter text-[#F5F5F7] mb-4">
              İletişim
            </h1>
            <p className="text-[#86868B] text-base md:text-lg">
              Sizinle iletişime geçmek için sabırsızlanıyoruz
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 bg-[#050505]" data-testid="contact-form-section">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-[#C5A059] text-xs tracking-[0.2em] uppercase mb-4">İLETİŞİM BİLGİLERİ</p>
              <h2 className="font-light text-4xl md:text-5xl tracking-tight text-[#F5F5F7] mb-6">
                Bizimle İletişime Geçin
              </h2>
              <p className="text-[#86868B] text-base leading-relaxed mb-12">
                Projelerimiz hakkında detaylı bilgi almak, danışmanlık hizmeti talep etmek veya sorularınızı iletmek için bizimle iletişime geçebilirsiniz.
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
                        <h3 className="text-[#F5F5F7] font-medium mb-1">{info.title}</h3>
                        <div className="text-[#86868B] text-sm">{info.content}</div>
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
              <form onSubmit={handleSubmit} className="glassmorphic p-8 md:p-10" data-testid="contact-form">
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-[#F5F5F7] text-sm mb-2">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      data-testid="contact-input-name"
                      className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[#F5F5F7] text-sm mb-2">
                      E-posta *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      data-testid="contact-input-email"
                      className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-[#F5F5F7] text-sm mb-2">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      data-testid="contact-input-phone"
                      className="w-full bg-[#1A1A1A] border border-white/10 text-[#F5F5F7] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-[#F5F5F7] text-sm mb-2">
                      Mesajınız *
                    </label>
                    <textarea
                      id="message"
                      name="message"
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
                    data-testid="contact-submit-button"
                    className="w-full bg-[#C5A059] hover:bg-[#D4AF37] text-black py-3 text-sm font-medium transition-all duration-200 hover:scale-105"
                  >
                    Mesaj Gönder
                  </button>

                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[#C5A059] text-sm text-center"
                      data-testid="contact-success-message"
                    >
                      Mesajınız başarıyla gönderildi. En kısa sürede size dönüş yapacağız.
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

export default ContactPage;
