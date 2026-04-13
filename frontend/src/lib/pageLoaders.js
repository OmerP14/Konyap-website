export const loadAboutPage = () => import("@/pages/AboutPage");
export const loadServicesPage = () => import("@/pages/ServicesPage");
export const loadProjectsPage = () => import("@/pages/ProjectsPage");
export const loadProjectDetailPage = () => import("@/pages/ProjectDetailPage");
export const loadContactPage = () => import("@/pages/ContactPage");
export const loadDreamsPage = () => import("@/pages/DreamsPage");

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
