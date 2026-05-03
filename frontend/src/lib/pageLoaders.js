export const loadAboutPage = () => import(/* webpackPrefetch: true */ "@/pages/AboutPage");
export const loadServicesPage = () => import(/* webpackPrefetch: true */ "@/pages/ServicesPage");
export const loadProjectsPage = () => import(/* webpackPrefetch: true */ "@/pages/ProjectsPage");
export const loadProjectDetailPage = () => import(/* webpackPrefetch: true */ "@/pages/ProjectDetailPage");
export const loadContactPage = () => import(/* webpackPrefetch: true */ "@/pages/ContactPage");
export const loadDreamsPage = () => import(/* webpackPrefetch: true */ "@/pages/DreamsPage");

const routeImages = [
  "/images/2-anasayfa/anasayfa.jpg",
  "/images/3-hakkimizda/hakkimizda.jpg",
  "/images/4-hizmetler/hizmetler.jpg",
  "/images/6-iletisim/iletisim.jfif",
  "/images/7-dreams/dreams.jfif",
];

export const warmRouteChunks = () => {
  const tasks = [
    loadProjectsPage,
    loadAboutPage,
    loadServicesPage,
    loadContactPage,
    loadDreamsPage,
    loadProjectDetailPage,
  ];

  tasks.forEach((task, index) => {
    window.setTimeout(
      () => {
        task();
      },
      250 * (index + 1),
    );
  });
};

export const preloadRouteImages = () => {
  routeImages.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
};
