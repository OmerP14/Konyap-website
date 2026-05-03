// webpackPrefetch: tarayıcı boştayken bu chunk'ları arka planda indirir
export const loadAboutPage = () => import(/* webpackChunkName: "about", webpackPrefetch: true */ "@/pages/AboutPage");
export const loadServicesPage = () => import(/* webpackChunkName: "services", webpackPrefetch: true */ "@/pages/ServicesPage");
export const loadProjectsPage = () => import(/* webpackChunkName: "projects", webpackPrefetch: true */ "@/pages/ProjectsPage");
export const loadProjectDetailPage = () => import(/* webpackChunkName: "project-detail", webpackPrefetch: true */ "@/pages/ProjectDetailPage");
export const loadContactPage = () => import(/* webpackChunkName: "contact", webpackPrefetch: true */ "@/pages/ContactPage");
export const loadDreamsPage = () => import(/* webpackChunkName: "dreams", webpackPrefetch: true */ "@/pages/DreamsPage");

// En sık ziyaret edilen sayfalar önce, 800ms aralıklarla — main thread'e nefes aldır
export const warmRouteChunks = () => {
  const tasks = [
    loadProjectsPage,      // En önemli: proje sayfası
    loadProjectDetailPage, // İkinci: proje detayı
    loadAboutPage,
    loadServicesPage,
    loadContactPage,
    loadDreamsPage,
  ];

  tasks.forEach((task, index) => {
    window.setTimeout(task, 800 * (index + 1));
  });
};

const routeImages = [
  "/images/2-anasayfa/anasayfa.jpg",
  "/images/3-hakkimizda/hakkimizda.jpg",
  "/images/4-hizmetler/hizmetler.jpg",
  "/images/6-iletisim/iletisim.jfif",
  "/images/7-dreams/dreams.jfif",
];

export const preloadRouteImages = () => {
  // link preload ile daha verimli — tarayıcı öncelik kuyruğunu kullanır
  routeImages.forEach((src) => {
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "image";
    link.href = src;
    document.head.appendChild(link);
  });
};
