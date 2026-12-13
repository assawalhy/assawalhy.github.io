export const featuredProjects = (projects) =>
  projects.filter((project) => project.featured).sort((a, b) => a.order - b.order);

export const orderedProjects = (projects) => [
  ...featuredProjects(projects),
  ...projects.filter((project) => !project.featured),
];
