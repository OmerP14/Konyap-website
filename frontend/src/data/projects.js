import { Thumb } from "@radix-ui/react-scroll-area";

// Project data - simplified for homepage and projects page
export const projectsData = [
  {
    id: 1,
    title: "Saklı Bahçe Butik Villaları",
    status: "completed",
    statusLabel: "Tamamlandı",
    location: "Meram",
    year: "2026",
    units: "4 Adet 3+1 Villa - 4 Adet 4+1 Villa",
    area: "12.500 m²",
    type: "Villa",
    address: "Hocacihan Hacılar, Katar Sk. No:8, 42080 Selçuklu/Konya",
    coordinates: [37.88800095484222, 32.43447459549108],
    description:
      "Geniş ve ferah iç mekanlarıyla aileyaşamına uygun. Lüks ve konforu bir araya getiren, modern tasarıma sahip özel yaşam alanları.",
    coverImage: "/images/5-projeler/sakli_bahce/1_kapak.png",
    gallery: [
      "/images/5-projeler/sakli_bahce/1_kapak.png",
      "/images/5-projeler/sakli_bahce/2_site.png",
      "/images/5-projeler/sakli_bahce/3_disardan.png",
      "/images/5-projeler/sakli_bahce/4_yandan.png",
      "/images/5-projeler/sakli_bahce/5_otopark.png",
      "/images/5-projeler/sakli_bahce/6_kus_bakisi.png",
      "/images/5-projeler/sakli_bahce/7_oturma.png",
      "/images/5-projeler/sakli_bahce/7.1_oturma2.png",
      "/images/5-projeler/sakli_bahce/8_mutfak.png",
      "/images/5-projeler/sakli_bahce/8.1_mutfak2.png",
      "/images/5-projeler/sakli_bahce/9_yatakodasi.png",
      "/images/5-projeler/sakli_bahce/9.1_yatakodasi2.png",
      "/images/5-projeler/sakli_bahce/10_cocukodasi.png",
      "/images/5-projeler/sakli_bahce/11_hol.png",
      "/images/5-projeler/sakli_bahce/12_banyo.png",
      "/images/5-projeler/sakli_bahce/12.1_banyo2.png",
      "/images/5-projeler/sakli_bahce/13_dus.png",
      "/images/5-projeler/sakli_bahce/14_giyinmeodasi.png",
    ],

    features: [
      "Panjur Alt Yapısı",
      "Özel Bahçe Alanı",
      "Özel Teras Alanı",
      "Özel Barbekü İmkanı",
      "Bireysel Isıtma",
      "7/24 Site Güvenliği",
      "Çocuk oyun alanı",
      "Açık Otopark Alanı",
      "Panoramik manzara",
      "Yangın Güvenlik Sistemi",
      "Kapalı Devre Kamera Sistemi",
      "Yerden Isıtma",
    ],
    technicalDetails: {
      totalArea: "12.500 m²",
      constructionArea: "8.500 m²",
      greenArea: "4.000 m²",
      blocks: "8 Villa",
      floors: "3 Kat",
      delivery: "Teslim Edildi",
    },
    nearby: [
      "Meram Tıp Hastahanesi - 1.3 km",
      "Dolapoğlu Anadolu Lisesi - 1.4 km",
      "Akyokuş Kasrı - 3 km",
      "Konya Şehir Merkezi - 5 km",
    ],
    floorPlans: [
      {
        typeTitle: "3+1 Villa Tipi",
        plans: [
          {
            image: "/images/5-projeler/sakli_bahce/kat_plani1.png",
            label: "Zemin Kat\n• 5 Salon +  Hol 30m²\n• 10 Bahce 23.4m²",
          },
          {
            image: "/images/5-projeler/sakli_bahce/kat_plani2.png",
            label:
              "1. Kat\n• 6 Ebeveyn Yatak Odası 17.2m²\n• 7 Banyo 4.5m²\n• 8 Çocuk Yatak Odası 11m²",
          },
          {
            image: "/images/5-projeler/sakli_bahce/kat_plani3.png",
            label:
              "2. Kat\n• 1 Çocuk Yatak Odası 1 10.32m²\n• 2 Çocuk Yatak Odası 2 10m²\n• 3 Banyo 4.1m²",
          },
          {
            image: "/images/5-projeler/sakli_bahce/kat_plani4.png",
            label: "Teras\n• 1 Teras 11m²",
          },
        ],
      },
      {
        typeTitle: "4+1 Villa Tipi",
        plans: [
          {
            image: "/images/5-projeler/sakli_bahce/kat_plani1.png",
            label: "Zemin Kat\n• 5 Salon +  Hol 30m²\n• 10 Bahce 23.4m²",
          },
          {
            image: "/images/5-projeler/sakli_bahce/kat_plani2.png",
            label:
              "1. Kat\n• 6 Ebeveyn Yatak Odası 17.2m²\n• 7 Banyo 4.5m²\n• 8 Çocuk Yatak Odası 11m²",
          },
          {
            image: "/images/5-projeler/sakli_bahce/kat_plani3.png",
            label:
              "2. Kat\n• 1 Çocuk Yatak Odası 1 10.32m²\n• 2 Çocuk Yatak Odası 2 10m²\n• 3 Banyo 4.1m²",
          },
          {
            image: "/images/5-projeler/sakli_bahce/kat_plani4.png",
            label: "Teras\n• 1 Teras 11m²",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Konyap Apartmanı",
    status: "completed",
    statusLabel: "Tamamlandı",
    location: "Karatay",
    year: "2024",
    units: "1 Konut",
    area: "2.000 m²",
    type: "Apartman",
    address: "Türkmenoğlu Çk. No:15, 42060 Karatay/Konya",
    coordinates: [37.87635969011339, 32.50804667096767],
    description:
      "Farklı aile tipleri ve yaşam tarzlarına hitap eden 4+1, 3+1 ve 2+1 daire seçenekleriyle konforlu ve işlevsel bir yaşam alanı oluşturmak üzere tasarlanmıştır.",

    coverImage: "/images/5-projeler/konyap_apartmani/1_out.png",
    coverVideo: "/images/5-projeler/konyap_apartmani/ornek.mp4",
    gallery: [
      {
        type: "video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        poster: "images/5-projeler/konyap_apartmani/1_out.png", // Video yüklenmeden önce gösterilecek görsel
        thumb: "images/5-projeler/konyap_apartmani/1_out.png",
      },
      "/images/5-projeler/konyap_apartmani/1_out.png",
      "/images/5-projeler/konyap_apartmani/2_out.png",
      "/images/5-projeler/konyap_apartmani/3_hol.png",
      "/images/5-projeler/konyap_apartmani/3.1_hol2.png",
      "/images/5-projeler/konyap_apartmani/4_livingroom.png",
      "/images/5-projeler/konyap_apartmani/4.1_livingroom.png",
      "/images/5-projeler/konyap_apartmani/5_salon.png",
      "/images/5-projeler/konyap_apartmani/6_kitchen.png",
      "/images/5-projeler/konyap_apartmani/6.1_kitchen.png",
      "/images/5-projeler/konyap_apartmani/7_room.png",
      "/images/5-projeler/konyap_apartmani/7.1_room.png",
      "/images/5-projeler/konyap_apartmani/8_lavobo.png",
      "/images/5-projeler/konyap_apartmani/9_hol2.png",
      "/images/5-projeler/konyap_apartmani/10_childroom.png",
      "/images/5-projeler/konyap_apartmani/10.1_childroom.png",
      "/images/5-projeler/konyap_apartmani/10.2_childroom.png",
      "/images/5-projeler/konyap_apartmani/10.3_childroom.png",
      "/images/5-projeler/konyap_apartmani/11_bedroom_1.png",
      "/images/5-projeler/konyap_apartmani/11.1_bedroom_1.png",
    ],
    features: [
      "Panoramik manzara",
      "Kapalı otopark",
      "Bireysel ısıtma sistemi",
      "Yerden ısıtma",
      "Çevreci Mimarlık",
      "Yüksek kaliteli malzeme kullanımı",
      "Peyzajlı Bahçe Alanı",
      "Kameralı güvenlik sistemi",
      "Asansör ve Erişilebilirlik",
    ],
    technicalDetails: {
      totalArea: "2.000 m²",
      constructionArea: "1.500 m²",
      greenArea: "",
      blocks: "1 Blok",
      floors: "3 Kat",
      delivery: "Teslim Edildi - Eylül 2024",
    },
    nearby: [
      "Selçuk Üniversitesi - 3 km",
      "M1 Konya AVM - 2.5 km",
      "Şehir Merkezi - 4 km",
    ],
  },
  {
    id: 3,
    title: "Karatay Modern",
    status: "completed",
    statusLabel: "Tamamlandı",
    location: "Karatay",
    year: "2024",
    units: "72 Konut",
    area: "18.000 m²",
    type: "Rezidans",
    address: "Alaaddin Mahallesi, Karatay, Konya",
    coordinates: [37.8712, 32.4856],
    description:
      "Çağdaş yaşam konseptiyle kurgulanmış, modern mimari detaylar ve geniş sosyal alanlara sahip toplu konut projesi.",
    coverImage:
      "https://images.unsplash.com/photo-1758448501014-3a6068fb9d51?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1758448501014-3a6068fb9d51?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
      "https://images.unsplash.com/photo-1766603636700-e9d80473f40f?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
      "https://images.unsplash.com/photo-1722279561832-efa0473f0f0e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
    ],
    features: [
      "Geniş teraslar",
      "Merkezi ısıtma",
      "Yürüyüş parkuru",
      "Yeşil çatı bahçeleri",
      "Sauna",
    ],
    technicalDetails: {
      totalArea: "18.000 m²",
      constructionArea: "11.500 m²",
      greenArea: "4.500 m²",
      blocks: "3 Blok",
      floors: "14 Kat",
      delivery: "Teslim Edildi",
    },
    nearby: [
      "Karatay Meydanı - 2 km",
      "Üniversite Kampüsü - 4 km",
      "Ana yol bağlantısı - 1 km",
    ],
  },

  /*{
    id: 5, // ← bir öncekinden +1 yap
    title: "Proje Adı",
    status: "completed", // "completed" | "ongoing" | "planning"
    statusLabel: "Tamamlandı", // "Tamamlandı" | "Devam Ediyor" | "Planlama"
    location: "Meram", // Meram | Selçuklu | Karatay
    year: "2024",
    units: "60 Konut",
    area: "15.000 m²",
    type: "Rezidans", // "Rezidans" | "Ticari" | "Villa" | "Apartman"
    shopCount: "", // Bos birakirsan görünmez, deger girersen gösterilir (orn: "8")
    address: "Mahalle Adı, İlçe, Konya",
    coordinates: [37.85, 32.47], // Google Maps'ten sağ tık → kopyala
    description: "Projenin kısa açıklaması.",
    coverImage: "/images/5-projeler/proje-adi/kapak.jpg"
    coverVideo: "/images/5-projeler/konyap_apartmani/kapak-video.mp4",
  // ...,
    gallery: [
  {
    type: "video",
    src: "/images/5-projeler/konyap_apartmani/tanitim.mp4",
    poster: "/images/5-projeler/konyap_apartmani/video-poster.jpg",
    thumb: "/images/5-projeler/konyap_apartmani/video-thumb.jpg"
  },
  "/images/5-projeler/konyap_apartmani/1.jpg",
  "/images/5-projeler/konyap_apartmani/2.jpg"
],
    features: ["Özellik 1", "Özellik 2", "Özellik 3"],
    materialHighlights: [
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
        description: "Ortak alan ve iç mekanda estetik, dayanıklı doğal taş detayları.",
      },
    ],
    technicalDetails: {
      totalArea: "15.000 m²",
      constructionArea: "10.000 m²",
      greenArea: "3.000 m²",
      blocks: "2 Blok",
      floors: "10 Kat",
      delivery: "Teslim Edildi",
    },
    nearby: ["Yakın Yer - 1 km", "Yakın Yer - 2 km"],
  },*/
];

export const getFeaturedProjects = () => {
  return projectsData.slice(0, 3);
};
